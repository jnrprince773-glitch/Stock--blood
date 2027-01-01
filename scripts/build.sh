#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

node scripts/prepare-app.mjs
bash scripts/build-blood.sh
cp integration/blood-bridge.js assets/blood-bridge.js
node scripts/integrate-blood.mjs

rm -rf public
mkdir -p public
cp -a assets/. public/
