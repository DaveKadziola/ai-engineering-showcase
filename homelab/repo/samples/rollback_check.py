#!/usr/bin/env python3
"""May prod go back to an older release tag?

  rollback_check.py --target vX.Y.Z [--current <ref>] [--head <ref>]
  rollback_check.py --self-test

A rollback redeploys the tree of an older release tag (apps deploy, production, with the tag as input). It moves code,
config and image pins only; it never touches a database or a volume. So it stops when going back
would run an older app on data a newer app may already have migrated (stop and list;
a restore is a separate step), and when
Terraform changed in between, which only a revert plus an infrastructure apply undoes.

--current is what prod runs now (default: the newest vX.Y.Z tag reachable from --head); --head is
the branch the target must be part of (default: origin/main). A target newer than --current is a
roll-forward (migrations only go forward), so the data check does not apply.
Prints the verdict on stdout ("ok" or "stop") and the reasons on stderr.
Exit code: 0 ok, 3 stop, 1 self-test failed, 2 bad arguments or git error.
"""
import argparse
import re
import subprocess
import sys

TAG = re.compile(r"^v\d+\.\d+\.\d+$")
COMPOSE = re.compile(r"^compose/.*docker-compose[^/]*\.ya?ml$")
# App pins outside compose: the commit an app image is built from (distill_ref, grocery_ref).
PIN_FILES = re.compile(r"^ansible/playbooks/([^/]+|vars/[^/]+)\.ya?ml$")
PIN = re.compile(r"^\s*([a-z0-9_]+_ref):\s*['\"]?([0-9A-Za-z._/-]+)")

# Services whose image can go back without a data question: no database or migrated state of their
# own (caches, proxies, tools, agents). Every other service with a changed image stops a rollback,
# so a new service is stateful until it is listed here.
STATELESS = {
    "reverse-proxy", "log-viewer", "cache", "metrics-agent",
}


def git(*args):
    return subprocess.run(["git", *args], capture_output=True, text=True, check=True).stdout


def parse_compose(text):
    """docker-compose text -> {service: image}; services are the two-space keys under services:."""
    out, svc, in_services = {}, None, False
    for line in text.splitlines():
        if re.match(r"^\S", line):
            in_services, svc = line.startswith("services:"), None
            continue
        if not in_services:
            continue
        m = re.match(r"^  ([A-Za-z0-9_.-]+):\s*(#.*)?$", line)
        if m:
            svc = m.group(1)
            continue
        m = re.match(r"^\s+image:\s*['\"]?([^\s'\"]+)", line)
        if m and svc:
            out[svc] = m.group(1)
    return out


def parse_pins(text):
    return {m.group(1): m.group(2) for m in map(PIN.match, text.splitlines()) if m}


def state(ref):
    """{key: value} of every image and app pin at ref; key 'service' or 'pin:<name>'."""
    out = {}
    for path in git("ls-tree", "-r", "--name-only", ref).splitlines():
        if COMPOSE.match(path):
            for svc, image in parse_compose(git("show", f"{ref}:{path}")).items():
                out[svc] = image
        elif PIN_FILES.match(path):
            for name, value in parse_pins(git("show", f"{ref}:{path}")).items():
                out[f"pin:{name}"] = value
    return out


def judge(paths, old, new):
    """Changed paths and the states of target (old) and current (new) -> (verdict, reasons)."""
    stops, notes = [], []
    tf = [p for p in paths if p.startswith("terraform/") and not p.endswith(".md")]
    if tf:
        stops.append(f"Terraform changed ({len(tf)} file(s), e.g. {tf[0]}): revert on main + an infrastructure apply, not a rollback")
    for key in sorted(set(old) | set(new)):
        a, b = old.get(key), new.get(key)
        if a == b:
            continue
        if a is None:
            notes.append(f"{key}: added after the target; the rollback removes the container, its data stays")
        elif b is None:
            notes.append(f"{key}: removed after the target; the rollback starts it again on whatever data is left")
        elif key in STATELESS:
            notes.append(f"{key}: {b} -> {a} (no own data)")
        else:
            stops.append(f"{key}: {b} -> {a} keeps data; restore it separately (see the recovery runbook) or roll forward")
    return ("stop" if stops else "ok"), stops + notes


