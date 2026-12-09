#!/bin/sh
# Stop gate: Claude can't end a turn with changes that break types or build.
# exit 2 = block + feed stderr back to Claude so it fixes it.
input=$(cat)
cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0

paths="src astro.config.mjs package.json tsconfig.json"
[ -z "$(git status --porcelain -- $paths)" ] && exit 0

# Skip if this exact tree already passed.
stamp="$(git rev-parse --git-dir)/claude-verify-ok"
hash=$( { git diff HEAD -- $paths; git ls-files -z -o --exclude-standard -- $paths | xargs -0 cat 2>/dev/null; } | shasum | cut -d' ' -f1)
[ -f "$stamp" ] && [ "$(cat "$stamp")" = "$hash" ] && exit 0

if out=$( { npm run --silent check && npm run --silent build; } 2>&1 ); then
  echo "$hash" > "$stamp"
  exit 0
fi

errors=$(printf '%s\n' "$out" | sed "s/$(printf '\033')\[[0-9;]*m//g" | grep -vE 'Deprecation|trace-deprecation' | grep -E -A3 'error|Error' | head -60)

# ponytail: one auto-fix round, then hand back to the human instead of looping.
if printf '%s' "$input" | grep -q '"stop_hook_active": *true'; then
  printf '{"systemMessage":"Gate still red after auto-fix attempt — check/build failing, review manually."}\n'
  exit 0
fi

printf 'Gate failed (npm run check && npm run build). Fix before finishing:\n%s\n' "$errors" >&2
exit 2
