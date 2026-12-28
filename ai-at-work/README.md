# AI agents at work: a mainframe migration team

How I brought AI agents into the daily work of an engineering team of about seven people that migrates
COBOL systems to Java and the cloud. [How I work with AI agents](../ai-workflow/README.md) describes
my own projects; this page is about work, where the tools are approved by the company and the client
and other people have to rely on the result.

It is written in general terms: no client, no system, no internal code or data.

![AI agents in a mainframe migration team, from a ticket to a checked fix](ai-at-work.png)

## The problem

Similar tickets kept needing the same context, rebuilt by hand each time. Someone who knew the project
knew where to look and how to check a result; someone new had to ask. I wanted knowledge that was
checked once to be available to the whole team, and to the AI tools the team uses.

## What I built, and the skill behind it

| Skill | What I did with it |
| --- | --- |
| **Multi-agent orchestration** | Designed how a coordinator splits a task between specialist agents in GitHub Copilot, passes the findings on and asks for an independent review |
| **Agent workflow design** | Separated the goal, the facts, the change and the review, so a reviewer can see which assumptions were made at the start |
| **Context engineering** | Defined which facts, documents and results a task needs and when an agent should fetch them, and kept tool output short |
| **Knowledge engineering** | Organised the team's knowledge in Git, with facts kept apart from instructions and procedures |
| **Reusable skills** | Turned repeated procedures into skills that any teammate or agent can run the same way |
| **MCP and tool integration** | Connected agents to Jira, Confluence, Bitbucket and Jenkins, so nobody copies tickets and logs into a chat |
| **AI in CI/CD** | Added an analysis step to the test pipeline that reports whether a fix addresses the reported issue |
| **Guardrails** | A check that the quoted evidence exists in the source and concerns this ticket; without it the answer becomes "inconclusive" |
| **LLM evals and regression tests** | Known cases with expected answers, rerun after a change of model, prompt or tool |
| **Human in the loop** | A person approves the plan and accepts the result; in the pipeline the AI report only advises |
| **Model selection** | Criteria for matching a model to the type and difficulty of a task |
| **Enablement** | Trained colleagues, support them day to day, and presented the approach at an internal cross-team AI workshop |

## Two setups, on purpose

- **In the IDE, several agents.** The work is open-ended: compare the COBOL and Java behaviour, find
  the cause, prepare a fix and tests. A coordinator with specialists fits, and an engineer is there to
  approve the plan.
- **In the pipeline, one agent with one question.** The steps are known, so Jenkins runs them and a
  single agent answers only this: is the reported issue fixed?

If the steps are known in advance, a plain pipeline is the better tool. Agents earn their place when
the next step depends on what the last check showed. The migration itself runs
[without AI](../modernization/README.md).

## Why "inconclusive" is a valid answer

A passing test is not proof that the reported defect is gone: the test may not touch it at all. So two
things are checked separately: that the evidence is really in the source material, and that it concerns
this ticket. A test that did not run is also different from a test that ran and proved nothing.

The evals include cases the agent must **not** confirm. They catch a drop in quality after a change;
they do not measure how accurate the model is on new tickets.

## What changed for the team

- Ticket analysis went from **days to hours**, with several tickets in parallel. In one case a
  colleague analysed 20 tickets in a day. That is analysis, not 20 finished fixes, and one observation,
  not an average.
- Nearly the whole team uses the setup daily.
- What an agent finds missing in the documentation goes back into it after a person checks it.

## What I would tell another team

Start with one task. Collect the knowledge it needs and agree how you will recognise a correct result.
Only then choose the tool.
