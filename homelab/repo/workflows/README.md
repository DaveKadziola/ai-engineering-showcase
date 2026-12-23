# Workflows in outline

One file per workflow of the private repository. Triggers, order of jobs, runners, environments and
concurrency are read from the real files; the steps are described in words. These are not runnable
workflows.

| Outline | Starts | What it is for |
| --- | --- | --- |
| [`validate`](validate.yml) | push to integration; pull request to integration, main, release/** | Cheap checks on every pull request. Required for the merge. |
| [`infra-plan-dev`](infra-plan-dev.yml) | pull request to integration, release/**; on request | Shows what a pull request would change on DEV. Required for the merge; skipped when no infrastructure changed. |
| [`attribution-check`](attribution-check.yml) | pull request to integration | Keeps links to private agent sessions out of pull requests. |
| [`infra-apply-dev`](infra-apply-dev.yml) | push to integration; on request | Runs after every merge into the integration branch. |
| [`apps-deploy-dev`](apps-deploy-dev.yml) | after Infrastructure apply, DEV; on request | Deploys what changed with the production playbooks and records the result on the commit. A release needs that status. |
| [`tests-dev`](tests-dev.yml) | push to integration; on request | Runs the suites when only the tests changed. |
| [`infra-plan-production`](infra-plan-production.yml) | pull request to main | Read-only plan of both hypervisors on the release pull request. |
| [`infra-apply-production`](infra-apply-production.yml) | on request | Started by hand after the release merge. A risky plan stops at the gate, and only the gated plan can be applied. |
| [`apps-deploy-production`](apps-deploy-production.yml) | after Infrastructure apply, production; on request | Deploys what changed since the last tag, tests production and tags what was deployed. With an older tag as input it is the rollback. |
| [`restore-proof`](restore-proof.yml) | weekly trigger, runs on the first Saturday of the month; on request | Once a month proves that the backups can be restored. |
| [`drift-check`](drift-check.yml) | weekly; on request | Finds changes made outside the repository. |
| [`shared-rules-check`](shared-rules-check.yml) | weekly; on request | Keeps the agent rules small enough to be read in full. |
| [`knowledge-site`](knowledge-site.yml) | push to integration; pull request; on request | Builds a searchable reader of all project notes and publishes it inside the network. |
| [`ai-report`](ai-report.yml) | on request | A model summarises redacted logs and system state for the owner. |
| [`production-read`](production-read.yml) | on request | Lets agents read production state without a login. |
| [`production-steps`](production-steps.yml) | on request | Runs a reviewed list of writes after one approval of its exact text. |
| [`monitoring-sync`](monitoring-sync.yml) | on request | Uptime monitors come from a file in the repository. |
| [`alert-channels`](alert-channels.yml) | on request | Switches alerts between push and mail. |
| [`dev-operations`](dev-operations.yml) | on request | Everyday operations on DEV for people and agents. A dry run by default. |
| [`lab-machines`](lab-machines.yml) | on request | Creates and removes throwaway test machines. |
