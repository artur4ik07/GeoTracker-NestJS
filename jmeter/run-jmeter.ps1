[CmdletBinding()]
param(
  [Parameter(Mandatory)][ValidateSet('location','track')][string]$Op,
  [Parameter(Mandatory)][ValidateRange(1,50000)][int]$Objects,
  [Parameter(Mandatory)][ValidateSet('warmup','measure')][string]$Mode,
  [int]$Threads = 50,
  [int]$RampUp = 10,
  [int]$Duration = 0,
  [int]$Seed = 0,
  [string]$TargetHost = '127.0.0.1',
  [int]$Port = 3443,
  [string]$VmSsh = 'artur@127.0.0.1',
  [int]$VmSshPort = 2222,
  [string]$SshKey = "$env:USERPROFILE\.ssh\id_ed25519_geotracker",
  [string]$OutRoot = 'results\jmeter',
  [switch]$NoVmMetrics,
  [switch]$Force
)
$ErrorActionPreference = 'Stop'
$utf8 = New-Object System.Text.UTF8Encoding $false
if ($Duration -le 0) { $Duration = if ($Mode -eq 'measure') { 120 } else { 30 } }
if ($Seed -le 0) { $Seed = if ($Mode -eq 'measure') { 2001 } else { 1001 } }
if (-not $env:JMETER_HOME) { throw 'JMETER_HOME is not set' }
$jm = Join-Path $env:JMETER_HOME 'bin\jmeter.bat'
if (-not (Test-Path $jm)) { throw "JMeter not found: $jm" }
$jmx = Join-Path $PSScriptRoot 'plans\geotracker.jmx'
if (-not (Test-Path $jmx)) { throw "Plan not found: $jmx" }
if (-not [System.IO.Path]::IsPathRooted($OutRoot)) { $OutRoot = Join-Path (Get-Location).Path $OutRoot }
$out = Join-Path $OutRoot ('objects-{0:00000}\{1}-{2}' -f $Objects, $Op, $Mode)
if (Test-Path $out) { if ($Force) { Remove-Item -Recurse -Force $out } else { throw "Output exists: $out (use -Force)" } }
New-Item -ItemType Directory -Force $out | Out-Null

$lastId = 'object-{0:00000}' -f $Objects
$code = (& curl.exe -k -s -o NUL -w '%{http_code}' "https://${TargetHost}:$Port/api/objects/$lastId/location")
if ($code -ne '200') { throw "API preflight failed for $lastId : HTTP '$code'" }

$javaLine = (cmd /c 'java -version 2>&1' | Select-Object -First 1)
$info = [ordered]@{
  started_local = (Get-Date).ToString('o'); op = $Op; mode = $Mode; objects = $Objects
  threads = $Threads; ramp_up_s = $RampUp; duration_s = $Duration; seed = $Seed
  host = $TargetHost; port = $Port; jmeter = '5.6.3'; java = "$javaLine"
}
[System.IO.File]::WriteAllText((Join-Path $out 'run-info.json'), ($info | ConvertTo-Json), $utf8)

$mp = $null
if (-not $NoVmMetrics) {
  & ssh.exe -i $SshKey -o IdentitiesOnly=yes -o BatchMode=yes -o ConnectTimeout=10 -p $VmSshPort $VmSsh 'true'
  if ($LASTEXITCODE -ne 0) { throw 'ssh to VM failed (key auth required). Fix ssh or use -NoVmMetrics.' }
  $count = [int][math]::Ceiling($Duration / 5.0) + 4
  $lines = @(
    'COUNT="$1"',
    'NODE_PID=$(systemctl show -p MainPID --value geotracker)',
    'echo "# node_pid=$NODE_PID count=$COUNT"',
    'vmstat -t -n 5 "$COUNT" &',
    'for i in $(seq 1 "$COUNT"); do',
    '  RSS=$(ps -o rss= -p "$NODE_PID" | tr -d " ")',
    '  echo "RSS $(date +%s) ${RSS:-NA}"',
    '  sleep 5',
    'done',
    'wait'
  )
  $sh = Join-Path $out 'vm-metrics.sh'
  [System.IO.File]::WriteAllText($sh, (($lines -join "`n") + "`n"), $utf8)
  $mp = Start-Process -FilePath 'ssh.exe' -ArgumentList @('-i',$SshKey,'-o','IdentitiesOnly=yes','-o','BatchMode=yes','-p',"$VmSshPort",$VmSsh,'bash','-s','--',"$count") `
    -RedirectStandardInput $sh -RedirectStandardOutput (Join-Path $out 'vm-metrics.log') `
    -RedirectStandardError (Join-Path $out 'vm-metrics.err') -NoNewWindow -PassThru
}

$jtl = Join-Path $out 'run.jtl'
$jmArgs = @('-n','-t',$jmx,'-l',$jtl,'-j',(Join-Path $out 'jmeter.log'),
  "-Jgthost=$TargetHost","-Jgtport=$Port","-JN=$Objects","-Jop=$Op","-Jthreads=$Threads",
  "-Jrampup=$RampUp","-Jduration=$Duration","-Jseed=$Seed",
  '-Jaggregate_rpt_pct1=90','-Jaggregate_rpt_pct2=95','-Jaggregate_rpt_pct3=99')
if ($Mode -eq 'measure') { $jmArgs += @('-e','-o',(Join-Path $out 'report')) }
& $jm @jmArgs
$jmExit = $LASTEXITCODE

if ($mp) { if (-not $mp.WaitForExit(40000)) { $mp.Kill(); 'WARNING: VM metrics process killed after timeout' } }
if ($jmExit -ne 0) { throw "JMeter exit code $jmExit" }

$rows = @(Import-Csv $jtl)
$bad = @($rows | Where-Object { $_.success -ne 'true' })
"samples=$($rows.Count) failed=$($bad.Count)"
if ($bad.Count -gt 0) { $bad | Group-Object responseCode, failureMessage | Sort-Object Count -Descending | Select-Object -First 5 Count, Name | Format-Table -AutoSize }
"out: $out"