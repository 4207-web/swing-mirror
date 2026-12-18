// The hitters the viewer offers. Add one entry per hitter after running
// scripts/make-web-clips.sh, which writes media/<id>/left.mp4 and right.mp4.
//   bats: the side the hitter actually batted from ("L", "R" or "S").
//         That side is the original clip; the other side is the mirrored one.
window.PLAYERS = [
  {
    id: "bonds",
    name: "Barry Bonds",
    season: "2001",
    bats: "L",
    clips: { L: "media/bonds/left.mp4", R: "media/bonds/right.mp4" },
  },
];
