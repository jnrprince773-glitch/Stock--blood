const fs = require('node:fs');
const path = require('node:path');

const repoRoot = process.cwd();
const assetsDir = path.resolve(process.argv[2] || path.join(repoRoot, 'public', 'assets'));
const pwaDir = path.join(repoRoot, 'pwa');
const indexPath = path.join(assetsDir, 'index.html');
if (!fs.existsSync(indexPath)) throw new Error(`StockSense entry page not found: ${indexPath}`);

for (const file of ['manifest.webmanifest', 'service-worker.js', 'icon-192.png', 'icon-512.png', 'pwa.css', 'pwa.js']) {
  fs.copyFileSync(path.join(pwaDir, file), path.join(assetsDir, file));
}

let html = fs.readFileSync(indexPath, 'utf8');
const headLinks = [
  '<link rel="manifest" href="./manifest.webmanifest"/>',
  '<link rel="icon" type="image/png" sizes="192x192" href="./icon-192.png"/>',
  '<link rel="apple-touch-icon" href="./icon-192.png"/>',
  '<meta name="apple-mobile-web-app-capable" content="yes"/>',
  '<meta name="apple-mobile-web-app-title" content="StockSense"/>',
  '<meta name="apple-mobile-web-app-status-bar-style" content="default"/>',
  '<meta name="mobile-web-app-capable" content="yes"/>',
  '<link rel="stylesheet" href="./pwa.css"/>'
].join('\n');
if (!html.includes('rel="manifest" href="./manifest.webmanifest"')) {
  html = html.replace('</head>', `${headLinks}\n<script defer src="./pwa.js"></script>\n</head>`);
}
const installMarkup = `
<div class="pwa-install-backdrop" id="pwaInstallPrompt" aria-labelledby="pwaInstallTitle" aria-modal="true" role="dialog" hidden>
  <section class="pwa-install-modal">
    <div class="pwa-install-brand"><img src="./icon-192.png" width="54" height="54" alt="StockSense app icon"/><div><span class="pwa-install-eyebrow">YOUR WORKSPACE, ONE TAP AWAY</span><h2 id="pwaInstallTitle">Install StockSense</h2></div></div>
    <p class="pwa-install-copy">Add StockSense to your home screen for a full-screen app experience and quicker access to your shop workspace.</p>
    <ul class="pwa-install-benefits"><li>Opens like an app, without browser tabs</li><li>Loads offline after the first successful visit</li><li>Your data stays in this browser on this device</li></ul>
    <div class="pwa-install-help" id="pwaInstallHelp" hidden><strong>Install from your browser</strong><p id="pwaInstallInstructions">Open your browser menu and choose <b>Install app</b> or <b>Add to Home screen</b>.</p></div>
    <div class="pwa-install-actions"><button class="button primary" id="pwaInstallButton" type="button">Install on this device</button><button class="button" id="pwaInstallDismiss" type="button">Not now</button></div>
    <p class="pwa-install-footnote">Installation is optional. StockSense works in your browser too.</p>
  </section>
</div>`;
if (!html.includes('id="pwaInstallPrompt"')) html = html.replace('</body>', `${installMarkup}\n</body>`);
fs.writeFileSync(indexPath, html);
console.log('Applied StockSense PWA manifest, icons, install prompt and offline support.');
