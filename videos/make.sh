#!/bin/bash
# videos/make.sh S01-L01 [more]   Speak, mix and render videos, then put them on the website.
# Needs Node 22, ffmpeg, Google Chrome, and `npm install kokoro-js` inside videos/voice.
set -e; HERE=$(cd "$(dirname "$0")" && pwd); OUT="$HERE/../web/public/videos"
for f in "$@"; do W=$(mktemp -d); cp -r "$HERE/kit/." "$HERE/$f/." "$W/"; mkdir -p "$W/out"
  (cd "$HERE/voice" && node speak.mjs "$W"); cp "$W/lines.js" "$HERE/$f/"
  cd "$W"; node song.js; node engine/render.js clip 0 "$(node -e "console.log(require('./score').DURATION)")"; node engine/render.js srt
  ffmpeg -y -loglevel error -i out/clip_*.mp4 -vf "hqdn3d=2:2:6:6,scale=1280:720:flags=lanczos" -c:v libx264 -crf 25 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 96k -movflags +faststart "$OUT/$f.mp4"; cp out/*.vtt "$OUT/$f.vtt"; ffmpeg -y -loglevel error -ss "$(node -p "const s=require('./score');s.L[s.lines[1].id].end")" -i "$OUT/$f.mp4" -frames:v 1 -q:v 3 "$OUT/$f.jpg"; echo "$f is on the website"
done
