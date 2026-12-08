#!/usr/bin/env bash
# Curl the Caddy short links and the slash redirect, and check status + Location.
# Usage: scripts/check-redirects.sh [base-url]
# Default base URL is http://localhost:8080. Exits non-zero on the first mismatch
# after printing every row it checked.
set -u

BASE="${1:-http://localhost:8080}"
BASE="${BASE%/}"
fail=0

declare -A SOURCE=(
  [yt]=youtube
  [fb]=facebook
  [ig]=instagram
  [th]=threads
  [tg]=telegram
  [x]=x
  [vk]=vk
  [tt]=tiktok
)
declare -A TARGET=(
  [site]=https://oceanharness.com/
  [en]=https://oceanharness.com/en/
  [start]=https://oceanharness.com/start/
  [plugins]=https://oceanharness.com/plugins/
  [pass]=https://oceanpass.ru/
  [en-start]=https://oceanharness.com/en/start/
)
SOURCES=(yt fb ig th tg x vk tt)
TARGETS=(site en start plugins pass en-start)
FALLBACK="https://oceanharness.com/"

check() {
  local path="$1" expect_status="$2" expect_location="$3"
  local headers status location
  headers="$(curl -sI --path-as-is --max-redirs 0 --max-time 10 "${BASE}${path}")" || {
    echo "${path} -> curl-failed -> -"
    echo "FAIL ${path}: curl failed" >&2
    fail=1
    return
  }
  status="$(printf '%s\n' "$headers" | awk 'toupper($1) ~ /^HTTP/ { code=$2 } END { print code }')"
  location="$(printf '%s\n' "$headers" | awk 'BEGIN { IGNORECASE=1 } /^Location:/ { sub(/\r/, ""); sub(/^[^:]+:[[:space:]]*/, ""); print; exit }')"
  if [[ -z "$location" ]]; then
    echo "${path} -> ${status} -> -"
  else
    echo "${path} -> ${status} -> ${location}"
  fi
  if [[ "$status" != "$expect_status" || "$location" != "$expect_location" ]]; then
    echo "FAIL ${path}: expected ${expect_status} ${expect_location:-<no Location>}, got ${status} ${location:-<no Location>}" >&2
    fail=1
  fi
}

for src in "${SOURCES[@]}"; do
  for target in "${TARGETS[@]}"; do
    plain="${TARGET[$target]}?utm_source=${SOURCE[$src]}&utm_medium=social"
    campaign="${plain}&utm_campaign=reel_proxy"
    check "/go/${src}/${target}" 302 "$plain"
    check "/go/${src}/${target}/" 302 "$plain"
    check "/go/${src}/${target}/reel_proxy" 302 "$campaign"
    check "/go/${src}/${target}/reel_proxy/" 302 "$campaign"
  done
done

check "/go/tg/en-start/launch_week" 302 "https://oceanharness.com/en/start/?utm_source=telegram&utm_medium=social&utm_campaign=launch_week"
check "/go/tg/en-start/launch_week/" 302 "https://oceanharness.com/en/start/?utm_source=telegram&utm_medium=social&utm_campaign=launch_week"

check "/go/zz/site" 302 "$FALLBACK"
check "/go/zz/site/" 302 "$FALLBACK"
check "/go/yt/nope" 302 "$FALLBACK"
check "/go/yt/nope/" 302 "$FALLBACK"
check "/go/yt/pass/Reel-1" 302 "$FALLBACK"
check "/go/yt/pass/Reel-1/" 302 "$FALLBACK"
check "/go/yt/pass/a%2Fb" 302 "$FALLBACK"
check "/go/yt/pass/a%2Fb/" 302 "$FALLBACK"
check "/go/yt/pass/x?y" 302 "$FALLBACK"
check "/go/yt/pass/reel_proxy/extra" 302 "$FALLBACK"
check "/go" 302 "$FALLBACK"
check "/go/" 302 "$FALLBACK"

check "/start?utm_source=t" 301 "/start/?utm_source=t"
check "/start/" 200 ""
check "/en?utm_source=t" 301 "/en/?utm_source=t"
check "/plugins/figma?a=1" 301 "/plugins/figma/?a=1"
check "/plugins/figma" 301 "/plugins/figma/"

exit "$fail"
