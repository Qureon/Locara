$ErrorActionPreference = "Stop"

$RootDir = (Resolve-Path (Join-Path $PSScriptRoot "..")).Path

function Resolve-PythonCommand {
    if (Get-Command python -ErrorAction SilentlyContinue) { return @("python") }
    if (Get-Command python3 -ErrorAction SilentlyContinue) { return @("python3") }
    if (Get-Command py -ErrorAction SilentlyContinue) { return @("py", "-3") }
    throw "Python 3 interpreter not found in PATH."
}

$PyCmd = Resolve-PythonCommand
$PyExe = $PyCmd[0]
$PyPrefix = if ($PyCmd.Count -gt 1) { $PyCmd[1..($PyCmd.Count - 1)] } else { @() }

Push-Location $RootDir
try {
    Write-Host "[1/6] Running Java 17 Core Gradle tests..."
    & (Join-Path $RootDir "gradlew.bat") test --no-daemon
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

    Write-Host "[2/6] Running Dashboard Python unittest suite..."
    & $PyExe @PyPrefix -m unittest discover -s (Join-Path "dashboard" "tests") -p "test_*.py" -v
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

    Write-Host "[3/6] Running Dashboard JS unit tests..."
    node --test (Join-Path "dashboard" (Join-Path "tests" "test_js_modules.mjs"))
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

    Write-Host "[4/6] Running Playwright integration unit tests..."
    node --test (Join-Path "integrations" (Join-Path "playwright" (Join-Path "tests" "playwright_locara.test.mjs")))
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

    Write-Host "[5/6] Running Cucumber integration unit tests..."
    node --test (Join-Path "integrations" (Join-Path "cucumber" (Join-Path "tests" "cucumber_locara.test.mjs")))
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

    Write-Host "[6/6] Checking TypeScript typecheck (when local tsc is installed) & modularity guard..."
    foreach ($pkg in @("playwright", "cucumber")) {
        $pkgDir = Join-Path "integrations" $pkg
        $tscCmd = Join-Path $pkgDir (Join-Path "node_modules" (Join-Path ".bin" "tsc.cmd"))
        if (Test-Path $tscCmd) {
            Push-Location $pkgDir
            try {
                & $tscCmd --noEmit
                if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
            } finally {
                Pop-Location
            }
        } else {
            Write-Host "Skipping tsc --noEmit for integrations/$pkg (node_modules not installed locally)."
        }
    }

    $modularityScript = @'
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
'@
    $modularityScript | & $PyExe @PyPrefix -
    if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

    Write-Host "ALL LOCARA CHECKS PASSED."
} finally {
    Pop-Location
}
