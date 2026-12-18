# Swing Mirror

Mirrored baseball swings: what famous hitters look like batting from the other side of the plate, from the head-on (center-field camera) angle.

**Private repo.** Footage here is unlicensed and used only for internal viability tests. Do not make this repo public until clips are replaced with licensed or openly licensed footage.

## Layout

| Folder | What's in it |
| --- | --- |
| `docs/` | Production brief ("The Swing, Flipped") |
| `research/` | Hitter research, e.g. top ten hitters by decade |
| `footage/` | Source lists for head-on swing footage |
| `reference/video/` | Reference clips (Pedroia original vs mirrored, side view) |
| `clips/raw/` | Trimmed head-on source clips |
| `clips/mirrored/` | Side-by-side original and mirrored comparison clips |
| `scripts/` | Edit scripts (`make-web-clips.sh` makes the site's left and right clips) |
| `site/` | Swing viewer: pick a player and side, slow it down, loop it. See `site/README.md` |

## Video files

Videos are committed directly (no Git LFS). GitHub rejects files over 100 MB and warns over 50 MB, so keep clips short: a trimmed swing at 720p is 1 to 3 MB. Run new clips through `scripts/make-web-clips.sh`, which also re-encodes them for fast browser playback.
