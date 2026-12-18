// What scouts, coaches, teammates and fans have said about each hitter's real swing.
// Shown in the "Original swing" panel. Researched 2026-12-18; every point links a source.
//   summary: one or two sentences on the general take.
//   points:  short takeaways, each with the source it came from (index into sources).
//   sources: label + url.
window.SENTIMENT = {
  griffey: {
    summary: "About as close to a consensus as baseball gets: the prettiest left-handed swing of the era, smooth and effortless, and the one a generation of kids copied in the backyard. Critics are hard to find.",
    points: [
      { text: "Bobby Valentine called it \"perfect\" and said Griffey \"almost looked like he was dancing\" in the box, with a weight transfer he thought was \"impeccable.\"", source: 0 },
      { text: "Former Mariners catcher Scott Bradley remembered a \"gorgeous, silky-smooth swing\" the first time he saw Griffey take batting practice in 1987.", source: 0 },
      { text: "Robinson Canó called it \"one of the smoothest swings ever,\" and Edgar Martinez called its path through the zone \"one of the best in the game.\"", source: 1 },
      { text: "MLB.com put it first among the sweetest swings ever: \"If there was ever poetry in motion on a baseball field, it was in Griffey's swing.\"", source: 2 },
    ],
    sources: [
      { label: "AJC: For Hall of Fame-bound Griffey, it all started with the swing", url: "https://www.ajc.com/sports/for-hall-fame-bound-griffey-all-started-with-the-swing/dM7TuPIP1zSU7qZ6pTYOAN" },
      { label: "MLB.com: The prettiest swing in every team's history", url: "https://www.mlb.com/news/sweetest-swings-for-every-mlb-team" },
      { label: "MLB.com: 10 of the sweetest swings we've ever seen", url: "https://www.mlb.com/news/sweetest-swings-in-mlb-history" },
    ],
  },
  bonds: {
    summary: "Hitting people tend to admire the mechanics more than the look: short, compact and explosive rather than graceful. Fan talk about his peak years is split, because the steroid cloud hangs over 2000 to 2004.",
    points: [
      { text: "A Hardball Times video study called him \"probably the best example of a hitter who stays 'behind the ball,'\" rotating around a fixed axis with his hips carrying into foot plant.", source: 0 },
      { text: "Coaches describe the swing as compact and quick with force that was \"borderline violent,\" and say it was less majestic than Griffey's or Will Clark's.", source: 1 },
    ],
    sources: [
      { label: "The Hardball Times: The four greatest home run hitters, a video analysis", url: "https://tht.fangraphs.com/the-four-greatest-home-run-hitters-of-alltime-a-video-analysis" },
      { label: "MaxBP: Don't reinvent the wheel, Barry Bonds", url: "https://www.maxbp.com/blogs/latest/dont-reinvent-the-wheel-barry-bondsutilizing-incredible-core-strength-and-bat-speed-bonds-left-handed-swing-was-quick-and-explosive" },
    ],
  },
  ortiz: {
    summary: "Seen as a slugger whose swing was held back in Minnesota and set free in Boston. Fans remember it for October moments more than for its form; analysts point to balance, a strong lower body and quick hands.",
    points: [
      { text: "The Twins wanted him to shorten his stroke and hit up the middle, so he lowered his hands and cut down his leg kick. In Boston he was let loose to pull and lift.", source: 0 },
      { text: "Ortiz on his own swing: \"I'm all about balance,\" and he admitted he had to learn to wait longer on nasty stuff.", source: 0 },
      { text: "Scout Bernie Pleskoff noted a slightly hunched stance with hands at neck or chin level, a strong lower body and quick hands, and named the high outside fastball as his weakest zone.", source: 1 },
    ],
    sources: [
      { label: "ESPN SweetSpot: How David Ortiz became David Ortiz", url: "https://www.espn.com/blog/sweetspot/post/_/id/41989/how-david-ortiz-became-david-ortiz" },
      { label: "MLB.com (Bernie Pleskoff): Evolution key to Ortiz's success", url: "https://www.mlb.com/news/bernie-pleskoff-evolution-key-to-david-ortizs-success/c-63440694" },
    ],
  },
  harper: {
    summary: "Known as an all-out, max-effort swing with a huge finish. Analysts point out it is really two swings: a big leg kick and a quieter toe tap, and both are elite.",
    points: [
      { text: "In his 2021 MVP year he hit 16 homers with the leg kick and 19 with the toe tap. Leg-kick homers went farther (425 ft vs 406 ft on average).", source: 0 },
      { text: "He used both swings against righties and lefties, leaning on the leg kick when ahead in the count and the toe tap when behind. MLB.com's verdict: \"They're both MVP swings.\"", source: 0 },
      { text: "Baseball Prospectus titled its breakdown \"The Violence of Bryce Harper's Swing,\" which sums up how most people describe it.", source: 1 },
    ],
    sources: [
      { label: "MLB.com: The 2 swings that make Bryce an MVP", url: "https://www.mlb.com/news/bryce-harper-s-two-different-swings" },
      { label: "Baseball Prospectus: The violence of Bryce Harper's swing", url: "https://baseballprospectus.com/news/article/23179/going-yard-the-violence-of-bryce-harpers-swing" },
    ],
  },
  ramirez: {
    summary: "Widely rated one of the prettiest right-handed swings ever, with high hands and a one-handed finish. It looked effortless, but people who were around him say it was built on obsessive video and cage work. His PED suspensions color how some fans rank him.",
    points: [
      { text: "MLB.com: \"one of the prettiest swings of any right-handed hitter in baseball history.\"", source: 0 },
      { text: "Picked as the Indians' prettiest swing ever, for the hands held high above his head and the one-handed follow-through.", source: 1 },
      { text: "Joe Posnanski: he hit \"without even the slightest outward suggestion of anything resembling discipline or exertion,\" yet his cage sessions were legendary and he studied video hard. Pitchers said he would act fooled by a pitch in spring training to see it again later.", source: 2 },
    ],
    sources: [
      { label: "MLB.com: 10 of the sweetest swings we've ever seen", url: "https://www.mlb.com/news/sweetest-swings-in-mlb-history" },
      { label: "MLB.com: The prettiest swing in every team's history", url: "https://www.mlb.com/news/sweetest-swings-for-every-mlb-team" },
      { label: "MLB.com (Joe Posnanski): Make no mistake, Manny was a genius at the plate", url: "https://mlb.com/news/manny-ramirez-posted-astonishing-numbers-c264796776" },
    ],
  },
  henderson: {
    summary: "Remembered for the stance more than the swing: a deep crouch that shrank his strike zone to almost nothing. People rave about his eye and his surprising pop for a leadoff man.",
    points: [
      { text: "Rickey on the crouch: \"If I squatted down real low at the plate... I could see the ball better. I also knew it threw the pitcher off.\"", source: 0 },
      { text: "Jim Murray of the LA Times said his strike zone was \"the size of Hitler's heart.\"", source: 0 },
      { text: "In 1985 hitting coach Willie Horton pushed him toward more of an uppercut and he hit 24 homers. He finished with a record 81 leadoff home runs.", source: 0 },
    ],
    sources: [
      { label: "FanGraphs: Rickey Henderson (1958–2024), split him in two", url: "https://blogs.fangraphs.com/rickey-henderson-1958-2024-split-him-in-two-youd-have-two-hall-of-famers" },
      { label: "Baseball Prospectus: Baseball's seven wonders, Rickey Henderson's OBP", url: "https://www.baseballprospectus.com/news/article/26385/baseballs-seven-wonders-rickey-hendersons-obp" },
    ],
  },
  judge: {
    summary: "Admired as a surprisingly short, repeatable swing for a 6-foot-7 hitter. The talk around him is about small stance tweaks, not big rebuilds, and he has become the model of steady elite bat speed.",
    points: [
      { text: "His bat speed sat at 76 to 78 mph in every month Statcast measured, with the swing path tilt staying near 40 degrees.", source: 0 },
      { text: "During a May 2024 slump he squared up his stance, which shortened his stride so he could stay on pitches longer. Judge: \"I always want to get back to square when I land.\"", source: 0 },
      { text: "Judge describes it as feel more than mechanics: \"It's all feel. That's what this game is.\"", source: 0 },
    ],
    sources: [
      { label: "MLB.com: How a batting stance change sparked Judge's incredible run", url: "https://www.mlb.com/news/aaron-judge-batting-stance-change-statcast-breakdown" },
    ],
  },
  arod: {
    summary: "Rated one of the most technically sound right-handed swings of his time: level, powerful and driven by the hips. Fans are divided on him overall because of his 2014 PED suspension.",
    points: [
      { text: "A Hardball Times video study grouped him with Hank Aaron as a more level swing, with \"his hips now carrying more of his weight into footplant,\" like his 2005 MVP and Texas-era swing.", source: 0 },
      { text: "In 2011 Yankees hitting coach Kevin Long found a \"disconnect\" between his lower and upper body. A-Rod nearly eliminated his high leg kick, and the homers came back.", source: 1 },
    ],
    sources: [
      { label: "The Hardball Times: The four greatest home run hitters, a video analysis", url: "https://tht.fangraphs.com/the-four-greatest-home-run-hitters-of-alltime-a-video-analysis" },
      { label: "River Ave. Blues: Alex's leg kick", url: "https://cdn.riveraveblues.com/2011/05/alexs-leg-kick-48661/" },
    ],
  },
  sosa: {
    summary: "Fans remember the hop and the sprint out of the box from the 1998 chase. Analysts credit a rebuilt swing, and some fans discount the numbers because of the PED cloud and the 2003 corked-bat incident.",
    points: [
      { text: "Hitting coach Jeff Pentland said Sosa \"was aggressive, but he was wildly aggressive\" before 1998, and that he couldn't read pitches.", source: 0 },
      { text: "Pentland rebuilt the swing: Sosa dropped his hands and added a \"tap step\" so he could use his legs better.", source: 0 },
      { text: "That spring the goals were walks, the opposite field and pitch recognition. Sosa: \"Home runs were the furthest thing from my mind.\" He hit 66.", source: 0 },
    ],
    sources: [
      { label: "ESPN (Rob Neyer): on Sammy Sosa's transformation", url: "https://www.espn.com/mlb/columns/neyer_rob/1242650.html" },
    ],
  },
  mcgwire: {
    summary: "Known for raw strength in a short, simple swing. Coaches praised his discipline as much as the power. His 2010 admission of steroid use shapes how many fans see the 70-homer season.",
    points: [
      { text: "Sports Illustrated called it \"the most savagely compact swing in baseball.\"", source: 0 },
      { text: "After a 1991 slump, hitting coach Doug Rader taught him to take what the pitcher allows: a walk, a single, a gapper or a homer.", source: 0 },
      { text: "Manager Art Howe: \"I'm more impressed with McGwire's discipline than his home runs.\"", source: 0 },
    ],
    sources: [
      { label: "Sports Illustrated (1996): In sight, Mark McGwire could smash Maris's record", url: "https://vault.si.com/vault/1996/08/26/in-sight-mark-mcgwire-of-the-as-could-smash-the-games-most-storied-record-mariss-61-homers" },
    ],
  },
};
