from pathlib import Path
import json
import subprocess

ROOT = Path(__file__).resolve().parents[1]
subprocess.run(['node', str(ROOT / 'apply_pwa.cjs'), str(ROOT / 'assets')], cwd=ROOT, check=True)
assets = ROOT / 'assets'
manifest = json.loads((assets / 'manifest.webmanifest').read_text())
html = (assets / 'index.html').read_text()
sw = (assets / 'service-worker.js').read_text()
pwa_js = (assets / 'pwa.js').read_text()
assert manifest['display'] == 'standalone'
assert manifest['start_url'] == './index.html'
assert any(icon['sizes'] == '192x192' for icon in manifest['icons'])
assert any(icon['sizes'] == '512x512' for icon in manifest['icons'])
for name in ['icon-192.png', 'icon-512.png', 'service-worker.js', 'pwa.js', 'pwa.css']:
    assert (assets / name).is_file() and (assets / name).stat().st_size > 0, name
for marker in ['rel="manifest"', 'apple-mobile-web-app-capable', 'id="pwaInstallPrompt"']:
    assert marker in html, marker
for marker in ['beforeinstallprompt', 'appinstalled', 'Add to Home Screen', '7 * 24 * 60 * 60 * 1000', 'serviceWorker.register']:
    assert marker in pwa_js, marker
for marker in ['stocksense-shell-v2', './pwa.js', './pwa.css', "request.mode==='navigate'"]:
    assert marker in sw, marker
subprocess.run(['node', '--check', str(assets / 'pwa.js')], check=True)
subprocess.run(['node', '--check', str(assets / 'service-worker.js')], check=True)
subprocess.run(['node', '--check', str(ROOT / 'apply_pwa.cjs')], check=True)
print('PASS PWA manifest, icons, install prompt, build overlay and offline shell checks')
