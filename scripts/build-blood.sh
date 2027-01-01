#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export PATH="${HOME}/.blood/bin:${PATH}"
cd "$ROOT/blood-core"
blood check
blood test
blood lint
blood build blood_core --target wasm32-unknown-unknown --emit cdylib -o ../assets/stock_blood.wasm
