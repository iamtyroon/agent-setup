# Windows PowerShell 5.1+
$ErrorActionPreference = "Stop"
& node (Join-Path $PSScriptRoot "scripts/install-skills.mjs") @args
exit $LASTEXITCODE
