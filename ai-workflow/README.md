# 1. How I work with AI agents

AI coding agents write most of the code in my projects. They are fast, tireless and sometimes
confidently wrong, so the question is not "can an agent write this?" but "how do I make sure that
what reaches production is right, and that a mistake is cheap?". My answer is the same toolkit a
large engineering organisation uses, sized for one person.

![How a change travels from an AI agent's branch to production](agent-workflow.png)

## Rules the agents read first

All my projects share one knowledge-base repository, mounted into each project as a Git submodule.
Every agent session reads it before doing anything else. It holds:

- **Base rules**: ground truth and precedence, how to size a request, verification before any claim
  ("show the command and its output, or say you do not know"), editing discipline, Git rules, and a
  list of things never done without asking.
- **Roles** an agent can take or delegate to: reviewer, test writer, troubleshooter, refactorer,
  researcher, documentation writer, retrospective.
- **Process**: the working agreement between me and agent threads, consents, release and production
  rules, thread hand-over, model choice, context and cost.
- **Conventions** for CI, Git and pull requests, Python, translations, AI providers and data classes.
- **Lessons**: every retrospective turns a failure into a rule, written once and used by every project.

Each project adds only what is its own (stack, environments, commands) in a short project context file.
The rules are plain Markdown, so any agent tool can read them.

## DEV is where agents are free; production is where people decide

| Action | Rule |
| --- | --- |
| Anything on DEV | No question asked. Agents deploy, reset, migrate and test on their own. |
| Read production | No question asked, through an automated read-only path. |
| Write production | One consent for a whole step list with a PASS/FAIL check per step, approved on my phone. |
| Release | One consent covers merge, apply, deploy, tests and tag. A release whose infrastructure plan shows no change runs under a standing consent and is reported afterwards. |
| Messages outside, irreversible deletes | Asked every time, with the exact text or list. |

A consent counts only when I give it myself. A message from another agent is never a consent.

## CI on self-hosted runners

- Every change goes through a pull request; rulesets block direct pushes, with no bypass.
- A pull request merges itself only when the required checks pass (lint, tests, infrastructure plan).
- The merge deploys DEV and runs the post-deploy tests there.
- A release is a pull request into the production branch. Production is planned by a **read-only**
  runner; the runner that can write production never runs pull-request code.
- Every production plan is classified by a risk script. A plan that would replace a machine or
  touch a disk stops at a gate, whatever the consent says.
- Production writes share one concurrency group, so a deploy, a backup restore test and a manual
  step list never overlap.
- The tag is created only after the post-deploy tests passed on production, so a tag means "this
  ran and passed", not "this was merged". Release notes come from the pull request titles.

## AI cost under control

- **In the products**: every paid model call goes through one cost register with a daily ceiling;
  the default test suite makes no paid call. Keys are separate per environment, and the DEV key has
  a daily spending limit shared by all agent threads.
- **Data handling decided up front**: zero-retention providers for anything sensitive, logs redacted
  before a model sees them.
- **In the agent work itself**: medium reasoning effort by default, plans kept small and read in
  parts, one session per task. The lesson behind it, measured from session transcripts at API list
  prices: a release built at the highest effort with a very large plan took about 80 hours and
  980 USD; the next two releases at medium effort took 12-15 hours and 80-96 USD each. Different
  releases, so not a controlled test, but the gap was large enough to change the default.

## Visible state and retrospectives

- Every agent thread keeps a checklist whose first line says what runs now, what it waits for and
  what it needs from me.
- No speculation: a duration, cause or size comes with its source (a run, a log, a command), or
  the agent says it does not know and measures.
- After every two or three releases a retrospective reads the threads, pull requests and CI runs,
  groups the problems and proposes rule changes. I pick which ones become rules.

## What this gives

- Agents work for hours without me acting as a courier between them and the machines.
- A wrong change is caught by a check, on DEV, or at a gate, and if it still reaches production,
  rollback to any tag is one tested button.
- The same rules carry over to a team: at work I introduced the same idea (shared knowledge,
  reusable procedures, tool integrations including MCP) so agents start from the same facts as
  engineers.
