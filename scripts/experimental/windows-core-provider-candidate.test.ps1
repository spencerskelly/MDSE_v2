# Build and verify a source-level Core interface candidate, without changing
# the review checkout, its artifacts, or the shipped application versions.
[CmdletBinding()]
param([Parameter(Mandatory)][string]$Binary,[Parameter(Mandatory)][string]$Sha256)
$ErrorActionPreference = 'Stop'
if (-not $IsWindows -or $env:GITHUB_ACTIONS -ne 'true') { throw 'Windows CI only' }
$repo = (Resolve-Path (Join-Path $PSScriptRoot '../..')).Path
$root = Join-Path $env:RUNNER_TEMP ('mdse-provider-core-candidate-' + [Guid]::NewGuid().ToString('N'))
function Invoke-Checked([string]$Exe,[string[]]$Arguments) {
    & $Exe @Arguments
    if ($LASTEXITCODE -ne 0) { throw "$Exe failed: $LASTEXITCODE" }
}
if (Test-Path -LiteralPath $root) { throw 'Candidate root already exists' }
Invoke-Checked git @('-C',$repo,'worktree','add','--detach',$root,'HEAD')
try {
    Invoke-Checked node @((Join-Path $PSScriptRoot 'windows-node-api/prepare-core-candidate.mjs'),$root)
    Push-Location -LiteralPath $root
    try {
        Invoke-Checked node @('--no-warnings','scripts/experimental/windows-node-api/explicit-core-provider.test.mjs',$Binary,$Sha256)
        # Build exact candidate source with the repository's existing toolchain.
        # No release version or distribution claimed from this disposable build.
        Invoke-Checked npm.cmd @('ci','--no-audit','--no-fund')
        Invoke-Checked npm.cmd @('run','check:types')
        Invoke-Checked npm.cmd @('run','build')
        Invoke-Checked npm.cmd @('run','check:workbench')
        Invoke-Checked npm.cmd @('run','check:testbench')
        Invoke-Checked npm.cmd @('run','check:importer')
        Invoke-Checked git @('diff','--stat')
        Write-Output 'MDSE-EXPLICIT-CORE-CANDIDATE: test, types and paired generated build passed; disposable only'
    } finally { Pop-Location }
} finally {
    Invoke-Checked git @('-C',$repo,'worktree','remove','--force',$root)
}
