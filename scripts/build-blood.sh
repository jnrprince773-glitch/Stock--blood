#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
export PATH="${HOME}/.blood/bin:${PATH}"

if ! command -v blood >/dev/null 2>&1; then
  curl -fsSL https://blood-lang.org/install.sh | sh
  export PATH="${HOME}/.blood/bin:${PATH}"
fi
if ! command -v clang >/dev/null 2>&1 || ! command -v wasm-ld >/dev/null 2>&1; then
  echo "Blood WebAssembly builds require Clang 16+ and wasm-ld." >&2
  exit 1
fi

cd "$ROOT/blood-core"
blood toolchain install 0.0.30
blood toolchain use 0.0.30
blood check
blood test --engine vm
blood lint
mkdir -p "$ROOT/integration"
blood build blood_core --target wasm32-unknown-unknown --emit cdylib -o "$ROOT/integration/stock_blood.wasm"
test -s "$ROOT/integration/stock_blood.wasm"
