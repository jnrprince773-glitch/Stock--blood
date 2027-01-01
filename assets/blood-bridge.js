/* Stock Blood WebAssembly bridge. The original StockSense JS path remains the
   compatibility fallback until Blood initialization completes. */
(() => {
  'use strict';
  const scriptUrl = document.currentScript?.src || new URL('./blood-bridge.js', location.href).href;
  const wasmUrl = new URL('./stock_blood.wasm', scriptUrl);
  let wasmExports = null;
  const bridge = {
    status: 'loading',
    get ready() { return wasmExports !== null; },
    readyPromise: null,
    nextStock(current, delta) {
      if (!wasmExports) return { available: false, ok: false, error: 'not_ready' };
      if (!Number.isSafeInteger(current) || !Number.isSafeInteger(delta) ||
          current < 0 || current > 2147483647 || delta < -2147483648 || delta > 2147483647 || current + delta > 2147483647) {
        return { available: false, ok: false, error: 'outside_wasm_integer_range' };
      }
      try {
        const next = wasmExports.stock_blood_next_stock(current, delta);
        if (next === -1) return { available: true, ok: false, error: 'invalid_quantity' };
        if (next === -2) return { available: true, ok: false, error: 'insufficient_stock' };
        if (next < 0) return { available: true, ok: false, error: 'invalid_inventory' };
        return { available: true, ok: true, stock: next };
      } catch (error) {
        console.error('Stock Blood WebAssembly operation failed:', error);
        return { available: true, ok: false, error: 'wasm_failure' };
      }
    }
  };

  window.¶»§q«^