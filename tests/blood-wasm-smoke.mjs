import assert from "node:assert/strict";
import fs from "node:fs";

const wasmPath = new URL("../public/stock_blood.wasm", import.meta.url);
const wasm = fs.readFileSync(wasmPath);
const { instance } = await WebAssembly.instantiate(wasm, {});
const nextStock = instance.exports.stock_blood_next_stock;

assert.equal(typeof nextStock, "function", "Blood must export stock_blood_next_stock");
const cases = [
  [10, 5, 15, "stock in"],
  [10, -4, 6, "stock out"],
  [0, 7, 7, "opening stock"],
  [2, -3, -2, "insufficient stock"],
  [10, 0, -1, "zero movement"],
  [-1, 1, -3, "invalid current stock"],
  [2147483647, 1, -3, "overflow"],
];
for (const [current, delta, expected, label] of cases) {
  assert.equal(nextStock(current, delta), expected, label);
}
console.log("PASS Blood WebAssembly stock-transition cases:", cases.length);
