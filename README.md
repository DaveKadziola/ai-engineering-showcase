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
> addresses, host names, network numbers, infrastructure versions, secret names or employer data.

## What is inside

Each project has its own folder with a README, diagrams and screenshots.

| Folder | What it shows |
| --- | --- |
| [`ai-workflow/`](ai-workflow/README.md) | How I work with AI agents: rules agents read first, DEV vs production, self-hosted CI, release gates, consents, AI cost control |
| [`homelab/`](homelab/README.md) | Home platform architecture and an interactive map: infrastructure as code, network segmentation, backups with a monthly restore proof |
| [`grocery/`](grocery/README.md) | Case study: a voice assistant and an MCP server in a real app, about a third of a cent per assistant turn, measured on every release |
| [`distill/`](distill/README.md) | Long videos and articles into notes with citations: knowledge base, fact-checks, MCP server, cost register |
| [`modernization/`](modernization/README.md) | Enterprise modernization, generalised: migration automation and AI-assisted change validation, without employer details |

[![How a change travels from an AI agent's branch to production](ai-workflow/agent-workflow.png)](ai-workflow/README.md)

## The habit behind all of it

The same pattern shows up at work and in my own projects:

- **A result can be checked.** Tests, measured release gates and restore proofs instead of "it
  should work".
- **Interrupted work can be resumed without loss.** Resumable migration runs, rollback to any
  release, no deployment that can lose data for good.
- **AI says "I don't know" and leaves the decision to a person.** An AI check that lacks evidence
  answers "inconclusive"; destructive actions wait for a human yes.

## Some numbers (from the private repositories)

- Home platform: **140+ releases** since October 2026, each tagged by CI only after its post-deploy
  tests passed on production (the platform has run since July 2025); 18 GitHub Actions workflows on
  self-hosted runners.
- Grocery: **$0.0036 per assistant turn** and **18 of 18** spoken commands handled correctly in the
  release gate (synthetic speech); the assistant and the MCP server run on one shared action core.
- Distill: **64 tagged releases** in under two months, UI in Polish, English and German.
- At work: starting a full migration run went from **1-3 days of manual, step-by-step work to about
  5 minutes**; the rest runs on its own.

Most of the code in my projects is written by AI agents under my direction. My part is the
architecture, the rules the agents work by, the integration and getting it safely to production.

## Viewing the interactive map

Online: [davekadziola.github.io/ai-engineering-showcase/homelab/map](https://davekadziola.github.io/ai-engineering-showcase/homelab/map/)
(GitHub Pages). Offline: download the repository and open `homelab/map/index.html` in a browser; it
needs no server and loads nothing from the internet.

## Contact

[LinkedIn](https://www.linkedin.com/in/dawidkadziola). A live demo of the voice assistant and the
MCP connector is available on request.

## Diagram sources

Diagrams are rendered from the Mermaid sources in each folder's `src/` with
[mermaid-cli](https://github.com/mermaid-js/mermaid-cli), for example:

```sh
npx -p @mermaid-js/mermaid-cli mmdc -c mermaid-config.json -i grocery/src/grocery-turn.mmd -o grocery/assets/grocery-turn.png -s 2 -b white
```
