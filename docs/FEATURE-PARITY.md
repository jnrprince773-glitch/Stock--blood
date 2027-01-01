# StockSense feature parity register

This is the acceptance baseline for every Stock Blood change. A Blood port is not complete merely because it compiles: each row must keep the same user-visible behaviour and data semantics.

| Area | Required behaviour | Current treatment |
|---|---|---|
| Dashboard | Business overview, key totals and navigation | Original StockSense UI preserved |
| Products | Create, edit, search, categories, descriptions, SKU/barcode, supplier, cost, price and stock fields | Original StockSense workflow preserved |
| Product archive | Archive products with linked sales, purchase orders or movements; permanently delete only unused products | Original StockSense workflow preserved |
| Restore | Restore archived products to active inventory and POS | Original StockSense workflow preserved |
| POS | Basket, whole quantities, stock checks, discount, customer, payment method and totals | Original StockSense workflow preserved |
| Payments | Cash received/change, M-Pesa reference capture and credit customer details | Original StockSense workflow preserved; no payment processing |
| Sales | History, filters, details, receipt, print, share and CSV export | Original StockSense workflow preserved |
| Sale reversal | Owner-only reversal; restore quantities; do not claim to reverse a real payment | Original StockSense workflow preserved |
| Suppliers | Supplier records and links to purchase orders/products | Original StockSense workflow preserved |
| Purchase orders | Create, status changes, view, receive once, cancel and record receiving movements | Original StockSense workflow preserved |
| Stock movements | Opening stock, stock in/out, adjustments, movement history and CSV export | Blood validates the shared stock transition; JS fallback remains |
| Alerts | Low-stock and operational alerts | Original StockSense workflow preserved |
| Reports | Business and stock summaries | Original StockSense workflow preserved |
| Settings | Business profile, owner/cashier role, currency, theme and thresholds | Original StockSense workflow preserved |
| Activity | Auditable recent activity list | Original StockSense workflow preserved |
| Mobile and tablet | Responsive layouts and touch controls | Browser regression suite retained |
| PWA | Manifest, icons, install prompt after workspace entry, offline shell and service worker | Original PWA layer reapplied at build |
| Android | Existing bridge assets and partial wrapper notes | Preserved; no new signed APK claimed |

## Blood rollout gates

1. The original app source is extracted from the preserved archive on every build.
2. The PWA overlay is applied without deleting existing screens or workflows.
3. Blood compiles to WebAssembly and exports the stock-transition function.
4. The bridge calls Blood only through the single shared stock-movement path.
5. If Blood cannot load, the original JavaScript stock rule remains available.
6. Blood and JavaScript results are tested for stock-in, stock-out, opening stock, zero movements, insufficient stock, invalid inventory and integer overflow.
7. Browser and mobile regression tests must pass before the branch is promoted.
8. New Blood modules are added one domain at a time, with matching parity tests before replacing any existing JavaScript behaviour.
