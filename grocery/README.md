# 3. Case study: a voice assistant and an MCP server in a real app

**Grocery** is a shared shopping and to-do list app (web, installable PWA and native Android) in
daily use on my self-hosted production. In about seven weeks I rebuilt it and added an AI layer:
you hold a button, say "add milk, tick off the eggs and remind me tomorrow at ten about bread", and
it happens. The same actions are open to Claude and other AI clients over MCP.

| $0.0036 | 18 / 18 | 3.2 s | 45 / 45 |
| --- | --- | --- | --- |
| measured AI cost per assistant turn | spoken commands with the right tools and arguments | mean model latency per turn | items found in dictated lists (Polish, English, German), none made up |

Figures from the automated release gate of version 2.14.1 (5 December 2026), on synthetic speech.
Synthetic speech is kinder than a kitchen or a shop aisle, so accuracy on real speech will be lower.

## One spoken command, one model call, and the server stays in charge

![One assistant turn](assets/grocery-turn.png)

The model plans; it never acts. Everything it proposes passes through the same permission-checked
action layer a human click uses, and the reply is written by the server from what actually ran.

## Guardrails that come from the design, not from the prompt

- **Refs instead of ids.** The model never sees a database id; refs are rebuilt every turn, so a
  made-up or stale number cannot hit a real record.
- **Server-written replies.** The assistant cannot say "done" for something that failed.
- **Destructive actions wait for a yes**, behind a signed token; the MCP tools carry the
  destructive hint, so clients ask too.
- **Undo for a whole turn** in one tap. If another member changed an item in the meantime, that
  step is skipped and said so, never overwritten.
- **The assistant is the user**: viewers get no assistant; editors can do what they could do by hand.
- **Nothing is stored**: not the recording, the transcript nor the history. The usage log keeps
  numbers only (model, tokens, seconds, cost, latency, outcome).
- **Hard spending limits**: daily limits per user, a monthly budget for the whole instance, and a cap
  on cloud speech.

## Measured on every release

A trial script runs fixed spoken cases through the real model with the app's own parser and scores
the result. Its full run is a required check on every release, so a model update or provider change
that breaks the assistant cannot ship unnoticed. A short version runs after every deploy and daily.

- Assistant, 18 Polish commands: 18 of 18 right, mean latency 3.2 s, $0.0036 per turn.
- Voice list entry, 15 cases in Polish, English and German: 45 of 45 items found, none made up.

## MCP: the same actions for Claude and scripts

Because the assistant runs on a shared action core, the MCP server was a thin layer, not a second
implementation (24 MCP tools at version 2.14.1): a stateless Streamable HTTP server with OAuth 2.1 built into the app (it works as a
claude.ai custom connector and in Claude Code), personal API tokens limited by scope, board and
expiry, and undo over MCP.

## What running AI in production actually involved

- **Models get retired.** The original model was retired by the router; because the model is one
  setting and the gate measures any candidate, the switch was a one-line change backed by numbers.
- **Provider policy can look like a bug.** One evening every recording failed; logging the router's
  status showed a data-policy setting, not the code. The log line now catches it in seconds.
- **Structure fixes more than prompts.** A missing category made the model refuse the whole call;
  the fix was a server-side fallback category, one prompt rule and a new test case in the gate.

## Scale

2,500+ automated tests with browser end-to-end runs; Python, JavaScript and Kotlin; UI and voice in
Polish, English and German. Built by directing AI coding agents through written specs, task-by-task
review and CI gates, with every release decision made by me.
