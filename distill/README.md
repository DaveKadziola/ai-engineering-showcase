# Distill: long videos and articles into notes with citations

**Distill** turns a link to a video, a post or an article into structured notes, and keeps everything
in a searchable knowledge base that answers with citations. I use it daily, for example to turn
recordings of several hours into minute-by-minute notes, or a series of long recordings into one
compendium.

<p align="center">
  <img src="assets/collection-desktop.png" alt="The collection: videos and articles with filters and topics" width="560">
  &nbsp;
  <img src="assets/note-phone.png" alt="A video summary on a phone" width="200">
</p>

<p align="center">
  <img src="assets/ask-desktop.png" alt="Ask: an answer from the collection, with numbered citations" width="560">
</p>

<details>
<summary>More screenshots: the topic and meaning maps, a compendium, a fact check, the inbox, costs, AI models</summary>
<p align="center">
  <img src="assets/topic-map-desktop.png" alt="The topic map" width="560">
  <img src="assets/meaning-map-desktop.png" alt="The meaning map: items placed by similar content" width="560">
  <img src="assets/compendium-desktop.png" alt="A compendium on Earth and climate, every sentence cited" width="560">
  <img src="assets/factcheck-desktop.png" alt="A fact check: 8 confirmed claims, 0 contradicted" width="560">
  <img src="assets/inbox-desktop.png" alt="Inbox: a screenshot read with OCR, waiting for approval" width="560">
  <img src="assets/costs-desktop.png" alt="Workspace statistics: spend by feature, task and model" width="560">
  <img src="assets/models-desktop.png" alt="The model of each AI task, with a backup model" width="560">
  <img src="assets/add-desktop.png" alt="Add: paste a link, the cost shown before it runs" width="560">
  <img src="assets/ask-phone.png" alt="Ask on a phone" width="200">
  <img src="assets/compendium-phone.png" alt="A compendium on a phone" width="200">
  <img src="assets/factcheck-phone.png" alt="A fact check on a phone" width="200">
</p>
</details>

Screenshots from a demo workspace with a fictional account. Sample content: NASA videos (public domain in
the US) and Wikipedia articles (CC BY-SA 4.0); the summaries, answers, fact checks and costs are real.
Pictures for posts: [`media/`](media/captions.md).

## What it does

- **Notes from many sources**: YouTube and 21 other supported services: video sites, posts and web articles.
  A worker follows chosen channels and lists new videos; nothing is processed until it is approved.
- **Collection**: every video, note and inbox item with filters, a topic map and a meaning map, and
  search by title or by meaning.
- **Ask**: questions to the knowledge base, answered with citations to the source, and fact-checks
  for any link.
- **Inbox with OCR** for screenshots and photos.
- **MCP server and a Claude Code plugin**, so AI chat clients can search and use the knowledge base.
- **Export** to a personal notes app; UI in Polish, English and German; an Android app.

## Deterministic where it can be, AI only where it must be

![From a long recording to notes you can check](assets/distill-pipeline.png)

Scripts do the repeatable work: download, audio extraction, keyframes, OCR and transcript chunking
on a fixed clock. The model only reads the transcript, the OCR text and the keyframes and returns
JSON, at temperature 0 with a fixed seed. The JSON is validated against a schema plus language,
timestamps, coverage, chunk references and quotes from the transcript before anything is rendered.
Every stage records a fingerprint and skips itself when its inputs did not change.

## AI cost as a product feature

- **Every paid call is costed and recorded**, per feature and per item, and shown to admins.
- **Daily ceilings** per workspace and for the whole application pause new paid work once they are
  reached: the worker takes only free jobs and the web app refuses paid actions.
- **Model choice is a setting**: admins switch the model of each task, compare models on the same
  item and test prompt drafts on fixed cases before approving them. A prompt optimiser proposes
  rewrites scored by a judge model, under a cost cap, and only a person approves a change.
- **Zero-retention providers** for model calls and embeddings.

## How it is built and shipped

Python, Flask, SQLAlchemy, PostgreSQL with pgvector, Kotlin for Android. The same agent workflow,
CI gates and release process as my other projects ([How I work with AI agents](../ai-workflow/README.md)):
69 tagged releases between October and December 2026 (1.0.0 to 5.0.1), release notes in three languages, and a
deployment on my [home platform](../homelab/README.md) next to a one-line installer for other users.

## Why it matters beyond my own use

The building blocks are the ones a business needs to put AI to work on its own documents: ingest
from many sources, answers with citations instead of confident guesses, fact-checking, cost limits
per customer, and a choice of model that is a setting rather than a rewrite.