def check(target, current, head):
    if not TAG.match(target):
        return "error", [f"target '{target}' is not a vX.Y.Z tag"]
    try:
        git("rev-parse", "--verify", f"refs/tags/{target}")
        if subprocess.run(["git", "merge-base", "--is-ancestor", target, head]).returncode != 0:
            return "error", [f"{target} is not part of {head}"]
        current = current or git("describe", "--tags", "--abbrev=0", "--match", "v*", head).strip()
        if git("rev-parse", f"{target}^{{commit}}") == git("rev-parse", f"{current}^{{commit}}"):
            return "ok", [f"{target} is what prod runs ({current}): a plain redeploy"]
        if subprocess.run(["git", "merge-base", "--is-ancestor", current, target]).returncode == 0:
            return "ok", [f"{target} is newer than {current}: a roll-forward, data only migrates forward"]
        paths = [p for p in git("diff", "--name-only", target, current).splitlines() if p]
        verdict, why = judge(paths, state(target), state(current))
    except subprocess.CalledProcessError as e:
        return "error", [f"git failed: {(e.stderr or '').strip()[:200]}"]
    return verdict, [f"rollback {current} -> {target}, {len(paths)} changed file(s)"] + why


def self_test():
    fails = 0

    def eq(got, want, name):
        nonlocal fails
        if got != want:
            fails += 1
            print(f"FAIL {name}: {got!r} != {want!r}")

    compose = ("name: x\nservices:\n  db:\n    image: postgres:18.7-alpine\n  web:\n    # c\n"
               "    image: \"ghcr.io/a/b:${V:-v1}\"\n    volumes:\n      - x:/y\nvolumes:\n  x:\n    image: no\n")
    eq(parse_compose(compose), {"db": "postgres:18.7-alpine", "web": "ghcr.io/a/b:${V:-v1}"}, "compose parse")
    eq(parse_pins("  vars:\n    distill_ref: d4e02a25  # v4\ngrocery_ref: 'abc'\nother: 1\n"),
       {"distill_ref": "d4e02a25", "grocery_ref": "abc"}, "pins")
    eq(judge(["docs/a.md"], {"log-viewer": "d:1"}, {"log-viewer": "d:2"})[0], "ok", "stateless image")
    eq(judge([], {"documents": "l:1"}, {"documents": "l:2"})[0], "stop", "stateful image")
    eq(judge([], {"pin:distill_ref": "a"}, {"pin:distill_ref": "b"})[0], "stop", "app pin")
    eq(judge(["terraform/main.tf"], {}, {})[0], "stop", "terraform")
    eq(judge(["terraform/README.md"], {}, {})[0], "ok", "terraform docs")
    eq(judge([], {}, {"newapp": "n:1"})[0], "ok", "service added after target")
    eq(judge([], {"oldapp": "o:1"}, {})[0], "ok", "service removed after target")
    eq(judge(["compose/core/docker-compose.yml"], {"x": "a"}, {"x": "a"}), ("ok", []), "nothing changed")
    print("self-test: " + ("FAIL" if fails else "ok"))
    return 1 if fails else 0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--target")
    ap.add_argument("--current", help="ref prod runs now (default: newest vX.Y.Z tag in --head)")
    ap.add_argument("--head", default="origin/main")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        return self_test()
    if not a.target:
        ap.error("--target is required")
    verdict, why = check(a.target, a.current, a.head)
    for line in why:
        print(line, file=sys.stderr)
    if verdict == "error":
        return 2
    print(verdict)
    return 0 if verdict == "ok" else 3


if __name__ == "__main__":
    sys.exit(main())
