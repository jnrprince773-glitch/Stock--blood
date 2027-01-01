import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const root = new URL('../', import.meta.url);
const wasm = fs.readFileSync(new URL('assets/stock_blood.wasm', root));
const { instance } = await WebAssembly.instantiate(wasm, {});
const stock = instance.exports.stock_blood_next_stock;
assert.equal(typeof stock, 'function', 'Blood WebAssembly export must exist');
for (const [current, delta, expected] of [[10, 5, 15], [10, -4, 6], [2, -3, -2], [10, 0, -1]]) {
  assert.equal(stock(current, delta), expected, `stock ${current} + ${delta}`);
}

const bridgeSource = fs.readFileSync(new URL('assets/blood-bridge.js', root), 'utf8');
const context = {
  window: { dispatchEvent() {} },
  document: { currentScript: { src: 'https://example.test/assets/blood-bridge.js' } },
  location: { href: 'https://example.test/assets/index.html' },
  URL,
  WebAssembly,
  CustomEvent: class CustomEvent { constructor(type) { this.type = type; } },
  console,
  fetch: async () => ({ ok: true, status: 200, arrayBuffer: async () => wasm }),
};
vm.runInNewContext(bridgeSource, context, { filename: 'blood-bridge.js' });
const bridge = context.window.StockBloodBridge;
assert.equal(await bridge.readyPromise, true);
assert.equal(bridge.status, 'ready');
assert.deepEqual(JSON.parse(JSON.stringify(bridge.nextStock(5, 2))), { available: true, ok: true, stock: 7 });
assert.equal(bridge.nextStock(2, -3).error, 'insufficient_stock')¶»§q«^