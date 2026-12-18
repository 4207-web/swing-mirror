# Site

A plain static page (no build step). Pick a player, then one of their clips, pick which side they bat from, and the clip plays straight away. Options: 0.25×, 0.5× or 1× speed, loop on/off, and frame-by-frame stepping.

## Run it

Open `index.html` in a browser, or serve the folder:

```
cd site && python3 -m http.server 8000
```

then go to http://localhost:8000.

## Add a hitter

1. Put the trimmed head-on source clip in `clips/raw/`.
2. Run `scripts/make-web-clips.sh clips/raw/<file>.mp4 <player-id> <clip-id> <L|R> [start] [end]` (L/R = the side they actually batted from).
3. Add the player, or a new clip under an existing player, in `players.js`.
4. Bump the `?v=` number on the script and style tags in `index.html` so browsers fetch the new files.

Switch hitters (bats both sides) can later get a real clip for each side instead of a mirrored one: put a real clip of each side in the clip's folder as `left.mp4` and `right.mp4`.
