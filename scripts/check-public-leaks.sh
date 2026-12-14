#!/usr/bin/env bash
# Fetches public pages from a running PUBLIC build and fails if any text awaiting approval appears
# (including inside the client payload). Usage: scripts/check-public-leaks.sh [base-url]
set -u
BASE="${1:-http://localhost:3000}"
PAGES="ar ar/about ar/founder ar/team ar/journal ar/contact ar/consultations ar/services ar/who-we-serve ar/confidentiality ar/privacy"
for s in criminal-law civil-law commercial-law company-formation labor-law administrative-law military-law family-law; do PAGES="$PAGES ar/services/$s"; done
PATTERNS=("المقيدين على العريضة" "المليجي" "data-pending" "example-" "بانتظار اعتماد")
fail=0
for p in $PAGES; do
  html="$(curl -s "$BASE/$p")"
  for pat in "${PATTERNS[@]}"; do
    if grep -q -- "$pat" <<<"$html"; then echo "LEAK: /$p contains: $pat"; fail=1; fi
  done
done
[ $fail = 0 ] && echo "OK: no gated content in $(wc -w <<<"$PAGES") public pages"
exit $fail
