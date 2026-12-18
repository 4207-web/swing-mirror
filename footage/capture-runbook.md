# Clip capture runbook (Brian's Windows PC)

How to fill one row of `footage/clip-queue.md`. Any run, live or scheduled, follows this and resumes at the first `todo` row.

## Setup facts

- Repo: `C:\Projects\Baseball Clips\swing-mirror` (push to `main`; GitHub Pages serves `site/`). Git sign-in is stored.
- Tools: yt-dlp, ffmpeg (winget, user PATH), Python at `C:\Python315\python.exe`, Node. In a new shell run
  `$env:Path = [Environment]::GetEnvironmentVariable('Path','Machine') + ';' + [Environment]::GetEnvironmentVariable('Path','User')`.
- Raw downloads go in `C:\Projects\Baseball Clips\raw\` (not in the repo, never Downloads).
- Commit as the repo's configured user; message files via `git commit -F` (PowerShell 5 mangles quotes in -m).

## Rules (from Brian)

- Head-on center-field camera only (behind the pitcher). The first live CF pass, no side replays, no invented frames.
- Top three teams per hitter as listed in `site/players.js`; one clip vs RHP and one vs LHP for each.
- Prefer later-career footage (better video) within a team, unless nothing usable exists.
- Pitcher hand must come from the game's box score, not the video title: `python -I scripts\hr-pitcher.py <bbref-id>:<year>:<season HR #>`.
  Bbref ids: griffke02, bondsba01, ortizda01, harpebr03, ramirma02, henderi01, judgeaa01, rodrial01, sosasa01, mcgwima01.
- If a slot has no usable footage after a reasonable search (about 10 candidates), mark it `none-found` with a note and move on.

## Steps for one slot

1. Search: `yt-dlp --flat-playlist --print "%(id)s | %(title)s" "ytsearch25:<Player> home run swing slow motion <year>"`.
   Baseball Swingpedia titles look like `<Player> Home Run Swing Slow Motion <year>-<n>(#<season HR>)`, which gives year and HR number.
2. Check pitcher hand for each candidate with `scripts\hr-pitcher.py` until one matches the slot.
3. Download to `raw\`: `yt-dlp -f "bv*[height<=1080][ext=mp4]+ba[ext=m4a]/b[ext=mp4]/b" --merge-output-format mp4 -o "<raw>\<player>-<clip>_<videoid>.%(ext)s" <url>`.
4. Make a 1 fps contact sheet (`fps=1,scale=240:-1,tile=8x12` with a timestamp) and look at it; then a 10 fps sheet of the first CF segment to find the cut. Reject the video if it has no CF angle.
5. Cut with `scripts\make-web-clips.ps1 -Src ... -Player <id> -Clip <year>-hr<N> -Bats <L|R> -Start <s> -End <s>`. Check one frame of each output.
6. Add the clip to `site/players.js` (team, year, label, pitcher, throws, game) and mark the queue row `done`.
7. After each hitter: bump the `?v=` cache-bust in `site/index.html` (write UTF-8 without BOM), validate with
   `node -e "global.window={};require('./site/players.js')"`, commit, push.
