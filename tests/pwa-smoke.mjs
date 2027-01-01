import assert from "node:assert/strict";
import fs from "node:fs";

const read = name => fs.readFileSync(new URL("../public/" + name, import.meta.url), "utf8");
const html = read("index.html");
const manifest = JSON.parse(read("manifest.webmanifest"));
const serviceWorker = read("service-worker.js");

assert.match(html, /id=["']pwaInstallPrompt["']/);
assert.match(html, /pwa\.js/);
assert.match(html, /blood-bridge\.js/);
assert.match(html, /app\.js/);
assert.equal(manifest.display, "standalone");
assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);
assert.ok(fs.existsSync(new URL("../public/icon-192.png", import.meta.url)));
assert.ok(fs.existsSync(new URL("../public/icon-512.png", import.meta.url)));
assert.match(serviceWorker, /addEventListener\(["']fetch["']/);
assert.ok(fs.existsSync(new URL("../public/stock_blood.wasm", import.meta.url)));
console.log("PASS PWA manifest, icons, install prompt, offline shell and Blood bridge output.");
