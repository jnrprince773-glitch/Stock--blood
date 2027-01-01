#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

node scripts/prepare-app.mjs
if [[ ! -s integration/stock_blood.wasm ]]; then
  echo "Missing compiled integration/stock_blood.wasm. Run npm run build:blood first." >&2
  exit 1
fi
cp integration/stock_blood.wasm assets/stock_blood.wasm
cp integration/blood-bridge.js assets/blood-bridge.js
node scripts/integrate-blood.mjs

rm -rf public
mkdir -p public
cp -a assets/. public/
