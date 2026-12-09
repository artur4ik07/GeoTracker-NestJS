[CmdletBinding()]
param(
  [string]$Root = 'results\jmeter',
  [string]$OutCsv = ''
)
$ErrorActionPreference = 'Stop'
$inv = [System.Globalization.CultureInfo]::InvariantCulture
if (-not [System.IO.Path]::IsPathRooted($Root)) { $Root = Join-Path (Get-Location).Path $Root }
if (-not $OutCsv) { $OutCsv = Join-Path $Root 'summary.csv' }
function Fmt($v, $d) { ([double]$v).ToString("F$d", $inv) }
$rows = New-Object System.Collections.ArrayList
foreach ($d in (Get-ChildItem $Root -Directory -Filter 'objects-*' | Sort-Object Name)) {
  $n = [int]($d.Name -replace '^objects-', '')
  foreach ($op in 'location','track') {
    $m = Join-Path $d.FullName "$op-measure"
    $r = [ordered]@{
      objects = $n; amount_x1e5 = ([double]$n / 1000.0).ToString('0.###', $inv); op = $op; status = 'not run'
      threads = ''; duration_s = ''; samples = ''; errors = ''; error_pct = ''
      throughput_rps = ''; mean_ms = ''; p95_ms = ''
      vm_cpu_busy_avg_pct = ''; vm_cpu_busy_max_pct = ''; vm_iowait_avg_pct = ''; vm_steal_avg_pct = ''
      vm_swap_in_out_max = ''; vm_mem_free_cache_min_mb = ''; node_rss_avg_mb = ''; node_rss_max_mb = ''; vm_rows_used = ''
    }
    if (Test-Path $m) {
      $statsFile = Join-Path $m 'report\statistics.json'
      if (-not (Test-Path $statsFile)) {
        $r['status'] = 'INCOMPLETE (no report)'
      } else {
        $t = (Get-Content $statsFile -Raw | ConvertFrom-Json).Total
        $info = Get-Content (Join-Path $m 'run-info.json') -Raw | ConvertFrom-Json
        $r['status'] = 'completed'
        $r['threads'] = $info.threads
        $r['duration_s'] = $info.duration_s
        $r['samples'] = $t.sampleCount
        $r['errors'] = $t.errorCount
        $r['error_pct'] = Fmt $t.errorPct 3
        $r['throughput_rps'] = Fmt $t.throughput 3
        $r['mean_ms'] = Fmt $t.meanResTime 1
        $r['p95_ms'] = Fmt $t.pct2ResTime 1
        $jtl = Join-Path $m 'run.jtl'
        $firstRow = (Get-Content $jtl -TotalCount 2)[1].Split(',')
        $lastRow = (Get-Content $jtl -Tail 1).Split(',')
        $startS = [int64]$firstRow[0] / 1000.0
        $endS = ([int64]$lastRow[0] + [int64]$lastRow[1]) / 1000.0
        $winFrom = $startS + [double]$info.ramp_up_s
        $log = Join-Path $m 'vm-metrics.log'
        if (Test-Path $log) {
          $lines = @(Get-Content $log)
          $hdr = $lines | Where-Object { $_ -match '^\s*r\s+b\s+swpd' } | Select-Object -First 1
          if ($hdr) {
            $names = @($hdr.Trim() -split '\s+')
            $ix = @{}
            for ($i = 0; $i -lt $names.Count; $i++) { $ix[$names[$i]] = $i }
            $busy = @(); $wa = @(); $st = @(); $sw = @(); $fc = @()
            $skippedFirst = $false
            foreach ($ln in $lines) {
              if ($ln -notmatch '^\s*\d+\s+\d+\s+\d+.*\d{2}:\d{2}:\d{2}\s*$') { continue }
              if (-not $skippedFirst) { $skippedFirst = $true; continue }
              $f = @($ln.Trim() -split '\s+')
              $ts = [DateTimeOffset]::ParseExact(($f[-2] + ' ' + $f[-1]), 'yyyy-MM-dd HH:mm:ss', $inv, [System.Globalization.DateTimeStyles]::AssumeUniversal).ToUnixTimeSeconds()
              if ($ts -lt ($winFrom + 5) -or $ts -gt ($endS + 1)) { continue }
              $busy += (100 - [double]$f[$ix['id']])
              $wa += [double]$f[$ix['wa']]
              $st += [double]$f[$ix['st']]
              $sw += ([double]$f[$ix['si']] + [double]$f[$ix['so']])
              $fc += (([double]$f[$ix['free']] + [double]$f[$ix['buff']] + [double]$f[$ix['cache']]) / 1024)
            }
            if ($busy.Count -gt 0) {
              $mb = $busy | Measure-Object -Average -Maximum
              $r['vm_cpu_busy_avg_pct'] = Fmt $mb.Average 1
              $r['vm_cpu_busy_max_pct'] = Fmt $mb.Maximum 1
              $r['vm_iowait_avg_pct'] = Fmt (($wa | Measure-Object -Average).Average) 1
              $r['vm_steal_avg_pct'] = Fmt (($st | Measure-Object -Average).Average) 1
              $r['vm_swap_in_out_max'] = Fmt (($sw | Measure-Object -Maximum).Maximum) 0
              $r['vm_mem_free_cache_min_mb'] = Fmt (($fc | Measure-Object -Minimum).Minimum) 0
              $r['vm_rows_used'] = $busy.Count
            }
            $rss = @()
            foreach ($ln in $lines) {
              if ($ln -match '^RSS\s+(\d+)\s+(\d+)\s*$') {
                $e = [int64]$Matches[1]
                if ($e -ge $winFrom -and $e -le ($endS + 1)) { $rss += ([double]$Matches[2] / 1024) }
              }
            }
            if ($rss.Count -gt 0) {
              $rb = $rss | Measure-Object -Average -Maximum
              $r['node_rss_avg_mb'] = Fmt $rb.Average 1
              $r['node_rss_max_mb'] = Fmt $rb.Maximum 1
            }
          }
        }
      }
    }
    [void]$rows.Add([pscustomobject]$r)
  }
}
if ($rows.Count -eq 0) { throw "no objects-* folders under $Root" }
$rows | Export-Csv $OutCsv -NoTypeInformation -Encoding UTF8
$rows | Format-Table objects, op, status, throughput_rps, mean_ms, p95_ms, errors, vm_cpu_busy_avg_pct, node_rss_max_mb, vm_rows_used -AutoSize
"csv: $OutCsv"