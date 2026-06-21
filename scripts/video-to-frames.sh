#!/usr/bin/env bash
# Convert a video into WebP frame sequences for scroll-scrubbing.
# Usage: scripts/video-to-frames.sh <input.mp4> <name> [fps] [quality]
# Output: public/frames/<name>/{desktop,mobile}/0000.webp ... + poster.webp
# Note: this ffmpeg build lacks libwebp, so frames go PNG -> cwebp.
set -euo pipefail

INPUT="${1:?usage: video-to-frames.sh <input.mp4> <name> [fps] [quality]}"
NAME="${2:?missing output name}"
FPS="${3:-12}"
QUALITY="${4:-72}"

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
OUT="$ROOT/public/frames/$NAME"
rm -rf "$OUT"
mkdir -p "$OUT/desktop" "$OUT/mobile"

extract() { # $1=width $2=outdir
  local TMP
  TMP="$(mktemp -d)"
  ffmpeg -v error -i "$INPUT" -vf "fps=$FPS,scale=$1:-2" -start_number 0 "$TMP/%04d.png"
  for f in "$TMP"/*.png; do
    cwebp -quiet -q "$QUALITY" "$f" -o "$2/$(basename "${f%.png}").webp"
  done
  rm -rf "$TMP"
}

extract 1920 "$OUT/desktop"
extract 960 "$OUT/mobile"

TMP_POSTER="$(mktemp -d)"
ffmpeg -v error -i "$INPUT" -vf "scale=1920:-2" -frames:v 1 "$TMP_POSTER/poster.png"
cwebp -quiet -q "$QUALITY" "$TMP_POSTER/poster.png" -o "$OUT/poster.webp"
rm -rf "$TMP_POSTER"

COUNT=$(ls "$OUT/desktop" | wc -l | tr -d ' ')
DESKTOP_SIZE=$(du -sh "$OUT/desktop" | cut -f1)
MOBILE_SIZE=$(du -sh "$OUT/mobile" | cut -f1)
echo "frames=$COUNT desktop=$DESKTOP_SIZE mobile=$MOBILE_SIZE -> $OUT"
