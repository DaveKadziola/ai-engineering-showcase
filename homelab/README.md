# Home platform architecture

My home runs on a small production platform managed entirely as code. It hosts the services my
household uses every day and my own AI products. I treat it as a training ground for the practices
I bring to enterprise work: environments, releases, access control, backups and recovery.

**[Open the interactive map](https://davekadziola.github.io/ai-engineering-showcase/homelab/map/)**
(GitHub Pages; offline: open `map/index.html` from a download). Pick a flow at the top to see a
release or a backup light up, click a box to see its arrows, and press **?** to read what it does
and why it is built that way.

[![Networks: one way in through the VPN, one outbound tunnel, a firewall rule between every two segments](assets/network.png)](https://davekadziola.github.io/ai-engineering-showcase/homelab/map/)

The private repository describes a real network, so this folder is a sanitized copy. No addresses,
network numbers, host names, ports, infrastructure versions, hardware models or secret names.

| Here | What it is |
| --- | --- |
| [`map/`](https://davekadziola.github.io/ai-engineering-showcase/homelab/map/) | Interactive map: every box and arrow of the real architecture (more than a hundred of each), with generic names |
| [`repo/structure.md`](repo/structure.md) | How the private repository is organised, folder by folder |
| [`repo/workflows/`](repo/workflows/README.md) | All 20 workflows in outline: triggers, order, environments, gates |
| [`repo/samples/`](repo/samples) | Two small scripts from the pipeline: the plan risk classifier and the rollback check |

## Building blocks

- **Two Proxmox hypervisors** with encrypted disks unlocked at boot by the board's TPM, plus a
  small machine for home automation.
- **Terraform** creates the virtual machines and containers. Its state lives in a self-hosted
  PostgreSQL that is backed up like any other database.
- **Ansible and Docker Compose** configure the guests and deploy the apps, with the same playbooks
  for DEV and production.
- **GitHub Actions on self-hosted runners only**: one for DEV, a read-only one for production plans,
  one that applies and deploys production.
- **A firewall router** with segmented networks (servers, apps, the Grocery app, IoT, guests, DEV),
  DNS filtering, a VPN as the only inbound port and intrusion detection, plus a storage-only network
  that is not routed at all.
- **Single sign-on with a second factor** in front of the internal apps. A few apps whose phone and
  TV clients cannot use it keep their own login and stay on the home network and the VPN.
- **No app is open to the internet.** People use everything from home or over the VPN. One outbound
  tunnel exists for the AI assistant connector of the Grocery app, limited to its MCP and OAuth paths.

![What runs where: two hypervisors and a small box for the smart home](assets/machines.png)

![One login: a proxy and one login service with a password and a passkey in front of the apps](assets/login.png)

## The pipeline

[![From a feature branch to a tested production release](assets/pipeline.png)](repo/workflows/README.md)

- **A pull request merges only when validation and the DEV plan are green.** The agent that owns it
  merges it, one at a time and never during a DEV run. DEV is applied, deployed and tested right after.
- **A release needs proof from DEV**: the release pull request cannot merge without a green DEV
  deployment of the same commit.
- **Every production plan is classified.** A delete, a replacement or any change to a virtual
  machine is risky, and so is every resource type the script does not know. A risky plan stops at a
  gate, and what is applied must have the same digest as what was judged.
- **Production deployments never overlap.** App deployments, infrastructure applies, approved step
  lists and the restore proof share one queue. Only the knowledge site, a read-only copy of the
  notes, is published outside it.
- **A tag means "tested on production"**, not "merged".

## DEV is a real rehearsal

DEV runs the same code on its own network with no route to production: a nested hypervisor, an apps
VM, a twin of the Grocery app and a twin of the smart-home hub. AI agents deploy and test there
freely; production changes only through the release flow described in
[How I work with AI agents](../ai-workflow/README.md).

## The rule behind every design choice: no deployment may lose data for good

- **Nightly backups** of every database, the configuration and the Terraform state, with an
  encrypted offsite copy.
- **A monthly restore proof**: CI loads the newest dump of every production database into a
  throwaway database, compares it table by table with the dump and drops it. A backup counts only
  after it has been restored.
- **Rollback to a release tag**, with a check that stops it when infrastructure or an app's data
  format changed since that tag. Databases are never rolled back.
- **A weekly drift check** compares production with the code, so a manual change made outside the
  repository is found within days.

![Nightly backups to the NAS and offsite, a morning age check and a monthly restore proof](assets/backup.png)

After a total loss the platform is rebuilt in a fixed order, from what survives outside the house:

![From bare hardware to a working platform in nine steps](assets/rebuild.png)

## Operations

- Uptime checks for every service and backup stream, host metrics and push alerts to the phone.
- **AI log reports**: a model reads redacted logs, disk and security state on a schedule and writes
  a short summary; only zero-retention models are used.
- **Production writes outside a release** are written as a step list with a PASS/FAIL check per
  step and run by a small runner only after I approve the exact list on my phone. Agents never hold
  standing write access to the hypervisors.
- **An hourly mirror** of every repository on home hardware, so the code survives the loss of the
  hosting account.

![Who watches what: every alert goes to the phone, mail is the way out](assets/alerts.png)

![A write on production outside a release: one step list, one consent, an undo for each write](assets/write.png)

## How this copy is made

`map/` and `repo/` are generated by a script in the private repository, never edited here.

- **Allowed by name.** Every box, arrow, workflow, job and folder needs its own rule with a public
  text. A new element without a rule stops the export.
- **Blocked by content.** The finished copy is searched for addresses, network numbers, ports, hosts,
  domains, secret names, accounts, versions and app names. One hit and nothing is written. Most of
  that list is read from the repository itself, so a new service is blocked from the day it is added.
- **Tested in CI.** The script's self-test runs on every pull request of the private repository,
  so a rule that no longer matches is found before the next export.

## In numbers

- 150+ releases since October 2026. The first three were tagged by hand; every later one was tagged
  by CI, only after its post-deploy tests passed on production (the first version of the
  platform dates from July 2025).
- 20 GitHub Actions workflows, including separate infrastructure plan and apply for DEV and
  production, drift detection and the monthly restore proof.

Diagram sources: `pipeline.png` and `backup.png` from [`src/`](src/); the other diagrams are drawn in the private repository from generic texts checked by the same export rules. Pictures for posts: [`media/`](media/captions.md).
