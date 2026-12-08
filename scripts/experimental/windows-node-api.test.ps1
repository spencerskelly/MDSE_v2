# Build and load an isolated, unsigned synthetic addon. Never install it.
[CmdletBinding()]
param()
$ErrorActionPreference = 'Stop'
if (-not $IsWindows) { throw 'Windows required' }
$node = (Get-Command node -CommandType Application | Select-Object -First 1).Source
$nodeDir = Split-Path -Parent $node
$gyp = Join-Path $nodeDir 'node_modules/npm/node_modules/node-gyp/bin/node-gyp.js'
if (-not (Test-Path -LiteralPath $gyp -PathType Leaf)) { throw 'Bundled npm node-gyp unavailable; no implicit dependency install' }
$src = Join-Path $PSScriptRoot 'windows-node-api'
$root = Join-Path ([IO.Path]::GetTempPath()) ('mdse-addon-build-' + [Guid]::NewGuid().ToString('N'))
if (Test-Path -LiteralPath $root) { throw 'Build root already exists' }
New-Item -ItemType Directory -Path $root | Out-Null
try {
    foreach ($name in @('binding.gyp','addon.cc')) {
        $file = Join-Path $src $name
        Write-Output ("Source SHA256 {0}: {1}" -f $name,(Get-FileHash -LiteralPath $file -Algorithm SHA256).Hash)
        Copy-Item -LiteralPath $file -Destination $root
    }
    Write-Output ('Node: ' + (& $node --version))
    Write-Output ('node-gyp: ' + (& $node $gyp --version))
    & $node $gyp rebuild --directory $root --arch=x64
    if ($LASTEXITCODE -ne 0) { throw "Native build failed: $LASTEXITCODE" }
    $binary = Join-Path $root 'build/Release/mdse_directory_spike.node'
    $hash = (Get-FileHash -LiteralPath $binary -Algorithm SHA256).Hash.ToLowerInvariant()
    & $node (Join-Path $src 'load.test.mjs') $binary $hash
    if ($LASTEXITCODE -ne 0) { throw "Native load or probe failed: $LASTEXITCODE" }
} finally {
    # Only the newly created build directory, never the repository or a vault.
    Remove-Item -LiteralPath $root -Recurse -Force
}
