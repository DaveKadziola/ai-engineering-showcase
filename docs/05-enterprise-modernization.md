# 5. Enterprise modernization, generalised

For more than five years I have worked on large mainframe business systems in the automotive
industry: COBOL, DB2, JCL and z/OS, then Java and DevOps. Since 2025 I have worked on modernization:
moving COBOL applications to Java, DB2 data to PostgreSQL and batch jobs to scripts. The migrated applications run in AWS or Azure, depending on the client.
Since mid-2026 I have also been bringing AI agents into the engineering team.

This page describes that work in general terms only. It names no employer, client or system, and it
shows no internal code, data or figures beyond the one below.

![Migration automation and AI-assisted change validation](../diagrams/modernization.png)

## Migration automation

- **One parameterised process instead of many manual steps**: preparing the source version, code
  conversion, data migration, batch job conversion, tests and a report.
- **Starting a full migration run went from 1-3 days of manual, step-by-step work to about
  5 minutes**; the rest runs on its own.
- **Resumable runs**: an interrupted conversion continues from its checkpoints without repeating
  the work that already succeeded.
- Tooling: commercial conversion tools for COBOL and DB2, Jenkins, Docker and Python.

## AI agents in an engineering team

- **A shared agent workspace**: team knowledge, specialised roles, reusable procedures and tool
  integrations (including MCP), so agents start from the same facts as engineers.
- **AI-assisted change validation**: the analysis checks whether a fix actually addresses the
  reported issue, and answers "inconclusive" instead of guessing when the evidence is missing. A
  passing test is not the same as proof that a defect is fixed.
- **Measured, not trusted**: AI answers are evaluated against control cases.
- **Enablement**: rolling it out, training colleagues, and speaking at an internal cross-team
  workshop on moving from individual AI use to repeatable team workflows.

## The common thread with my own projects

The habits are the same as in [my agent workflow](01-ai-agent-workflow.md) and
[home platform](02-home-platform.md): a result that can be checked, work that can be resumed without
loss, and AI that says "I don't know" and leaves the decision to a person.
