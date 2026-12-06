#!/usr/bin/env bash
# Type check (whole project, then the sim with no DOM and no Node), validate data, run tests, cross-check the Python reference model.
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
echo "== team identities (draft data)"
node scripts/check-team-identities.ts | tail -4
echo "== sponsors and logo kits (draft data)"
node scripts/check-sponsors.ts | tail -3
echo "== cast names (draft data)"
node scripts/check-cast.ts | tail -6
echo "== tests"
node --test --test-reporter=spec "src/**/*.test.ts"
echo "== cross-check (Python reference vs TypeScript solver)"
if python3 -c "import scipy" 2>/dev/null; then
  python3 python/cross_check.py | tail -3
else
  echo "(skipped: python3 with scipy not found)"
fi
echo "== all checks passed"
