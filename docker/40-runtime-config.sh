#!/bin/sh
# Writes runtime config from env vars so one image works across environments.
set -eu
esc() { printf '%s' "$1" | sed 's/\\/\\\\/g; s/"/\\"/g'; }
cat > /usr/share/nginx/html/config.js <<CFG
window.__CONFIG__ = {
  targetDate: "$(esc "$TARGET_DATE")",
  instagramUrl: "$(esc "$INSTAGRAM_URL")",
  telegramUrl: "$(esc "$TELEGRAM_URL")",
};
CFG
echo "runtime config written: TARGET_DATE=$TARGET_DATE"
