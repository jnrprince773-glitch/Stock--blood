#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export PATH="${HOME}/.blood/bin:${PATH}"

if ! command -v blood >/dev/null 2>&1; then
  curl -fsSL https://blood-lang.org/install.sh | sh
  export PATH="${HOME}/.blood/bin:${PATH}"
fi

cd "$ROOT/blood-core"
blood toolchain install 0.0.30
blood toolchain use 0.0.30
blood check
blood test
blood lint
blood build blood_core --target wasm32-unknown-unknown --emit cdylib -o "$ROOT/assets/stock_blood.wasm"

test -s "$ROOT/assets/stock_blood.wasm"
