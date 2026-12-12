[CmdletBinding()]
param(
  [int[]]$Volumes = @(10,100,500,1000,2500,5000,7500,10000,12000,15000,17000,20000,25000,30000,35000,37000,40000,45000,50000),
  [string]$VmSsh = 'artur@127.0.0.1',
  [int]$VmSshPort = 2222,
  [string]$SshKey = "$env:USERPROFILE\.ssh\id_ed25519_geotracker",
  [string]$OutRoot = 'results\inc1',
  [int]$SettleSec = 60,
  # Start of a new series: empty the table before the first volume. Otherwise the data only grows.
  [switch]$Reset
)
$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding $false
$here = $PSScriptRoot
if (-not [System.IO.Path]::IsPathRooted($OutRoot)) { $OutRoot = Join-Path (Get-Location).Path $OutRoot }
for ($i = 1; $i -lt $Volumes.Count; $i++) {
  if ($Volumes[$i] -le $Volumes[$i - 1]) { throw 'Volumes must be strictly ascending: the database only grows.' }
}
New-Item -ItemType Directory -Force $OutRoot | Out-Null
$completed = @($Volumes | Where-Object { Test-Path (Join-Path $OutRoot ('objects-{0:00000}\track-measure\report\statistics.json' -f $_)) })
if ($Reset -and $completed.Count -gt 0) { throw "$OutRoot already has completed volumes. Drop -Reset to resume, or use another -OutRoot." }
if (-not $Reset -and $completed.Count -eq 0) { throw 'New series: run with -Reset.' }

# Keep the host awake and the screen on while the series runs (no power plan changes).
Add-Type -Name Power -Namespace Win32 -MemberDefinition '[DllImport("kernel32.dll")] public static extern uint SetThreadExecutionState(uint esFlags);'
[void][Win32.Power]::SetThreadExecutionState([uint32]2147483651)

Start-Transcript -Path (Join-Path $OutRoot 'run-all.log') -Append | Out-Null
try {
  $remote = @(
    'set -e',
    'cd /opt/geotracker',
    'sudo -n systemctl stop geotracker < /dev/null',
    'time sudo -n -H -u geotracker npm run prepare-volume -- --objects "$1" --grow ${2:-} < /dev/null',
    'sudo -n systemctl start geotracker < /dev/null',
    'systemctl is-active geotracker'
  )
  $sh = Join-Path $env:TEMP 'geotracker-prepare-remote.sh'
  [System.IO.File]::WriteAllText($sh, (($remote -join "`n") + "`n"), $utf8)
  $resetArg = if ($Reset) { '--reset' } else { '' }
  foreach ($n in $Volumes) {
    $dir = Join-Path $OutRoot ('objects-{0:00000}' -f $n)
    $done = Join-Path $dir 'track-measure\report\statistics.json'
    if (Test-Path $done) { "skip $n (already completed)"; continue }
    "##### volume $n started $(Get-Date -Format s)"
    New-Item -ItemType Directory -Force $dir | Out-Null
    $plog = Join-Path $dir 'prepare-volume.log'
    cmd /c "ssh.exe -i $SshKey -o IdentitiesOnly=yes -o BatchMode=yes -p $VmSshPort $VmSsh bash -s -- $n $resetArg < $sh > $plog 2>&1"
    $rc = $LASTEXITCODE
    $resetArg = ''
    Get-Content $plog | Select-Object -Last 14
    if ($rc -ne 0 -or -not (Select-String -Path $plog -Pattern 'PREPARE-VOLUME PASSED' -Quiet)) {
      throw "prepare-volume failed for $n (exit $rc), see $plog. VM service may be stopped."
    }
    $ok = $false
    for ($i = 0; $i -lt 30; $i++) {
      $c = (& curl.exe -k -s -o NUL -w '%{http_code}' ('https://127.0.0.1:3443/api/objects/object-{0:00000}/location' -f $n))
      if ($c -eq '200') { $ok = $true; break }
      Start-Sleep -Seconds 3
    }
    if (-not $ok) { throw "API did not come up for volume $n within 90 s" }
    # Let the VM finish writing out dirty pages after the load.
    Start-Sleep -Seconds $SettleSec
    $a = @('-NoProfile','-ExecutionPolicy','Bypass','-File',(Join-Path $here 'run-volume.ps1'),'-Objects',"$n",'-OutRoot',$OutRoot,'-Force')
    & powershell.exe @a
    if ($LASTEXITCODE -ne 0) { throw "run-volume failed for $n (exit $LASTEXITCODE)" }
    & powershell.exe -NoProfile -ExecutionPolicy Bypass -File (Join-Path $here 'collect-results.ps1') -Root $OutRoot
    "##### volume $n finished $(Get-Date -Format s)"
  }
  "ALL REQUESTED VOLUMES DONE"
}
finally {
  Stop-Transcript | Out-Null
  [void][Win32.Power]::SetThreadExecutionState([uint32]2147483648)
}