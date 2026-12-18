# Site

A plain static page (no build step). Pick a player, pick which side they bat from, and the clip plays straight away. Options: 0.25×, 0.5× or 1× speed, loop on/off, and frame-by-frame stepping.

## Run it

Open `index.html` in a browser, or serve the folder:

```
cd site && python3 -m http.server 8000
```

then go to http://localhost:8000.

## Add a hitter

1. Put the trimmed head-on source clip in `clips/raw/`.
2. Run `scripts/make-web-clips.sh clips/raw/<file>.mp4 <id> <L|R>` (the side they actually batted from).
3. Add an entry to `players.js`.

Switch hitters (bats both sides) can later get a real clip for each side instead of a mirrored one: point `clips.L` and `clips.R` at the two real clips.
