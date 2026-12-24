// Renders each diagram's HTML source to a PNG with Playwright.
// Usage: node diagrams/render.js   (from the repository root)
const path = require('path');
const { chromium } = require('playwright');
const jobs = [
  ['ai-workflow/src/agent-workflow.html', 'ai-workflow/agent-workflow.png'],
  ['ai-workflow/src/orchestration.html', 'ai-workflow/orchestration.png'],
  ['grocery/src/grocery-turn.html', 'grocery/assets/grocery-turn.png'],
  ['modernization/src/modernization.html', 'modernization/modernization.png'],
  ['homelab/src/pipeline.html', 'homelab/assets/pipeline.png'],
  ['homelab/src/architecture.html', 'homelab/assets/architecture.png'],
  ['homelab/src/risk-gate.html', 'homelab/assets/risk-gate.png'],
  ['homelab/src/backup.html', 'homelab/assets/backup.png'],
  ['distill/src/distill-pipeline.html', 'distill/assets/distill-pipeline.png'],
];
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1240, height: 900 }, deviceScaleFactor: 2 });
  for (const [src, out] of jobs) {
    await page.goto('file://' + path.resolve(src));
    await (await page.$('.card')).screenshot({ path: out, omitBackground: true });
    console.log(out);
  }
  await browser.close();
})();
