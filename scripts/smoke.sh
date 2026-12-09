#!/bin/sh
# Smoke: build, boot prod server, assert key routes. Needs secrets:
#   infisical run -- npm run smoke
set -u
PORT=${SMOKE_PORT:-4399}
BASE="http://127.0.0.1:$PORT"
LOG=$(mktemp)

npm run --silent build >/dev/null 2>&1 || { echo "FAIL build"; exit 1; }
HOST=127.0.0.1 PORT=$PORT node dist/server/entry.mjs >"$LOG" 2>&1 &
PID=$!
trap 'kill $PID 2>/dev/null; rm -f "$LOG"' EXIT
curl -s -o /dev/null --retry 15 --retry-connrefused --retry-delay 1 "$BASE/api/health"

fail=0
# route expected-status
routes="/ 302|/en 200|/es 200|/api/health 200|/llms.txt 200|/admin 302"
if [ -n "${SUPABASE_URL:-}" ]; then
  routes="$routes|/blog/ 200|/admin/login 200"
else
  echo "skip /blog/ /admin/login — SUPABASE_URL not set (DB routes need secrets)"
fi
IFS='|'; set -f
for pair in $routes; do
  IFS=' '
  set -- $pair
  got=$(curl -s -o /dev/null -w '%{http_code}' "$BASE$1")
  if [ "$got" = "$2" ]; then echo "ok   $1 $got"; else echo "FAIL $1 want $2 got $got"; fail=1; fi
done

[ $fail -eq 0 ] || { echo "--- server log"; tail -30 "$LOG"; }
exit $fail
