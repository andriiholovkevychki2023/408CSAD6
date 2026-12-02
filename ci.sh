#!/usr/bin/env bash
# Build + test script for Linux / macOS. Used locally and by GitHub Actions.
set -euo pipefail
cd "$(dirname "$0")"

step() { echo; echo "==> $*"; }

step "Environment"
command -v node >/dev/null || { echo "ERROR: node not found"; exit 1; }
command -v npm  >/dev/null || { echo "ERROR: npm not found";  exit 1; }
echo "node $(node --version), npm $(npm --version), $(uname -s)"

step "Install dependencies"
if [ -f package-lock.json ]; then npm ci --no-audit --no-fund; else npm install --no-audit --no-fund; fi

step "Build (tsc)"
rm -rf build
npm run build

step "Create executables"
cp build/main.js build/hello.js
cat > build/hello <<'SH'
#!/usr/bin/env sh
exec node "$(dirname "$0")/hello.js" "$@"
SH
chmod +x build/hello
printf '@echo off\r\nnode "%%~dp0hello.js" %%*\r\n' > build/hello.cmd

step "Unit tests (vitest)"
npm test

step "Smoke test"
OUT="$(node build/hello.js)"
echo "$OUT"
echo "$OUT" | grep -q "Hello, World!" || { echo "ERROR: unexpected output"; exit 1; }

echo
echo "CI OK"
