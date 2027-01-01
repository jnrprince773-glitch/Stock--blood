import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const archive = path.join(root, "reference", "StockSense-3.0-source.tar.gz");
const assetsDir = path.join(root, "assets");
const testsDir = path.join(root, "tests");

if (!fs.existsSync(archive)) {
  throw new Error("The preserved StockSense source archive is missing: " + archive);
}

const listing = execFileSync("tar", ["-tzf", archive], { encoding: "utf8" });
const appEntry = listing.split(/\r?\n/).find(name => /(^|\/)assets\/app\.js$/.test(name));
if (!appEntry) {
  throw new Error("The source archive does not contain assets/app.js; refusing to build a partial app.");
}

const prefix = appEntry.slice(0, -("assets/app.js".length));
const temp = fs.mkdtempSync(path.join(os.tmpdir(), "stock-blood-source-"));
try {
  execFileSync("tar", ["-xzf", archive, "-C", temp], { stdio: "inherit" });
  const sourceAssets = path.resolve(temp, prefix, "assets");
  const sourceApp = path.join(sourceAssets, "app.js");
  const sourceIndex = path.join(sourceAssets, "index.html");
  const sourceStyles = path.join(sourceAssets, "styles.css");
  for (const file of [sourceApp, sourceIndex, sourceStyles]) {
    if (!fs.existsSync(file)) throw new Error("Required StockSense source file missing: " + file);
  }

  fs.rmSync(assetsDir, { recursive: true, force: true });
  fs.cpSync(sourceAssets, assetsDir, { recursive: true });

  const sourceTests = path.resolve(temp, prefix, "tests");
  if (fs.existsSync(sourceTests)) {
    fs.mkdirSync(testsDir, { recursive: true });
    fs.cpSync(sourceTests, testsDir, { recursive: true });
  }
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}

execFileSync(process.execPath, [path.join(root, "apply_pwa.cjs"), assetsDir], {
  cwd: root,
  stdio: "inherit"
});

console.log("Recovered complete StockSense source and applied the PWA install/offline layer.");
