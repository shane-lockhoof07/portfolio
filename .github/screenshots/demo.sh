#!/usr/bin/env bash
# Build and serve one checkout's site, take its screenshots, stop it.
#
#   demo.sh <checkout dir> <before|after> <out dir> <page>...
#
# The tools come from the PR's checkout (after/), the site from <checkout dir>.
# SHOTS_PORT: another port than 8080.
set -euo pipefail
dir="$1" side="$2" out="$3"
shift 3
tools="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
port="${SHOTS_PORT:-8080}"
url="http://localhost:$port"

(cd "$dir" && npm ci --no-audit --no-fund && npx astro build)
(cd "$dir" && exec node node_modules/astro/bin/astro.mjs preview --port "$port") &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
for _ in $(seq 1 30); do
    curl -sf "$url/" >/dev/null && break
    sleep 1
done
curl -sf "$url/" >/dev/null

node "$tools/shoot.mjs" "$url" "$side" "$out" "$@"
