# Stock Blood

A feature-preserving StockSense 3.0 engineering workspace using the Blood programming language, GitHub and Vercel.

**The existing StockSense feature set is the parity baseline. Nothing in the working app is intentionally removed or simplified.** The source archive and full web/Android assets remain in this repository. Blood is being introduced one domain operation at a time, behind a safe JavaScript compatibility fallback.

## Current implementation

- Original StockSense 3.0 app and Android bridge assets are preserved in `assets/` and `android/`.
- StockSense's existing screens, navigation, data model, local storage, sales, receipts, reports, supplier and purchase workflows remain intact.
- The Blood 0.0.30 domain library in `blood-core/` includes typed product, sale, supplier, purchase, movement, activity, settings and inventory-state models.
- The first Blood operation is compiled to WebAssembly and is wired into the shared stock-movement path. When the Wasm module is ready it validates stock changes; if Wasm cannot load, StockSense's original JavaScript stock rule stays active.
- The shared stock-movement handler is used by POS sales, purchase receiving, opening stock, product stock adjustments, manual stock-in/out and sale reversals.
- The original PWA install prompt, app manifest, icons and offline app shell are preserved.
- Automated Blood domain and browser-bridge tests are included.

## Feature parity checklist

| StockSense feature | Parity requireme¶»§q«^