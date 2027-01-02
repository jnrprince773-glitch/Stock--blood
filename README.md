# Stock Blood

A feature-preserving StockSense 3.0 workspace. The original StockSense source archive is the reference implementation; Blood is introduced incrementally for selected domain operations, with the original JavaScript behaviour retained as a fallback.

## Non-negotiable feature parity

Stock Blood must preserve the full working StockSense feature set:

- Product catalogue: create, edit, search, SKU/barcode, descriptions, categories, supplier links, costs, prices, stock and minimum-stock levels.
- Safe product removal: archive products referenced by sales, purchase orders or movements; permanently delete unused products; filter and restore archived products.
- Point of sale: basket, quantities, stock checks, discounts, customer details, cash/change, M-Pesa reference capture and credit sales.
- Sales history, sale details, receipts, printing, sharing, exports and owner-controlled reversals.
- Supplier directory and supplier details.
- Purchase orders: create, edit/status handling, receive stock once, cancel and view order details.
- Stock in/out/adjustment, movement history and CSV exports.
- Low-stock and operational alerts.
- Reports and business summaries.
- Business settings, owner/cashier roles, currency, theme and stock thresholds.
- Activity history.
- Responsive phone, tablet and desktop layouts, including touch-friendly controls.
- PWA manifest, icons, install prompt after entering the workspace, offline app shell and service-worker behaviour.
- Existing Android WebView bridge assets and wrapper notes.

No feature is intentionally removed or replaced by the Blood experiment.

## Architecture

- `reference/StockSense-3.0-source.tar.gz` is the preserved original application source.
- The build extracts the original app, applies the PWA layer, then adds the Blood bridge.
- Blood initially owns one narrow, shared domain operation: validating stock transitions.
- The shared StockSense movement function is used by POS sales, purchase receiving, opening stock, manual stock-in/out, adjustments and sale reversals. That path calls Blood WebAssembly when it is ready.
- If WebAssembly is unavailable, the existing JavaScript stock validation remains active. A failed Blood load must never make the app unusable.
- All other StockSense screens and workflows remain the original application until each Blood module passes parity tests.
- The compiled WebAssembly artifact is committed under `integration/` by CI. Vercel only needs to copy this verified artifact; it does not need to install a native compiler.

## Build and test

Requirements: Node.js 22+, Python 3.12+, tar, Clang 16+ and LLD for compiling Blood.

```bash
npm run build:blood
npm run build
npm test
npm run test:browser
```

CI compiles Blood, runs its tests in the VM, builds WebAssembly, commits the reproducible module, and then builds the complete StockSense app. The Vercel build uses the committed module, extracts the preserved app source, applies PWA assets, wires the bridge and creates `public/`.

## AI development ecosystem

The seven requested tools are registered with runtime boundaries, setup requirements and security rules in [docs/AI-ECOSYSTEM.md](docs/AI-ECOSYSTEM.md). The registry is validated by `npm run check:ai-ecosystem` and CI.

These are optional development/service integrations, not seven packages inside the production PWA. Desktop agents and local inference/training run on a workstation; LangBot and Infisical require separate service/account configuration; OpenUI is prototyped separately before any production adoption. No credentials are stored in Git.

## Data and release notes

StockSense currently stores workspace data in the browser on the current device. This repository does not add cloud synchronisation, server-side storage or an app sign-in system. Export backups regularly and avoid shared/public devices for business data. M-Pesa references are recorded as text; StockSense does not process or verify payments.

The repository includes a partial Android wrapper, not the original complete Android Studio/Gradle project or its private release-signing key. A newly signed APK cannot be assumed to install as an in-place update over an existing APK.

Blood is early pre-alpha and can change without backward compatibility before 1.0. It is used here behind a compatibility boundary, not for cryptography, payment processing or security-sensitive operations. We only expand its responsibility after compiler, runtime, browser and feature-parity tests pass.
