# Mainframe modernization

For 5+ years I have worked on large mainframe business systems in the automotive industry: first as
a COBOL/DB2 developer on z/OS, with DevOps work (CI/CD, Terraform, Ansible, Docker) since my first
project. Since 2025 I have worked on modernization: moving COBOL applications to Java, DB2 and IDMS
data to PostgreSQL and batch jobs to shell scripts, running in AWS or Azure depending on the client.

I cover a migration from COBOL analysis through conversion to user acceptance testing (UAT): I lead
the COBOL and COBOL/IDMS to Java conversion, the migration automation and DevOps, contribute to the
target architecture together with the solution architect, and since mid-2026 lead AI enablement for
the team. Hands-on with Astadia conversion tools; AWS Blu Age Modernize Black Belt (Level 3) certified.

This page describes that work in general terms. It names no client or system and shows no internal
code or data; the figure below is approved for publication.

![Migration automation and AI-assisted change validation](modernization.png)

## Migration automation and DevOps

- **One end-to-end pipeline instead of many manual steps**: version preparation, COBOL to Java
  conversion, DB2 to PostgreSQL data migration, JCL to shell conversion, tests and reports run as one
  parameterised Jenkins process in Docker containers, with Python, Bash and PowerShell tooling around it.
- **Preparing each migration iteration went from 1-3 days of manual, error-prone work to about
  5 minutes**; conversion, data migration, tests and reports then run unattended.
- **Resumable runs**: an interrupted conversion continues from its checkpoints and skips the work
  that already succeeded.
- **Repeatable fixes**: recurring post-conversion fixes became tested, repeatable patches instead of
  someone's memory.
- **Delivery under pressure**: during a delivery escalation, this automation let the team step in
  and deliver on time.
- **Advice**: migration strategy and post-conversion code structure for client stakeholders, in
  English; AWS and Azure target environments with the solution architect.

## AI agents in a migration team

The full description, with a diagram, is in [AI agents at work](../ai-at-work/README.md). In short:

- **A multi-agent setup on approved tools**: separate roles that plan, execute and check work,
  reusable skills, shared project knowledge and MCP integrations with the team's code, issue
  tracking, documentation and CI/CD tools, so agents start from the same facts as engineers.
- **Used daily by nearly the whole team**, from migration runs and testing to bug fixing and ticket
  analysis; I trained colleagues and remain the go-to person.
- **AI-assisted change validation**: the analysis checks whether a fix actually addresses the
  reported issue, and answers "inconclusive" instead of guessing when the evidence is missing. A
  passing test is not the same as proof that a defect is fixed.
- **Measured, not trusted**: repeatable evaluations of AI answers, including negative cases.
- **Shared beyond the team**: an internal cross-team workshop on moving from individual AI use to
  repeatable team workflows.

## The common thread with my own projects

The habits are the same as in [my agent workflow](../ai-workflow/README.md) and
[home platform](../homelab/README.md): a result that can be checked, work that can be resumed without
loss, and AI that says "I don't know" and leaves the decision to a person.
