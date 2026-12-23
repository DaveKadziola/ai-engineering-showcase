// Generated from the private repository by its showcase export; do not edit.
window.MAP_ENCYCLOPEDIA = {
 "ci-cd-private-repository-self": {
  "name": "1. CI/CD - private repository, self-hosted runners only",
  "sections": [
   [
    "What it does",
    "The whole path of a change, from a branch to production. The repository holds the infrastructure code; GitHub Actions validates, plans, deploys and tests it."
   ],
   [
    "Why it is built this way",
    "Every job runs on runners at home that connect outward, so the pipeline needs no inbound port and no cloud machine holds a deployment key."
   ]
  ],
  "docs": []
 },
 "main-hypervisor": {
  "name": "5. Main hypervisor",
  "sections": [
   [
    "What it does",
    "The large Proxmox host. It runs the production machines, the DEV zone and a lab, with CPU priority for production."
   ],
   [
    "Why it is built this way",
    "One strong machine carries both, and the DEV zone still has no route to production."
   ]
  ],
  "docs": []
 },
 "production-zone": {
  "name": "Production zone",
  "sections": [
   [
    "What it does",
    "Machines of the production environment."
   ]
  ],
  "docs": []
 },
 "vm-internal-applications": {
  "name": "VM: internal applications",
  "sections": [
   [
    "What it does",
    "Runs the internal self-hosted services - photos, documents, notes, music, dashboards - and my app Distill."
   ],
   [
    "Why it is built this way",
    "Self-hosted services instead of vendor clouds, run like a small production platform."
   ]
  ],
  "docs": []
 },
 "production-runner-deployments-to-production": {
  "name": "Production runner - deployments to production run one at a time",
  "sections": [
   [
    "What it does",
    "Applies infrastructure and deploys applications to production. They share one concurrency group; only the knowledge site is published outside it."
   ],
   [
    "Why it is built this way",
    "Two app or infrastructure deployments, or a deployment and a restore proof, can never overlap."
   ]
  ],
  "docs": []
 },
 "cloud-services": {
  "name": "8. Cloud services",
  "sections": [
   [
    "What it does",
    "Outside services that the platform calls."
   ]
  ],
  "docs": []
 },
 "storage-host": {
  "name": "6. Storage host",
  "sections": [
   [
    "What it does",
    "The second, low-power Proxmox host. It holds storage, the Git mirror, the Terraform state and the approval runner."
   ],
   [
    "Why it is built this way",
    "The copies and the state survive a failure of the main hypervisor."
   ]
  ],
  "docs": []
 },
 "internet-and-cloud": {
  "name": "2. Internet and cloud",
  "sections": [
   [
    "What it does",
    "Everything outside the house that the platform talks to."
   ]
  ],
  "docs": []
 },
 "dev-network-no-route-to": {
  "name": "DEV network - no route to production",
  "sections": [
   [
    "What it does",
    "The whole DEV environment with its own network, runner, state and secrets."
   ],
   [
    "Why it is built this way",
    "Agents get real freedom where it is safe, so the owner is not a bottleneck."
   ]
  ],
  "docs": []
 },
 "dev-runner": {
  "name": "DEV runner",
  "sections": [
   [
    "What it does",
    "Applies, deploys and tests DEV after every merge. It lives on the DEV network and has no route to production."
   ],
   [
    "Why it is built this way",
    "A mistake in a DEV job cannot reach production, because the network does not allow it."
   ]
  ],
  "docs": []
 },
 "other-runners-and-triggers": {
  "name": "Other runners and triggers",
  "sections": [
   [
    "What it does",
    "Application builds and the agent threads that start workflows."
   ],
   [
    "Why it is built this way",
    "Heavy builds do not compete with deployments."
   ]
  ],
  "docs": []
 },
 "github-branches-and-pull-requests": {
  "name": "GitHub: branches and pull requests",
  "sections": [
   [
    "What it does",
    "Two long-lived branches. The integration branch is DEV, the production branch is production. Both change only through pull requests."
   ],
   [
    "Why it is built this way",
    "Rulesets with no bypass give people and AI agents the same reviewed and tested path."
   ]
  ],
  "docs": []
 },
 "read-only-plan-runner-runs": {
  "name": "Read-only plan runner - runs pull request code",
  "sections": [
   [
    "What it does",
    "Runs validation and Terraform plans for pull requests with read-only credentials."
   ],
   [
    "Why it is built this way",
    "Code from a pull request never runs next to production write credentials."
   ]
  ],
  "docs": []
 },
 "vm-file-server": {
  "name": "VM: file server",
  "sections": [
   [
    "What it does",
    "File shares for the applications and the home, and the disk with every backup."
   ]
  ],
  "docs": []
 },
 "smart-home": {
  "name": "7. Smart home",
  "sections": [
   [
    "What it does",
    "A separate small machine, so lights and alerts work while the hypervisors restart."
   ]
  ],
  "docs": []
 },
 "firewall-router-gateway-of-every": {
  "name": "3. Firewall router - gateway of every network",
  "sections": [
   [
    "What it does",
    "One firewall router separates the networks for servers, applications, the Grocery app, storage, IoT, guests and DEV."
   ],
   [
    "Why it is built this way",
    "A compromised device reaches only what its network is allowed to."
   ]
  ],
  "docs": []
 },
 "home-network": {
  "name": "4. Home network",
  "sections": [
   [
    "What it does",
    "The wired and wireless side of the house."
   ]
  ],
  "docs": []
 },
 "vm-nested-hypervisor": {
  "name": "VM: nested hypervisor",
  "sections": [
   [
    "What it does",
    "A Proxmox inside Proxmox, encrypted like production, created from the same Terraform code."
   ],
   [
    "Why it is built this way",
    "Infrastructure changes are rehearsed on a real hypervisor, not only planned."
   ]
  ],
  "docs": []
 },
 "vm-grocery": {
  "name": "VM: Grocery",
  "sections": [
   [
    "What it does",
    "The Grocery app in its own machine on an isolated network."
   ],
   [
    "Why it is built this way",
    "The only app with a path from outside is fenced off from everything else."
   ]
  ],
  "docs": []
 },
 "container-ci-runners": {
  "name": "Container: CI runners",
  "sections": [
   [
    "What it does",
    "Holds both production runners under separate system users."
   ]
  ],
  "docs": []
 },
 "host-services": {
  "name": "Host services",
  "sections": [
   [
    "What it does",
    "What the hypervisor does itself - disk encryption, storage pools, machine dumps and update reports."
   ],
   [
    "Why it is built this way",
    "A stolen disk gives away no data, and DEV cannot fill the disk of production."
   ]
  ],
  "docs": []
 },
 "nightly-backup": {
  "name": "Nightly backup",
  "sections": [
   [
    "What it does",
    "Dumps every database and volume each night, copies them to the storage host and sends an encrypted copy to the cloud."
   ],
   [
    "Why it is built this way",
    "The rule behind every design choice - no deployment may lose data for good."
   ]
  ],
  "docs": []
 },
 "production-deploy": {
  "name": "Production deploy",
  "sections": [
   [
    "What it does",
    "Runs the same playbooks as DEV. A scope script compares the commit with the last tag and deploys only what changed."
   ],
   [
    "Why it is built this way",
    "A small release touches only its own part, and one lock keeps every other writer out."
   ]
  ],
  "docs": []
 },
 "vm-applications-dev": {
  "name": "VM: applications (DEV)",
  "sections": [
   [
    "What it does",
    "The DEV twin of the applications machine."
   ],
   [
    "Why it is built this way",
    "DEV is a faithful rehearsal of production, not a lookalike."
   ]
  ],
  "docs": []
 },
 "operator-laptop": {
  "name": "Operator laptop",
  "sections": [
   [
    "What it does",
    "The owner's laptop with a control panel for the platform and the break-glass keys."
   ],
   [
    "Why it is built this way",
    "Production stays reachable by a person even when CI is down."
   ]
  ],
  "docs": []
 },
 "cloud-storage-media": {
  "name": "Cloud storage, media",
  "sections": [
   [
    "What it does",
    "Offsite mirror of photos and other media."
   ]
  ],
  "docs": []
 },
 "host-services-2": {
  "name": "Host services",
  "sections": [
   [
    "What it does",
    "What the storage host does itself."
   ]
  ],
  "docs": []
 },
 "github": {
  "name": "GitHub",
  "sections": [
   [
    "What it does",
    "Hosts the repositories, the workflow definitions and the environment secrets."
   ],
   [
    "Why it is built this way",
    "Each environment exposes only its own secrets, so a DEV job cannot read a production one."
   ]
  ],
  "docs": []
 },
 "host-checks-storage-mounts-app": {
  "name": "Host checks - storage mounts, app health, weekly security audit; each one reports to monitoring",
  "sections": [
   [
    "What it does",
    "Small scheduled checks on the machine that report a heartbeat."
   ],
   [
    "Why it is built this way",
    "A check that stops running raises an alert by itself."
   ]
  ],
  "docs": []
 },
 "container-ai-agent-sandbox-dev": {
  "name": "Container: AI agent sandbox - DEV keys only, no production access",
  "sections": [
   [
    "What it does",
    "Where AI agent sessions run commands on the home side."
   ],
   [
    "Why it is built this way",
    "An agent's machine holds nothing that could change production."
   ]
  ],
  "docs": []
 },
 "production-runner": {
  "name": "Production runner",
  "sections": [
   [
    "What it does",
    "Applies and deploys production."
   ]
  ],
  "docs": []
 },
 "storage-mounts": {
  "name": "Storage mounts",
  "sections": [
   [
    "What it does",
    "Shares from the storage host."
   ]
  ],
  "docs": []
 },
 "container-git-mirror": {
  "name": "Container: Git mirror",
  "sections": [
   [
    "What it does",
    "A self-hosted Git server that pulls every repository each hour."
   ],
   [
    "Why it is built this way",
    "The code survives the loss of the hosting account."
   ]
  ],
  "docs": []
 },
 "phone-notifications": {
  "name": "Phone notifications",
  "sections": [
   [
    "What it does",
    "Where alerts and approval requests arrive."
   ]
  ],
  "docs": []
 },
 "restricted-automation-access": {
  "name": "Restricted automation access",
  "sections": [
   [
    "What it does",
    "Automation keys that can run one fixed command each."
   ],
   [
    "Why it is built this way",
    "A stolen automation key can read one thing and change nothing."
   ]
  ],
  "docs": []
 },
 "apps-with-their-own-login": {
  "name": "Apps with their own login only",
  "sections": [
   [
    "What it does",
    "Applications whose mobile or TV clients cannot follow a browser sign-on."
   ],
   [
    "Why it is built this way",
    "They stay on the home network and the VPN."
   ]
  ],
  "docs": []
 },
 "cloud-storage-encrypted": {
  "name": "Cloud storage, encrypted",
  "sections": [
   [
    "What it does",
    "The offsite copy, encrypted before it leaves the house."
   ],
   [
    "Why it is built this way",
    "Fire or theft at home must not take the last copy."
   ]
  ],
  "docs": []
 },
 "uptime-monitor": {
  "name": "Uptime monitor",
  "sections": [
   [
    "What it does",
    "Watches every service and every scheduled job from outside the hypervisors."
   ],
   [
    "Why it is built this way",
    "The monitor must not die together with what it monitors."
   ]
  ],
  "docs": []
 },
 "vm-dev-runner-no-administrator": {
  "name": "VM: DEV runner - no administrator rights",
  "sections": [
   [
    "What it does",
    "Runs every DEV workflow."
   ]
  ],
  "docs": []
 },
 "firewall-between-networks": {
  "name": "Firewall between networks",
  "sections": [
   [
    "What it does",
    "Rules between the networks, applied by scripts from the repository and checked after each change."
   ],
   [
    "Why it is built this way",
    "Default deny - every allowed path is written down."
   ]
  ],
  "docs": []
 },
 "vm-grocery-dev": {
  "name": "VM: Grocery (DEV)",
  "sections": [
   [
    "What it does",
    "The DEV twin of the Grocery app."
   ]
  ],
  "docs": []
 },
 "ai-agent-workspace": {
  "name": "AI agent workspace",
  "sections": [
   [
    "What it does",
    "The workspace where the owner assigns tasks to AI agent threads and takes the decisions."
   ]
  ],
  "docs": []
 },
 "smart-home-hub": {
  "name": "Smart-home hub",
  "sections": [
   [
    "What it does",
    "Home automation. It also starts the scheduled AI reports and the hourly knowledge site build."
   ]
  ],
  "docs": []
 },
 "mail-provider-fallback-for-alerts": {
  "name": "Mail provider - fallback for alerts, mail of the Grocery app",
  "sections": [
   [
    "What it does",
    "Used when a push notification fails."
   ]
  ],
  "docs": []
 },
 "llm-router-ai-reports-zero": {
  "name": "LLM router - AI reports, zero-retention models only",
  "sections": [
   [
    "What it does",
    "One router for all model calls with separate keys per environment."
   ],
   [
    "Why it is built this way",
    "Changing a model is a setting, and data-handling rules are enforced in one place."
   ]
  ],
  "docs": []
 },
 "container-local-ai-model": {
  "name": "Container: local AI model",
  "sections": [
   [
    "What it does",
    "Runs a local language model for one application."
   ]
  ],
  "docs": []
 },
 "container-approval-runner": {
  "name": "Container: approval runner",
  "sections": [
   [
    "What it does",
    "Runs steps on the hypervisors after the owner approves the exact list with a passkey."
   ],
   [
    "Why it is built this way",
    "Neither CI nor an agent holds a standing write key to the hypervisors."
   ]
  ],
  "docs": []
 },
 "cdn-and-dns-zone": {
  "name": "CDN and DNS zone",
  "sections": [
   [
    "What it does",
    "Holds the public DNS zone and the end of the outbound tunnel, with filtering rules managed from the repository."
   ],
   [
    "Why it is built this way",
    "Public traffic is filtered before it reaches the house."
   ]
  ],
  "docs": []
 },
 "apps-with-single-sign-on": {
  "name": "Apps with single sign-on built in",
  "sections": [
   [
    "What it does",
    "Applications that support a standard sign-on protocol."
   ]
  ],
  "docs": []
 },
 "databases": {
  "name": "Databases",
  "sections": [
   [
    "What it does",
    "Databases of the applications, on an internal network of the machine."
   ]
  ],
  "docs": []
 },
 "dev-operations": {
  "name": "DEV operations",
  "sections": [
   [
    "What it does",
    "Everyday operations on DEV started by hand or by an agent. Without a confirmation flag it only prints what it would do."
   ],
   [
    "Why it is built this way",
    "Agents run DEV on their own without holding a hypervisor login."
   ]
  ],
  "docs": []
 },
 "ai-agent-threads": {
  "name": "AI agent threads",
  "sections": [
   [
    "What it does",
    "Claude Code sessions, one per task. They plan, write code and tests, open pull requests and follow them to the merge."
   ],
   [
    "Why it is built this way",
    "Agents work where a mistake is cheap - branches, DEV and pull requests with required checks."
   ]
  ],
  "docs": []
 },
 "dead-man-switch-for-the": {
  "name": "Dead-man switch for the uplink - prepared, not active yet",
  "sections": [
   [
    "What it does",
    "An outside service that will notice when the whole house goes offline."
   ]
  ],
  "docs": []
 },
 "nightly-pull": {
  "name": "Nightly pull",
  "sections": [
   [
    "What it does",
    "The storage host fetches backups from devices that cannot push them safely."
   ]
  ],
  "docs": []
 },
 "freshness-check": {
  "name": "Freshness check",
  "sections": [
   [
    "What it does",
    "Checks every morning that each backup stream has a fresh file."
   ],
   [
    "Why it is built this way",
    "A backup job that stopped silently is found the next day."
   ]
  ],
  "docs": []
 },
 "password-manager": {
  "name": "Password manager",
  "sections": [
   [
    "What it does",
    "Holds a copy of every secret and the recovery keys of the encrypted disks."
   ],
   [
    "Why it is built this way",
    "A secret that exists in one place only is a lost secret waiting to happen."
   ]
  ],
  "docs": []
 },
 "vpn-clients": {
  "name": "VPN clients",
  "sections": [
   [
    "What it does",
    "Personal devices outside the house, each with its own key."
   ]
  ],
  "docs": []
 },
 "single-sign-on": {
  "name": "Single sign-on",
  "sections": [
   [
    "What it does",
    "One login with a second factor for all internal apps and both hypervisors."
   ],
   [
    "Why it is built this way",
    "One place to enforce strong authentication instead of one per app."
   ]
  ],
  "docs": []
 },
 "deployed-configuration": {
  "name": "Deployed configuration",
  "sections": [
   [
    "What it does",
    "The configuration on the machine is always the result of a deployment."
   ]
  ],
  "docs": []
 },
 "dns-filter": {
  "name": "DNS filter",
  "sections": [
   [
    "What it does",
    "Resolves the internal app names and filters advertising for every network."
   ]
  ],
  "docs": []
 },
 "fast-disk": {
  "name": "Fast disk",
  "sections": [
   [
    "What it does",
    "Media used every day."
   ]
  ],
  "docs": []
 },
 "backup-disk": {
  "name": "Backup disk",
  "sections": [
   [
    "What it does",
    "Backups of the applications, on a different disk than the data."
   ]
  ],
  "docs": []
 },
 "private-backup-area": {
  "name": "Private backup area",
  "sections": [
   [
    "What it does",
    "Backups that no application may read."
   ],
   [
    "Why it is built this way",
    "A compromised application cannot delete the copies needed to rebuild it."
   ]
  ],
  "docs": []
 },
 "intrusion-detection": {
  "name": "Intrusion detection",
  "sections": [
   [
    "What it does",
    "Passive inspection of the networks that hold IoT devices and the Grocery app."
   ]
  ],
  "docs": []
 },
 "internet-check": {
  "name": "Internet check",
  "sections": [
   [
    "What it does",
    "Prepared heartbeat to an outside service, plus the buttons that start AI reports."
   ]
  ],
  "docs": []
 },
 "apps-without-a-login-of": {
  "name": "Apps without a login of their own",
  "sections": [
   [
    "What it does",
    "Applications that have no login. The proxy lets a request through only after sign-on."
   ]
  ],
  "docs": []
 },
 "image-builds": {
  "name": "Image builds",
  "sections": [
   [
    "What it does",
    "Builds the images of my own applications during the deployment."
   ]
  ],
  "docs": []
 },
 "managed-switch": {
  "name": "Managed switch",
  "sections": [
   [
    "What it does",
    "Carries the separated networks between the router, the access point and the hosts."
   ]
  ],
  "docs": []
 },
 "iot-network": {
  "name": "IoT network",
  "sections": [
   [
    "What it does",
    "Sensors, plugs and cameras on their own isolated wireless network."
   ],
   [
    "Why it is built this way",
    "The cheapest devices get the least trust."
   ]
  ],
  "docs": []
 },
 "vm-lab-windows": {
  "name": "VM: lab, Windows",
  "sections": [
   [
    "What it does",
    "A throwaway Windows machine created from code."
   ]
  ],
  "docs": []
 },
 "vm-lab-linux": {
  "name": "VM: lab, Linux",
  "sections": [
   [
    "What it does",
    "A throwaway Linux machine created from code."
   ]
  ],
  "docs": []
 },
 "step-lists": {
  "name": "Step lists",
  "sections": [
   [
    "What it does",
    "Production writes that are not a release are written as a step list and run by CI after one approval of the exact text."
   ],
   [
    "Why it is built this way",
    "The approval is tied to a hash of the list, so nothing can be added after the yes."
   ]
  ],
  "docs": []
 },
 "restore-proof": {
  "name": "Restore proof",
  "sections": [
   [
    "What it does",
    "Once a month CI restores the newest dump of every production database into a throwaway database, compares it table by table and drops it. It asks the owner on the phone first."
   ],
   [
    "Why it is built this way",
    "A backup counts only after it has been restored."
   ]
  ],
  "docs": []
 },
 "application-repositories": {
  "name": "Application repositories",
  "sections": [
   [
    "What it does",
    "My own applications live in their own repositories. The platform pins the exact commit it builds."
   ],
   [
    "Why it is built this way",
    "A platform release never picks up application code nobody chose."
   ]
  ],
  "docs": []
 },
 "dev-deploy": {
  "name": "DEV deploy",
  "sections": [
   [
    "What it does",
    "Deploys the applications to DEV with the production playbooks, runs the post-deploy tests and writes the result as a status on the commit."
   ],
   [
    "Why it is built this way",
    "The release pull request requires this status, so only a commit that ran on DEV can be released."
   ]
  ],
  "docs": []
 },
 "production-read": {
  "name": "Production read",
  "sections": [
   [
    "What it does",
    "Read-only status reports from production for agent threads. Known reads run at once, unusual ones wait for the owner, dangerous ones are refused."
   ],
   [
    "Why it is built this way",
    "Agents diagnose from evidence without a production login."
   ]
  ],
  "docs": []
 },
 "ai-report": {
  "name": "AI report",
  "sections": [
   [
    "What it does",
    "A model reads redacted logs and system state on a schedule and sends a short summary to the phone."
   ],
   [
    "Why it is built this way",
    "Somebody reads the logs every day, not only after a failure."
   ]
  ],
  "docs": []
 },
 "apps-that-trust-the-proxy": {
  "name": "Apps that trust the proxy's identity header",
  "sections": [
   [
    "What it does",
    "Applications that take the signed-in user from the reverse proxy."
   ]
  ],
  "docs": []
 },
 "internet-side": {
  "name": "Internet side",
  "sections": [
   [
    "What it does",
    "The outside interface."
   ],
   [
    "Why it is built this way",
    "Nothing at home listens for the internet except the VPN."
   ]
  ],
  "docs": []
 },
 "read-only-plan-runner": {
  "name": "Read-only plan runner",
  "sections": [
   [
    "What it does",
    "Plans pull requests and cannot read the files of the other runner."
   ],
   [
    "Why it is built this way",
    "The two trust levels are split even though they share a container."
   ]
  ],
  "docs": []
 },
 "app-ci-on-the-build": {
  "name": "App CI on the build VM",
  "sections": [
   [
    "What it does",
    "Builds and tests of my own applications (web and Android) on their pull requests."
   ]
  ],
  "docs": []
 },
 "internet-provider-s-router": {
  "name": "Internet provider's router",
  "sections": [
   [
    "What it does",
    "The provider's box in front of the firewall router."
   ]
  ],
  "docs": []
 },
 "internet-updates-images-time-device": {
  "name": "Internet - updates, images, time, device clouds",
  "sections": [
   [
    "What it does",
    "General outbound traffic that is allowed per network."
   ]
  ],
  "docs": []
 },
 "vm-smart-home-twin": {
  "name": "VM: smart-home twin",
  "sections": [
   [
    "What it does",
    "A full twin of the smart-home hub."
   ],
   [
    "Why it is built this way",
    "Even the lights get a staging environment."
   ]
  ],
  "docs": []
 },
 "vm-application-builds": {
  "name": "VM: application builds",
  "sections": [
   [
    "What it does",
    "Builds and tests web and Android applications."
   ]
  ],
  "docs": []
 },
 "vpn-server": {
  "name": "VPN server",
  "sections": [
   [
    "What it does",
    "The only way in from outside for people."
   ]
  ],
  "docs": []
 },
 "phone": {
  "name": "Phone",
  "sections": [
   [
    "What it does",
    "Receives alerts and carries the approvals of production steps."
   ]
  ],
  "docs": []
 },
 "push-notifications": {
  "name": "Push notifications",
  "sections": [
   [
    "What it does",
    "Self-hosted push server. Alerts, AI reports and approval requests use separate topics."
   ],
   [
    "Why it is built this way",
    "Approvals and alerts do not depend on a third-party push service."
   ]
  ],
  "docs": []
 },
 "new-photo-watcher": {
  "name": "New photo watcher",
  "sections": [
   [
    "What it does",
    "Notices photos copied from the phones."
   ]
  ],
  "docs": []
 },
 "home-shares": {
  "name": "Home shares",
  "sections": [
   [
    "What it does",
    "File shares for the laptop."
   ]
  ],
  "docs": []
 },
 "shared-rules-check": {
  "name": "Shared rules check",
  "sections": [
   [
    "What it does",
    "Checks that the shared agent rules are up to date and small enough to be read in full."
   ]
  ],
  "docs": []
 },
 "restricted-backup-access": {
  "name": "Restricted backup access",
  "sections": [
   [
    "What it does",
    "Lets the backup job fetch the dump and nothing else."
   ]
  ],
  "docs": []
 },
 "ai-assistant-connector-to-the": {
  "name": "AI assistant connector to the Grocery app; people use the app only from home or over the VPN",
  "sections": [
   [
    "What it does",
    "An AI assistant reaches the Grocery app through its MCP server. Everyone else has to be at home or on the VPN."
   ],
   [
    "Why it is built this way",
    "The only path that must be reachable from outside is limited to the MCP and OAuth paths."
   ]
  ],
  "docs": []
 },
 "guest-and-home-office-networks": {
  "name": "Guest and home-office networks",
  "sections": [
   [
    "What it does",
    "Networks for visitors and work, separated from everything at home."
   ]
  ],
  "docs": []
 },
 "reverse-proxy": {
  "name": "Reverse proxy",
  "sections": [
   [
    "What it does",
    "The single entry to every application, with a certificate renewed automatically."
   ]
  ],
  "docs": []
 },
 "host-metrics": {
  "name": "Host metrics",
  "sections": [
   [
    "What it does",
    "Metrics of every host and guest, news about image updates and a vulnerability scan."
   ]
  ],
  "docs": []
 },
 "apply": {
  "name": "Apply",
  "sections": [
   [
    "What it does",
    "Plans once more and applies only when the digest equals the plan that passed the gate."
   ],
   [
    "Why it is built this way",
    "What was judged is exactly what is applied."
   ]
  ],
  "docs": []
 },
 "lab-machines": {
  "name": "Lab machines",
  "sections": [
   [
    "What it does",
    "Creates and removes throwaway test machines from code."
   ]
  ],
  "docs": []
 },
 "outbound-tunnel": {
  "name": "Outbound tunnel",
  "sections": [
   [
    "What it does",
    "Connects outward to the CDN; used only by the AI assistant connector."
   ]
  ],
  "docs": []
 },
 "grocery-app": {
  "name": "Grocery app",
  "sections": [
   [
    "What it does",
    "Shared shopping and to-do lists with a voice assistant, an MCP server and an Android app."
   ]
  ],
  "docs": []
 },
 "drift-check": {
  "name": "Drift check",
  "sections": [
   [
    "What it does",
    "Compares production with the repository every week, including settings that a web page can change."
   ],
   [
    "Why it is built this way",
    "A manual change made outside the repository is found within days, not during the next incident."
   ]
  ],
  "docs": []
 },
 "monitoring-sync": {
  "name": "Monitoring sync",
  "sections": [
   [
    "What it does",
    "Creates and updates the uptime monitors from a file in the repository."
   ],
   [
    "Why it is built this way",
    "A new service gets its monitor in the same pull request."
   ]
  ],
  "docs": []
 },
 "printer": {
  "name": "Printer",
  "sections": [
   [
    "What it does",
    "The home printer."
   ]
  ],
  "docs": []
 },
 "knowledge-site": {
  "name": "Knowledge site",
  "sections": [
   [
    "What it does",
    "Builds a searchable reader of all project notes and publishes it inside the network, behind the sign-on."
   ],
   [
    "Why it is built this way",
    "Notes stay in Git, and people still get one place to read and search them."
   ]
  ],
  "docs": []
 },
 "plan": {
  "name": "Plan",
  "sections": [
   [
    "What it does",
    "Plans production again and classifies every change in the plan as safe or risky."
   ]
  ],
  "docs": []
 },
 "release-tag-and-notes": {
  "name": "release tag and notes",
  "sections": [
   [
    "What it does",
    "The deployed commit gets a version tag and release notes built from pull request titles."
   ],
   [
    "Why it is built this way",
    "A tag means \"this exact code ran and passed on production\", not \"this was merged\"."
   ]
  ],
  "docs": []
 },
 "production-plan": {
  "name": "Production plan",
  "sections": [
   [
    "What it does",
    "Terraform plan of production for the release pull request, with read-only credentials."
   ]
  ],
  "docs": []
 },
 "release": {
  "name": "Release",
  "sections": [
   [
    "What it does",
    "Creates the version tag and the release, only after the production tests pass."
   ]
  ],
  "docs": []
 },
 "release-pr": {
  "name": "release PR",
  "sections": [
   [
    "What it does",
    "The release pull request into the production branch."
   ],
   [
    "Why it is built this way",
    "It cannot merge until the commit passed on DEV and its production plan was produced."
   ]
  ],
  "docs": []
 },
 "risk-gate": {
  "name": "Risk gate",
  "sections": [
   [
    "What it does",
    "A risky plan stops here until the owner starts the run again with an explicit permission."
   ],
   [
    "Why it is built this way",
    "This is the main guard for \"no deployment may lose data\"."
   ]
  ],
  "docs": []
 },
 "dev-plan": {
  "name": "DEV plan",
  "sections": [
   [
    "What it does",
    "A Terraform plan against DEV with a read-only credential, shown on the pull request."
   ]
  ],
  "docs": []
 },
 "database-of-the-app": {
  "name": "Database of the app",
  "sections": [
   [
    "What it does",
    "Its own PostgreSQL, not shared with the internal applications."
   ]
  ],
  "docs": []
 },
 "did-infrastructure-change": {
  "name": "Did infrastructure change?",
  "sections": [
   [
    "What it does",
    "Skips the Terraform plan when the pull request did not touch infrastructure code."
   ]
  ],
  "docs": []
 },
 "dev-apply": {
  "name": "DEV apply",
  "sections": [
   [
    "What it does",
    "Applies the infrastructure code to the nested DEV hypervisor."
   ]
  ],
  "docs": []
 },
 "start": {
  "name": "Start",
  "sections": [
   [
    "What it does",
    "Start of a production change. The merge alone changes nothing; the run is started on purpose after the owner consents."
   ]
  ],
  "docs": []
 },
 "validate": {
  "name": "Validate",
  "sections": [
   [
    "What it does",
    "Formatting, linting, rendering of every Compose file, a secret scan, a documentation check and the self-tests of the operational scripts."
   ],
   [
    "Why it is built this way",
    "Cheap checks fail in minutes, before anything touches an environment."
   ]
  ],
  "docs": []
 },
 "dev-tests": {
  "name": "DEV tests",
  "sections": [
   [
    "What it does",
    "Runs the test suites against DEV when a change touches only the tests."
   ]
  ],
  "docs": []
 },
 "production-tests": {
  "name": "Production tests",
  "sections": [
   [
    "What it does",
    "Test suites against the live production environment after every deployment."
   ]
  ],
  "docs": []
 },
 "pr-to-integration": {
  "name": "PR to integration",
  "sections": [
   [
    "What it does",
    "A pull request into the integration branch. The agent that owns it merges it when the required checks pass, one at a time and never during a DEV run."
   ],
   [
    "Why it is built this way",
    "DEV always shows the newest merged state, without a person clicking merge."
   ]
  ],
  "docs": []
 },
 "risky": {
  "name": "risky?",
  "sections": [
   [
    "What it does",
    "Any delete, replace or change to a virtual machine counts as risky, and so does every resource type the script does not know."
   ],
   [
    "Why it is built this way",
    "The default is \"stop\", so a new kind of change cannot slip through as routine."
   ]
  ],
  "docs": []
 },
 "integration-dev": {
  "name": "integration = DEV",
  "sections": [
   [
    "What it does",
    "The integration branch. A push to it applies and deploys DEV automatically."
   ]
  ],
  "docs": []
 },
 "main-production": {
  "name": "main = production",
  "sections": [
   [
    "What it does",
    "The production branch. A merge alone deploys nothing; the deployment is started by hand."
   ]
  ],
  "docs": []
 },
 "deploy-apps": {
  "name": "Deploy apps",
  "sections": [
   [
    "What it does",
    "Application deployment. It starts by itself after a successful infrastructure apply, or by hand."
   ]
  ],
  "docs": []
 },
 "terraform-state": {
  "name": "Terraform state",
  "sections": [
   [
    "What it does",
    "The Terraform state of production in a self-hosted PostgreSQL; DEV has its own. Backed up like any other database."
   ],
   [
    "Why it is built this way",
    "State contains secrets and decides what gets destroyed, so it stays at home and in the backups."
   ]
  ],
  "docs": []
 },
 "feature-branch": {
  "name": "feature branch",
  "sections": [
   [
    "What it does",
    "Every task starts on its own short-lived branch, usually written by an AI agent thread."
   ]
  ],
  "docs": []
 }
};
