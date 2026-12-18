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

## Swing notes

Under the video are two panels. The side that matches what you're watching is highlighted.

- **Original: what people say.** Researched quotes from scouts, coaches and writers, with source links, in `sentiment.js`.
- **Mirrored: Brian's analysis.** One file per hitter in `analysis/<player-id>.md`. Write below the comment box at the top: blank line for a new paragraph, `- ` for bullets, `**bold**`. Until there's text, the site says "Not written yet."

## Flagging a clip (review mode)

Open the site once with `?review` on the end of the URL (e.g. https://swingmirror.blog/site/?review). The browser remembers it; `?review=0` turns it off. Review mode adds a "Flag this clip" checkbox under the video and an "Edit this analysis on GitHub" link.

Review mode shows two checkboxes under the video:

- **Looks great**: you've reviewed the clip and like the quality. Opens a prefilled issue labelled `clip-approved`.
- **Flag this clip**: grainy or wrong. Opens a prefilled issue labelled `clip-flag` with a checklist of what's wrong.

Next to them are two ratings for clips that look great: **Quality** (Good / HD clear) and **Smoothness** (Smooth / A bit choppy). Pick them before ticking Looks great and they're pre-ticked in the new issue. To change a rating later, tick a different box in the issue on GitHub (clicking a rating on the site opens the issue).

Submit the issue and the mark is saved, on any device. The clip list shows ✓ for clips that look great (with their ratings) and ⚑ for flagged ones. To clear a mark, close its issue (Claude closes flag issues after fixing the clip).
