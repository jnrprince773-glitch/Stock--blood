# Stock Blood

Blood-language engineering workspace for StockSense 3.0.

## Non-negotiable parity rule

StockSense remains the reference application. This repository is a parallel implementation workspace; it must not remove, silently replace, or downgrade any existing StockSense feature. The original web source archive is retained under `reference/` so behaviour can be compared while Blood modules are introduced.

## Feature parity checklist

- [ ] Product catalogue: create, edit, descriptions, stock levels, SKU/barcode, supplier details.
- [ ] Safe product removal: archive products referenced by sales, purchase orders, or movements; permanently delete unused products.
- [ ] Product archive filtering and restore.
- [ ] Point of sale / cart and checkout.
- [ ] Sales history, receipts, and exports.
- [ ] Suppliers and supplier details.
- [ ] Purchase orders and receiving workflow.
- [ ] Stock movements and movement history.
- [ ] Low-stock / operational alerts.
- [ ] Reports and summaries.
- [ ] Settings, business profile, currency, theme, and thresholds.
- [ ] Activity log.
- [ ] Responsive phone/tablet/desktop layouts and touch controls.
- [ ] PWA manifest, install prompt, icons, service worker, offline app-shell.
- [ ] Android WebView bridge assets and existing wrapper integration notes.
- [ ] Existing data schema, storage compatibility, exports/backups, and import behaviour.

## Technical approach

1. Preserve the working StockSense web client and its UX as the baseline.
2. Port domain rules and data operations into Blood in small, testable modules.
3. Keep the browser UI as a host layer while validating a Blood-to-WebAssembly boundary; do not assume unsupported browser APIs.
4. Add parity tests for every feature group before integrating the Blood module.
5. Run Blood checks/tests and existing StockSense browser/mobile smoke tests.
6. Only switch a feature to Blood after its behaviour matches the reference implementation.

## Blood toolchain

Blood is currently pre-1.0. Pin and record the exact toolchain version used for each tested change. Avoid cryptography/TLS packages unless their backend and audit status have been explicitly reviewed.

## Reference source and baseline

- Original source archive: `reference/StockSense-3.0-source.tar.gz`.
- Reference repository: https://github.com/jnrprince773-glitch/stocksense
- Reference QA and regression scripts are retained in the original repository.
- Existing StockSense production is not modified by this repository.
