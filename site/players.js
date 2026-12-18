// Hitters and their clips. Each clip has a left- and right-handed version:
// the side the hitter really batted from is the original, the other is mirrored.
// Make both with: scripts/make-web-clips.sh <source.mp4> <player-id> <clip-id> <L|R>
//
//   bats:  the side the hitter actually batted from ("L" or "R").
//   clips: newest or best first; the first one loads by default.
window.PLAYERS = [
  {
    id: "bonds",
    name: "Barry Bonds",
    bats: "L",
    clips: [
      { id: "2001-hr20", year: 2001, label: "Home run #20", src: "media/bonds/2001-hr20/" },
      { id: "2000-hr31", year: 2000, label: "Home run #31 (slow-motion replay)", src: "media/bonds/2000-hr31/" },
      { id: "1992", year: 1992, label: "Home run", src: "media/bonds/1992/" },
    ],
  },
  {
    id: "griffey",
    name: "Ken Griffey Jr.",
    bats: "L",
    clips: [
      { id: "2007-hr8", year: 2007, label: "Home run #8", src: "media/griffey/2007-hr8/" },
    ],
  },
  {
    id: "harper",
    name: "Bryce Harper",
    bats: "L",
    clips: [
      { id: "2019-hr8", year: 2019, label: "Home run #8", src: "media/harper/2019-hr8/" },
      { id: "2018-hr13", year: 2018, label: "Home run #13", src: "media/harper/2018-hr13/" },
    ],
  },
  {
    id: "judge",
    name: "Aaron Judge",
    bats: "R",
    clips: [
      { id: "2019-hr8", year: 2019, label: "Home run #8", src: "media/judge/2019-hr8/" },
      { id: "2018-hr22", year: 2018, label: "Home run #22", src: "media/judge/2018-hr22/" },
    ],
  },
  {
    id: "ramirez",
    name: "Manny Ramirez",
    bats: "R",
    clips: [
      { id: "2004-alds-hr1", year: 2004, label: "Playoff home run (slow motion)", src: "media/ramirez/2004-alds-hr1/" },
    ],
  },
];
