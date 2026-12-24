# Captions for posts

Pictures are rendered by `homelab/src/render.py` from `homelab/src/media.html`; the diagrams on them are drawn there, not taken from the map.

| Picture | Size | Caption |
| --- | --- | --- |
| [`map-1200x627.png`](map-1200x627.png) | 1200x627, Featured or link | My home platform, built like production: segmented networks, one way in through the VPN, an outbound tunnel only for the AI assistant, DEV with no route to production. Every box is on an interactive map linked from the showcase. |
| [`pipeline-1200x627.png`](pipeline-1200x627.png) | 1200x627, Featured or link | A release has to prove itself on DEV before it may touch production, and a risky infrastructure plan stops at a gate. |
| [`release-1080x1350.png`](release-1080x1350.png) | 1080x1350, post or carousel | From a branch to production in seven steps. A version tag means "ran and passed on production", not "merged". |
| [`backup-1080x1350.png`](backup-1080x1350.png) | 1080x1350, post or carousel | A backup counts only after it was restored. CI proves it every month on throwaway databases. |
| [`no-data-loss-1080x1350.png`](no-data-loss-1080x1350.png) | 1080x1350, post or carousel | One rule behind every design choice: no deployment may lose data for good. Four checks make it hold. |
| [`repository-1080x1350.png`](repository-1080x1350.png) | 1080x1350, post or carousel | One repository runs the house. People and AI agents read the same rules and use the same pipeline. |
