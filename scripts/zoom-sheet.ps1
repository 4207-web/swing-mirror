# 5 fps contact sheet of a time range, to find exact in/out points.
#   .\scripts\zoom-sheet.ps1 -Src raw.mp4 -Start 0 -End 6 -Out sheet.jpg
param([Parameter(Mandatory)] [string]$Src, [double]$Start = 0, [double]$End = 6, [Parameter(Mandatory)] [string]$Out)
$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')
$n = [math]::Ceiling(($End - $Start) * 5)
$rows = [math]::Ceiling($n / 10)
& ffmpeg -v error -y -ss $Start -to $End -i $Src -vf "fps=5,scale=180:-1,drawtext=text='%{pts\:hms}':x=2:y=2:fontsize=14:fontcolor=yellow:box=1:boxcolor=black,tile=10x$rows" -frames:v 1 $Out 2>$null
"note: timestamps in the sheet are offset by $Start s"
