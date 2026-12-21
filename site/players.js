// Hitters, the teams to cover, and their clips. Each clip has a left- and right-handed
// version: the side the hitter really batted from is the original, the other is mirrored.
// Make both with: scripts/make-web-clips.sh <source.mp4> <player-id> <clip-id> <L|R>
//
//   bats:   the side the hitter actually batted from ("L" or "R").
//   teams:  up to three teams per hitter, in the order they appear on the site.
//   clips:  newest or best first within a team.
//     team:     one of the player's team ids.
//     throws:   the pitcher's hand in the real game ("R" or "L").
//     pitcher:  the pitcher's name, from the game's box score.
//     game:     date and opponent, for checking.
// The site shows every team x pitcher-hand combination; empty ones read "no clip yet".
window.PLAYERS = [
  {
    id: "griffey",
    name: "Ken Griffey Jr.",
    bats: "L",
    teams: [
      { id: "mariners", name: "Mariners", years: "1989–99, 2009–10" },
      { id: "reds", name: "Reds", years: "2000–08" },
      { id: "whitesox", name: "White Sox", years: "2008" },
    ],
    gaps: {
      "reds:L": "Searched 2026-12-18: only fan-shot video vs lefties, no center-field broadcast angle.",
      "whitesox:L": "Searched 2026-12-18: none found (only a short 2008 stint).",
    },
    clips: [
      { id: "2009-hr11", team: "mariners", year: 2009, label: "Home run #11", pitcher: "Tommy Hunter", throws: "R", game: "2009-08-01 at TEX", src: "media/griffey/2009-hr11/" },
      { id: "2009-hr10", team: "mariners", year: 2009, label: "Home run #10", pitcher: "Andy Pettitte", throws: "L", game: "2009-07-01 at NYY", src: "media/griffey/2009-hr10/" },
      { id: "2008-hr18", team: "whitesox", year: 2008, label: "Home run #18", pitcher: "Nick Blackburn", throws: "R", game: "2008-09-24 at MIN", src: "media/griffey/2008-hr18/" },
      { id: "2007-hr8", team: "reds", year: 2007, label: "Home run #8", pitcher: "Heath Bell", throws: "R", game: "2007-05-15 at SD", src: "media/griffey/2007-hr8/" },
    ],
  },
  {
    id: "bonds",
    name: "Barry Bonds",
    bats: "L",
    teams: [
      { id: "pirates", name: "Pirates", years: "1986–92" },
      { id: "giants", name: "Giants", years: "1993–2007" },
    ],
    clips: [
      { id: "2001-hr20", team: "giants", year: 2001, label: "Home run #20", pitcher: "Jason Marquis", throws: "R", game: "2001-05-19 at ATL", src: "media/bonds/2001-hr20/" },
      { id: "2000-hr31", team: "giants", year: 2000, label: "Home run #31 (slow-motion replay)", pitcher: "Brian Meadows", throws: "R", game: "2000-07-19 vs SD", src: "media/bonds/2000-hr31/" },
      { id: "2001-hr45", team: "giants", year: 2001, label: "Home run #45", pitcher: "Brian Anderson", throws: "L", game: "2001-07-27 at ARI", src: "media/bonds/2001-hr45/" },
      { id: "1992-hr6", team: "pirates", year: 1992, label: "Home run #6", pitcher: "Bill Sampen", throws: "R", game: "1992-04-20 at MON", src: "media/bonds/1992-hr6/" },
      { id: "1992", team: "pirates", year: 1992, label: "Home run #4", pitcher: "Terry Mulholland", throws: "L", game: "1992-04-12 at PHI", src: "media/bonds/1992/" },
    ],
  },
  {
    id: "ortiz",
    name: "David Ortiz",
    bats: "L",
    teams: [
      { id: "twins", name: "Twins", years: "1997–2002" },
      { id: "redsox", name: "Red Sox", years: "2003–16" },
    ],
    gaps: {
      "twins:L": "Searched 2026-12-18: no video of a Twins-era home run off a lefty found.",
    },
    clips: [
      { id: "2013-hr11", team: "redsox", year: 2013, label: "Walk-off home run #11", pitcher: "Michael Kirkman", throws: "L", game: "2013-06-06 vs TEX", src: "media/ortiz/2013-hr11/" },
      { id: "2000-hr10", team: "twins", year: 2000, label: "Grand slam, home run #10", pitcher: "Ramón Martínez", throws: "R", game: "2000-09-07 at BOS", src: "media/ortiz/2000-hr10/" },
      { id: "2013-hr4", team: "redsox", year: 2013, label: "Home run #4", pitcher: "Yu Darvish", throws: "R", game: "2013-05-05 at TEX", src: "media/ortiz/2013-hr4/" },
    ],
  },
  {
    id: "harper",
    name: "Bryce Harper",
    bats: "L",
    teams: [
      { id: "nationals", name: "Nationals", years: "2012–18" },
      { id: "phillies", name: "Phillies", years: "2019–" },
    ],
    clips: [
      { id: "2019-hr33", team: "phillies", year: 2019, label: "Home run #33", pitcher: "Óliver Pérez", throws: "L", game: "2019-09-21 at CLE", src: "media/harper/2019-hr33/" },
      { id: "2018-hr19", team: "nationals", year: 2018, label: "Home run #19", pitcher: "Ty Blach", throws: "L", game: "2018-06-09 vs SF", src: "media/harper/2018-hr19/" },
      { id: "2026-hr3", team: "phillies", year: 2026, label: "Home run #3 (back-to-back with Schwarber)", pitcher: "Brandon Pfaadt", throws: "R", game: "2026-04-11 vs ARI", src: "media/harper/2026-hr3/" },
      { id: "2018-hr13", team: "nationals", year: 2018, label: "Home run #13", pitcher: "Zack Godley", throws: "R", game: "2018-05-13 at ARI", src: "media/harper/2018-hr13/" },
    ],
  },
  {
    id: "ramirez",
    name: "Manny Ramirez",
    bats: "R",
    teams: [
      { id: "indians", name: "Indians", years: "1993–2000" },
      { id: "redsox", name: "Red Sox", years: "2001–08" },
      { id: "dodgers", name: "Dodgers", years: "2008–10" },
    ],
    gaps: {
      "indians:R": "Searched 2026-12-18: only a fan-shot video from the stands, no broadcast angle.",
      "indians:L": "Searched 2026-12-18: no video found.",
      "dodgers:L": "2026-12-18: the only clip found was too low resolution; no better video found.",
    },
    clips: [
      { id: "2008-hr21", team: "dodgers", year: 2008, label: "Home run #21, first as a Dodger", pitcher: "Yusmeiro Petit", throws: "R", game: "2008-08-02 vs ARI", src: "media/ramirez/2008-hr21/" },
      { id: "2003-hr20", team: "redsox", year: 2003, label: "Home run #20 (broadcast copy)", pitcher: "David Wells", throws: "L", game: "2003-07-04 at NYY", src: "media/ramirez/2003-hr20/" },
      { id: "2001-hr18", team: "redsox", year: 2001, label: "Home run #18 (short clip)", pitcher: "Chris Carpenter", throws: "R", game: "2001-06-03 at TOR", src: "media/ramirez/2001-hr18/" },
    ],
  },
  {
    id: "henderson",
    name: "Rickey Henderson",
    bats: "R",
    teams: [
      { id: "athletics", name: "A's", years: "1979–84, 1989–95, 1998" },
      { id: "yankees", name: "Yankees", years: "1985–89" },
      { id: "dodgers", name: "Dodgers", years: "2003" },
    ],
    gaps: {
      "athletics:L": "Searched 2026-12-18: no video of a home run off a lefty found.",
      "yankees:L": "Searched 2026-12-18: no video of a home run off a lefty found.",
      "dodgers:L": "He hit 2 home runs for the 2003 Dodgers, both off right-handers.",
    },
    clips: [
      { id: "1991-hr5", team: "athletics", year: 1991, label: "Grand slam, home run #5 (low camera)", pitcher: "Gerald Alexander", throws: "R", game: "1991-07-04 at TEX", src: "media/henderson/1991-hr5/" },
      { id: "1989-hr1", team: "yankees", year: 1989, label: "Home run #1", pitcher: "Shawn Hillegas", throws: "R", game: "1989-04-28 vs CHW", src: "media/henderson/1989-hr1/" },
      { id: "2003-hr2", team: "dodgers", year: 2003, label: "Final career home run", pitcher: "Woody Williams", throws: "R", game: "2003-07-20 vs STL", src: "media/henderson/2003-hr2/" },
    ],
  },
  {
    id: "judge",
    name: "Aaron Judge",
    bats: "R",
    teams: [
      { id: "yankees", name: "Yankees", years: "2016–" },
    ],
    clips: [
      { id: "2025-hr48", team: "yankees", year: 2025, label: "Home run #48", pitcher: "Garrett Crochet", throws: "L", game: "2025-09-14 at BOS", src: "media/judge/2025-hr48/" },
      { id: "2021-hr13", team: "yankees", year: 2021, label: "Home run #13", pitcher: "Robbie Ray", throws: "L", game: "2021-05-27 vs TOR", src: "media/judge/2021-hr13/" },
      { id: "2018-hr20", team: "yankees", year: 2018, label: "Home run #20", pitcher: "Vince Velasquez", throws: "R", game: "2018-06-25 at PHI", src: "media/judge/2018-hr20/" },
    ],
  },
  {
    id: "arod",
    name: "Alex Rodriguez",
    bats: "R",
    teams: [
      { id: "mariners", name: "Mariners", years: "1994–2000" },
      { id: "rangers", name: "Rangers", years: "2001–03" },
      { id: "yankees", name: "Yankees", years: "2004–16" },
    ],
    gaps: {
      "mariners:L": "2026-12-18: the only clip found was grainy and badly trimmed; no better video found.",
      "rangers:L": "Searched 2026-12-18: no video of a home run off a lefty found.",
    },
    clips: [
      { id: "1996-hr17", team: "mariners", year: 1996, label: "Grand slam, home run #17", pitcher: "Kevin Gross", throws: "R", game: "1996-07-06 at TEX", src: "media/arod/1996-hr17/" },
      { id: "2003-hr25", team: "rangers", year: 2003, label: "Walk-off grand slam", pitcher: "Todd Jones", throws: "R", game: "2003-07-31 vs BOS", src: "media/arod/2003-hr25/" },
      { id: "2015-hr24", team: "yankees", year: 2015, label: "Home run #24, on his 40th birthday", pitcher: "Matt Harrison", throws: "L", game: "2015-07-27 at TEX", src: "media/arod/2015-hr24/" },
      { id: "2006-hr21", team: "yankees", year: 2006, label: "Home run #21", pitcher: "A.J. Burnett", throws: "R", game: "2006-07-21 at TOR", src: "media/arod/2006-hr21/" },
    ],
  },
  {
    id: "sosa",
    name: "Sammy Sosa",
    bats: "R",
    teams: [
      { id: "cubs", name: "Cubs", years: "1992–2004" },
      { id: "whitesox", name: "White Sox", years: "1989–91" },
      { id: "rangers", name: "Rangers", years: "1989, 2007" },
    ],
    gaps: {
      "whitesox:L": "Searched 2026-12-18: no video of a home run off a lefty found.",
    },
    clips: [
      { id: "2001-hr14", team: "cubs", year: 2001, label: "400th career home run", pitcher: "Shane Reynolds", throws: "R", game: "2001-05-16 vs HOU", src: "media/sosa/2001-hr14/" },
      { id: "1990-hr14", team: "whitesox", year: 1990, label: "Home run #14", pitcher: "Mike Moore", throws: "R", game: "1990-09-18 at OAK", src: "media/sosa/1990-hr14/" },
      { id: "2007-hr12", team: "rangers", year: 2007, label: "600th career home run", pitcher: "Jason Marquis", throws: "R", game: "2007-06-20 vs CHC", src: "media/sosa/2007-hr12/" },
      { id: "2003-hr32", team: "cubs", year: 2003, label: "Walk-off home run in the 15th", pitcher: "Jeff Fassero", throws: "L", game: "2003-09-02 vs STL", src: "media/sosa/2003-hr32/" },
      { id: "2007-hr21", team: "rangers", year: 2007, label: "Final career home run", pitcher: "Joe Saunders", throws: "L", game: "2007-09-26 vs LAA", src: "media/sosa/2007-hr21/" },
    ],
  },
  {
    id: "mcgwire",
    name: "Mark McGwire",
    bats: "R",
    teams: [
      { id: "athletics", name: "A's", years: "1986–97" },
      { id: "cardinals", name: "Cardinals", years: "1997–2001" },
    ],
    clips: [
      { id: "1999-hr39", team: "cardinals", year: 1999, label: "Home run #39", pitcher: "Bobby M. Jones", throws: "L", game: "1999-07-31 vs COL", src: "media/mcgwire/1999-hr39/" },
      { id: "1996-hr51", team: "athletics", year: 1996, label: "Home run #51", pitcher: "Bob Wolcott", throws: "R", game: "1996-09-22 at SEA", src: "media/mcgwire/1996-hr51/" },
      { id: "1997-hr27", team: "athletics", year: 1997, label: "538-foot home run (short clip)", pitcher: "Randy Johnson", throws: "L", game: "1997-06-24 at SEA", src: "media/mcgwire/1997-hr27/" },
      { id: "1999-hr51", team: "cardinals", year: 1999, label: "Home run #51", pitcher: "Javier Vázquez", throws: "R", game: "1999-08-24 at MON", src: "media/mcgwire/1999-hr51/" },
    ],
  },
  {
    id: "sheffield",
    name: "Gary Sheffield",
    bats: "R",
    teams: [
      { id: "marlins", name: "Marlins", years: "1993–98" },
      { id: "dodgers", name: "Dodgers", years: "1998–2001" },
      { id: "yankees", name: "Yankees", years: "2004–06" },
    ],
    gaps: {
      "marlins:L": "Searched 2026-12-18: no video of a home run off a lefty found.",
      "yankees:L": "2026-12-18: the only clip found was too short and grainy; no better video found.",
    },
    clips: [
      { id: "1997-hr17", team: "marlins", year: 1997, label: "First career walk-off home run", pitcher: "Shawn Boskie", throws: "R", game: "1997-09-03 vs BAL", src: "media/sheffield/1997-hr17/" },
      { id: "2001-hr11", team: "dodgers", year: 2001, label: "Walk-off home run", pitcher: "Matt Whiteside", throws: "R", game: "2001-05-12 vs ATL", src: "media/sheffield/2001-hr11/" },
      { id: "1999-hr1", team: "dodgers", year: 1999, label: "Walk-off home run", pitcher: "Brian Anderson", throws: "L", game: "1999-04-06 vs ARI", src: "media/sheffield/1999-hr1/" },
      { id: "2004-hr21", team: "yankees", year: 2004, label: "400th career home run (short clip)", pitcher: "Micheal Nakamura", throws: "R", game: "2004-07-27 at TOR", src: "media/sheffield/2004-hr21/" },
    ],
  },
  {
    id: "ohtani",
    name: "Shohei Ohtani",
    bats: "L",
    teams: [
      { id: "dodgers", name: "Dodgers", years: "2024–" },
      { id: "angels", name: "Angels", years: "2018–23" },
    ],
    gaps: {},
    clips: [
      { id: "2026-hr30", team: "dodgers", year: 2026, label: "Home run #30", pitcher: "Ryan Feltner", throws: "R", game: "2026-08-18 at COL", src: "media/ohtani/2026-hr30/" },
      { id: "2026-hr27", team: "dodgers", year: 2026, label: "Two-run home run #27", pitcher: "Daniel Lynch IV", throws: "L", game: "2026-08-12 vs KCR", src: "media/ohtani/2026-hr27/" },
      { id: "2021-hr25", team: "angels", year: 2021, label: "Home run #25", pitcher: "Pete Fairbanks", throws: "R", game: "2021-06-27 at TBR", src: "media/ohtani/2021-hr25/" },
      { id: "2021-hr33", team: "angels", year: 2021, label: "Home run #33 (466 feet)", pitcher: "Marco Gonzales", throws: "L", game: "2021-07-09 at SEA", src: "media/ohtani/2021-hr33/" },
    ],
  },
  {
    id: "crow-armstrong",
    name: "Pete Crow-Armstrong",
    bats: "L",
    teams: [
      { id: "cubs", name: "Cubs", years: "2023–" },
    ],
    gaps: {},
    clips: [
      { id: "2026-hr40", team: "cubs", year: 2026, label: "Home run #40 (40/40 season)", pitcher: "Tyler Phillips", throws: "R", game: "2026-09-06 at MIA", src: "media/crow-armstrong/2026-hr40/" },
      { id: "2026-hr26", team: "cubs", year: 2026, label: "Home run #26, off the scoreboard", pitcher: "Eric Lauer", throws: "L", game: "2026-08-05 vs LAD", src: "media/crow-armstrong/2026-hr26/" },
    ],
  },
  {
    id: "schwarber",
    name: "Kyle Schwarber",
    bats: "L",
    teams: [
      { id: "phillies", name: "Phillies", years: "2022–" },
      { id: "cubs", name: "Cubs", years: "2015–20" },
      { id: "nationals", name: "Nationals", years: "2021" },
    ],
    gaps: {},
    clips: [
      { id: "2026-hr2", team: "phillies", year: 2026, label: "Home run #2, off the facing", pitcher: "Zack Littell", throws: "R", game: "2026-03-31 vs WSN", src: "media/schwarber/2026-hr2/" },
      { id: "2026-hr41", team: "phillies", year: 2026, label: "MLB-leading home run #41", pitcher: "Martín Pérez", throws: "L", game: "2026-09-05 vs ATL", src: "media/schwarber/2026-hr41/" },
      { id: "2017-hr9", team: "cubs", year: 2017, label: "Grand slam", pitcher: "Mike Leake", throws: "R", game: "2017-06-03 vs STL", src: "media/schwarber/2017-hr9/" },
      { id: "2017-hr1", team: "cubs", year: 2017, label: "Home run #1 (short clip)", pitcher: "Brett Cecil", throws: "L", game: "2017-04-06 at STL", src: "media/schwarber/2017-hr1/" },
      { id: "2021-hr23", team: "nationals", year: 2021, label: "Home run #23", pitcher: "Jerad Eickhoff", throws: "R", game: "2021-06-28 vs NYM", src: "media/schwarber/2021-hr23/" },
      { id: "2021-hr25", team: "nationals", year: 2021, label: "Home run #25", pitcher: "Rich Hill", throws: "L", game: "2021-06-29 vs TBR", src: "media/schwarber/2021-hr25/" },
    ],
  },
  {
    id: "thomas",
    name: "Frank Thomas",
    bats: "R",
    teams: [
      { id: "whitesox", name: "White Sox", years: "1990–2005" },
      { id: "athletics", name: "Athletics", years: "2006, 2008" },
      { id: "bluejays", name: "Blue Jays", years: "2007–08" },
    ],
    gaps: {
      "bluejays:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "2003-hr24", team: "whitesox", year: 2003, label: "400th career home run", pitcher: "Jorge Sosa", throws: "R", game: "2003-07-25 vs TBD", src: "media/thomas/2003-hr24/" },
      { id: "1996-hr1", team: "whitesox", year: 1996, label: "Opening Day home run (broadcast copy)", pitcher: "Randy Johnson", throws: "L", game: "1996-03-31 at SEA", src: "media/thomas/1996-hr1/" },
      { id: "2006-hr36", team: "athletics", year: 2006, label: "Home run #36", pitcher: "Carlos Silva", throws: "R", game: "2006-09-11 at MIN", src: "media/thomas/2006-hr36/" },
      { id: "2006-hr1", team: "athletics", year: 2006, label: "Opening Day home run (short clip)", pitcher: "Randy Johnson", throws: "L", game: "2006-04-03 vs NYY", src: "media/thomas/2006-hr1/" },
      { id: "2007-hr13", team: "bluejays", year: 2007, label: "500th career home run", pitcher: "Carlos Silva", throws: "R", game: "2007-06-28 at MIN", src: "media/thomas/2007-hr13/" },
    ],
  },
  {
    id: "piazza",
    name: "Mike Piazza",
    bats: "R",
    teams: [
      { id: "mets", name: "Mets", years: "1998–2005" },
      { id: "dodgers", name: "Dodgers", years: "1992–98" },
      { id: "padres", name: "Padres", years: "2006" },
    ],
    gaps: {
      "dodgers:L": "Searched 2026-12-18: no clean broadcast video found.",
      "padres:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "2005-hr19", team: "mets", year: 2005, label: "Last home run as a Met (short clip)", pitcher: "Sun-Woo Kim", throws: "R", game: "2005-09-29 vs COL", src: "media/piazza/2005-hr19/" },
      { id: "1998-hr32", team: "mets", year: 1998, label: "Go-ahead three-run home run", pitcher: "Billy Wagner", throws: "L", game: "1998-09-16 at HOU", src: "media/piazza/1998-hr32/" },
      { id: "1997-hr38", team: "dodgers", year: 1997, label: "496-foot home run #38", pitcher: "Darren Holmes", throws: "R", game: "1997-09-26 at COL", src: "media/piazza/1997-hr38/" },
      { id: "2006-hr3", team: "padres", year: 2006, label: "400th career home run", pitcher: "José Valverde", throws: "R", game: "2006-04-26 vs ARI", src: "media/piazza/2006-hr3/" },
    ],
  },
  {
    id: "pujols",
    name: "Albert Pujols",
    bats: "R",
    teams: [
      { id: "cardinals", name: "Cardinals", years: "2001–11, 2022" },
      { id: "angels", name: "Angels", years: "2012–21" },
      { id: "dodgers", name: "Dodgers", years: "2021" },
    ],
    gaps: {
      "dodgers:R": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "2011-hr13", team: "cardinals", year: 2011, label: "Walk-off home run in the 10th", pitcher: "Rodrigo López", throws: "R", game: "2011-06-05 vs CHC", src: "media/pujols/2011-hr13/" },
      { id: "2002-hr8", team: "cardinals", year: 2002, label: "Two-run home run", pitcher: "Jimmy Anderson", throws: "L", game: "2002-05-25 at PIT", src: "media/pujols/2002-hr8/" },
      { id: "2017-hr22", team: "angels", year: 2017, label: "613th career home run (short clip)", pitcher: "Chris Devenski", throws: "R", game: "2017-09-14 vs HOU", src: "media/pujols/2017-hr22/" },
      { id: "2015-hr6", team: "angels", year: 2015, label: "Home run #6", pitcher: "Wei-Yin Chen", throws: "L", game: "2015-05-15 at BAL", src: "media/pujols/2015-hr6/" },
      { id: "2021-hr14", team: "dodgers", year: 2021, label: "676th career home run", pitcher: "Reid Detmers", throws: "L", game: "2021-08-08 vs LAA", src: "media/pujols/2021-hr14/" },
    ],
  },
  {
    id: "trout",
    name: "Mike Trout",
    bats: "R",
    teams: [
      { id: "angels", name: "Angels", years: "2011–" },
    ],
    gaps: {},
    clips: [
      { id: "2026-hr13", team: "angels", year: 2026, label: "Two-run home run #13", pitcher: "Nathan Eovaldi", throws: "R", game: "2026-05-23 vs TEX", src: "media/trout/2026-hr13/" },
      { id: "2014-hr9", team: "angels", year: 2014, label: "Home run #9 to center", pitcher: "Danny Duffy", throws: "L", game: "2014-05-23 vs KCR", src: "media/trout/2014-hr9/" },
    ],
  },
  {
    id: "betts",
    name: "Mookie Betts",
    bats: "R",
    teams: [
      { id: "dodgers", name: "Dodgers", years: "2020–" },
      { id: "redsox", name: "Red Sox", years: "2014–19" },
    ],
    gaps: {
    },
    clips: [
      { id: "2025-hr12", team: "dodgers", year: 2025, label: "Go-ahead two-run home run", pitcher: "Max Scherzer", throws: "R", game: "2025-08-08 vs TOR", src: "media/betts/2025-hr12/" },
      { id: "2018-hr9", team: "redsox", year: 2018, label: "First of three home runs", pitcher: "Danny Duffy", throws: "L", game: "2018-05-02 vs KCR", src: "media/betts/2018-hr9/" },
      { id: "2026-hr23", team: "dodgers", year: 2026, label: "Go-ahead home run #23", pitcher: "Matt Wilkinson", throws: "L", game: "2026-09-26 at SFG", src: "media/betts/2026-hr23/" },
      { id: "2019-hr15", team: "redsox", year: 2019, label: "Home run #15", pitcher: "Thomas Eshelman", throws: "R", game: "2019-07-20 at BAL", src: "media/betts/2019-hr15/" },
    ],
  },
  {
    id: "stanton",
    name: "Giancarlo Stanton",
    bats: "R",
    teams: [
      { id: "yankees", name: "Yankees", years: "2018–" },
      { id: "marlins", name: "Marlins", years: "2010–17" },
    ],
    gaps: {
    },
    clips: [
      { id: "2021-hr1", team: "yankees", year: 2021, label: "471-foot home run", pitcher: "Shawn Armstrong", throws: "R", game: "2021-04-05 vs BAL", src: "media/stanton/2021-hr1/" },
      { id: "2021-hr24", team: "yankees", year: 2021, label: "472-foot home run", pitcher: "Sean Manaea", throws: "L", game: "2021-08-27 at OAK", src: "media/stanton/2021-hr24/" },
      { id: "2015-hr26", team: "marlins", year: 2015, label: "479-foot home run (short clip)", pitcher: "Carlos Martínez", throws: "R", game: "2015-06-23 vs STL", src: "media/stanton/2015-hr26/" },
      { id: "2012-hr18", team: "marlins", year: 2012, label: "Line-drive home run", pitcher: "Cole Hamels", throws: "L", game: "2012-06-30 vs PHI", src: "media/stanton/2012-hr18/" },
    ],
  },
  {
    id: "cabrera",
    name: "Miguel Cabrera",
    bats: "R",
    teams: [
      { id: "tigers", name: "Tigers", years: "2008–23" },
      { id: "marlins", name: "Marlins", years: "2003–07" },
    ],
    gaps: {
      "marlins:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "2015-hr6", team: "tigers", year: 2015, label: "Two-run home run", pitcher: "Jeremy Guthrie", throws: "R", game: "2015-05-03 at KCR", src: "media/cabrera/2015-hr6/" },
      { id: "2014-hr16", team: "tigers", year: 2014, label: "Opposite-field home run", pitcher: "Tyler Skaggs", throws: "L", game: "2014-07-25 at LAA", src: "media/cabrera/2014-hr16/" },
      { id: "2003-hr1", team: "marlins", year: 2003, label: "Walk-off home run in his debut", pitcher: "Al Levine", throws: "R", game: "2003-06-20 vs TBD", src: "media/cabrera/2003-hr1/" },
    ],
  },
  {
    id: "thome",
    name: "Jim Thome",
    bats: "L",
    teams: [
      { id: "indians", name: "Indians", years: "1991–2002, 2011" },
      { id: "phillies", name: "Phillies", years: "2003–05, 2012" },
      { id: "whitesox", name: "White Sox", years: "2006–09" },
    ],
    gaps: {
      "phillies:L": "Searched 2026-12-18: no clean broadcast video found.",
      "whitesox:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "2000-hr5", team: "indians", year: 2000, label: "Walk-off home run", pitcher: "John Wetteland", throws: "R", game: "2000-04-16 vs TEX", src: "media/thome/2000-hr5/" },
      { id: "1999-hr14", team: "indians", year: 1999, label: "Two-run home run (short clip)", pitcher: "Gabe White", throws: "L", game: "1999-07-10 vs CIN", src: "media/thome/1999-hr14/" },
      { id: "2003-hr1", team: "phillies", year: 2003, label: "First home run as a Phillie", pitcher: "Joey Dawley", throws: "R", game: "2003-04-09 vs ATL", src: "media/thome/2003-hr1/" },
      { id: "2006-hr31", team: "whitesox", year: 2006, label: "Upper-deck home run (short clip)", pitcher: "Mike Mussina", throws: "R", game: "2006-07-15 at NYY", src: "media/thome/2006-hr31/" },
    ],
  },
  {
    id: "ichiro",
    name: "Ichiro Suzuki",
    bats: "L",
    teams: [
      { id: "mariners", name: "Mariners", years: "2001–12, 2018" },
      { id: "yankees", name: "Yankees", years: "2012–14" },
      { id: "marlins", name: "Marlins", years: "2015–17" },
    ],
    gaps: {
      "mariners:L": "Searched 2026-12-18: no clean broadcast video found.",
      "marlins:R": "Searched 2026-12-18: no clean broadcast video found.",
      "marlins:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "2001-hr1", team: "mariners", year: 2001, label: "First MLB home run", pitcher: "Jeff Zimmerman", throws: "R", game: "2001-04-06 at TEX", src: "media/ichiro/2001-hr1/" },
      { id: "2013-hr4", team: "yankees", year: 2013, label: "Walk-off home run", pitcher: "Tanner Scheppers", throws: "R", game: "2013-06-25 vs TEX", src: "media/ichiro/2013-hr4/" },
      { id: "2013-hr5", team: "yankees", year: 2013, label: "Two-run home run (short clip)", pitcher: "Robbie Ross", throws: "L", game: "2013-06-26 vs TEX", src: "media/ichiro/2013-hr5/" },
    ],
  },
  {
    id: "yordan",
    name: "Yordan Alvarez",
    bats: "L",
    teams: [
      { id: "astros", name: "Astros", years: "2019–" },
    ],
    gaps: {},
    clips: [
      { id: "2026-hr40", team: "astros", year: 2026, label: "Home run #40", pitcher: "Seth Lugo", throws: "R", game: "2026-09-17 vs KCR", src: "media/yordan/2026-hr40/" },
      { id: "2026-hr1", team: "astros", year: 2026, label: "Home run #1 (short clip)", pitcher: "Yusei Kikuchi", throws: "L", game: "2026-03-27 vs LAA", src: "media/yordan/2026-hr1/" },
    ],
  },
  {
    id: "vlad",
    name: "Vladimir Guerrero Jr.",
    bats: "R",
    teams: [
      { id: "bluejays", name: "Blue Jays", years: "2019–" },
    ],
    gaps: {},
    clips: [
      { id: "2021-hr11", team: "bluejays", year: 2021, label: "465-foot home run", pitcher: "Brandon Kintzler", throws: "R", game: "2021-05-16 vs PHI", src: "media/vlad/2021-hr11/" },
      { id: "2021-hr36", team: "bluejays", year: 2021, label: "Home run #36", pitcher: "Tyler Alexander", throws: "L", game: "2021-08-20 vs DET", src: "media/vlad/2021-hr36/" },
    ],
  },
  {
    id: "soto",
    name: "Juan Soto",
    bats: "L",
    teams: [
      { id: "mets", name: "Mets", years: "2025–" },
      { id: "nationals", name: "Nationals", years: "2018–22" },
      { id: "padres", name: "Padres", years: "2022–23" },
    ],
    gaps: {
      "nationals:L": "Searched 2026-12-18: no clean broadcast video found.",
      "padres:R": "Searched 2026-12-18: no clean broadcast video found.",
      "padres:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "2026-hr24", team: "mets", year: 2026, label: "108-mph home run to center", pitcher: "Sandy Alcantara", throws: "R", game: "2026-09-08 at MIA", src: "media/soto/2026-hr24/" },
      { id: "2026-hr25", team: "mets", year: 2026, label: "Home run in the Bronx", pitcher: "Tim Hill", throws: "L", game: "2026-09-12 at NYY", src: "media/soto/2026-hr25/" },
      { id: "2022-hr21", team: "nationals", year: 2022, label: "Home run off Max Scherzer", pitcher: "Max Scherzer", throws: "R", game: "2022-08-01 vs NYM", src: "media/soto/2022-hr21/" },
    ],
  },
  {
    id: "acuna",
    name: "Ronald Acuña Jr.",
    bats: "R",
    teams: [
      { id: "braves", name: "Braves", years: "2018–" },
    ],
    gaps: {},
    clips: [
      { id: "2026-hr19", team: "braves", year: 2026, label: "Two-run home run", pitcher: "AJ Blubaugh", throws: "R", game: "2026-09-18 at HOU", src: "media/acuna/2026-hr19/" },
      { id: "2026-hr11", team: "braves", year: 2026, label: "Home run #11", pitcher: "Cade Gibson", throws: "L", game: "2026-08-06 vs MIA", src: "media/acuna/2026-hr11/" },
    ],
  },
  {
    id: "witt",
    name: "Bobby Witt Jr.",
    bats: "R",
    teams: [
      { id: "royals", name: "Royals", years: "2022–" },
    ],
    gaps: {},
    clips: [
      { id: "2026-hr5", team: "royals", year: 2026, label: "Inside-the-park home run", pitcher: "Burch Smith", throws: "R", game: "2026-05-09 vs DET", src: "media/witt/2026-hr5/" },
      { id: "2023-hr3", team: "royals", year: 2023, label: "Solo home run (short clip)", pitcher: "Martín Pérez", throws: "L", game: "2023-04-19 vs TEX", src: "media/witt/2023-hr3/" },
    ],
  },
  {
    id: "freeman",
    name: "Freddie Freeman",
    bats: "L",
    teams: [
      { id: "dodgers", name: "Dodgers", years: "2022–" },
      { id: "braves", name: "Braves", years: "2010–21" },
    ],
    gaps: {
    },
    clips: [
      { id: "2026-hr14", team: "dodgers", year: 2026, label: "430-foot home run", pitcher: "J.T. Ginn", throws: "R", game: "2026-07-01 at ATH", src: "media/freeman/2026-hr14/" },
      { id: "2015-hr11", team: "braves", year: 2015, label: "Go-ahead solo home run", pitcher: "Andrew Cashner", throws: "R", game: "2015-06-11 vs SDP", src: "media/freeman/2015-hr11/" },
      { id: "2014-hr8", team: "braves", year: 2014, label: "Solo home run to left-center", pitcher: "Jaime García", throws: "L", game: "2014-05-18 at STL", src: "media/freeman/2014-hr8/" },
      { id: "2026-hr15", team: "dodgers", year: 2026, label: "Home run vs San Diego", pitcher: "Kyle Hart", throws: "L", game: "2026-07-04 vs SDP", src: "media/freeman/2026-hr15/" },
    ],
  },
  {
    id: "altuve",
    name: "José Altuve",
    bats: "R",
    teams: [
      { id: "astros", name: "Astros", years: "2011–" },
    ],
    gaps: {},
    clips: [
      { id: "2015-hr15", team: "astros", year: 2015, label: "Solo home run to left", pitcher: "Jeremy Hellickson", throws: "R", game: "2015-10-03 at ARI", src: "media/altuve/2015-hr15/" },
      { id: "2015-hr12", team: "astros", year: 2015, label: "Solo home run off Cole Hamels", pitcher: "Cole Hamels", throws: "L", game: "2015-09-14 at TEX", src: "media/altuve/2015-hr12/" },
    ],
  },
  {
    id: "jgonzalez",
    name: "Juan González",
    bats: "R",
    teams: [
      { id: "rangers", name: "Rangers", years: "1989–99, 2002–03" },
      { id: "indians", name: "Indians", years: "2001" },
      { id: "tigers", name: "Tigers", years: "2000" },
    ],
    gaps: {
      "rangers:L": "Searched 2026-12-18: no clean broadcast video found.",
      "indians:R": "Searched 2026-12-18: no clean broadcast video found.",
      "indians:L": "Searched 2026-12-18: no clean broadcast video found.",
      "tigers:R": "Searched 2026-12-18: no clean broadcast video found.",
      "tigers:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "1998-hr42", team: "rangers", year: 1998, label: "Two-run home run, passes 150 RBI (SD video)", pitcher: "Bryan Rekar", throws: "R", game: "1998-09-13 at TBD", src: "media/jgonzalez/1998-hr42/" },
    ],
  },
  {
    id: "cano",
    name: "Robinson Canó",
    bats: "L",
    teams: [
      { id: "yankees", name: "Yankees", years: "2005–13" },
      { id: "mariners", name: "Mariners", years: "2014–18" },
      { id: "mets", name: "Mets", years: "2019–22" },
    ],
    gaps: {
      "mets:R": "Searched 2026-12-18: no clean broadcast video found.",
      "mets:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "2013-hr26", team: "yankees", year: 2013, label: "First-inning solo home run", pitcher: "Erik Johnson", throws: "R", game: "2013-09-04 vs CHW", src: "media/cano/2013-hr26/" },
      { id: "2017-hr22", team: "mariners", year: 2017, label: "300th career home run (short clip)", pitcher: "Keone Kela", throws: "R", game: "2017-09-21 vs TEX", src: "media/cano/2017-hr22/" },
      { id: "2015-hr1", team: "mariners", year: 2015, label: "Towering two-run home run", pitcher: "David Huff", throws: "L", game: "2015-04-14 at LAD", src: "media/cano/2015-hr1/" },
      { id: "2013-hr8", team: "yankees", year: 2013, label: "Home run off Bédard", pitcher: "Érik Bédard", throws: "L", game: "2013-05-01 vs HOU", src: "media/cano/2013-hr8/" },
      { id: "2005-hr1", team: "yankees", year: 2005, label: "First career home run", pitcher: "Doug Creek", throws: "L", game: "2005-05-24 vs DET", src: "media/cano/2005-hr1/" },
    ],
  },
  {
    id: "jeter",
    name: "Derek Jeter",
    bats: "R",
    teams: [
      { id: "yankees", name: "Yankees", years: "1995–2014" },
    ],
    gaps: {},
    clips: [
      { id: "2014-hr3", team: "yankees", year: 2014, label: "Solo home run to deep left", pitcher: "Junichi Tazawa", throws: "R", game: "2014-08-01 at BOS", src: "media/jeter/2014-hr3/" },
      { id: "2010-hr9", team: "yankees", year: 2010, label: "Inside-the-park home run", pitcher: "Bruce Chen", throws: "L", game: "2010-07-22 vs KCR", src: "media/jeter/2010-hr9/" },
    ],
  },
  {
    id: "cruz",
    name: "Nelson Cruz",
    bats: "R",
    teams: [
      { id: "mariners", name: "Mariners", years: "2015–18" },
      { id: "rangers", name: "Rangers", years: "2006–13" },
      { id: "twins", name: "Twins", years: "2019–21" },
    ],
    gaps: {
      "mariners:R": "Searched 2026-12-18: no clean broadcast video found.",
      "mariners:L": "Searched 2026-12-18: no clean broadcast video found.",
      "rangers:L": "Searched 2026-12-18: no clean broadcast video found.",
      "twins:R": "Searched 2026-12-18: no clean broadcast video found.",
      "twins:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "2013-hr11", team: "rangers", year: 2013, label: "Solo home run to right", pitcher: "Evan Reed", throws: "R", game: "2013-05-16 vs DET", src: "media/cruz/2013-hr11/" },
    ],
  },
  {
    id: "howard",
    name: "Ryan Howard",
    bats: "L",
    teams: [
      { id: "phillies", name: "Phillies", years: "2004–16" },
    ],
    gaps: {},
    clips: [
      { id: "2015-hr3", team: "phillies", year: 2015, label: "Three-run home run", pitcher: "Trevor Cahill", throws: "R", game: "2015-04-26 vs ATL", src: "media/howard/2015-hr3/" },
      { id: "2014-hr15", team: "phillies", year: 2014, label: "Two-run home run to center", pitcher: "Wei-Chung Wang", throws: "L", game: "2014-07-10 at MIL", src: "media/howard/2014-hr15/" },
    ],
  },
  {
    id: "helton",
    name: "Todd Helton",
    bats: "L",
    teams: [
      { id: "rockies", name: "Rockies", years: "1997–2013" },
    ],
    gaps: {
      "rockies:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "2013-hr5", team: "rockies", year: 2013, label: "Solo home run", pitcher: "Matt Magill", throws: "R", game: "2013-06-02 vs LAD", src: "media/helton/2013-hr5/" },
    ],
  },
  {
    id: "dawson",
    name: "Andre Dawson",
    bats: "R",
    teams: [
      { id: "cubs", name: "Cubs", years: "1987–92" },
      { id: "expos", name: "Expos", years: "1976–86" },
      { id: "redsox", name: "Red Sox", years: "1993–94" },
    ],
    gaps: {
      "cubs:L": "Searched 2026-12-18: no clean broadcast video found.",
      "expos:R": "Searched 2026-12-18: no clean broadcast video found.",
      "expos:L": "Searched 2026-12-18: no clean broadcast video found.",
      "redsox:R": "Searched 2026-12-18: no clean broadcast video found.",
      "redsox:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "1989-hr13", team: "cubs", year: 1989, label: "Go-ahead home run in extras (SD video)", pitcher: "Mike Roesler", throws: "R", game: "1989-08-15 at CIN", src: "media/dawson/1989-hr13/" },
    ],
  },
  {
    id: "gwynn",
    name: "Tony Gwynn",
    bats: "L",
    teams: [
      { id: "padres", name: "Padres", years: "1982–2001" },
    ],
    gaps: {
      "padres:R": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "1998-hr5", team: "padres", year: 1998, label: "Solo home run off Glavine (SD video)", pitcher: "Tom Glavine", throws: "L", game: "1998-05-08 at ATL", src: "media/gwynn/1998-hr5/" },
    ],
  },
  {
    id: "puckett",
    name: "Kirby Puckett",
    bats: "R",
    teams: [
      { id: "twins", name: "Twins", years: "1984–95" },
    ],
    gaps: {
      "twins:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "1995-hr15", team: "twins", year: 1995, label: "Walk-off home run (SD video)", pitcher: "Bobby Ayala", throws: "R", game: "1995-08-15 vs SEA", src: "media/puckett/1995-hr15/" },
    ],
  },
  {
    id: "belle",
    name: "Albert Belle",
    bats: "R",
    teams: [
      { id: "indians", name: "Indians", years: "1989–96" },
      { id: "whitesox", name: "White Sox", years: "1997–98" },
      { id: "orioles", name: "Orioles", years: "1999–2000" },
    ],
    gaps: {
      "indians:L": "Searched 2026-12-18: no clean broadcast video found.",
      "whitesox:R": "Searched 2026-12-18: no clean broadcast video found.",
      "whitesox:L": "Searched 2026-12-18: no clean broadcast video found.",
      "orioles:R": "Searched 2026-12-18: no clean broadcast video found.",
      "orioles:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "1996-hr36", team: "indians", year: 1996, label: "Walk-off grand slam (SD video)", pitcher: "Bill Risley", throws: "R", game: "1996-07-31 vs TOR", src: "media/belle/1996-hr36/" },
    ],
  },
  {
    id: "seager",
    name: "Corey Seager",
    bats: "L",
    teams: [
      { id: "rangers", name: "Rangers", years: "2022–" },
      { id: "dodgers", name: "Dodgers", years: "2015–21" },
    ],
    gaps: {
    },
    clips: [
      { id: "2026-hr1", team: "rangers", year: 2026, label: "First home run of 2026 (short clip)", pitcher: "Aaron Nola", throws: "R", game: "2026-03-28 at PHI", src: "media/seager/2026-hr1/" },
      { id: "2015-hr1", team: "dodgers", year: 2015, label: "First career home run (short clip)", pitcher: "Josh Collmenter", throws: "R", game: "2015-09-12 at ARI", src: "media/seager/2015-hr1/" },
      { id: "2021-hr3", team: "dodgers", year: 2021, label: "Two-run home run", pitcher: "Justus Sheffield", throws: "L", game: "2021-04-19 at SEA", src: "media/seager/2021-hr3/" },
      { id: "2025-hr2", team: "rangers", year: 2025, label: "Home run at Wrigley", pitcher: "Shota Imanaga", throws: "L", game: "2025-04-09 at CHC", src: "media/seager/2025-hr2/" },
    ],
  },
  {
    id: "posey",
    name: "Buster Posey",
    bats: "R",
    teams: [
      { id: "giants", name: "Giants", years: "2009–21" },
    ],
    gaps: {},
    clips: [
      { id: "2015-hr5", team: "giants", year: 2015, label: "Two-run home run to left", pitcher: "Sam Deduno", throws: "R", game: "2015-05-13 at HOU", src: "media/posey/2015-hr5/" },
      { id: "2013-hr12", team: "giants", year: 2013, label: "Solo home run", pitcher: "Drew Pomeranz", throws: "L", game: "2013-06-30 at COL", src: "media/posey/2013-hr12/" },
    ],
  },
  {
    id: "goldschmidt",
    name: "Paul Goldschmidt",
    bats: "R",
    teams: [
      { id: "diamondbacks", name: "D-backs", years: "2011–18" },
      { id: "cardinals", name: "Cardinals", years: "2019–24" },
      { id: "yankees", name: "Yankees", years: "2025" },
    ],
    gaps: {
      "yankees:R": "Searched 2026-12-18: no clean broadcast video found.",
      "yankees:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "2016-hr19", team: "diamondbacks", year: 2016, label: "Walk-off solo home run", pitcher: "John Gant", throws: "R", game: "2016-08-22 vs ATL", src: "media/goldschmidt/2016-hr19/" },
      { id: "2013-hr5", team: "diamondbacks", year: 2013, label: "Majestic two-run home run", pitcher: "Jorge De La Rosa", throws: "L", game: "2013-04-25 vs COL", src: "media/goldschmidt/2013-hr5/" },
      { id: "2019-hr23", team: "cardinals", year: 2019, label: "Go-ahead three-run home run", pitcher: "Ryan Pressly", throws: "R", game: "2019-07-26 vs HOU", src: "media/goldschmidt/2019-hr23/" },
      { id: "2022-hr7", team: "cardinals", year: 2022, label: "Home run vs Toronto", pitcher: "Ryan Borucki", throws: "L", game: "2022-05-23 vs TOR", src: "media/goldschmidt/2022-hr7/" },
    ],
  },
  {
    id: "votto",
    name: "Joey Votto",
    bats: "L",
    teams: [
      { id: "reds", name: "Reds", years: "2007–23" },
    ],
    gaps: {},
    clips: [
      { id: "2015-hr8", team: "reds", year: 2015, label: "Solo home run off Strasburg", pitcher: "Stephen Strasburg", throws: "R", game: "2015-05-29 vs WSN", src: "media/votto/2015-hr8/" },
      { id: "2015-hr19", team: "reds", year: 2015, label: "Tie-breaking home run", pitcher: "Jaime García", throws: "L", game: "2015-07-28 at STL", src: "media/votto/2015-hr19/" },
    ],
  },
  {
    id: "walker",
    name: "Larry Walker",
    bats: "L",
    teams: [
      { id: "rockies", name: "Rockies", years: "1995–2004" },
      { id: "expos", name: "Expos", years: "1989–94" },
      { id: "cardinals", name: "Cardinals", years: "2004–05" },
    ],
    gaps: {
      "rockies:L": "Searched 2026-12-18: no clean broadcast video found.",
      "expos:R": "Searched 2026-12-18: no clean broadcast video found.",
      "expos:L": "Searched 2026-12-18: no clean broadcast video found.",
      "cardinals:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "1997-hr18", team: "rockies", year: 1997, label: "Back-to-back-to-back home runs (SD video)", pitcher: "Rick Helling", throws: "R", game: "1997-06-07 vs FLA", src: "media/walker/1997-hr18/" },
      { id: "2005-hr10", team: "cardinals", year: 2005, label: "Home run into McCovey Cove (short clip)", pitcher: "Jason Schmidt", throws: "R", game: "2005-07-08 at SFG", src: "media/walker/2005-hr10/" },
    ],
  },
  {
    id: "edgar",
    name: "Edgar Martínez",
    bats: "R",
    teams: [
      { id: "mariners", name: "Mariners", years: "1987–2004" },
    ],
    gaps: {},
    clips: [
      { id: "2001-hr15", team: "mariners", year: 2001, label: "Home run off Roy Halladay (SD video)", pitcher: "Roy Halladay", throws: "R", game: "2001-08-07 vs TOR", src: "media/edgar/2001-hr15/" },
      { id: "2000-hr37", team: "mariners", year: 2000, label: "37th home run of 2000 (SD video)", pitcher: "Kent Mercker", throws: "L", game: "2000-09-30 at ANA", src: "media/edgar/2000-hr37/" },
    ],
  },
  {
    id: "vladsr",
    name: "Vladimir Guerrero",
    bats: "R",
    teams: [
      { id: "angels", name: "Angels", years: "2004–09" },
      { id: "expos", name: "Expos", years: "1996–2003" },
      { id: "rangers", name: "Rangers", years: "2010" },
    ],
    gaps: {
      "angels:L": "Searched 2026-12-18: no clean broadcast video found.",
      "expos:L": "Searched 2026-12-18: no clean broadcast video found.",
      "rangers:R": "Searched 2026-12-18: no clean broadcast video found.",
      "rangers:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "2007-hr3", team: "angels", year: 2007, label: "Tape-measure home run (SD video)", pitcher: "Jay Witasick", throws: "R", game: "2007-04-06 vs OAK", src: "media/vladsr/2007-hr3/" },
      { id: "2002-hr28", team: "expos", year: 2002, label: "Walk-off home run off Schilling (SD video)", pitcher: "Curt Schilling", throws: "R", game: "2002-08-01 vs ARI", src: "media/vladsr/2002-hr28/" },
    ],
  },
  {
    id: "ripken",
    name: "Cal Ripken Jr.",
    bats: "R",
    teams: [
      { id: "orioles", name: "Orioles", years: "1981–2001" },
    ],
    gaps: {
      "orioles:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "2001-hr14", team: "orioles", year: 2001, label: "Final career home run (SD video)", pitcher: "Orlando Hernández", throws: "R", game: "2001-09-23 vs NYY", src: "media/ripken/2001-hr14/" },
    ],
  },
  {
    id: "mccutchen",
    name: "Andrew McCutchen",
    bats: "R",
    teams: [
      { id: "pirates", name: "Pirates", years: "2009–18, 2023–" },
      { id: "phillies", name: "Phillies", years: "2019–21" },
      { id: "giants", name: "Giants", years: "2018" },
    ],
    gaps: {
      "phillies:R": "Searched 2026-12-18: no clean broadcast video found.",
      "phillies:L": "Searched 2026-12-18: no clean broadcast video found.",
      "giants:R": "Searched 2026-12-18: no clean broadcast video found.",
      "giants:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "2013-hr15", team: "pirates", year: 2013, label: "Two-run home run to left", pitcher: "Tyler Lyons", throws: "L", game: "2013-07-30 vs STL", src: "media/mccutchen/2013-hr15/" },
      { id: "2014-hr14", team: "pirates", year: 2014, label: "Home run at Busch Stadium", pitcher: "Carlos Martínez", throws: "R", game: "2014-07-08 at STL", src: "media/mccutchen/2014-hr14/" },
      { id: "2013-hr17", team: "pirates", year: 2013, label: "Home run off Wainwright", pitcher: "Adam Wainwright", throws: "R", game: "2013-08-13 at STL", src: "media/mccutchen/2013-hr17/" },
    ],
  },
  {
    id: "gunnar",
    name: "Gunnar Henderson",
    bats: "L",
    teams: [
      { id: "orioles", name: "Orioles", years: "2022–" },
    ],
    gaps: {},
    clips: [
      { id: "2026-hr1", team: "orioles", year: 2026, label: "First home run of 2026", pitcher: "Jack Leiter", throws: "R", game: "2026-03-30 vs TEX", src: "media/gunnar/2026-hr1/" },
      { id: "2026-hr4", team: "orioles", year: 2026, label: "Go-ahead home run", pitcher: "Chris Murphy", throws: "L", game: "2026-04-07 at CHW", src: "media/gunnar/2026-hr4/" },
    ],
  },
  {
    id: "boggs",
    name: "Wade Boggs",
    bats: "L",
    teams: [
      { id: "redsox", name: "Red Sox", years: "1982–92" },
      { id: "yankees", name: "Yankees", years: "1993–97" },
      { id: "devilrays", name: "Devil Rays", years: "1998–99" },
    ],
    gaps: {
      "redsox:L": "Searched 2026-12-18: no clean broadcast video found.",
      "yankees:R": "Searched 2026-12-18: no clean broadcast video found.",
      "yankees:L": "Searched 2026-12-18: no clean broadcast video found.",
      "devilrays:R": "Searched 2026-12-18: no clean broadcast video found.",
      "devilrays:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "1987-hr24", team: "redsox", year: 1987, label: "Home run #24 (SD video)", pitcher: "Walt Terrell", throws: "R", game: "1987-09-22 vs DET", src: "media/boggs/1987-hr24/" },
    ],
  },
  {
    id: "schmidt",
    name: "Mike Schmidt",
    bats: "R",
    teams: [
      { id: "phillies", name: "Phillies", years: "1972–89" },
    ],
    gaps: {
      "phillies:R": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "1989-hr6", team: "phillies", year: 1989, label: "Final career home run (SD video, short clip)", pitcher: "Jim Deshaies", throws: "L", game: "1989-05-02 vs HOU", src: "media/schmidt/1989-hr6/" },
    ],
  },
  {
    id: "yelich",
    name: "Christian Yelich",
    bats: "L",
    teams: [
      { id: "brewers", name: "Brewers", years: "2018–" },
      { id: "marlins", name: "Marlins", years: "2013–17" },
    ],
    gaps: {
      "marlins:R": "Searched 2026-12-18: no clean broadcast video found.",
      "marlins:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "2026-hr3", team: "brewers", year: 2026, label: "Opens the scoring at Wrigley", pitcher: "Shota Imanaga", throws: "L", game: "2026-05-18 at CHC", src: "media/yelich/2026-hr3/" },
      { id: "2026-hr10", team: "brewers", year: 2026, label: "Go-ahead home run at Wrigley", pitcher: "Daniel Palencia", throws: "R", game: "2026-09-01 at CHC", src: "media/yelich/2026-hr10/" },
    ],
  },
  {
    id: "encarnacion",
    name: "Edwin Encarnación",
    bats: "R",
    teams: [
      { id: "bluejays", name: "Blue Jays", years: "2009–16" },
      { id: "indians", name: "Indians", years: "2017–18" },
    ],
    gaps: {
      "indians:R": "Searched 2026-12-18: no clean broadcast video found.",
      "indians:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "2014-hr10", team: "bluejays", year: 2014, label: "Second homer of the game, to left", pitcher: "Félix Doubront", throws: "L", game: "2014-05-20 at BOS", src: "media/encarnacion/2014-hr10/" },
      { id: "2015-hr5", team: "bluejays", year: 2015, label: "Home run vs Boston", pitcher: "Joe Kelly", throws: "R", game: "2015-05-09 vs BOS", src: "media/encarnacion/2015-hr5/" },
    ],
  },
  {
    id: "mattingly",
    name: "Don Mattingly",
    bats: "L",
    teams: [
      { id: "yankees", name: "Yankees", years: "1982–95" },
    ],
    gaps: {
      "yankees:R": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "1987-hr17", team: "yankees", year: 1987, label: "Homers in his 7th straight game (SD video)", pitcher: "Paul Kilgus", throws: "L", game: "1987-07-17 at TEX", src: "media/mattingly/1987-hr17/" },
    ],
  },
  {
    id: "murphy",
    name: "Dale Murphy",
    bats: "R",
    teams: [
      { id: "braves", name: "Braves", years: "1976–90" },
    ],
    gaps: {
      "braves:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "1987-hr34", team: "braves", year: 1987, label: "300th career home run (SD video)", pitcher: "Brian Fisher", throws: "R", game: "1987-08-21 vs PIT", src: "media/murphy/1987-hr34/" },
    ],
  },
  {
    id: "yount",
    name: "Robin Yount",
    bats: "R",
    teams: [
      { id: "brewers", name: "Brewers", years: "1974–93" },
    ],
    gaps: {},
    clips: [
      { id: "1991-hr10", team: "brewers", year: 1991, label: "Walk-off home run off Eckersley (SD video)", pitcher: "Dennis Eckersley", throws: "R", game: "1991-09-03 vs OAK", src: "media/yount/1991-hr10/" },
      { id: "1992-hr8", team: "brewers", year: 1992, label: "Home run at Fenway (SD video)", pitcher: "Frank Viola", throws: "L", game: "1992-09-15 at BOS", src: "media/yount/1992-hr8/" },
    ],
  },
  {
    id: "yaz",
    name: "Carl Yastrzemski",
    bats: "L",
    teams: [
      { id: "redsox", name: "Red Sox", years: "1961–83" },
    ],
    gaps: {
      "redsox:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "1983-hr8", team: "redsox", year: 1983, label: "Home run off Don Sutton (SD video, short clip)", pitcher: "Don Sutton", throws: "R", game: "1983-07-30 vs MIL", src: "media/yaz/1983-hr8/" },
    ],
  },
  {
    id: "foster",
    name: "George Foster",
    bats: "R",
    teams: [
      { id: "reds", name: "Reds", years: "1971–81" },
      { id: "mets", name: "Mets", years: "1982–86" },
    ],
    gaps: {
      "reds:R": "Searched 2026-12-18: no clean broadcast video found.",
      "reds:L": "Searched 2026-12-18: no clean broadcast video found.",
      "mets:L": "Searched 2026-12-18: no clean broadcast video found.",
    },
    clips: [
      { id: "1985-hr13", team: "mets", year: 1985, label: "Two-run homer at Riverfront (SD video, short clip)", pitcher: "Jay Tibbs", throws: "R", game: "1985-07-08 at CIN", src: "media/foster/1985-hr13/" },
    ],
  },
  {
    id: "raleigh",
    name: "Cal Raleigh",
    bats: "S",
    teams: [
      { id: "mariners", name: "Mariners", years: "2021–" },
    ],
    gaps: {},
    clips: [
      { id: "2025-hr10", team: "mariners", year: 2025, label: "Solo home run (short clip)", pitcher: "Max Meyer", throws: "R", game: "2025-04-27 vs MIA", src: "media/raleigh/2025-hr10/" },
      { id: "2026-hr10", team: "mariners", year: 2026, label: "Grand slam", pitcher: "Caleb Ferguson", throws: "L", game: "2026-07-20 vs CIN", src: "media/raleigh/2026-hr10/" },
    ],
  },
  {
    id: "jramirez",
    name: "José Ramírez",
    bats: "S",
    teams: [
      { id: "guardians", name: "Guardians", years: "2013–" },
    ],
    gaps: {},
    clips: [
      { id: "2025-hr10", team: "guardians", year: 2025, label: "Solo home run (short clip)", pitcher: "Kyle Hendricks", throws: "R", game: "2025-05-31 vs LAA", src: "media/jramirez/2025-hr10/" },
      { id: "2019-hr22", team: "guardians", year: 2019, label: "Two-homer, 7-RBI game", pitcher: "Héctor Santiago", throws: "L", game: "2019-09-24 at CHW", src: "media/jramirez/2019-hr22/" },
    ],
  },
  {
    id: "chipper",
    name: "Chipper Jones",
    bats: "S",
    teams: [
      { id: "braves", name: "Braves", years: "1993–2012" },
    ],
    gaps: {
    },
    clips: [
      { id: "2012-hr14", team: "braves", year: 2012, label: "Two-out walk-off home run", pitcher: "Jonathan Papelbon", throws: "R", game: "2012-09-02 vs PHI", src: "media/chipper/2012-hr14/" },
      { id: "1999-hr41", team: "braves", year: 1999, label: "Walk-off homer in the 10th", pitcher: "Steve Kline", throws: "L", game: "1999-09-17 vs MON", src: "media/chipper/1999-hr41/" },
    ],
  },
  {
    id: "berkman",
    name: "Lance Berkman",
    bats: "S",
    teams: [
      { id: "astros", name: "Astros", years: "1999–2010" },
    ],
    gaps: {
      "astros:L": "Searched 2026-12-21: no clean broadcast video found.",
    },
    clips: [
      { id: "2009-hr12", team: "astros", year: 2009, label: "300th career home run", pitcher: "Jon Garland", throws: "R", game: "2009-06-13 at ARI", src: "media/berkman/2009-hr12/" },
    ],
  },
  {
    id: "murray",
    name: "Eddie Murray",
    bats: "S",
    teams: [
      { id: "orioles", name: "Orioles", years: "1977–88, 1996" },
      { id: "dodgers", name: "Dodgers", years: "1989–91" },
      { id: "indians", name: "Indians", years: "1994–96" },
    ],
    gaps: {
      "orioles:L": "Searched 2026-12-21: no clean broadcast video found.",
      "dodgers:R": "Searched 2026-12-21: no clean broadcast video found.",
      "dodgers:L": "Searched 2026-12-21: no clean broadcast video found.",
      "indians:R": "Searched 2026-12-21: no clean broadcast video found.",
      "indians:L": "Searched 2026-12-21: no clean broadcast video found.",
    },
    clips: [
      { id: "1996-hr17", team: "orioles", year: 1996, label: "Home run #496 (SD video)", pitcher: "Jeff D'Amico", throws: "R", game: "1996-08-14 vs MIL", src: "media/murray/1996-hr17/" },
    ],
  },
  {
    id: "raines",
    name: "Tim Raines",
    bats: "S",
    teams: [
      { id: "expos", name: "Expos", years: "1979–90, 2001" },
      { id: "whitesox", name: "White Sox", years: "1991–95" },
      { id: "yankees", name: "Yankees", years: "1996–98" },
    ],
    gaps: {
      "expos:R": "Searched 2026-12-21: no clean broadcast video found.",
      "whitesox:L": "Searched 2026-12-21: no clean broadcast video found.",
      "yankees:R": "Searched 2026-12-21: no clean broadcast video found.",
      "yankees:L": "Searched 2026-12-21: no clean broadcast video found.",
    },
    clips: [
      { id: "1987-hr1", team: "expos", year: 1987, label: "Season debut homer at Shea (SD video)", pitcher: "Jesse Orosco", throws: "L", game: "1987-05-02 at NYM", src: "media/raines/1987-hr1/" },
      { id: "1994-hr8", team: "whitesox", year: 1994, label: "Game-tying home run in the 9th (SD video)", pitcher: "Jay Howell", throws: "R", game: "1994-06-21 vs TEX", src: "media/raines/1994-hr8/" },
    ],
  },
  {
    id: "bwilliams",
    name: "Billy Williams",
    bats: "L",
    teams: [
      { id: "cubs", name: "Cubs", years: "1959–74" },
    ],
    gaps: {
      "cubs:L": "Searched 2026-12-21: no clean broadcast video found.",
    },
    clips: [
      { id: "1972-hr21", team: "cubs", year: 1972, label: "Walk-off homer in the 10th (SD video)", pitcher: "Clay Carroll", throws: "R", game: "1972-07-18 vs CIN", src: "media/bwilliams/1972-hr21/" },
    ],
  },
];
