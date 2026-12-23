// Generated from the private repository by its showcase export; do not edit.
window.MAP_DATA = {
 "nodes": [
  {
   "x": 2883.0,
   "y": 735.0,
   "w": 5686,
   "h": 1250,
   "fs": 18.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "ci-cd-private-repository-self",
   "within": null,
   "title": "1. CI/CD - private repository, self-hosted runners only",
   "text": "1. CI/CD - private repository, self-hosted runners only",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#2563b0"
  },
  {
   "x": 3113.0,
   "y": 2817.0,
   "w": 3042,
   "h": 2274,
   "fs": 16.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "main-hypervisor",
   "within": null,
   "title": "5. Main hypervisor",
   "text": "5. Main hypervisor\nmany cores, encrypted disks, production and DEV zones",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#5b666c"
  },
  {
   "x": 3608.0,
   "y": 2837.0,
   "w": 1992,
   "h": 2074,
   "fs": 14.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "production-zone",
   "within": "main-hypervisor",
   "title": "Production zone",
   "text": "Production zone",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 3301.5,
   "y": 2818.0,
   "w": 1199,
   "h": 1956,
   "fs": 14.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "vm-internal-applications",
   "within": "production-zone",
   "title": "VM: internal applications",
   "text": "VM: internal applications\nDocker Compose stack behind one reverse proxy and one sign-on",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 2883.0,
   "y": 935.0,
   "w": 5646,
   "h": 410,
   "fs": 13.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "production-runner-deployments-to-production",
   "within": "ci-cd-private-repository-self",
   "title": "Production runner - deployments to production run one at a time",
   "text": "Production runner - deployments to production run one at a time",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#7c8b94"
  },
  {
   "x": 6646.0,
   "y": 2817.0,
   "w": 840,
   "h": 2274,
   "fs": 17.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "cloud-services",
   "within": null,
   "title": "8. Cloud services",
   "text": "8. Cloud services",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#666666"
  },
  {
   "x": 5515.0,
   "y": 2406.0,
   "w": 1062,
   "h": 1452,
   "fs": 16.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "storage-host",
   "within": null,
   "title": "6. Storage host",
   "text": "6. Storage host\nsmall, low power, encrypted disks",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#5b666c"
  },
  {
   "x": 320.0,
   "y": 2817.0,
   "w": 560,
   "h": 2274,
   "fs": 17.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "internet-and-cloud",
   "within": null,
   "title": "2. Internet and cloud",
   "text": "2. Internet and cloud",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#666666"
  },
  {
   "x": 2062.0,
   "y": 2520.0,
   "w": 880,
   "h": 1440,
   "fs": 14.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "dev-network-no-route-to",
   "within": "main-hypervisor",
   "title": "DEV network - no route to production",
   "text": "DEV network - no route to production",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#3c7d40"
  },
  {
   "x": 2883.0,
   "y": 600.0,
   "w": 5646,
   "h": 220,
   "fs": 13.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "dev-runner",
   "within": "ci-cd-private-repository-self",
   "title": "DEV runner",
   "text": "DEV runner",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#7c8b94"
  },
  {
   "x": 2883.0,
   "y": 1250.0,
   "w": 5646,
   "h": 180,
   "fs": 13.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "other-runners-and-triggers",
   "within": "ci-cd-private-repository-self",
   "title": "Other runners and triggers",
   "text": "Other runners and triggers",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#7c8b94"
  },
  {
   "x": 2883.0,
   "y": 225.0,
   "w": 5646,
   "h": 150,
   "fs": 13.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "github-branches-and-pull-requests",
   "within": "ci-cd-private-repository-self",
   "title": "GitHub: branches and pull requests",
   "text": "GitHub: branches and pull requests",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#7c8b94"
  },
  {
   "x": 2883.0,
   "y": 395.0,
   "w": 5646,
   "h": 150,
   "fs": 13.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "read-only-plan-runner-runs",
   "within": "ci-cd-private-repository-self",
   "title": "Read-only plan runner - runs pull request code",
   "text": "Read-only plan runner - runs pull request code",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#7c8b94"
  },
  {
   "x": 5519.0,
   "y": 2140.0,
   "w": 994,
   "h": 800,
   "fs": 14.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "vm-file-server",
   "within": "storage-host",
   "title": "VM: file server",
   "text": "VM: file server\nshares for media and backups",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#157a83"
  },
  {
   "x": 5515.0,
   "y": 3633.0,
   "w": 1062,
   "h": 642,
   "fs": 16.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "smart-home",
   "within": null,
   "title": "7. Smart home",
   "text": "7. Smart home",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#5b666c"
  },
  {
   "x": 1120.0,
   "y": 2252.0,
   "w": 560,
   "h": 1144,
   "fs": 17.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "firewall-router-gateway-of-every",
   "within": null,
   "title": "3. Firewall router - gateway of every network",
   "text": "3. Firewall router - gateway of every network",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#8a6d00"
  },
  {
   "x": 1120.0,
   "y": 3409.0,
   "w": 560,
   "h": 1090,
   "fs": 16.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "home-network",
   "within": null,
   "title": "4. Home network",
   "text": "4. Home network",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#7a5a4e"
  },
  {
   "x": 2062.0,
   "y": 2170.0,
   "w": 820,
   "h": 340,
   "fs": 15.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "vm-nested-hypervisor",
   "within": "dev-network-no-route-to",
   "title": "VM: nested hypervisor",
   "text": "VM: nested hypervisor",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#3c7d40"
  },
  {
   "x": 4329.5,
   "y": 2120.0,
   "w": 489,
   "h": 560,
   "fs": 15.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "vm-grocery",
   "within": "production-zone",
   "title": "VM: Grocery",
   "text": "VM: Grocery\nown network, own database",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 4329.5,
   "y": 2752.0,
   "w": 489,
   "h": 544,
   "fs": 15.0,
   "dashed": false,
   "container": true,
   "z": 0,
   "id": "container-ci-runners",
   "within": "production-zone",
   "title": "Container: CI runners",
   "text": "Container: CI runners\nunprivileged",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 2062.0,
   "y": 3424.0,
   "w": 820,
   "h": 224,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "host-services",
   "within": "main-hypervisor",
   "title": "Host services",
   "text": "Host services\ndisks encrypted, unlocked at boot by the board's TPM\nseparate storage pools with quotas for production, DEV and lab\nnightly machine dumps to the storage host",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#5b666c"
  },
  {
   "x": 2957.0,
   "y": 3004.0,
   "w": 450,
   "h": 400,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "nightly-backup",
   "within": "vm-internal-applications",
   "title": "Nightly backup",
   "text": "Nightly backup\n1. every database\n2. application volumes\n3. Grocery app\n4. encrypted copy to the cloud\n5. media mirror\n6. report to monitoring",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#157a83"
  },
  {
   "x": 4778.0,
   "y": 925.0,
   "w": 548,
   "h": 320,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "production-deploy",
   "within": "production-runner-deployments-to-production",
   "title": "Production deploy",
   "text": "Production deploy\neverything, or only what changed since the last tag\n1. alerts muted, lock taken\n2. storage and backup jobs\n3. applications\n4. smart home\n5. lock released",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 1917.0,
   "y": 2180.0,
   "w": 480,
   "h": 280,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "vm-applications-dev",
   "within": "vm-nested-hypervisor",
   "title": "VM: applications (DEV)",
   "text": "VM: applications (DEV)\nsame Compose stack as production,\na mail trap instead of real mail",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#3c7d40"
  },
  {
   "x": 1130.0,
   "y": 3177.0,
   "w": 490,
   "h": 270,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "operator-laptop",
   "within": "home-network",
   "title": "Operator laptop",
   "text": "Operator laptop\ncontrol panel, router scripts,\nproduction keys in an encrypted vault",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#7a5a4e"
  },
  {
   "x": 6646.0,
   "y": 3195.0,
   "w": 760,
   "h": 162,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "cloud-storage-media",
   "within": "cloud-services",
   "title": "Cloud storage, media",
   "text": "Cloud storage, media\nmirror with a recovery window",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#666666"
  },
  {
   "x": 5790.0,
   "y": 2850.0,
   "w": 452,
   "h": 268,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "host-services-2",
   "within": "storage-host",
   "title": "Host services",
   "text": "Host services\ndisks encrypted, unlocked by TPM\nnightly machine dumps\nsingle sign-on for the hypervisor\ndisk health checks",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#5b666c"
  },
  {
   "x": 320.0,
   "y": 2704.0,
   "w": 500,
   "h": 240,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "github",
   "within": "internet-and-cloud",
   "title": "GitHub",
   "text": "GitHub\nprivate repositories, Actions, environments\nwith separate secrets for DEV, plan and production",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#666666"
  },
  {
   "x": 3282.0,
   "y": 3586.0,
   "w": 1100,
   "h": 100,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "host-checks-storage-mounts-app",
   "within": "vm-internal-applications",
   "title": "Host checks - storage mounts, app health, weekly security audit; each one reports to monitoring",
   "text": "Host checks - storage mounts, app health, weekly security audit; each one reports to monitoring",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c03535"
  },
  {
   "x": 2062.0,
   "y": 2869.0,
   "w": 820,
   "h": 130,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "container-ai-agent-sandbox-dev",
   "within": "dev-network-no-route-to",
   "title": "Container: AI agent sandbox - DEV keys only, no production access",
   "text": "Container: AI agent sandbox - DEV keys only, no production access",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#6d5a54"
  },
  {
   "x": 4349.0,
   "y": 2683.0,
   "w": 390,
   "h": 242,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "production-runner",
   "within": "container-ci-runners",
   "title": "Production runner",
   "text": "Production runner\ndeployment key, Terraform,\nAnsible, tests",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#2563b0"
  },
  {
   "x": 3582.0,
   "y": 3114.0,
   "w": 500,
   "h": 180,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "storage-mounts",
   "within": "vm-internal-applications",
   "title": "Storage mounts",
   "text": "Storage mounts\nbackups and media over the storage-only network",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#157a83"
  },
  {
   "x": 5245.0,
   "y": 2805.0,
   "w": 446,
   "h": 178,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "container-git-mirror",
   "within": "storage-host",
   "title": "Container: Git mirror",
   "text": "Container: Git mirror\nhourly copy of every repository",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#5b666c"
  },
  {
   "x": 6646.0,
   "y": 3486.0,
   "w": 760,
   "h": 100,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "phone-notifications",
   "within": "cloud-services",
   "title": "Phone notifications",
   "text": "Phone notifications\nalerts, AI reports, approve or reject",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#666666"
  },
  {
   "x": 1130.0,
   "y": 2727.0,
   "w": 490,
   "h": 154,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "restricted-automation-access",
   "within": "firewall-router-gateway-of-every",
   "title": "Restricted automation access",
   "text": "Restricted automation access\nconfiguration, updates, detection log",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#8a6d00"
  },
  {
   "x": 3582.0,
   "y": 2575.0,
   "w": 500,
   "h": 150,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "apps-with-their-own-login",
   "within": "vm-internal-applications",
   "title": "Apps with their own login only",
   "text": "Apps with their own login only\nclients on phones and TVs cannot use the sign-on",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 6646.0,
   "y": 2993.0,
   "w": 760,
   "h": 98,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "cloud-storage-encrypted",
   "within": "cloud-services",
   "title": "Cloud storage, encrypted",
   "text": "Cloud storage, encrypted\ndatabases, volumes, configuration",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#666666"
  },
  {
   "x": 5798.0,
   "y": 3481.0,
   "w": 436,
   "h": 170,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "uptime-monitor",
   "within": "smart-home",
   "title": "Uptime monitor",
   "text": "Uptime monitor\nservices, hosts, certificates\nand one heartbeat per backup stream",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c03535"
  },
  {
   "x": 2062.0,
   "y": 1885.0,
   "w": 820,
   "h": 90,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "vm-dev-runner-no-administrator",
   "within": "dev-network-no-route-to",
   "title": "VM: DEV runner - no administrator rights",
   "text": "VM: DEV runner - no administrator rights",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#3c7d40"
  },
  {
   "x": 1130.0,
   "y": 1935.0,
   "w": 490,
   "h": 150,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "firewall-between-networks",
   "within": "firewall-router-gateway-of-every",
   "title": "Firewall between networks",
   "text": "Firewall between networks\nadmin devices reach admin pages; IoT and DEV start nothing inward,\nthe Grocery network only calls the smart-home hub",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#8a6d00"
  },
  {
   "x": 2317.0,
   "y": 2180.0,
   "w": 260,
   "h": 280,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "vm-grocery-dev",
   "within": "vm-nested-hypervisor",
   "title": "VM: Grocery (DEV)",
   "text": "VM: Grocery (DEV)\nown database,\nno tunnel",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#3c7d40"
  },
  {
   "x": 320.0,
   "y": 3240.0,
   "w": 500,
   "h": 144,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "ai-agent-workspace",
   "within": "internet-and-cloud",
   "title": "AI agent workspace",
   "text": "AI agent workspace\nthreads per task, one coordinator",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#666666"
  },
  {
   "x": 5232.0,
   "y": 3481.0,
   "w": 420,
   "h": 170,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "smart-home-hub",
   "within": "smart-home",
   "title": "Smart-home hub",
   "text": "Smart-home hub\nown login with a second factor\nautomations kept as code",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#5b666c"
  },
  {
   "x": 6646.0,
   "y": 1845.0,
   "w": 760,
   "h": 90,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "mail-provider-fallback-for-alerts",
   "within": "cloud-services",
   "title": "Mail provider - fallback for alerts, mail of the Grocery app",
   "text": "Mail provider - fallback for alerts, mail of the Grocery app",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#666666"
  },
  {
   "x": 6646.0,
   "y": 2185.0,
   "w": 760,
   "h": 90,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "llm-router-ai-reports-zero",
   "within": "cloud-services",
   "title": "LLM router - AI reports, zero-retention models only",
   "text": "LLM router - AI reports, zero-retention models only",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#666666"
  },
  {
   "x": 2062.0,
   "y": 3184.5,
   "w": 820,
   "h": 83,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "container-local-ai-model",
   "within": "dev-network-no-route-to",
   "title": "Container: local AI model",
   "text": "Container: local AI model\ntemporary",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#6d5a54"
  },
  {
   "x": 5245.0,
   "y": 3003.5,
   "w": 446,
   "h": 149,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "container-approval-runner",
   "within": "storage-host",
   "title": "Container: approval runner",
   "text": "Container: approval runner\noff unless a list runs; runs a list only\nafter a passkey approval on the phone",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#5b666c"
  },
  {
   "x": 320.0,
   "y": 1915.0,
   "w": 500,
   "h": 130,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "cdn-and-dns-zone",
   "within": "internet-and-cloud",
   "title": "CDN and DNS zone",
   "text": "CDN and DNS zone\noutbound tunnel, geo, bot and scanner rules\nkept as code",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#666666"
  },
  {
   "x": 3582.0,
   "y": 2155.0,
   "w": 500,
   "h": 130,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "apps-with-single-sign-on",
   "within": "vm-internal-applications",
   "title": "Apps with single sign-on built in",
   "text": "Apps with single sign-on built in\ntheir own login stays as break-glass\nphotos, documents, dashboards",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#8a6d00"
  },
  {
   "x": 3582.0,
   "y": 2869.0,
   "w": 500,
   "h": 130,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "databases",
   "within": "vm-internal-applications",
   "title": "Databases",
   "text": "Databases\nPostgreSQL per application group,\nvector search for Distill, caches",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#2563b0"
  },
  {
   "x": 630.0,
   "y": 605.0,
   "w": 420,
   "h": 150,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "dev-operations",
   "within": "dev-runner",
   "title": "DEV operations",
   "text": "DEV operations\nstart, reset, clean;\ndry run by default",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#6d5a54"
  },
  {
   "x": 1997.0,
   "y": 1260.0,
   "w": 610,
   "h": 100,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "ai-agent-threads",
   "within": "other-runners-and-triggers",
   "title": "AI agent threads",
   "text": "AI agent threads\none per task, in a sandbox container; they open PRs and start workflows",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#2563b0"
  },
  {
   "x": 6646.0,
   "y": 3696.0,
   "w": 760,
   "h": 80,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "dead-man-switch-for-the",
   "within": "cloud-services",
   "title": "Dead-man switch for the uplink - prepared, not active yet",
   "text": "Dead-man switch for the uplink - prepared, not active yet",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#666666"
  },
  {
   "x": 5791.0,
   "y": 1875.0,
   "w": 390,
   "h": 150,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "nightly-pull",
   "within": "vm-file-server",
   "title": "Nightly pull",
   "text": "Nightly pull\nsmart home, its interface settings,\nrouter configuration",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#157a83"
  },
  {
   "x": 5791.0,
   "y": 2115.0,
   "w": 390,
   "h": 150,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "freshness-check",
   "within": "vm-file-server",
   "title": "Freshness check",
   "text": "Freshness check\nage of every backup stream,\nupdates, detection summary",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c03535"
  },
  {
   "x": 320.0,
   "y": 3040.0,
   "w": 500,
   "h": 112,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "password-manager",
   "within": "internet-and-cloud",
   "title": "Password manager",
   "text": "Password manager\nsecond copy of every secret",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#666666"
  },
  {
   "x": 320.0,
   "y": 2425.0,
   "w": 500,
   "h": 110,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "vpn-clients",
   "within": "internet-and-cloud",
   "title": "VPN clients",
   "text": "VPN clients\nphones and the laptop",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#666666"
  },
  {
   "x": 3582.0,
   "y": 1955.0,
   "w": 500,
   "h": 110,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "single-sign-on",
   "within": "vm-internal-applications",
   "title": "Single sign-on",
   "text": "Single sign-on\npassword and passkey; checks requests for the proxy\nand signs people in to apps",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#8a6d00"
  },
  {
   "x": 3582.0,
   "y": 3421.0,
   "w": 500,
   "h": 110,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "deployed-configuration",
   "within": "vm-internal-applications",
   "title": "Deployed configuration",
   "text": "Deployed configuration\nwritten by Ansible, never by hand",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 1130.0,
   "y": 2405.0,
   "w": 490,
   "h": 110,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "dns-filter",
   "within": "firewall-router-gateway-of-every",
   "title": "DNS filter",
   "text": "DNS filter\nnames of the internal apps;\nads and trackers blocked",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#8a6d00"
  },
  {
   "x": 5252.0,
   "y": 1865.0,
   "w": 400,
   "h": 130,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "fast-disk",
   "within": "vm-file-server",
   "title": "Fast disk",
   "text": "Fast disk\nphotos, music, video, documents",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#157a83"
  },
  {
   "x": 5252.0,
   "y": 2075.0,
   "w": 400,
   "h": 130,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "backup-disk",
   "within": "vm-file-server",
   "title": "Backup disk",
   "text": "Backup disk\nnewest dumps of every stream",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#157a83"
  },
  {
   "x": 5252.0,
   "y": 2285.0,
   "w": 400,
   "h": 130,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "private-backup-area",
   "within": "vm-file-server",
   "title": "Private backup area",
   "text": "Private backup area\nrouter configuration, machine dumps;\nnot visible to the applications",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#157a83"
  },
  {
   "x": 1130.0,
   "y": 2553.0,
   "w": 490,
   "h": 106,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "intrusion-detection",
   "within": "firewall-router-gateway-of-every",
   "title": "Intrusion detection",
   "text": "Intrusion detection\nwatches the least trusted networks",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#8a6d00"
  },
  {
   "x": 5232.0,
   "y": 3716.0,
   "w": 420,
   "h": 120,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "internet-check",
   "within": "smart-home",
   "title": "Internet check",
   "text": "Internet check\noutbound ping (prepared)\nreport buttons on the dashboard",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#5b666c"
  },
  {
   "x": 3582.0,
   "y": 2420.0,
   "w": 500,
   "h": 100,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "apps-without-a-login-of",
   "within": "vm-internal-applications",
   "title": "Apps without a login of their own",
   "text": "Apps without a login of their own\nthe sign-on stands in front of them\nbudget, tools, log viewer, notes, this map",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#8a6d00"
  },
  {
   "x": 2957.0,
   "y": 3421.0,
   "w": 450,
   "h": 110,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "image-builds",
   "within": "vm-internal-applications",
   "title": "Image builds",
   "text": "Image builds\nown apps from a pinned commit",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 1130.0,
   "y": 2954.0,
   "w": 490,
   "h": 100,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "managed-switch",
   "within": "home-network",
   "title": "Managed switch",
   "text": "Managed switch\ncarries every network to the hosts",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#7a5a4e"
  },
  {
   "x": 1130.0,
   "y": 3526.0,
   "w": 490,
   "h": 100,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "iot-network",
   "within": "home-network",
   "title": "IoT network",
   "text": "IoT network\ndevices isolated from each other;\nDNS, time and internet only",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#7a5a4e"
  },
  {
   "x": 1852.0,
   "y": 3064.5,
   "w": 400,
   "h": 121,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "vm-lab-windows",
   "within": "dev-network-no-route-to",
   "title": "VM: lab, Windows",
   "text": "VM: lab, Windows\ntest machine",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#6d5a54"
  },
  {
   "x": 2272.0,
   "y": 3064.5,
   "w": 400,
   "h": 121,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "vm-lab-linux",
   "within": "dev-network-no-route-to",
   "title": "VM: lab, Linux",
   "text": "VM: lab, Linux\ntest machine",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#6d5a54"
  },
  {
   "x": 935.0,
   "y": 850.0,
   "w": 310,
   "h": 150,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "step-lists",
   "within": "production-runner-deployments-to-production",
   "title": "Step lists",
   "text": "Step lists\none consent per list;\nevery step has a PASS or FAIL check,\na backup and an undo",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#6d5a54"
  },
  {
   "x": 935.0,
   "y": 1035.0,
   "w": 310,
   "h": 150,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "restore-proof",
   "within": "production-runner-deployments-to-production",
   "title": "Restore proof",
   "text": "Restore proof\nmonthly: newest dumps into\nthrowaway databases, rows compared,\nthen dropped",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#157a83"
  },
  {
   "x": 2622.0,
   "y": 1260.0,
   "w": 460,
   "h": 100,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "application-repositories",
   "within": "other-runners-and-triggers",
   "title": "Application repositories",
   "text": "Application repositories\nprivate, pinned by commit",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#2563b0"
  },
  {
   "x": 2152.0,
   "y": 605.0,
   "w": 300,
   "h": 150,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "dev-deploy",
   "within": "dev-runner",
   "title": "DEV deploy",
   "text": "DEV deploy\nsame playbooks as production,\nthen the test suites,\nthen a commit status",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#3c7d40"
  },
  {
   "x": 570.0,
   "y": 850.0,
   "w": 300,
   "h": 150,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "production-read",
   "within": "production-runner-deployments-to-production",
   "title": "Production read",
   "text": "Production read\nread-only reports;\nanything unusual waits for a tap\non the phone",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#6d5a54"
  },
  {
   "x": 570.0,
   "y": 1035.0,
   "w": 300,
   "h": 150,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "ai-report",
   "within": "production-runner-deployments-to-production",
   "title": "AI report",
   "text": "AI report\nlogs, disk and security state,\nredacted, zero-retention models",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c03535"
  },
  {
   "x": 3582.0,
   "y": 2295.0,
   "w": 500,
   "h": 90,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "apps-that-trust-the-proxy",
   "within": "vm-internal-applications",
   "title": "Apps that trust the proxy's identity header",
   "text": "Apps that trust the proxy's identity header\nmusic, files, database tools",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#8a6d00"
  },
  {
   "x": 1130.0,
   "y": 1795.0,
   "w": 490,
   "h": 90,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "internet-side",
   "within": "firewall-router-gateway-of-every",
   "title": "Internet side",
   "text": "Internet side\naccepts only the VPN; no web port is open",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#8a6d00"
  },
  {
   "x": 4349.0,
   "y": 2899.0,
   "w": 390,
   "h": 110,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "read-only-plan-runner",
   "within": "container-ci-runners",
   "title": "Read-only plan runner",
   "text": "Read-only plan runner\nseparate user",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#2563b0"
  },
  {
   "x": 1110.0,
   "y": 1260.0,
   "w": 420,
   "h": 100,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "app-ci-on-the-build",
   "within": "other-runners-and-triggers",
   "title": "App CI on the build VM",
   "text": "App CI on the build VM\nseparate runners per application",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#6d5a54"
  },
  {
   "x": 320.0,
   "y": 2270.0,
   "w": 500,
   "h": 80,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "internet-provider-s-router",
   "within": "internet-and-cloud",
   "title": "Internet provider's router",
   "text": "Internet provider's router\nforwards only the VPN",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#666666"
  },
  {
   "x": 320.0,
   "y": 3456.0,
   "w": 500,
   "h": 80,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "internet-updates-images-time-device",
   "within": "internet-and-cloud",
   "title": "Internet - updates, images, time, device clouds",
   "text": "Internet - updates, images, time, device clouds",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#666666"
  },
  {
   "x": 1852.0,
   "y": 2440.0,
   "w": 400,
   "h": 100,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "vm-smart-home-twin",
   "within": "dev-network-no-route-to",
   "title": "VM: smart-home twin",
   "text": "VM: smart-home twin\nsmart home and uptime monitor for DEV",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#3c7d40"
  },
  {
   "x": 2272.0,
   "y": 2440.0,
   "w": 400,
   "h": 100,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "vm-application-builds",
   "within": "dev-network-no-route-to",
   "title": "VM: application builds",
   "text": "VM: application builds\nmany cores, no production access",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#3c7d40"
  },
  {
   "x": 1130.0,
   "y": 2270.0,
   "w": 490,
   "h": 80,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "vpn-server",
   "within": "firewall-router-gateway-of-every",
   "title": "VPN server",
   "text": "VPN server\nfull tunnel or home only",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#8a6d00"
  },
  {
   "x": 1130.0,
   "y": 3406.0,
   "w": 490,
   "h": 80,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "phone",
   "within": "home-network",
   "title": "Phone",
   "text": "Phone\nalerts, approvals, apps",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#7a5a4e"
  },
  {
   "x": 2882.0,
   "y": 2215.0,
   "w": 300,
   "h": 130,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "push-notifications",
   "within": "vm-internal-applications",
   "title": "Push notifications",
   "text": "Push notifications\nalerts, reports,\napprovals",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c03535"
  },
  {
   "x": 5791.0,
   "y": 2320.0,
   "w": 390,
   "h": 100,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "new-photo-watcher",
   "within": "vm-file-server",
   "title": "New photo watcher",
   "text": "New photo watcher\nasks the photo app to scan",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#157a83"
  },
  {
   "x": 5252.0,
   "y": 2465.0,
   "w": 400,
   "h": 90,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "home-shares",
   "within": "vm-file-server",
   "title": "Home shares",
   "text": "Home shares\nbackups are read-only",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#157a83"
  },
  {
   "x": 630.0,
   "y": 407.5,
   "w": 420,
   "h": 85,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "shared-rules-check",
   "within": "read-only-plan-runner-runs",
   "title": "Shared rules check",
   "text": "Shared rules check\nweekly",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#2563b0"
  },
  {
   "x": 4349.0,
   "y": 2315.0,
   "w": 390,
   "h": 90,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "restricted-backup-access",
   "within": "vm-grocery",
   "title": "Restricted backup access",
   "text": "Restricted backup access\none fixed command",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#157a83"
  },
  {
   "x": 320.0,
   "y": 1765.0,
   "w": 500,
   "h": 70,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "ai-assistant-connector-to-the",
   "within": "internet-and-cloud",
   "title": "AI assistant connector to the Grocery app; people use the app only from home or over the VPN",
   "text": "AI assistant connector to the Grocery app; people use the app only from home or over the VPN",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#666666"
  },
  {
   "x": 1130.0,
   "y": 3641.0,
   "w": 490,
   "h": 70,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "guest-and-home-office-networks",
   "within": "home-network",
   "title": "Guest and home-office networks",
   "text": "Guest and home-office networks\ninternet only",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#7a5a4e"
  },
  {
   "x": 2882.0,
   "y": 1955.0,
   "w": 300,
   "h": 110,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "reverse-proxy",
   "within": "vm-internal-applications",
   "title": "Reverse proxy",
   "text": "Reverse proxy\none certificate for all apps",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 2882.0,
   "y": 2405.0,
   "w": 300,
   "h": 110,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "host-metrics",
   "within": "vm-internal-applications",
   "title": "Host metrics",
   "text": "Host metrics\nimage updates,\nvulnerability scan",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c03535"
  },
  {
   "x": 3865.5,
   "y": 822.5,
   "w": 347,
   "h": 95,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "apply",
   "within": "production-runner-deployments-to-production",
   "title": "Apply",
   "text": "Apply\nonly the plan that was gated",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 3077.0,
   "y": 577.5,
   "w": 330,
   "h": 95,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "lab-machines",
   "within": "dev-runner",
   "title": "Lab machines",
   "text": "Lab machines\ncreated and removed on demand",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#6d5a54"
  },
  {
   "x": 4349.0,
   "y": 1950.0,
   "w": 390,
   "h": 80,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "outbound-tunnel",
   "within": "vm-grocery",
   "title": "Outbound tunnel",
   "text": "Outbound tunnel\nno inbound port",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 4349.0,
   "y": 2080.0,
   "w": 390,
   "h": 80,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "grocery-app",
   "within": "vm-grocery",
   "title": "Grocery app",
   "text": "Grocery app\nhome and VPN only",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 1220.0,
   "y": 850.0,
   "w": 200,
   "h": 150,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "drift-check",
   "within": "production-runner-deployments-to-production",
   "title": "Drift check",
   "text": "Drift check\nweekly: does\nproduction match\nthe code?",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c03535"
  },
  {
   "x": 1220.0,
   "y": 1035.0,
   "w": 200,
   "h": 150,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "monitoring-sync",
   "within": "production-runner-deployments-to-production",
   "title": "Monitoring sync",
   "text": "Monitoring sync\nmonitors and alert\nchannels from code",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c03535"
  },
  {
   "x": 1130.0,
   "y": 3736.0,
   "w": 490,
   "h": 60,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "printer",
   "within": "home-network",
   "title": "Printer",
   "text": "Printer",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#7a5a4e"
  },
  {
   "x": 2042.0,
   "y": 407.5,
   "w": 340,
   "h": 85,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "knowledge-site",
   "within": "read-only-plan-runner-runs",
   "title": "Knowledge site",
   "text": "Knowledge site\nrebuilt every hour from\nthe project repositories",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#2563b0"
  },
  {
   "x": 3122.0,
   "y": 822.5,
   "w": 300,
   "h": 95,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "plan",
   "within": "production-runner-deployments-to-production",
   "title": "Plan",
   "text": "Plan\nclassified by a risk script",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 5504.0,
   "y": 230.0,
   "w": 344,
   "h": 80,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "release-tag-and-notes",
   "within": "github-branches-and-pull-requests",
   "title": "release tag and notes",
   "text": "release tag and notes\ngenerated from PR titles",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#2563b0"
  },
  {
   "x": 2827.0,
   "y": 407.5,
   "w": 310,
   "h": 85,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "production-plan",
   "within": "read-only-plan-runner-runs",
   "title": "Production plan",
   "text": "Production plan\nread-only credentials,\none state per hypervisor",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#2563b0"
  },
  {
   "x": 5544.0,
   "y": 822.5,
   "w": 264,
   "h": 95,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "release",
   "within": "production-runner-deployments-to-production",
   "title": "Release",
   "text": "Release\ntags what was deployed",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 2827.0,
   "y": 230.0,
   "w": 310,
   "h": 80,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "release-pr",
   "within": "github-branches-and-pull-requests",
   "title": "release PR",
   "text": "release PR\nneeds the DEV status\nof the same commit",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#2563b0"
  },
  {
   "x": 3432.0,
   "y": 1032.5,
   "w": 260,
   "h": 95,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "risk-gate",
   "within": "production-runner-deployments-to-production",
   "title": "Risk gate",
   "text": "Risk gate\nstops unless the owner\nallows this plan",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 1368.0,
   "y": 577.5,
   "w": 256,
   "h": 95,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "dev-plan",
   "within": "dev-runner",
   "title": "DEV plan",
   "text": "DEV plan\nread-only",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#2563b0"
  },
  {
   "x": 4349.0,
   "y": 2200.0,
   "w": 390,
   "h": 60,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "database-of-the-app",
   "within": "vm-grocery",
   "title": "Database of the app",
   "text": "Database of the app",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#2563b0"
  },
  {
   "x": 1368.0,
   "y": 407.5,
   "w": 256,
   "h": 85,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "did-infrastructure-change",
   "within": "read-only-plan-runner-runs",
   "title": "Did infrastructure change?",
   "text": "Did infrastructure change?\ndecides whether a plan is needed",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#2563b0"
  },
  {
   "x": 1802.0,
   "y": 577.5,
   "w": 220,
   "h": 95,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "dev-apply",
   "within": "dev-runner",
   "title": "DEV apply",
   "text": "DEV apply\nterraform apply",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#3c7d40"
  },
  {
   "x": 2782.0,
   "y": 822.5,
   "w": 220,
   "h": 95,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "start",
   "within": "production-runner-deployments-to-production",
   "title": "Start",
   "text": "Start\nstarted by hand",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 1060.0,
   "y": 407.5,
   "w": 240,
   "h": 85,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "validate",
   "within": "read-only-plan-runner-runs",
   "title": "Validate",
   "text": "Validate\nformat, lint, render,\nsecret scan, self-tests",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#2563b0"
  },
  {
   "x": 2492.0,
   "y": 577.5,
   "w": 200,
   "h": 95,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "dev-tests",
   "within": "dev-runner",
   "title": "DEV tests",
   "text": "DEV tests\nwhen only tests change",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#3c7d40"
  },
  {
   "x": 5232.0,
   "y": 822.5,
   "w": 200,
   "h": 95,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "production-tests",
   "within": "production-runner-deployments-to-production",
   "title": "Production tests",
   "text": "Production tests\nsmoke, config, network, data",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 1115.0,
   "y": 230.0,
   "w": 230,
   "h": 80,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "pr-to-integration",
   "within": "github-branches-and-pull-requests",
   "title": "PR to integration",
   "text": "PR to integration\nno direct push,\nno bypass",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#2563b0"
  },
  {
   "x": 3437.0,
   "y": 822.0,
   "w": 150,
   "h": 120,
   "fs": 13.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "risky",
   "within": "production-runner-deployments-to-production",
   "title": "risky?",
   "text": "risky?\nplan verdict",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 1802.0,
   "y": 230.0,
   "w": 220,
   "h": 80,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "integration-dev",
   "within": "github-branches-and-pull-requests",
   "title": "integration = DEV",
   "text": "integration = DEV",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#3c7d40"
  },
  {
   "x": 3602.0,
   "y": 230.0,
   "w": 220,
   "h": 80,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "main-production",
   "within": "github-branches-and-pull-requests",
   "title": "main = production",
   "text": "main = production",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 4344.0,
   "y": 822.5,
   "w": 180,
   "h": 95,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "deploy-apps",
   "within": "production-runner-deployments-to-production",
   "title": "Deploy apps",
   "text": "Deploy apps\nnext stage",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#c2570c"
  },
  {
   "x": 5901.0,
   "y": 3034.0,
   "w": 230,
   "h": 70,
   "fs": 15.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "terraform-state",
   "within": "storage-host",
   "title": "Terraform state",
   "text": "Terraform state\nPostgreSQL",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#5b666c"
  },
  {
   "x": 510.0,
   "y": 230.0,
   "w": 180,
   "h": 80,
   "fs": 14.0,
   "dashed": false,
   "container": false,
   "z": 0,
   "id": "feature-branch",
   "within": "github-branches-and-pull-requests",
   "title": "feature branch",
   "text": "feature branch\none per task",
   "table": false,
   "html": "",
   "fill": "#ffffff",
   "stroke": "#2563b0"
  }
 ],
 "edges": [
  {
   "id": "e025",
   "pts": [
    [
     320,
     1800
    ],
    [
     320,
     1850
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "ai-assistant-connector-to-the",
   "target": "cdn-and-dns-zone",
   "label": "HTTPS, MCP and OAuth paths only",
   "color": "#c2570c"
  },
  {
   "id": "e026",
   "pts": [
    [
     4485.5,
     1910
    ],
    [
     4485.5,
     1556
    ],
    [
     728,
     1556
    ],
    [
     728,
     1876
    ],
    [
     570,
     1876
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": true,
   "end": true,
   "source": "outbound-tunnel",
   "target": "cdn-and-dns-zone",
   "label": "outbound tunnel (AI connector only)",
   "color": "#c2570c"
  },
  {
   "id": "e027",
   "pts": [
    [
     4349,
     1990
    ],
    [
     4349,
     2040
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "outbound-tunnel",
   "target": "grocery-app",
   "label": "HTTP",
   "color": "#c2570c"
  },
  {
   "id": "e028",
   "pts": [
    [
     4349,
     2120
    ],
    [
     4349,
     2170
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "grocery-app",
   "target": "database-of-the-app",
   "label": "SQL",
   "color": "#c2570c"
  },
  {
   "id": "e029",
   "pts": [
    [
     570,
     2270
    ],
    [
     885,
     2270
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "internet-provider-s-router",
   "target": "vpn-server",
   "label": "VPN",
   "color": "#c2570c"
  },
  {
   "id": "e030",
   "pts": [
    [
     320,
     2370
    ],
    [
     320,
     2310
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "vpn-clients",
   "target": "internet-provider-s-router",
   "label": "VPN tunnel",
   "color": "#c2570c"
  },
  {
   "id": "e031",
   "pts": [
    [
     1130,
     2310
    ],
    [
     1130,
     2350
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "vpn-server",
   "target": "dns-filter",
   "label": "DNS",
   "color": "#c2570c"
  },
  {
   "id": "e032",
   "pts": [
    [
     1400,
     2885.8
    ],
    [
     1451,
     2885.8
    ],
    [
     1451,
     2738
    ],
    [
     2567,
     2738
    ],
    [
     2567,
     1955
    ],
    [
     2732,
     1955
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "home-network",
   "target": "reverse-proxy",
   "label": "HTTPS from home and VPN to app names",
   "color": "#c2570c"
  },
  {
   "id": "e033",
   "pts": [
    [
     885,
     3526
    ],
    [
     728,
     3526
    ],
    [
     728,
     3456
    ],
    [
     570,
     3456
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "iot-network",
   "target": "internet-updates-images-time-device",
   "label": "via router",
   "color": "#c2570c"
  },
  {
   "id": "e035",
   "pts": [
    [
     2732,
     1922
    ],
    [
     2654,
     1922
    ],
    [
     2654,
     1596
    ],
    [
     704,
     1596
    ],
    [
     704,
     1915
    ],
    [
     570,
     1915
    ]
   ],
   "kind": "L_net",
   "dashed": true,
   "start": false,
   "end": true,
   "source": "reverse-proxy",
   "target": "cdn-and-dns-zone",
   "label": "certificate renewal over DNS",
   "color": "#c2570c"
  },
  {
   "id": "e036",
   "pts": [
    [
     3032,
     1955
    ],
    [
     3125,
     1955
    ],
    [
     3125,
     2575
    ],
    [
     3332,
     2575
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "reverse-proxy",
   "target": "apps-with-their-own-login",
   "label": "own login",
   "color": "#c2570c"
  },
  {
   "id": "e037",
   "pts": [
    [
     3032,
     2001.2
    ],
    [
     3215,
     2001.2
    ],
    [
     3215,
     2129
    ],
    [
     3332,
     2129
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "reverse-proxy",
   "target": "apps-with-single-sign-on",
   "label": "proxy",
   "color": "#c2570c"
  },
  {
   "id": "e038",
   "pts": [
    [
     3032,
     1985.8
    ],
    [
     3185,
     1985.8
    ],
    [
     3185,
     2295
    ],
    [
     3332,
     2295
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "reverse-proxy",
   "target": "apps-that-trust-the-proxy",
   "label": "proxy",
   "color": "#c2570c"
  },
  {
   "id": "e039",
   "pts": [
    [
     3032,
     1970.4
    ],
    [
     3155,
     1970.4
    ],
    [
     3155,
     2420
    ],
    [
     3332,
     2420
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "reverse-proxy",
   "target": "apps-without-a-login-of",
   "label": "proxy",
   "color": "#c2570c"
  },
  {
   "id": "e043",
   "pts": [
    [
     2792,
     2010
    ],
    [
     2792,
     2055
    ],
    [
     2636,
     2055
    ],
    [
     2636,
     3850
    ],
    [
     4769,
     3850
    ],
    [
     4769,
     2805
    ],
    [
     5022,
     2805
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "reverse-proxy",
   "target": "container-git-mirror",
   "label": "proxy to the Git mirror",
   "color": "#c2570c"
  },
  {
   "id": "e047",
   "pts": [
    [
     3832,
     2194
    ],
    [
     3965,
     2194
    ],
    [
     3965,
     2843
    ],
    [
     3832,
     2843
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "apps-with-single-sign-on",
   "target": "databases",
   "label": "SQL",
   "color": "#c2570c"
  },
  {
   "id": "e048",
   "pts": [
    [
     5148,
     3566
    ],
    [
     5148,
     3616
    ],
    [
     4729,
     3616
    ],
    [
     4729,
     3902
    ],
    [
     1451,
     3902
    ],
    [
     1451,
     3526
    ],
    [
     1375,
     3526
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "smart-home-hub",
   "target": "iot-network",
   "label": "smart home controls devices",
   "color": "#c2570c"
  },
  {
   "id": "e102",
   "pts": [
    [
     2972,
     2010
    ],
    [
     2972,
     2056
    ],
    [
     4154,
     2056
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "reverse-proxy",
   "target": "grocery-app",
   "label": "proxy to the Grocery app (home and VPN)",
   "color": "#c2570c"
  },
  {
   "id": "e103",
   "pts": [
    [
     4544,
     2108
    ],
    [
     4616,
     2108
    ],
    [
     4616,
     3481
    ],
    [
     5022,
     3481
    ]
   ],
   "kind": "L_net",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "grocery-app",
   "target": "smart-home-hub",
   "label": "events of the Grocery app",
   "color": "#c2570c"
  },
  {
   "id": "e034",
   "pts": [
    [
     3032,
     1933
    ],
    [
     3332,
     1933
    ]
   ],
   "kind": "L_sso",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "reverse-proxy",
   "target": "single-sign-on",
   "label": "sign-on check",
   "color": "#8a6d00"
  },
  {
   "id": "e040",
   "pts": [
    [
     3582,
     2010
    ],
    [
     3582,
     2090
    ]
   ],
   "kind": "L_sso",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "single-sign-on",
   "target": "apps-with-single-sign-on",
   "label": "sign-on",
   "color": "#8a6d00"
  },
  {
   "id": "e041",
   "pts": [
    [
     3832,
     1993.5
    ],
    [
     3850,
     1993.5
    ],
    [
     3850,
     2295
    ],
    [
     3832,
     2295
    ]
   ],
   "kind": "L_sso",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "single-sign-on",
   "target": "apps-that-trust-the-proxy",
   "label": "",
   "color": "#8a6d00"
  },
  {
   "id": "e042",
   "pts": [
    [
     3832,
     1977
    ],
    [
     3876,
     1977
    ],
    [
     3876,
     2420
    ],
    [
     3832,
     2420
    ]
   ],
   "kind": "L_sso",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "single-sign-on",
   "target": "apps-without-a-login-of",
   "label": "login required",
   "color": "#8a6d00"
  },
  {
   "id": "e044",
   "pts": [
    [
     5609.2,
     2716
    ],
    [
     5609.2,
     2659
    ],
    [
     4889,
     2659
    ],
    [
     4889,
     1516
    ],
    [
     3582,
     1516
    ],
    [
     3582,
     1900
    ]
   ],
   "kind": "L_sso",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "host-services-2",
   "target": "single-sign-on",
   "label": "sign-on: storage host",
   "color": "#8a6d00"
  },
  {
   "id": "e045",
   "pts": [
    [
     5245,
     2716
    ],
    [
     5245,
     2690
    ],
    [
     4869,
     2690
    ],
    [
     4869,
     1536
    ],
    [
     3732,
     1536
    ],
    [
     3732,
     1900
    ]
   ],
   "kind": "L_sso",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "container-git-mirror",
   "target": "single-sign-on",
   "label": "sign-on: Git mirror",
   "color": "#8a6d00"
  },
  {
   "id": "e046",
   "pts": [
    [
     2472,
     3345.6
    ],
    [
     2597,
     3345.6
    ],
    [
     2597,
     1775
    ],
    [
     3432,
     1775
    ],
    [
     3432,
     1900
    ]
   ],
   "kind": "L_sso",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "host-services",
   "target": "single-sign-on",
   "label": "sign-on: main hypervisor",
   "color": "#8a6d00"
  },
  {
   "id": "e001",
   "pts": [
    [
     600,
     230
    ],
    [
     1000,
     230
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "feature-branch",
   "target": "pr-to-integration",
   "label": "open PR",
   "color": "#2563b0"
  },
  {
   "id": "e002",
   "pts": [
    [
     1069,
     270
    ],
    [
     1064.8,
     270
    ],
    [
     1064.8,
     330
    ],
    [
     1064.8,
     365
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "pr-to-integration",
   "target": "validate",
   "label": "required check: validate",
   "color": "#2563b0"
  },
  {
   "id": "e003",
   "pts": [
    [
     1207,
     270
    ],
    [
     1207,
     300
    ],
    [
     1316.8,
     300
    ],
    [
     1316.8,
     365
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "pr-to-integration",
   "target": "did-infrastructure-change",
   "label": "required check: plan",
   "color": "#2563b0"
  },
  {
   "id": "e004",
   "pts": [
    [
     1368,
     450
    ],
    [
     1368,
     530
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "did-infrastructure-change",
   "target": "dev-plan",
   "label": "infrastructure changed",
   "color": "#2563b0"
  },
  {
   "id": "e005",
   "pts": [
    [
     1230,
     230
    ],
    [
     1692,
     230
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "pr-to-integration",
   "target": "integration-dev",
   "label": "merged when both checks pass",
   "color": "#2563b0"
  },
  {
   "id": "e006",
   "pts": [
    [
     1802,
     270
    ],
    [
     1802,
     530
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "integration-dev",
   "target": "dev-apply",
   "label": "push",
   "color": "#2563b0"
  },
  {
   "id": "e007",
   "pts": [
    [
     1912,
     558.5
    ],
    [
     2002,
     558.5
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "dev-apply",
   "target": "dev-deploy",
   "label": "after apply",
   "color": "#2563b0"
  },
  {
   "id": "e008",
   "pts": [
    [
     1912,
     262
    ],
    [
     2492,
     262
    ],
    [
     2492,
     530
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "integration-dev",
   "target": "dev-tests",
   "label": "push, test files only",
   "color": "#2563b0"
  },
  {
   "id": "e009",
   "pts": [
    [
     1912,
     214
    ],
    [
     2672,
     214
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "integration-dev",
   "target": "release-pr",
   "label": "release",
   "color": "#2563b0"
  },
  {
   "id": "e010",
   "pts": [
    [
     2242,
     530
    ],
    [
     2242,
     242
    ],
    [
     2672,
     242.00000000000003
    ]
   ],
   "kind": "L_ci",
   "dashed": true,
   "start": false,
   "end": true,
   "source": "dev-deploy",
   "target": "release-pr",
   "label": "status of the DEV deploy",
   "color": "#2563b0"
  },
  {
   "id": "e011",
   "pts": [
    [
     2827,
     270
    ],
    [
     2827,
     365
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "release-pr",
   "target": "production-plan",
   "label": "validate and plan",
   "color": "#2563b0"
  },
  {
   "id": "e012",
   "pts": [
    [
     2982,
     230
    ],
    [
     3492,
     230
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "release-pr",
   "target": "main-production",
   "label": "merge after the owner consents",
   "color": "#2563b0"
  },
  {
   "id": "e013",
   "pts": [
    [
     3602,
     270
    ],
    [
     3602,
     680
    ],
    [
     2782,
     680
    ],
    [
     2782,
     775
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "main-production",
   "target": "start",
   "label": "started by hand (a merge alone deploys nothing)",
   "color": "#2563b0"
  },
  {
   "id": "e014",
   "pts": [
    [
     2892,
     822.5
    ],
    [
     2972,
     822.5
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "start",
   "target": "plan",
   "label": "",
   "color": "#2563b0"
  },
  {
   "id": "e015",
   "pts": [
    [
     3272,
     822.5
    ],
    [
     3317,
     822.5
    ],
    [
     3317,
     822
    ],
    [
     3362,
     822
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "plan",
   "target": "risky",
   "label": "classify",
   "color": "#2563b0"
  },
  {
   "id": "e016",
   "pts": [
    [
     3437,
     882
    ],
    [
     3437,
     933.5
    ],
    [
     3432,
     933.5
    ],
    [
     3432,
     985
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "risky",
   "target": "risk-gate",
   "label": "yes",
   "color": "#2563b0"
  },
  {
   "id": "e017",
   "pts": [
    [
     3512,
     822
    ],
    [
     3602,
     822
    ],
    [
     3602,
     822.5
    ],
    [
     3692,
     822.5
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "risky",
   "target": "apply",
   "label": "no",
   "color": "#2563b0"
  },
  {
   "id": "e018",
   "pts": [
    [
     3562,
     1032.5
    ],
    [
     3796.1,
     1032.5
    ],
    [
     3796.1,
     870
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "risk-gate",
   "target": "apply",
   "label": "allowed",
   "color": "#2563b0"
  },
  {
   "id": "e019",
   "pts": [
    [
     4039,
     822.5
    ],
    [
     4254,
     822.5
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "apply",
   "target": "deploy-apps",
   "label": "after apply",
   "color": "#2563b0"
  },
  {
   "id": "e020",
   "pts": [
    [
     4434,
     822.5
    ],
    [
     4469,
     822.5
    ],
    [
     4469,
     822.6
    ],
    [
     4504,
     822.6
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "deploy-apps",
   "target": "production-deploy",
   "label": "",
   "color": "#2563b0"
  },
  {
   "id": "e021",
   "pts": [
    [
     5052,
     822.6
    ],
    [
     5092,
     822.6
    ],
    [
     5092,
     822.5
    ],
    [
     5132,
     822.5
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "production-deploy",
   "target": "production-tests",
   "label": "",
   "color": "#2563b0"
  },
  {
   "id": "e022",
   "pts": [
    [
     5332,
     822.5
    ],
    [
     5412,
     822.5
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "production-tests",
   "target": "release",
   "label": "passed",
   "color": "#2563b0"
  },
  {
   "id": "e023",
   "pts": [
    [
     5544,
     775
    ],
    [
     5544,
     522.5
    ],
    [
     5552.2,
     522.5
    ],
    [
     5552.16,
     270
    ]
   ],
   "kind": "L_ci",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "release",
   "target": "release-tag-and-notes",
   "label": "creates tag",
   "color": "#2563b0"
  },
  {
   "id": "e049",
   "pts": [
    [
     1736,
     625
    ],
    [
     1736,
     700
    ],
    [
     1544,
     700
    ],
    [
     1544,
     2068
    ],
    [
     1652,
     2068
    ]
   ],
   "kind": "L_dep",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "dev-apply",
   "target": "vm-nested-hypervisor",
   "label": "terraform apply",
   "color": "#3c7d40"
  },
  {
   "id": "e050",
   "pts": [
    [
     2032,
     680
    ],
    [
     2032,
     720
    ],
    [
     1642,
     720
    ],
    [
     1642,
     1396
    ],
    [
     2487,
     1396
    ],
    [
     2487,
     1985
    ],
    [
     1725,
     1985
    ],
    [
     1725,
     2040
    ]
   ],
   "kind": "L_dep",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "dev-deploy",
   "target": "vm-applications-dev",
   "label": "Ansible, Compose, smart-home twin",
   "color": "#3c7d40"
  },
  {
   "id": "e051",
   "pts": [
    [
     3900.2,
     870
    ],
    [
     3900.2,
     1456
    ],
    [
     4086.4,
     1456
    ],
    [
     4086.44,
     1680
    ]
   ],
   "kind": "L_dep",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "apply",
   "target": "main-hypervisor",
   "label": "terraform apply, main hypervisor",
   "color": "#3c7d40"
  },
  {
   "id": "e052",
   "pts": [
    [
     3969.6,
     870
    ],
    [
     3969.6,
     1120
    ],
    [
     4154,
     1120
    ],
    [
     4154,
     1476
    ],
    [
     5249.5,
     1476
    ],
    [
     5249.5,
     1680
    ]
   ],
   "kind": "L_dep",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "apply",
   "target": "storage-host",
   "label": "terraform apply, storage host",
   "color": "#3c7d40"
  },
  {
   "id": "e053",
   "pts": [
    [
     4558.8,
     1085
    ],
    [
     4558.8,
     1436
    ],
    [
     3061.7,
     1436
    ],
    [
     3061.7,
     1840
    ]
   ],
   "kind": "L_dep",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "production-deploy",
   "target": "vm-internal-applications",
   "label": "Ansible",
   "color": "#3c7d40"
  },
  {
   "id": "e054",
   "pts": [
    [
     4613.6,
     1085
    ],
    [
     4613.6,
     1416
    ],
    [
     4378.4,
     1416
    ],
    [
     4378.4,
     1840
    ]
   ],
   "kind": "L_dep",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "production-deploy",
   "target": "vm-grocery",
   "label": "Ansible",
   "color": "#3c7d40"
  },
  {
   "id": "e055",
   "pts": [
    [
     4832.8,
     1085
    ],
    [
     4832.8,
     1396
    ],
    [
     5568.7,
     1396
    ],
    [
     5568.7,
     1740
    ]
   ],
   "kind": "L_dep",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "production-deploy",
   "target": "vm-file-server",
   "label": "Ansible",
   "color": "#3c7d40"
  },
  {
   "id": "e056",
   "pts": [
    [
     4969.8,
     1085
    ],
    [
     4969.8,
     1376
    ],
    [
     6132,
     1376
    ],
    [
     6132,
     3226
    ],
    [
     5358,
     3226
    ],
    [
     5358,
     3396
    ]
   ],
   "kind": "L_dep",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "production-deploy",
   "target": "smart-home-hub",
   "label": "add-ons, automations",
   "color": "#3c7d40"
  },
  {
   "id": "e057",
   "pts": [
    [
     2553,
     1310
    ],
    [
     2553,
     3421
    ],
    [
     2732,
     3421
    ]
   ],
   "kind": "L_dep",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "application-repositories",
   "target": "image-builds",
   "label": "source at the pinned commit",
   "color": "#3c7d40"
  },
  {
   "id": "e058",
   "pts": [
    [
     3159.5,
     3366
    ],
    [
     3159.5,
     3240
    ],
    [
     4034,
     3240
    ],
    [
     4034,
     2080
    ],
    [
     4154,
     2080
    ]
   ],
   "kind": "L_dep",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "image-builds",
   "target": "grocery-app",
   "label": "image of the Grocery app",
   "color": "#3c7d40"
  },
  {
   "id": "e059",
   "pts": [
    [
     3382,
     3366
    ],
    [
     3382,
     3267
    ],
    [
     3280,
     3267
    ],
    [
     3280,
     2908
    ],
    [
     3332,
     2908
    ]
   ],
   "kind": "L_dep",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "deployed-configuration",
   "target": "databases",
   "label": "Compose",
   "color": "#3c7d40"
  },
  {
   "id": "e060",
   "pts": [
    [
     5841.6,
     3566
    ],
    [
     5841.6,
     3876
    ],
    [
     2672,
     3876
    ],
    [
     2672,
     2215
    ],
    [
     2732,
     2215
    ]
   ],
   "kind": "L_mon",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "uptime-monitor",
   "target": "push-notifications",
   "label": "alerts",
   "color": "#c03535"
  },
  {
   "id": "e061",
   "pts": [
    [
     5667.2,
     3396
    ],
    [
     5667.2,
     3251
    ],
    [
     4809,
     3251
    ],
    [
     4809,
     3084
    ],
    [
     3901,
     3084.016
    ]
   ],
   "kind": "L_mon",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "uptime-monitor",
   "target": "vm-internal-applications",
   "label": "service and certificate checks",
   "color": "#c03535"
  },
  {
   "id": "e062",
   "pts": [
    [
     5986,
     2115
    ],
    [
     6030,
     2115
    ],
    [
     6030,
     3182
    ],
    [
     5950.6,
     3182
    ],
    [
     5950.6,
     3396
    ]
   ],
   "kind": "L_mon",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "freshness-check",
   "target": "uptime-monitor",
   "label": "heartbeat per stream",
   "color": "#c03535"
  },
  {
   "id": "e063",
   "pts": [
    [
     5744.8,
     2984
    ],
    [
     5744.8,
     3235
    ],
    [
     5754.4,
     3235
    ],
    [
     5754.4,
     3396
    ]
   ],
   "kind": "L_mon",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "host-services-2",
   "target": "uptime-monitor",
   "label": "heartbeat: disks, updates",
   "color": "#c03535"
  },
  {
   "id": "e064",
   "pts": [
    [
     3832,
     3586
    ],
    [
     4649,
     3586
    ],
    [
     4649,
     3810
    ],
    [
     5667.2,
     3810
    ],
    [
     5667.2,
     3566
    ]
   ],
   "kind": "L_mon",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "host-checks-storage-mounts-app",
   "target": "uptime-monitor",
   "label": "heartbeats",
   "color": "#c03535"
  },
  {
   "id": "e065",
   "pts": [
    [
     3032,
     2215
    ],
    [
     3095,
     2215
    ],
    [
     3095,
     2716
    ],
    [
     3942,
     2716
    ],
    [
     3942,
     3186
    ],
    [
     4829,
     3186
    ],
    [
     4829,
     3204
    ],
    [
     6088,
     3204
    ],
    [
     6088,
     3486
    ],
    [
     6266,
     3486
    ]
   ],
   "kind": "L_mon",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "push-notifications",
   "target": "phone-notifications",
   "label": "push notifications",
   "color": "#c03535"
  },
  {
   "id": "e066",
   "pts": [
    [
     2882,
     2350
    ],
    [
     2882,
     2280
    ]
   ],
   "kind": "L_mon",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "host-metrics",
   "target": "push-notifications",
   "label": "alerts, image updates",
   "color": "#c03535"
  },
  {
   "id": "e067",
   "pts": [
    [
     5609.2,
     2984
    ],
    [
     5609.2,
     3123
    ],
    [
     3919,
     3123
    ],
    [
     3919,
     2745
    ],
    [
     3047,
     2745
    ],
    [
     3047,
     2405
    ],
    [
     3032,
     2405
    ]
   ],
   "kind": "L_mon",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "host-services-2",
   "target": "host-metrics",
   "label": "metrics from every host",
   "color": "#c03535"
  },
  {
   "id": "e068",
   "pts": [
    [
     4154,
     2683
    ],
    [
     3942,
     2683
    ],
    [
     3071,
     2683
    ],
    [
     3071,
     2254
    ],
    [
     3032,
     2254
    ]
   ],
   "kind": "L_mon",
   "dashed": false,
   "start": true,
   "end": true,
   "source": "production-runner",
   "target": "push-notifications",
   "label": "reports, approval requests",
   "color": "#c03535"
  },
  {
   "id": "e069",
   "pts": [
    [
     4544,
     2683
    ],
    [
     4669,
     2683
    ],
    [
     4669,
     2580
    ],
    [
     6110,
     2580
    ],
    [
     6110,
     2185
    ],
    [
     6266,
     2185
    ]
   ],
   "kind": "L_mon",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "production-runner",
   "target": "llm-router-ai-reports-zero",
   "label": "AI report (redacted input)",
   "color": "#c03535"
  },
  {
   "id": "e070",
   "pts": [
    [
     5442,
     3716
    ],
    [
     6266,
     3716
    ]
   ],
   "kind": "L_mon",
   "dashed": true,
   "start": false,
   "end": true,
   "source": "internet-check",
   "target": "dead-man-switch-for-the",
   "label": "outbound heartbeat (prepared)",
   "color": "#c03535"
  },
  {
   "id": "e071",
   "pts": [
    [
     4544,
     2080
    ],
    [
     4616,
     2080
    ],
    [
     4616,
     1644
    ],
    [
     6198,
     1644
    ],
    [
     6198,
     1845
    ],
    [
     6266,
     1845
    ]
   ],
   "kind": "L_mon",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "grocery-app",
   "target": "mail-provider-fallback-for-alerts",
   "label": "mail of the Grocery app",
   "color": "#c03535"
  },
  {
   "id": "e095",
   "pts": [
    [
     4544,
     2755.6
    ],
    [
     4659,
     2755.6
    ],
    [
     4659,
     3265
    ],
    [
     5623.6,
     3265
    ],
    [
     5623.6,
     3396
    ]
   ],
   "kind": "L_mon",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "production-runner",
   "target": "uptime-monitor",
   "label": "monitors from code",
   "color": "#c03535"
  },
  {
   "id": "e096",
   "pts": [
    [
     5022,
     3430
    ],
    [
     4709,
     3430
    ],
    [
     4709,
     3954
    ],
    [
     700,
     3954
    ],
    [
     700,
     2728
    ],
    [
     570,
     2728
    ]
   ],
   "kind": "L_mon",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "smart-home-hub",
   "target": "github",
   "label": "starts the AI report and the knowledge site",
   "color": "#c03535"
  },
  {
   "id": "e072",
   "pts": [
    [
     3182,
     3144
    ],
    [
     3242,
     3144
    ],
    [
     3242,
     3114
    ],
    [
     3332,
     3114
    ]
   ],
   "kind": "L_bak",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "nightly-backup",
   "target": "storage-mounts",
   "label": "writes",
   "color": "#157a83"
  },
  {
   "id": "e073",
   "pts": [
    [
     3332,
     2843
    ],
    [
     3257,
     2843
    ],
    [
     3257,
     2852
    ],
    [
     3182,
     2852
    ]
   ],
   "kind": "L_bak",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "databases",
   "target": "nightly-backup",
   "label": "dumps",
   "color": "#157a83"
  },
  {
   "id": "e074",
   "pts": [
    [
     4154,
     2333
    ],
    [
     4057,
     2333
    ],
    [
     4057,
     2773
    ],
    [
     3227,
     2773
    ],
    [
     3227,
     2984
    ],
    [
     3182,
     2984
    ]
   ],
   "kind": "L_bak",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "restricted-backup-access",
   "target": "nightly-backup",
   "label": "fixed command: dump and files",
   "color": "#157a83"
  },
  {
   "id": "e075",
   "pts": [
    [
     3832,
     3105
    ],
    [
     4909,
     3105
    ],
    [
     4909,
     2075
    ],
    [
     5052,
     2075
    ]
   ],
   "kind": "L_bak",
   "dashed": false,
   "start": true,
   "end": true,
   "source": "storage-mounts",
   "target": "backup-disk",
   "label": "backups over the storage-only network (no router)",
   "color": "#157a83"
  },
  {
   "id": "e076",
   "pts": [
    [
     3832,
     3051
    ],
    [
     4929,
     3051
    ],
    [
     4929,
     1865
    ],
    [
     5052,
     1865
    ]
   ],
   "kind": "L_bak",
   "dashed": false,
   "start": true,
   "end": true,
   "source": "storage-mounts",
   "target": "fast-disk",
   "label": "media",
   "color": "#157a83"
  },
  {
   "id": "e077",
   "pts": [
    [
     2844.5,
     3204
    ],
    [
     2844.5,
     3294
    ],
    [
     4689,
     3294
    ],
    [
     4689,
     3146
    ],
    [
     6154,
     3146
    ],
    [
     6154,
     2993
    ],
    [
     6266,
     2993
    ]
   ],
   "kind": "L_bak",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "nightly-backup",
   "target": "cloud-storage-encrypted",
   "label": "encrypted upload",
   "color": "#157a83"
  },
  {
   "id": "e078",
   "pts": [
    [
     2957,
     3204
    ],
    [
     2957,
     3321
    ],
    [
     4709,
     3321
    ],
    [
     4709,
     3164
    ],
    [
     6176,
     3164
    ],
    [
     6176,
     3195
    ],
    [
     6266,
     3195
    ]
   ],
   "kind": "L_bak",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "nightly-backup",
   "target": "cloud-storage-media",
   "label": "media mirror",
   "color": "#157a83"
  },
  {
   "id": "e079",
   "pts": [
    [
     5421,
     3396
    ],
    [
     5421,
     3280
    ],
    [
     6066,
     3280
    ],
    [
     6066,
     1875
    ],
    [
     5986,
     1875
    ]
   ],
   "kind": "L_bak",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "smart-home-hub",
   "target": "nightly-pull",
   "label": "full backup, interface settings",
   "color": "#157a83"
  },
  {
   "id": "e080",
   "pts": [
    [
     1375,
     2696.2
    ],
    [
     1483,
     2696.2
    ],
    [
     1483,
     1496
    ],
    [
     5791,
     1496
    ],
    [
     5791,
     1800
    ]
   ],
   "kind": "L_bak",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "restricted-automation-access",
   "target": "nightly-pull",
   "label": "router configuration (fixed command)",
   "color": "#157a83"
  },
  {
   "id": "e081",
   "pts": [
    [
     5596,
     1920
    ],
    [
     5575,
     1920
    ],
    [
     5575,
     2049
    ],
    [
     5452,
     2049
    ]
   ],
   "kind": "L_bak",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "nightly-pull",
   "target": "backup-disk",
   "label": "backup",
   "color": "#157a83"
  },
  {
   "id": "e082",
   "pts": [
    [
     5596,
     1942.5
    ],
    [
     5551,
     1942.5
    ],
    [
     5551,
     2259
    ],
    [
     5452,
     2259
    ]
   ],
   "kind": "L_bak",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "nightly-pull",
   "target": "private-backup-area",
   "label": "configuration",
   "color": "#157a83"
  },
  {
   "id": "e083",
   "pts": [
    [
     5564,
     2769.6
    ],
    [
     5564,
     2822
    ],
    [
     5524,
     2822
    ],
    [
     5524,
     2298
    ],
    [
     5452,
     2298
    ]
   ],
   "kind": "L_bak",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "host-services-2",
   "target": "private-backup-area",
   "label": "machine dumps",
   "color": "#157a83"
  },
  {
   "id": "e084",
   "pts": [
    [
     2062,
     3536
    ],
    [
     2062,
     3830
    ],
    [
     4789,
     3830
    ],
    [
     4789,
     2285
    ],
    [
     5052,
     2285
    ]
   ],
   "kind": "L_bak",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "host-services",
   "target": "private-backup-area",
   "label": "machine dumps, nightly",
   "color": "#157a83"
  },
  {
   "id": "e085",
   "pts": [
    [
     5596,
     2320
    ],
    [
     5484,
     2320
    ],
    [
     5484,
     2610
    ],
    [
     4849,
     2610
    ],
    [
     4849,
     2142
    ],
    [
     3832,
     2142
    ]
   ],
   "kind": "L_bak",
   "dashed": false,
   "start": false,
   "end": true,
   "source": "new-photo-watcher",
   "target": "apps-with-single-sign-on",
   "label": "scan request to the photo app",
   "color": "#157a83"
  },
  {
   "id": "e024",
   "pts": [
    [
     1753,
     1210
    ],
    [
     1753,
     1180
    ],
    [
     1612,
     1180
    ],
    [
     1612,
     320
    ],
    [
     1736,
     320
    ],
    [
     1736,
     270
    ]
   ],
   "kind": "L_mgt",
   "dashed": true,
   "start": false,
   "end": true,
   "source": "ai-agent-threads",
   "target": "integration-dev",
   "label": "",
   "color": "#6d5a54"
  },
  {
   "id": "e086",
   "pts": [
    [
     630,
     680
    ],
    [
     630,
     712
    ],
    [
     1515,
     712
    ],
    [
     1515,
     2170
    ],
    [
     1652,
     2170
    ]
   ],
   "kind": "L_mgt",
   "dashed": true,
   "start": false,
   "end": true,
   "source": "dev-operations",
   "target": "vm-nested-hypervisor",
   "label": "DEV operations: guests, images, databases",
   "color": "#6d5a54"
  },
  {
   "id": "e087",
   "pts": [
    [
     3077,
     625
    ],
    [
     3077,
     700
    ],
    [
     2352,
     700
    ],
    [
     2352,
     1424
    ],
    [
     2517,
     1424
    ],
    [
     2517,
     2969
    ],
    [
     2272,
     2969
    ],
    [
     2272,
     3004
    ]
   ],
   "kind": "L_mgt",
   "dashed": true,
   "start": false,
   "end": true,
   "source": "lab-machines",
   "target": "vm-lab-linux",
   "label": "create or remove lab machines",
   "color": "#6d5a54"
  },
  {
   "id": "e088",
   "pts": [
    [
     1652,
     2869
    ],
    [
     1528,
     2869
    ],
    [
     1528,
     3339
    ],
    [
     680,
     3339
    ],
    [
     680,
     3240
    ],
    [
     570,
     3240
    ]
   ],
   "kind": "L_mgt",
   "dashed": true,
   "start": true,
   "end": true,
   "source": "container-ai-agent-sandbox-dev",
   "target": "ai-agent-workspace",
   "label": "remote control (outbound)",
   "color": "#6d5a54"
  },
  {
   "id": "e089",
   "pts": [
    [
     1652,
     2836.5
    ],
    [
     1573,
     2836.5
    ],
    [
     1573,
     2844
    ],
    [
     680,
     2844
    ],
    [
     680,
     2704
    ],
    [
     570,
     2704
    ]
   ],
   "kind": "L_mgt",
   "dashed": true,
   "start": false,
   "end": true,
   "source": "container-ai-agent-sandbox-dev",
   "target": "github",
   "label": "PRs, merges, workflow starts",
   "color": "#6d5a54"
  },
  {
   "id": "e090",
   "pts": [
    [
     2062,
     2804
    ],
    [
     2062,
     2340
    ]
   ],
   "kind": "L_mgt",
   "dashed": true,
   "start": false,
   "end": true,
   "source": "container-ai-agent-sandbox-dev",
   "target": "vm-nested-hypervisor",
   "label": "SSH to DEV",
   "color": "#6d5a54"
  },
  {
   "id": "e091",
   "pts": [
    [
     4154,
     2610.4
    ],
    [
     3988,
     2610.4
    ],
    [
     3988,
     1576
    ],
    [
     752,
     1576
    ],
    [
     752,
     2608
    ],
    [
     570,
     2608
    ]
   ],
   "kind": "L_mgt",
   "dashed": true,
   "start": false,
   "end": true,
   "source": "production-runner",
   "target": "github",
   "label": "runners poll GitHub, outbound only",
   "color": "#6d5a54"
  },
  {
   "id": "e092",
   "pts": [
    [
     4544,
     2888
    ],
    [
     4964,
     2888
    ],
    [
     4964,
     3096
    ],
    [
     5901,
     3096
    ],
    [
     5901,
     3069
    ]
   ],
   "kind": "L_mgt",
   "dashed": true,
   "start": false,
   "end": true,
   "source": "read-only-plan-runner",
   "target": "terraform-state",
   "label": "Terraform state",
   "color": "#6d5a54"
  },
  {
   "id": "e093",
   "pts": [
    [
     5468,
     2958.8
    ],
    [
     5516,
     2958.8
    ],
    [
     5516,
     2947.6
    ],
    [
     5564,
     2947.552
    ]
   ],
   "kind": "L_mgt",
   "dashed": true,
   "start": false,
   "end": true,
   "source": "container-approval-runner",
   "target": "host-services-2",
   "label": "steps",
   "color": "#6d5a54"
  },
  {
   "id": "e094",
   "pts": [
    [
     4544,
     2638.956
    ],
    [
     5699.6,
     2639
    ],
    [
     5699.6,
     2716
    ]
   ],
   "kind": "L_mgt",
   "dashed": true,
   "start": false,
   "end": true,
   "source": "production-runner",
   "target": "host-services-2",
   "label": "fixed commands: reads and approved steps",
   "color": "#6d5a54"
  },
  {
   "id": "e097",
   "pts": [
    [
     1375,
     3123
    ],
    [
     1424,
     3123
    ],
    [
     1424,
     2773.2
    ],
    [
     1375,
     2773.2
    ]
   ],
   "kind": "L_mgt",
   "dashed": true,
   "start": false,
   "end": true,
   "source": "operator-laptop",
   "target": "restricted-automation-access",
   "label": "router scripts",
   "color": "#6d5a54"
  },
  {
   "id": "e098",
   "pts": [
    [
     885,
     3177
    ],
    [
     800,
     3177
    ],
    [
     800,
     3040
    ],
    [
     570,
     3040
    ]
   ],
   "kind": "L_mgt",
   "dashed": true,
   "start": false,
   "end": true,
   "source": "operator-laptop",
   "target": "password-manager",
   "label": "generated secrets",
   "color": "#6d5a54"
  },
  {
   "id": "e099",
   "pts": [
    [
     885,
     3109.5
    ],
    [
     824,
     3109.5
    ],
    [
     824,
     2764
    ],
    [
     570,
     2764
    ]
   ],
   "kind": "L_mgt",
   "dashed": true,
   "start": false,
   "end": true,
   "source": "operator-laptop",
   "target": "github",
   "label": "secrets",
   "color": "#6d5a54"
  },
  {
   "id": "e100",
   "pts": [
    [
     5232,
     3776
    ],
    [
     5232,
     3928
    ],
    [
     656,
     3928
    ],
    [
     656,
     2800
    ],
    [
     570,
     2800
    ]
   ],
   "kind": "L_mgt",
   "dashed": true,
   "start": false,
   "end": true,
   "source": "internet-check",
   "target": "github",
   "label": "dashboard buttons start workflows",
   "color": "#6d5a54"
  },
  {
   "id": "e101",
   "pts": [
    [
     570,
     2812
    ],
    [
     628,
     2812
    ],
    [
     628,
     3982
    ],
    [
     4749,
     3982
    ],
    [
     4749,
     2910
    ],
    [
     5155.8,
     2910
    ],
    [
     5155.8,
     2894
    ]
   ],
   "kind": "L_mgt",
   "dashed": true,
   "start": false,
   "end": true,
   "source": "github",
   "target": "container-git-mirror",
   "label": "mirror, hourly",
   "color": "#6d5a54"
  }
 ],
 "labels": [
  {
   "id": "Le025",
   "edge": "e025",
   "x": 320.0,
   "y": 1822.0,
   "h": 21,
   "kind": "L_net",
   "label": "HTTPS, MCP and OAuth paths only",
   "w": 242,
   "color": "#c2570c"
  },
  {
   "id": "Le026",
   "edge": "e026",
   "x": 2760.5,
   "y": 1556.0,
   "h": 21,
   "kind": "L_net",
   "label": "outbound tunnel (AI connector only)",
   "w": 252,
   "color": "#c2570c"
  },
  {
   "id": "Le027",
   "edge": "e027",
   "x": 4349.0,
   "y": 2012.0,
   "h": 21,
   "kind": "L_net",
   "label": "HTTP",
   "w": 30,
   "color": "#c2570c"
  },
  {
   "id": "Le028",
   "edge": "e028",
   "x": 4349.0,
   "y": 2159.0,
   "h": 21,
   "kind": "L_net",
   "label": "SQL",
   "w": 37,
   "color": "#c2570c"
  },
  {
   "id": "Le029",
   "edge": "e029",
   "x": 703.0,
   "y": 2270.0,
   "h": 21,
   "kind": "L_net",
   "label": "VPN",
   "w": 27,
   "color": "#c2570c"
  },
  {
   "id": "Le030",
   "edge": "e030",
   "x": 320.0,
   "y": 2343.0,
   "h": 21,
   "kind": "L_net",
   "label": "VPN tunnel",
   "w": 78,
   "color": "#c2570c"
  },
  {
   "id": "Le031",
   "edge": "e031",
   "x": 1130.0,
   "y": 2328.0,
   "h": 21,
   "kind": "L_net",
   "label": "DNS",
   "w": 23,
   "color": "#c2570c"
  },
  {
   "id": "Le032",
   "edge": "e032",
   "x": 2335.2,
   "y": 2738.0,
   "h": 21,
   "kind": "L_net",
   "label": "HTTPS from home and VPN to app names",
   "w": 278,
   "color": "#c2570c"
  },
  {
   "id": "Le033",
   "edge": "e033",
   "x": 777.0,
   "y": 3526.0,
   "h": 21,
   "kind": "L_net",
   "label": "via router",
   "w": 72,
   "color": "#c2570c"
  },
  {
   "id": "Le035",
   "edge": "e035",
   "x": 1660.0,
   "y": 1596.0,
   "h": 21,
   "kind": "L_net",
   "label": "certificate renewal over DNS",
   "w": 202,
   "color": "#c2570c"
  },
  {
   "id": "Le036",
   "edge": "e036",
   "x": 3163.0,
   "y": 2575.0,
   "h": 21,
   "kind": "L_net",
   "label": "own login",
   "w": 73,
   "color": "#c2570c"
  },
  {
   "id": "Le037",
   "edge": "e037",
   "x": 3246.2,
   "y": 2129.0,
   "h": 21,
   "kind": "L_net",
   "label": "proxy",
   "w": 46,
   "color": "#c2570c"
  },
  {
   "id": "Le038",
   "edge": "e038",
   "x": 3209.8,
   "y": 2295.0,
   "h": 21,
   "kind": "L_net",
   "label": "proxy",
   "w": 46,
   "color": "#c2570c"
  },
  {
   "id": "Le039",
   "edge": "e039",
   "x": 3187.4,
   "y": 2420.0,
   "h": 21,
   "kind": "L_net",
   "label": "proxy",
   "w": 46,
   "color": "#c2570c"
  },
  {
   "id": "Le043",
   "edge": "e043",
   "x": 3354.0,
   "y": 3850.0,
   "h": 21,
   "kind": "L_net",
   "label": "proxy to the Git mirror",
   "w": 162,
   "color": "#c2570c"
  },
  {
   "id": "Le047",
   "edge": "e047",
   "x": 3940.0,
   "y": 2194.0,
   "h": 21,
   "kind": "L_net",
   "label": "SQL",
   "w": 37,
   "color": "#c2570c"
  },
  {
   "id": "Le048",
   "edge": "e048",
   "x": 3248.0,
   "y": 3902.0,
   "h": 21,
   "kind": "L_net",
   "label": "smart home controls devices",
   "w": 189,
   "color": "#c2570c"
  },
  {
   "id": "Le102",
   "edge": "e102",
   "x": 3396.0,
   "y": 2056.0,
   "h": 21,
   "kind": "L_net",
   "label": "proxy to the Grocery app (home and VPN)",
   "w": 290,
   "color": "#c2570c"
  },
  {
   "id": "Le103",
   "edge": "e103",
   "x": 4902.0,
   "y": 3481.0,
   "h": 21,
   "kind": "L_net",
   "label": "events of the Grocery app",
   "w": 197,
   "color": "#c2570c"
  },
  {
   "id": "Le034",
   "edge": "e034",
   "x": 3176.0,
   "y": 1933.0,
   "h": 21,
   "kind": "L_sso",
   "label": "sign-on check",
   "w": 101,
   "color": "#8a6d00"
  },
  {
   "id": "Le040",
   "edge": "e040",
   "x": 3582.0,
   "y": 2037.0,
   "h": 21,
   "kind": "L_sso",
   "label": "sign-on",
   "w": 56,
   "color": "#8a6d00"
  },
  {
   "id": "Le042",
   "edge": "e042",
   "x": 3876.0,
   "y": 2355.0,
   "h": 21,
   "kind": "L_sso",
   "label": "login required",
   "w": 101,
   "color": "#8a6d00"
  },
  {
   "id": "Le044",
   "edge": "e044",
   "x": 4570.2,
   "y": 1516.0,
   "h": 21,
   "kind": "L_sso",
   "label": "sign-on: storage host",
   "w": 150,
   "color": "#8a6d00"
  },
  {
   "id": "Le045",
   "edge": "e045",
   "x": 4800.0,
   "y": 1536.0,
   "h": 21,
   "kind": "L_sso",
   "label": "sign-on: Git mirror",
   "w": 145,
   "color": "#8a6d00"
  },
  {
   "id": "Le046",
   "edge": "e046",
   "x": 2776.4,
   "y": 1775.0,
   "h": 21,
   "kind": "L_sso",
   "label": "sign-on: main hypervisor",
   "w": 176,
   "color": "#8a6d00"
  },
  {
   "id": "Le001",
   "edge": "e001",
   "x": 794.0,
   "y": 230.0,
   "h": 21,
   "kind": "L_ci",
   "label": "open PR",
   "w": 65,
   "color": "#2563b0"
  },
  {
   "id": "Le002",
   "edge": "e002",
   "x": 1064.8,
   "y": 298.8,
   "h": 21,
   "kind": "L_ci",
   "label": "required check: validate",
   "w": 168,
   "color": "#2563b0"
  },
  {
   "id": "Le003",
   "edge": "e003",
   "x": 1316.8,
   "y": 317.2,
   "h": 21,
   "kind": "L_ci",
   "label": "required check: plan",
   "w": 145,
   "color": "#2563b0"
  },
  {
   "id": "Le004",
   "edge": "e004",
   "x": 1368.0,
   "y": 503.0,
   "h": 21,
   "kind": "L_ci",
   "label": "infrastructure changed",
   "w": 166,
   "color": "#2563b0"
  },
  {
   "id": "Le005",
   "edge": "e005",
   "x": 1461.0,
   "y": 230.0,
   "h": 21,
   "kind": "L_ci",
   "label": "merged when both checks pass",
   "w": 206,
   "color": "#2563b0"
  },
  {
   "id": "Le006",
   "edge": "e006",
   "x": 1802.0,
   "y": 394.0,
   "h": 21,
   "kind": "L_ci",
   "label": "push",
   "w": 41,
   "color": "#2563b0"
  },
  {
   "id": "Le007",
   "edge": "e007",
   "x": 1952.0,
   "y": 558.5,
   "h": 21,
   "kind": "L_ci",
   "label": "after apply",
   "w": 79,
   "color": "#2563b0"
  },
  {
   "id": "Le008",
   "edge": "e008",
   "x": 2166.0,
   "y": 262.0,
   "h": 21,
   "kind": "L_ci",
   "label": "push, test files only",
   "w": 139,
   "color": "#2563b0"
  },
  {
   "id": "Le009",
   "edge": "e009",
   "x": 2298.0,
   "y": 214.0,
   "h": 21,
   "kind": "L_ci",
   "label": "release",
   "w": 56,
   "color": "#2563b0"
  },
  {
   "id": "Le010",
   "edge": "e010",
   "x": 2331.0,
   "y": 242.0,
   "h": 21,
   "kind": "L_ci",
   "label": "status of the DEV deploy",
   "w": 179,
   "color": "#2563b0"
  },
  {
   "id": "Le011",
   "edge": "e011",
   "x": 2827.0,
   "y": 333.0,
   "h": 21,
   "kind": "L_ci",
   "label": "validate and plan",
   "w": 117,
   "color": "#2563b0"
  },
  {
   "id": "Le012",
   "edge": "e012",
   "x": 3237.0,
   "y": 230.0,
   "h": 21,
   "kind": "L_ci",
   "label": "merge after the owner consents",
   "w": 209,
   "color": "#2563b0"
  },
  {
   "id": "Le013",
   "edge": "e013",
   "x": 3349.0,
   "y": 680.0,
   "h": 21,
   "kind": "L_ci",
   "label": "started by hand (a merge alone deploys nothing)",
   "w": 335,
   "color": "#2563b0"
  },
  {
   "id": "Le015",
   "edge": "e015",
   "x": 3282.0,
   "y": 822.5,
   "h": 21,
   "kind": "L_ci",
   "label": "classify",
   "w": 59,
   "color": "#2563b0"
  },
  {
   "id": "Le016",
   "edge": "e016",
   "x": 3437.0,
   "y": 918.0,
   "h": 21,
   "kind": "L_ci",
   "label": "yes",
   "w": 31,
   "color": "#2563b0"
  },
  {
   "id": "Le017",
   "edge": "e017",
   "x": 3584.0,
   "y": 822.0,
   "h": 21,
   "kind": "L_ci",
   "label": "no",
   "w": 25,
   "color": "#2563b0"
  },
  {
   "id": "Le018",
   "edge": "e018",
   "x": 3742.0,
   "y": 1032.5,
   "h": 21,
   "kind": "L_ci",
   "label": "allowed",
   "w": 53,
   "color": "#2563b0"
  },
  {
   "id": "Le019",
   "edge": "e019",
   "x": 4140.0,
   "y": 822.5,
   "h": 21,
   "kind": "L_ci",
   "label": "after apply",
   "w": 91,
   "color": "#2563b0"
  },
  {
   "id": "Le022",
   "edge": "e022",
   "x": 5368.0,
   "y": 822.5,
   "h": 21,
   "kind": "L_ci",
   "label": "passed",
   "w": 56,
   "color": "#2563b0"
  },
  {
   "id": "Le023",
   "edge": "e023",
   "x": 5544.0,
   "y": 543.0,
   "h": 21,
   "kind": "L_ci",
   "label": "creates tag",
   "w": 79,
   "color": "#2563b0"
  },
  {
   "id": "Le049",
   "edge": "e049",
   "x": 1736.0,
   "y": 685.0,
   "h": 21,
   "kind": "L_dep",
   "label": "terraform apply",
   "w": 109,
   "color": "#3c7d40"
  },
  {
   "id": "Le050",
   "edge": "e050",
   "x": 2221.0,
   "y": 1396.0,
   "h": 21,
   "kind": "L_dep",
   "label": "Ansible, Compose, smart-home twin",
   "w": 248,
   "color": "#3c7d40"
  },
  {
   "id": "Le051",
   "edge": "e051",
   "x": 3900.2,
   "y": 1374.0,
   "h": 21,
   "kind": "L_dep",
   "label": "terraform apply, main hypervisor",
   "w": 235,
   "color": "#3c7d40"
  },
  {
   "id": "Le052",
   "edge": "e052",
   "x": 4672.6,
   "y": 1476.0,
   "h": 21,
   "kind": "L_dep",
   "label": "terraform apply, storage host",
   "w": 206,
   "color": "#3c7d40"
  },
  {
   "id": "Le053",
   "edge": "e053",
   "x": 3765.8,
   "y": 1436.0,
   "h": 21,
   "kind": "L_dep",
   "label": "Ansible",
   "w": 51,
   "color": "#3c7d40"
  },
  {
   "id": "Le054",
   "edge": "e054",
   "x": 4378.4,
   "y": 1453.8,
   "h": 21,
   "kind": "L_dep",
   "label": "Ansible",
   "w": 53,
   "color": "#3c7d40"
  },
  {
   "id": "Le055",
   "edge": "e055",
   "x": 5210.8,
   "y": 1396.0,
   "h": 21,
   "kind": "L_dep",
   "label": "Ansible",
   "w": 53,
   "color": "#3c7d40"
  },
  {
   "id": "Le056",
   "edge": "e056",
   "x": 6014.8,
   "y": 1376.0,
   "h": 21,
   "kind": "L_dep",
   "label": "add-ons, automations",
   "w": 141,
   "color": "#3c7d40"
  },
  {
   "id": "Le057",
   "edge": "e057",
   "x": 2553.0,
   "y": 1382.0,
   "h": 21,
   "kind": "L_dep",
   "label": "source at the pinned commit",
   "w": 188,
   "color": "#3c7d40"
  },
  {
   "id": "Le058",
   "edge": "e058",
   "x": 3789.5,
   "y": 3240.0,
   "h": 21,
   "kind": "L_dep",
   "label": "image of the Grocery app",
   "w": 179,
   "color": "#3c7d40"
  },
  {
   "id": "Le059",
   "edge": "e059",
   "x": 3325.0,
   "y": 3267.0,
   "h": 21,
   "kind": "L_dep",
   "label": "Compose",
   "w": 72,
   "color": "#3c7d40"
  },
  {
   "id": "Le060",
   "edge": "e060",
   "x": 5407.6,
   "y": 3876.0,
   "h": 21,
   "kind": "L_mon",
   "label": "alerts",
   "w": 41,
   "color": "#c03535"
  },
  {
   "id": "Le061",
   "edge": "e061",
   "x": 5140.2,
   "y": 3251.0,
   "h": 21,
   "kind": "L_mon",
   "label": "service and certificate checks",
   "w": 201,
   "color": "#c03535"
  },
  {
   "id": "Le062",
   "edge": "e062",
   "x": 5950.6,
   "y": 3240.6,
   "h": 21,
   "kind": "L_mon",
   "label": "heartbeat per stream",
   "w": 156,
   "color": "#c03535"
  },
  {
   "id": "Le063",
   "edge": "e063",
   "x": 5744.8,
   "y": 3189.0,
   "h": 21,
   "kind": "L_mon",
   "label": "heartbeat: disks, updates",
   "w": 198,
   "color": "#c03535"
  },
  {
   "id": "Le064",
   "edge": "e064",
   "x": 5079.0,
   "y": 3810.0,
   "h": 21,
   "kind": "L_mon",
   "label": "heartbeats",
   "w": 74,
   "color": "#c03535"
  },
  {
   "id": "Le065",
   "edge": "e065",
   "x": 4320.0,
   "y": 3186.0,
   "h": 21,
   "kind": "L_mon",
   "label": "push notifications",
   "w": 129,
   "color": "#c03535"
  },
  {
   "id": "Le066",
   "edge": "e066",
   "x": 2882.0,
   "y": 2319.0,
   "h": 21,
   "kind": "L_mon",
   "label": "alerts, image updates",
   "w": 147,
   "color": "#c03535"
  },
  {
   "id": "Le067",
   "edge": "e067",
   "x": 3724.2,
   "y": 2745.0,
   "h": 21,
   "kind": "L_mon",
   "label": "metrics from every host",
   "w": 165,
   "color": "#c03535"
  },
  {
   "id": "Le068",
   "edge": "e068",
   "x": 3385.0,
   "y": 2683.0,
   "h": 21,
   "kind": "L_mon",
   "label": "reports, approval requests",
   "w": 197,
   "color": "#c03535"
  },
  {
   "id": "Le069",
   "edge": "e069",
   "x": 5616.0,
   "y": 2580.0,
   "h": 21,
   "kind": "L_mon",
   "label": "AI report (redacted input)",
   "w": 181,
   "color": "#c03535"
  },
  {
   "id": "Le070",
   "edge": "e070",
   "x": 6036.0,
   "y": 3716.0,
   "h": 21,
   "kind": "L_mon",
   "label": "outbound heartbeat (prepared)",
   "w": 197,
   "color": "#c03535"
  },
  {
   "id": "Le071",
   "edge": "e071",
   "x": 5336.0,
   "y": 1644.0,
   "h": 21,
   "kind": "L_mon",
   "label": "mail of the Grocery app",
   "w": 175,
   "color": "#c03535"
  },
  {
   "id": "Le095",
   "edge": "e095",
   "x": 4900.6,
   "y": 3265.0,
   "h": 21,
   "kind": "L_mon",
   "label": "monitors from code",
   "w": 135,
   "color": "#c03535"
  },
  {
   "id": "Le096",
   "edge": "e096",
   "x": 2687.0,
   "y": 3954.0,
   "h": 21,
   "kind": "L_mon",
   "label": "starts the AI report and the knowledge site",
   "w": 306,
   "color": "#c03535"
  },
  {
   "id": "Le072",
   "edge": "e072",
   "x": 3248.0,
   "y": 3114.0,
   "h": 21,
   "kind": "L_bak",
   "label": "writes",
   "w": 48,
   "color": "#157a83"
  },
  {
   "id": "Le073",
   "edge": "e073",
   "x": 3295.0,
   "y": 2843.0,
   "h": 21,
   "kind": "L_bak",
   "label": "dumps",
   "w": 54,
   "color": "#157a83"
  },
  {
   "id": "Le074",
   "edge": "e074",
   "x": 3765.0,
   "y": 2773.0,
   "h": 21,
   "kind": "L_bak",
   "label": "fixed command: dump and files",
   "w": 219,
   "color": "#157a83"
  },
  {
   "id": "Le075",
   "edge": "e075",
   "x": 4362.0,
   "y": 3105.0,
   "h": 21,
   "kind": "L_bak",
   "label": "backups over the storage-only network (no router)",
   "w": 344,
   "color": "#157a83"
  },
  {
   "id": "Le076",
   "edge": "e076",
   "x": 4855.0,
   "y": 3051.0,
   "h": 21,
   "kind": "L_bak",
   "label": "media",
   "w": 42,
   "color": "#157a83"
  },
  {
   "id": "Le077",
   "edge": "e077",
   "x": 4534.5,
   "y": 3294.0,
   "h": 21,
   "kind": "L_bak",
   "label": "encrypted upload",
   "w": 116,
   "color": "#157a83"
  },
  {
   "id": "Le078",
   "edge": "e078",
   "x": 4533.0,
   "y": 3321.0,
   "h": 21,
   "kind": "L_bak",
   "label": "media mirror",
   "w": 88,
   "color": "#157a83"
  },
  {
   "id": "Le079",
   "edge": "e079",
   "x": 5509.0,
   "y": 3280.0,
   "h": 21,
   "kind": "L_bak",
   "label": "full backup, interface settings",
   "w": 217,
   "color": "#157a83"
  },
  {
   "id": "Le080",
   "edge": "e080",
   "x": 3250.8,
   "y": 1496.0,
   "h": 21,
   "kind": "L_bak",
   "label": "router configuration (fixed command)",
   "w": 261,
   "color": "#157a83"
  },
  {
   "id": "Le081",
   "edge": "e081",
   "x": 5514.0,
   "y": 2049.0,
   "h": 21,
   "kind": "L_bak",
   "label": "backup",
   "w": 50,
   "color": "#157a83"
  },
  {
   "id": "Le082",
   "edge": "e082",
   "x": 5551.0,
   "y": 2212.5,
   "h": 21,
   "kind": "L_bak",
   "label": "configuration",
   "w": 101,
   "color": "#157a83"
  },
  {
   "id": "Le083",
   "edge": "e083",
   "x": 5524.0,
   "y": 2624.4,
   "h": 21,
   "kind": "L_bak",
   "label": "machine dumps",
   "w": 98,
   "color": "#157a83"
  },
  {
   "id": "Le084",
   "edge": "e084",
   "x": 4183.0,
   "y": 3830.0,
   "h": 21,
   "kind": "L_bak",
   "label": "machine dumps, nightly",
   "w": 161,
   "color": "#157a83"
  },
  {
   "id": "Le085",
   "edge": "e085",
   "x": 4745.0,
   "y": 2142.0,
   "h": 21,
   "kind": "L_bak",
   "label": "scan request to the photo app",
   "w": 214,
   "color": "#157a83"
  },
  {
   "id": "Le086",
   "edge": "e086",
   "x": 1379.0,
   "y": 712.0,
   "h": 21,
   "kind": "L_mgt",
   "label": "DEV operations: guests, images, databases",
   "w": 303,
   "color": "#6d5a54"
  },
  {
   "id": "Le087",
   "edge": "e087",
   "x": 2352.0,
   "y": 1188.0,
   "h": 21,
   "kind": "L_mgt",
   "label": "create or remove lab machines",
   "w": 206,
   "color": "#6d5a54"
  },
  {
   "id": "Le088",
   "edge": "e088",
   "x": 1302.0,
   "y": 3339.0,
   "h": 21,
   "kind": "L_mgt",
   "label": "remote control (outbound)",
   "w": 191,
   "color": "#6d5a54"
  },
  {
   "id": "Le089",
   "edge": "e089",
   "x": 1044.5,
   "y": 2844.0,
   "h": 21,
   "kind": "L_mgt",
   "label": "PRs, merges, workflow starts",
   "w": 208,
   "color": "#6d5a54"
  },
  {
   "id": "Le090",
   "edge": "e090",
   "x": 2062.0,
   "y": 2572.0,
   "h": 21,
   "kind": "L_mgt",
   "label": "SSH to DEV",
   "w": 78,
   "color": "#6d5a54"
  },
  {
   "id": "Le091",
   "edge": "e091",
   "x": 2363.4,
   "y": 1576.0,
   "h": 21,
   "kind": "L_mgt",
   "label": "runners poll GitHub, outbound only",
   "w": 246,
   "color": "#6d5a54"
  },
  {
   "id": "Le092",
   "edge": "e092",
   "x": 5132.0,
   "y": 3096.0,
   "h": 21,
   "kind": "L_mgt",
   "label": "Terraform state",
   "w": 105,
   "color": "#6d5a54"
  },
  {
   "id": "Le093",
   "edge": "e093",
   "x": 5492.0,
   "y": 2958.8,
   "h": 21,
   "kind": "L_mgt",
   "label": "steps",
   "w": 62,
   "color": "#6d5a54"
  },
  {
   "id": "Le094",
   "edge": "e094",
   "x": 5160.0,
   "y": 2638.979454,
   "h": 21,
   "kind": "L_mgt",
   "label": "fixed commands: reads and approved steps",
   "w": 302,
   "color": "#6d5a54"
  },
  {
   "id": "Le097",
   "edge": "e097",
   "x": 1424.0,
   "y": 3015.0,
   "h": 21,
   "kind": "L_mgt",
   "label": "router scripts",
   "w": 100,
   "color": "#6d5a54"
  },
  {
   "id": "Le098",
   "edge": "e098",
   "x": 800.0,
   "y": 3128.0,
   "h": 21,
   "kind": "L_mgt",
   "label": "generated secrets",
   "w": 124,
   "color": "#6d5a54"
  },
  {
   "id": "Le099",
   "edge": "e099",
   "x": 786.5,
   "y": 2764.0,
   "h": 21,
   "kind": "L_mgt",
   "label": "secrets",
   "w": 57,
   "color": "#6d5a54"
  },
  {
   "id": "Le100",
   "edge": "e100",
   "x": 2419.0,
   "y": 3928.0,
   "h": 21,
   "kind": "L_mgt",
   "label": "dashboard buttons start workflows",
   "w": 248,
   "color": "#6d5a54"
  },
  {
   "id": "Le101",
   "edge": "e101",
   "x": 2822.0,
   "y": 3982.0,
   "h": 21,
   "kind": "L_mgt",
   "label": "mirror, hourly",
   "w": 95,
   "color": "#6d5a54"
  }
 ],
 "legend": {
  "L_net": "traffic and network",
  "L_sso": "single sign-on",
  "L_ci": "CI/CD",
  "L_dep": "deployments",
  "L_mon": "monitoring and alerts",
  "L_bak": "backup and storage",
  "L_mgt": "management and agents"
 },
 "flows": {
  "Release to production": [
   "e001",
   "e002",
   "e003",
   "e004",
   "e005",
   "e006",
   "e007",
   "e008",
   "e009",
   "e010",
   "e011",
   "e012",
   "e013",
   "e014",
   "e015",
   "e016",
   "e017",
   "e018",
   "e019",
   "e020",
   "e021",
   "e022",
   "e023",
   "e049",
   "e050",
   "e051",
   "e052",
   "e053",
   "e054",
   "e055",
   "e056"
  ],
  "Backup": [
   "e072",
   "e073",
   "e074",
   "e075",
   "e076",
   "e077",
   "e078",
   "e079",
   "e080",
   "e081",
   "e082",
   "e083",
   "e084"
  ],
  "Sign-in (SSO)": [
   "e025",
   "e026",
   "e027",
   "e028",
   "e032",
   "e034",
   "e035",
   "e036",
   "e037",
   "e038",
   "e039",
   "e040",
   "e041",
   "e042",
   "e043",
   "e044",
   "e045",
   "e046",
   "e047"
  ],
  "Alerts": [
   "e060",
   "e061",
   "e062",
   "e063",
   "e064",
   "e065",
   "e066",
   "e067",
   "e068",
   "e069",
   "e070",
   "e071"
  ],
  "Management and agents": [
   "e024",
   "e086",
   "e087",
   "e088",
   "e089",
   "e090",
   "e091",
   "e092",
   "e093",
   "e094",
   "e095",
   "e096",
   "e097",
   "e098"
  ]
 },
 "date": "2026-12-23"
};
