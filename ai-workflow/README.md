# How I work with AI agents

AI coding agents write most of the code in my projects. They are fast, tireless and sometimes
confidently wrong, so the question is not "can an agent write this?" but "how do I make sure that
what reaches production is right, and that a mistake is cheap?". My answer is the same toolkit a
large engineering organisation uses, sized for one person.

![How a change travels from an AI agent's branch to production](agent-workflow.png)

## One knowledge base for every project

All my projects share one knowledge-base repository, mounted into each project as a Git submodule,
so every agent session starts from the same rules and facts. It is layered, and every rule has
exactly one owner:

| Layer | Holds |
| --- | --- |
| **Base rules** | How an agent works: verification before any claim ("show the command and its output, or say you do not know"), editing discipline, Git rules, boundaries it never crosses without asking |
| **Roles** | Reviewer, test writer, troubleshooter, refactorer, researcher, documentation writer, retrospective: each with goal, input, steps, output format and limits |
| **Process** | The working agreement between me and agent threads: consents, releases, production reads and writes, review, thread hand-over, model choice, cost |
| **Conventions** | CI, Git and pull requests, Python, translations, AI providers, data classes |
| **Skills** | Step-by-step procedures with working commands, one task each: release, production step list, production read, adding a secret, documentation refresh, architecture poster, retrospective, memory hygiene and more (12 shared, plus project-only ones) |
| **Decisions and lessons** | A decision log and the lessons from every retrospective, turned into rules |
| **Project layer** | Only what is a project's own: stack, environments, commands, its own `knowledge/` |

Rules live in files with history and review, not in a chat tool's memory; memory holds only
"what is open now". Everything is plain Markdown, so any agent tool can read it, and size limits
keep each file small enough to be loaded whole.

## Orchestration: a coordinator, parallel threads, independent checkers

![A coordinator agent, parallel threads and independent reviewers](orchestration.png)

- **A coordinator agent** talks to me, splits the work and starts one thread per task or per
  independent phase. Only free CI and DEV capacity limits how many run in parallel.
- **One owner per change.** Before opening a pull request a thread checks that no other thread owns
  the same change; threads that depend on each other message each other directly.
- **The author never approves its own work.** A plan is checked by a fresh reviewer agent that gets
  my original words, not the author's summary, and its approval, not mine, starts the
  implementation. Each task then goes implementer, spec-compliance reviewer, code-quality reviewer,
  in a loop until clean.
- **Review by risk.** Risky tasks (auth, sync, migrations, anything that can lose data) get a review
  after every task; mechanical ones are reviewed in a batch. A final reviewer checks the whole
  branch against what I originally asked for; on one project that final pass found 2-7 important
  issues every time.
- **Test like a user before production**: end-to-end on DEV, an emulator for mobile, screenshots in
  the pull request, so the review looks at behaviour, not only at the diff.
- **Delegation does not delegate responsibility**: the thread that hands work out still checks the
  evidence that comes back.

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
- A pull request is merged only after the required checks pass (lint, tests, infrastructure plan).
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
  engineers: [AI agents at work](../ai-at-work/README.md).
