[CmdletBinding()]
param(
  [Parameter(Mandatory)][ValidateRange(1,50000)][int]$Objects,
  [string]$OutRoot = 'results\jmeter',
  [int]$PauseSec = 15,
  [switch]$Force
)
$ErrorActionPreference = 'Stop'
$runner = Join-Path $PSScriptRoot 'run-jmeter.ps1'
$base = 'https://127.0.0.1:3443/api/objects/'
function Get-Code($id) { (& curl.exe -k -s -o NUL -w '%{http_code}' "$base$id/location") }
$last = 'object-{0:00000}' -f $Objects
$next = 'object-{0:00000}' -f ($Objects + 1)
$c1 = Get-Code $last
$c2 = Get-Code $next
if ($c1 -ne '200') { throw "$last -> HTTP '$c1' (expected 200): volume not loaded?" }
if ($c2 -ne '404') { throw "$next -> HTTP '$c2' (expected 404): VM has more than $Objects objects?" }
"preflight OK: $last=200, $next=404"
$steps = @(@('location','warmup'), @('location','measure'), @('track','warmup'), @('track','measure'))
foreach ($s in $steps) {
  "=== objects=$Objects op=$($s[0]) mode=$($s[1]) ==="
  $a = @('-NoProfile','-ExecutionPolicy','Bypass','-File',$runner,'-Op',$s[0],'-Objects',"$Objects",'-Mode',$s[1],'-OutRoot',$OutRoot)
  if ($Force) { $a += '-Force' }
  & powershell.exe @a
  if ($LASTEXITCODE -ne 0) { throw "step failed: $($s -join ' ') (exit $LASTEXITCODE). Volume $Objects is INCOMPLETE." }
  Start-Sleep -Seconds $PauseSec
}
"volume $Objects done"