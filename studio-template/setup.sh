#!/usr/bin/env bash
# One-time setup for a fresh cloud session. Safe to re-run.
set -e
command -v node >/dev/null || { echo "node 22+ required"; exit 1; }
command -v ffmpeg >/dev/null || (apt-get update -qq && apt-get install -y -qq ffmpeg)
npm ls playwright >/dev/null 2>&1 || npm i --no-save playwright >/dev/null 2>&1 || true
pip install -q numpy soundfile pillow faster-whisper rembg onnxruntime 2>&1 | tail -1 || true
command -v earshot >/dev/null || uv tool install "earshot[mcp] @ git+https://github.com/Leonxlnx/earshot" || pip install -q "earshot[mcp] @ git+https://github.com/Leonxlnx/earshot" || echo "earshot not installed -> use ffmpeg ebur128/silencedetect and say listening was not done"
mkdir -p project/build/img project/input project/assets build/sfx_raw build/music_mk
echo "setup done"
