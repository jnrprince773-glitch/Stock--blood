import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const assets = path.join(root, "assets");
const appPath = path.join(assets, "app.js");
const htmlPath = path.join(assets, "index.html");

let app = fs.readFileSync(appPath, "utf8");
const start = app.indexOf("function addMovementRecord(");
if (start < 0) throw new Error("StockSense shared addMovementRecord function was not found.");

const nextFunction = app.indexOf("\n  function ", start + 1);
const end = nextFunction < 0 ? app.indexOf("}", start) + 1 : nextFunction;
const block = app.slice(start, end);
const oldRule = "if(product.stock+delta<0)throw new Error(`Not enough stock for ${product.name} (available: ${product.stock}).`);product.stock+=delta;";
if (!block.includes(oldRule)) {
  throw new Error("StockSense stock rule differs from the reviewed baseline; Blood integration stopped rather than patching the wrong code.");
}

const bloodRule = "const bloodResult=window.StockBloodBridge?.nextStock(product.stock,delta);if(bloodResult?.available&&!bloodResult.ok){if(bloodResult.error==='insufficient_stock')throw new Error(`Not enough stock for ${product.name} (available: ${product.stock}).`);throw new Error('Stock change rejected by Blood validation.');}if(!bloodResult?.available&&product.stock+delta<0)throw new Error(`Not enough stock for ${product.name} (available: ${product.stock}).`);product.stock=bloodResult?.available?bloodResult.stock:product.stock+delta;";
const patchedBlock = block.replace(oldRule, bloodRule);
app = app.slice(0, start) + patchedBlock + app.slice(end);
fs.writeFileSync(appPath, app);

let html = fs.readFileSync(htmlPath, "utf8");
if (!html.includes("blood-bridge.js")) {
  const appScript = html.match(/<script\b[^>]*src=["'][^"']*app\.js["'][^>]*><\/script>/i);
  if (!appScript) throw new Error("StockSense app.js script tag was not found; Blood bridge was not injected.");
  html = html.replace(appScript[0], `<script defer src="./blood-bridge.js"></script>\n  ${appScript[0]}`);
}
fs.writeFileSync(htmlPath, html);
console.log("Blood WebAssembly bridge connected to the shared StockSense stock-movement function.");
