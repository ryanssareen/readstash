#!/usr/bin/env bash
# Deterministic DS build for Claude Design sync (readstash — shadcn/ui on Tailwind v4).
set -euo pipefail
cd "$(dirname "$0")/.."   # repo root
export PATH="$HOME/.local/node/bin:$PATH"

OUT="ds-lib"
rm -rf "$OUT"
# tsc via a dedicated tsconfig that inherits the app's @/ path alias (for cn).
# Emits to ds-lib/components/ui/* and ds-lib/lib/* (rootDir = src).
npx tsc -p .design-sync/tsconfig.ds.json

cat > "$OUT/package.json" <<'JSON'
{ "name": "readstash", "version": "0.1.0", "main": "components/ui/index.js", "types": "components/ui/index.d.ts" }
JSON

npx @tailwindcss/cli -i .design-sync/ds-input.css -o "$OUT/ds.css" --minify

echo "built $OUT ($(find "$OUT" -name '*.d.ts' | wc -l | tr -d ' ') .d.ts) + ds.css ($(wc -c < "$OUT/ds.css" | tr -d ' ') bytes)"
