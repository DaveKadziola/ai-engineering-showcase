# 2. Home platform architecture

My home runs on a small production platform managed entirely as code. It hosts the services my
household uses every day and my own AI products. I treat it as a training ground for the practices
I bring to enterprise work: environments, releases, access control, backups and recovery.

**[Open the interactive map](https://davekadziola.github.io/ai-engineering-showcase/homelab/map/)**
(GitHub Pages; offline: open `map/index.html` from a download): click any box to see what it does,
why it is built that way and what it connects to; the coloured chips hide or show kinds of flow.

[![Map of the home platform](platform-map.png)](https://davekadziola.github.io/ai-engineering-showcase/homelab/map/)

The map is deliberately generic: no addresses, host names, network numbers, infrastructure versions or secret names.

## Building blocks

- **Two Proxmox hypervisors** with encrypted disks unlocked at boot by the board's TPM, plus a
  small machine for home automation.
- **Terraform** creates the virtual machines and containers. Its state lives in a self-hosted
  PostgreSQL that is backed up like any other database.
- **Ansible and Docker Compose** configure the guests and deploy the apps, with the same playbooks
  for DEV and production.
- **GitHub Actions on self-hosted runners only**: one for DEV, a read-only one for production plans,
  one that applies and deploys production.
- **A firewall router** with segmented networks (servers, apps, public apps, IoT, guests, DEV),
  DNS filtering, a VPN as the only inbound port and intrusion detection, plus a storage-only network
  that is not routed at all.
- **Single sign-on with a second factor** in front of every internal app.
- **The one public app** is reached through an outbound tunnel to a CDN, from its own VM on its own
  network. The home connection publishes no web port.

## DEV is a real rehearsal

DEV runs the same code on its own network with no route to production: a nested hypervisor, an apps
VM, a twin of the public app and a twin of the smart-home hub. AI agents deploy and test there
freely; production changes only through the release flow described in
[How I work with AI agents](../ai-workflow/README.md).

## The rule behind every design choice: no deployment may lose data for good

- **Nightly backups** of every database, the configuration and the Terraform state, with an
  encrypted offsite copy.
- **A monthly restore proof**: CI loads the newest dump of every production database into a
  throwaway database, compares it table by table with the dump and drops it. A backup counts only
  after it has been restored.
- **Rollback to any release tag**, with a check that stops it when infrastructure or an app's data
  format changed since that tag. Databases are never rolled back.
- **A weekly drift check** compares production with the code, so a manual change made outside the
  repository is found within days.

## Operations

- Uptime checks for every service and backup stream, host metrics and push alerts to the phone.
- **AI log reports**: a model reads redacted logs, disk and security state on a schedule and writes
  a short summary; only zero-retention models are used.
- **Production writes outside a release** are written as a step list with a PASS/FAIL check per
  step and run by a small runner only after I approve the exact list on my phone. Agents never hold
  standing write access to the hypervisors.
- **An hourly mirror** of every repository on home hardware, so the code survives the loss of the
  hosting account.

## In numbers

- 140+ releases since October 2026, each tagged by CI only after its post-deploy tests passed on
  production (the platform itself has run since July 2025).
- 18 GitHub Actions workflows, including separate infrastructure plan and apply for DEV and
  production, drift detection and the monthly restore proof.
