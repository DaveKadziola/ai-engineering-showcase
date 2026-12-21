# Building with AI agents, the way production software is built

I am a mainframe engineer turned **AI automation and implementation engineer**. At work I modernize
enterprise systems (COBOL and DB2 to Java and PostgreSQL in the cloud) and bring AI agents into an
engineering team. Outside work I build and run my own products and home platform with AI agents,
using the same discipline a large company would: tests, DEV and production environments, release
gates, backups that are proved by restoring them, and a cost limit on every AI call.

This repository shows **how** that work is done: the workflow, the architecture and the results.

> **Why the code is not here.** The working repositories are private on purpose. They describe a
> real network, real hosts and a real deployment path, and publishing them would hand out a map for
> an attack. This repository is written for presentation: everything in it is generic, with no
> addresses, host names, network numbers, versions, secret names or employer data.

## What is inside

| | | |
| --- | --- | --- |
| 1 | [How I work with AI agents](docs/01-ai-agent-workflow.md) | Rules agents read first, DEV vs production, self-hosted CI, release gates, consents, AI cost control |
| 2 | [Home platform architecture](docs/02-home-platform.md) and the [interactive map](map/index.html) | Infrastructure as code on two hypervisors, network segmentation, backups with a monthly restore proof |
| 3 | [Case study: a voice assistant and an MCP server in a real app](docs/03-grocery-case-study.md) | About a third of a cent per assistant turn, measured on every release |
| 4 | [Distill: long videos and articles into notes with citations](docs/04-distill.md) | A second AI product: knowledge base, fact-checks, MCP server, cost register |
| 5 | [Enterprise modernization, generalised](docs/05-enterprise-modernization.md) | Migration automation and AI-assisted change validation, without employer details |

[![How a change travels from an AI agent's branch to production](diagrams/agent-workflow.png)](docs/01-ai-agent-workflow.md)

## The habit behind all of it

The same pattern shows up at work and in my own projects:

- **A result can be checked.** Tests, measured release gates and restore proofs instead of "it
  should work".
- **Interrupted work can be resumed without loss.** Resumable migration runs, rollback to any
  release, no deployment that can lose data for good.
- **AI says "I don't know" and leaves the decision to a person.** An AI check that lacks evidence
  answers "inconclusive"; destructive actions wait for a human yes.

## Some numbers (from the private repositories)

- Home platform: **143 tagged releases** since July 2025, each tagged only after its post-deploy tests
  passed on production; 18 GitHub Actions workflows on self-hosted runners.
- Grocery: **$0.00355 per assistant turn** and **18/18** test commands right at the release gate
  (synthetic speech), 24 tools shared by the in-app assistant and the MCP server.
- Distill: **64 tagged releases** in under two months, UI in Polish, English and German.
- At work: starting a full migration run went from **1-3 days of manual, step-by-step work to about
  5 minutes**; the rest runs on its own.

Most of the code in my projects is written by AI agents under my direction. My part is the
architecture, the rules the agents work by, the integration and getting it safely to production.

## Viewing the interactive map

Open [`map/index.html`](map/index.html) in a browser (download the repository, or use GitHub Pages
once it is enabled for this repository). It needs no server and loads nothing from the internet.

## Contact

[LinkedIn](https://www.linkedin.com/in/dawidkadziola). A live demo of the voice assistant and the
MCP connector is available on request.
