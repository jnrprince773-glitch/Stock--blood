import { readFileSync } from "node:fs";

const manifest = JSON.parse(readFileSync(new URL("../tools/ai-ecosystem.json", import.meta.url), "utf8"));
const required = ["openworker", "context-mode", "openui", "infisical", "langbot", "strata", "unsloth"];
const ids = manifest.tools.map((tool) => tool.id);
const errors = [];

if (manifest.schemaVersion !== 1) errors.push("Unsupported schemaVersion.");
for (const id of required) {
  if (!ids.includes(id)) errors.push(`Missing tool entry: ${id}`);
}
if (new Set(ids).size !== ids.length) errors.push("Tool IDs must be unique.");
if (manifest.policy?.preserveStockSenseParity !== true) errors.push("StockSense parity policy must remain enabled.");
if (manifest.policy?.preserveBloodFallback !== true) errors.push("Blood fallback policy must remain enabled.");
if (manifest.policy?.secretsInRepository !== false) errors.push("Secrets must remain outside the repository.");

const serialized = JSON.stringify(manifest);
const suspicious = [
  /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/,
  /gh[pousr]_[A-Za-z0-9]{20,}/,
  /sk-[A-Za-z0-9_-]{20,}/,
  /xox[baprs]-[A-Za-z0-9-]{10,}/
];
if (suspicious.some((pattern) => pattern.test(serialized))) {
  errors.push("Possible credential material found in the ecosystem manifest.");
}

for (const tool of manifest.tools) {
  for (const field of ["name", "role", "scope", "integration", "status", "purpose"]) {
    if (!tool[field]) errors.push(`${tool.id}: missing ${field}`);
  }
}

if (errors.length) {
  console.error("AI ecosystem validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`AI ecosystem registry OK: ${ids.length} tools; StockSense parity and Blood fallback policies enabled.`);
