# StockSense 3.0 QA results

## PWA checks

- Manifest parses and declares standalone display, app scope and start URL.
- 192px and 512px PNG app icons are present.
- Entry-page build overlay injects manifest, install UI, PWA styles and PWA runtime.
- Install prompt appears after a user enters the workspace, not on the public landing screen.
- Native `beforeinstallprompt` flow is used when the browser provides it; browser-specific manual install instructions are available otherwise.
- Install prompt dismissal is remembered for seven days; installed/standalone contexts are suppressed.
- Service worker app-shell cache and offline navigation fallback are included.

## Regression coverage

- Product edit preserves all fields.
- Products with transaction history are archived and can be restored.
- Products without history can be permanently deleted.
- Responsive layout is checked at 320, 360, 390, 430 and 768 CSS pixels.
- Browser test includes a simulated native PWA install event and verifies the prompt opens after workspace entry.

Offline navigation was not tested in a real browser installation environment during this build; the service-worker script is syntax-checked and included in the generated app.
