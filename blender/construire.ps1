# Reconstruit les modèles Blender du jeu sous Windows (équivalent de construire.sh, les trois en parallèle).
# Usage : powershell -ExecutionPolicy Bypass -File blender\construire.ps1 [armes persos decor]
# Blender est cherché dans $env:BLENDER_EXE, puis Steam, puis Program Files.
param([Parameter(ValueFromRemainingArguments = $true)][string[]]$quoi)
$ErrorActionPreference = 'Stop'
if (-not $quoi) { $quoi = 'armes', 'persos', 'decor' }
$racine = Split-Path $PSScriptRoot
$scripts = @{ armes = 'weapons.py'; persos = 'characters.py'; decor = 'props.py' }
$exe = @($env:BLENDER_EXE, "${env:ProgramFiles(x86)}\Steam\steamapps\common\Blender\blender.exe") +
  @(Get-ChildItem "$env:ProgramFiles\Blender Foundation\*\blender.exe" -ErrorAction SilentlyContinue | Sort-Object FullName -Descending | ForEach-Object FullName) |
  Where-Object { $_ -and (Test-Path $_) } | Select-Object -First 1
if (-not $exe) { throw 'Blender introuvable : indique son chemin dans $env:BLENDER_EXE' }
$tmp = Join-Path $env:TEMP 'maison-royale-blender'; New-Item -ItemType Directory -Force $tmp | Out-Null
$procs = foreach ($q in $quoi) {
  if (-not $scripts[$q]) { throw "Modèle inconnu : $q (armes, persos ou decor)" }
  $a = "-b --factory-startup --python-exit-code 1 --python-expr `"import sys; sys.dont_write_bytecode=True; sys.path.insert(0, r'$PSScriptRoot')`" --python `"$PSScriptRoot\$($scripts[$q])`" -- `"$racine`""
  $p = Start-Process $exe -ArgumentList $a -NoNewWindow -PassThru -RedirectStandardOutput "$tmp\$q.log" -RedirectStandardError "$tmp\$q.err"
  $null = $p.Handle; [pscustomobject]@{ nom = $q; p = $p }
}
foreach ($x in $procs) {
  $x.p.WaitForExit()
  if ($x.p.ExitCode) { Get-Content "$tmp\$($x.nom).err" -Tail 15; throw "Échec de $($x.nom) (détails : $tmp)" }
  $glb = "$racine\public\models\$($x.nom).glb"
  node "$PSScriptRoot\compresser.mjs" $glb $glb | Out-Null
  if ($LASTEXITCODE) { throw "Échec de la compression de $($x.nom)" }
  "$($x.nom) : $([int]((Get-Item $glb).Length / 1KB)) Ko"
}