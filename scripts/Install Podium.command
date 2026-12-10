#!/bin/bash
# Builds Podium.app from source and puts it into Applications.
# First run: right-click this file > Open (macOS asks once because it came from the internet).
set -e
cd "$(dirname "$0")/.."

echo ""
echo "  Podium – building the Mac app"
echo "  ------------------------------"

if ! command -v npm >/dev/null 2>&1; then
  for p in /opt/homebrew/bin /usr/local/bin; do [ -x "$p/npm" ] && export PATH="$p:$PATH"; done
fi
if ! command -v npm >/dev/null 2>&1; then
  echo ""
  echo "  Node.js is needed once to build the app."
  echo "  Install it with:  brew install node"
  echo "  or download it from https://nodejs.org, then run this file again."
  echo ""
  read -n 1 -s -r -p "  Press any key to close…"; exit 1
fi

echo "  1/3  Downloading the parts (first time 1–2 minutes)…"
npm install --no-audit --no-fund --loglevel=error

ARCH=$(uname -m); [ "$ARCH" = "arm64" ] && EB_ARCH="--arm64" || EB_ARCH="--x64"
echo "  2/3  Building Podium.app…"
CSC_IDENTITY_AUTO_DISCOVERY=false npx electron-builder --mac dir $EB_ARCH >/tmp/podium-build.log 2>&1 || {
  echo "  Build failed. Details: /tmp/podium-build.log"; tail -20 /tmp/podium-build.log
  read -n 1 -s -r -p "  Press any key to close…"; exit 1; }

APP=$(find dist -maxdepth 2 -name "Podium.app" -type d | head -1)
# Local signature so macOS runs it without complaint on this Mac.
codesign --force --deep --sign - "$APP" >/dev/null 2>&1 || true
xattr -cr "$APP" 2>/dev/null || true

echo "  3/3  Installing into Applications…"
DEST="/Applications"
[ -w "$DEST" ] || DEST="$HOME/Applications"; mkdir -p "$DEST"
rm -rf "$DEST/Podium.app"
cp -R "$APP" "$DEST/"

echo ""
echo "  Done: $DEST/Podium.app"
echo "  Tip: right-click any PDF > Open With > Podium"
echo ""
open "$DEST/Podium.app"
