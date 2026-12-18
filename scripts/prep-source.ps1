# Download a candidate video to raw\ and write a 1 fps contact sheet next to it.
#   .\scripts\prep-source.ps1 -Id nhI7Qds3t-Y -Name griffey-2009-hr11 [-Sheet <path.jpg>]
param([Parameter(Mandatory)] [string]$Id, [Parameter(Mandatory)] [string]$Name, [string]$Sheet)
$ErrorActionPreference = 'Continue'
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
$raw = Join-Path $PSScriptRoot '..\..\raw'
New-Item -ItemType Directory -Force $raw | Out-Null
$raw = (Resolve-Path $raw).Path
$out = Join-Path $raw "$Name`_$Id.mp4"
if (-not (Test-Path $out)) {
  & yt-dlp -q --no-warnings --no-playlist --match-filter "duration<600" -f "bv*[height<=1080][ext=mp4]+ba[ext=m4a]/b[ext=mp4]/b" --merge-output-format mp4 -o $out "https://www.youtube.com/watch?v=$Id"
}
if (-not (Test-Path $out)) { "SKIPPED $Id (missing or longer than 10 minutes)"; return }
if (-not $Sheet) { $Sheet = [IO.Path]::ChangeExtension($out, '.sheet.jpg') }
$dur = [double](& ffprobe -v error -show_entries format=duration -of csv=p=0 $out)
$rows = [math]::Max(1, [math]::Ceiling([math]::Min($dur, 120) / 8))
& ffmpeg -v error -y -t 120 -i $out -vf "fps=1,scale=240:-1,drawtext=text='%{pts\:hms}':x=4:y=4:fontsize=18:fontcolor=yellow:box=1:boxcolor=black,tile=8x$rows" -frames:v 1 $Sheet 2>$null
"$out | $([math]::Round($dur,1)) s | sheet $Sheet"
