#!/usr/bin/env bash
# Screenshot a site for its tile:  ./scripts/capture.sh <name> <url>
# Writes assets/shots/<name>.jpg (desktop) and <name>-tablet.jpg (portrait, for the tablet tile).
set -euo pipefail
name="${1:?usage: capture.sh <name> <url>}"; url="${2:?usage: capture.sh <name> <url>}"
CH="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
cd "$(dirname "$0")/../assets/shots"
shoot() { "$CH" --headless=new --disable-gpu --hide-scrollbars --window-size="$1" \
  --virtual-time-budget=8000 --screenshot="$2.png" "$url" 2>/dev/null
  sips -s format jpeg -s formatOptions 78 "$2.png" --out "$2.jpg" >/dev/null && rm "$2.png"; }
shoot 1440,900 "$name"
shoot 820,1180 "$name-tablet"
echo "shot: \"assets/shots/$name.jpg\",  shotTall: \"assets/shots/$name-tablet.jpg\""
