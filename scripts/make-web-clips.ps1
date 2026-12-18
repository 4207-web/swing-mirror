# Windows version of make-web-clips.sh: writes site/media/<player>/<clip>/{left,right}.mp4
# from a source video, trimmed to [Start, End] seconds. Same encode settings as the .sh.
#   .\scripts\make-web-clips.ps1 -Src raw.mp4 -Player sosa -Clip 2001-hr40 -Bats R -Start 0 -End 4.2
param(
  [Parameter(Mandatory)] [string]$Src,
  [Parameter(Mandatory)] [string]$Player,
  [Parameter(Mandatory)] [string]$Clip,
  [Parameter(Mandatory)] [ValidateSet('L','R')] [string]$Bats,
  [double]$Start = 0,
  [double]$End = 0,
  [string]$Crop = ''   # optional ffmpeg crop, e.g. 'crop=640:480:140:0' to remove pillarbox bars
)
$ErrorActionPreference = 'Continue'
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
$out = Join-Path $PSScriptRoot "..\site\media\$Player\$Clip"
New-Item -ItemType Directory -Force $out | Out-Null
$trim = @('-ss', "$Start")
if ($End -gt 0) { $trim += @('-to', "$End") }
$enc = @('-an','-c:v','libx264','-preset','slow','-crf','20','-pix_fmt','yuv420p','-r','30','-movflags','+faststart')
$scale = "scale='min(1280,iw)':-2"
if ($Crop) { $scale = "$Crop,$scale" }
if ($Bats -eq 'L') { $orig = "$out\left.mp4"; $flip = "$out\right.mp4" } else { $orig = "$out\right.mp4"; $flip = "$out\left.mp4" }
& ffmpeg -y -loglevel error -i $Src @trim -vf $scale @enc $orig
& ffmpeg -y -loglevel error -i $Src @trim -vf "$scale,hflip" @enc $flip
"Wrote $orig (original) and $flip (mirrored)"
