#!/usr/bin/env bash
# Type check (whole project, then the sim with no DOM and no Node), validate data, run tests.
set -euo pipefail
cd "$(dirname "$0")/.."

# Find @types/node: a local install first, then the shared tools folder used in the cloud workspace.
TYPE_ROOT_ARGS=()
if [ ! -d node_modules/@types/node ] && [ -d /opt/npm-tools/node_modules/@types/node ]; then
  TYPE_ROOT_ARGS=(--typeRoots /opt/npm-tools/node_modules/@types)
fi

echo "== types (whole project)"
tsc -p tsconfig.json "${TYPE_ROOT_ARGS[@]}"
echo "== types (src/sim: no DOM, no Node)"
tsc -p tsconfig.sim.json
echo "== data"
node scripts/validate-data.ts
echo "== tests"
node --test --test-reporter=spec "src/**/*.test.ts"
echo "== all checks passed"
