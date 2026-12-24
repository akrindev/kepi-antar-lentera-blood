#!/bin/sh
set -eu
export PATH="$HOME/.blood/bin:$PATH"
blood check .
blood build . --target wasm32-unknown-unknown --emit cdylib --opt z -o game.wasm
mkdir -p dist
python3 - <<'PY'
import base64
from pathlib import Path
wasm = Path('game.wasm').read_bytes()
html = Path('host.html').read_text()
html = html.replace('__WASM_BASE64__', base64.b64encode(wasm).decode())
html = html.replace('__WASM_SIZE__', f'{len(wasm)/1024:.1f} KB')
Path('dist/index.html').write_text(html)
print(f'game.wasm {len(wasm)} bytes')
print(f'dist/index.html {len(html.encode())} bytes')
PY
