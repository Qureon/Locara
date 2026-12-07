#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"

echo "[1/6] Running Java 17 Core Gradle tests..."
(cd "$ROOT_DIR" && ./gradlew test --no-daemon)

echo "[2/6] Running Dashboard Python unittest suite..."
(cd "$ROOT_DIR" && python3 -m unittest discover -s dashboard/tests -p "test_*.py" -v)

echo "[3/6] Running Dashboard JS unit tests..."
(cd "$ROOT_DIR" && node --test dashboard/tests/test_js_modules.mjs)

echo "[4/6] Running Playwright integration unit tests..."
(cd "$ROOT_DIR" && node --test integrations/playwright/tests/playwright_locara.test.mjs)

echo "[5/6] Running Cucumber integration unit tests..."
(cd "$ROOT_DIR" && node --test integrations/cucumber/tests/cucumber_locara.test.mjs)

echo "[6/6] Checking TypeScript typecheck (when local tsc is installed) & modularity guard..."
for pkg in playwright cucumber; do
    tsc_bin="$ROOT_DIR/integrations/$pkg/node_modules/.bin/tsc"
    if [ -x "$tsc_bin" ]; then
        (cd "$ROOT_DIR/integrations/$pkg" && "$tsc_bin" --noEmit)
    else
        echo "Skipping tsc --noEmit for integrations/$pkg (node_modules not installed locally)."
    fi
done

(
    cd "$ROOT_DIR"
    python3 - <<'PY'
from pathlib import Path
import sys

exts = {".java", ".groovy", ".py", ".js", ".mjs", ".ts"}
roots = [
    Path("src/main"),
    Path("dashboard"),
    Path("integrations/katalon"),
    Path("integrations/playwright/src"),
    Path("integrations/cucumber/src"),
]
offenders = []
for root in roots:
    if not root.exists():
        continue
    for p in sorted(root.rglob("*")):
        if not p.is_file() or p.suffix not in exts:
            continue
        if root == Path("dashboard") and "tests" in p.parts:
            continue
        lines = len(p.read_text(encoding="utf-8").splitlines())
        if lines > 300:
            offenders.append((str(p), lines))
if offenders:
    for path, count in offenders:
        print(f"FAIL: {path} has {count} lines (max 300)")
    sys.exit(1)
print("PASS: All production source files are <= 300 lines.")
PY
)

echo "ALL LOCARA CHECKS PASSED."
