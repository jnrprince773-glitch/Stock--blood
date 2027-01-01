# StockSense to Blood parity register

This register prevents a partial port from being presented as a finished replacement.

| Area | Reference behaviour to preserve | Current Blood status |
|---|---|---|
| Inventory arithmetic | Integer stock movements; no zero deltas; no negative stock; auditable movement metadata | Core rule implemented and consumed by the WebAssembly bridge |
| Product create/edit | Required name; unique SKU; barcode, supplier, description, category, cost, price, stock and min-stock fields | Model and validation parity in progress |
| Product delete/archive | Products referenced by sales, orders or movements archive; only unreferenced products permanently delete | Decision rule covered by Blood tests; UI remains original JS |
| Product restore | Archived product returns to active inventory and POS | Original JS workflow preserved; Blood port pending |
| POS | Basket, whole quantities, live stock validation, payment method, discounts and sale line snapshots | Checkout validation covered by Blood tests; sale orchestration remains original JS |
| Payment handling | Cash must cover total and calculates change; M-Pesa captures reference; credit requires customer name | Validation covered for cash/credit; M-Pesa reference storage remains original JS |
| Sales history/reversal | Search, period filters, receipts, CSV, owner-only reversal; reversal restores stock but does not reverse real payment | Original workflow preserved; Blood reversal orchestration pending¶»§q«^