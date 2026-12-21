(() => {
  const FPS = 30; // used for frame stepping
  const RATES = [0.25, 0.5, 1];
  const HANDS = ["R", "L"];
  const players = window.PLAYERS || [];

  const $ = (s) => document.querySelector(s);
  const video = $("#video");
  const empty = $("#empty");
  const playerSel = $("#player");
  const teamBox = $("#teams");
  const clipSel = $("#clip");
  const coverage = $("#coverage");
  const handBtns = [...document.querySelectorAll("[data-hand]")];
  const sideBtns = [...document.querySelectorAll("[data-side]")];
  const rateBtns = [...document.querySelectorAll("[data-rate]")];
  const loopBtn = $("#loop");
  const playBtn = $("#play");
  const caption = $("#caption");
  const flagBox = $("#flag");
  const sentimentBox = $("#sentiment");
  const analysisBox = $("#analysis");
  const REPO = "4207-web/swing-mirror";

  const state = { player: null, team: null, hand: "R", clip: null, side: null, rate: 1, loop: true };

  const matches = (p, teamId, hand) => p.clips.filter((c) => c.team === teamId && c.throws === hand);
  const teamOf = (p, id) => p.teams.find((t) => t.id === id) || p.teams[0];
  // Switch hitters ("S") bat from the side opposite the pitcher's hand unless a clip says otherwise (clip.bats).
  const clipBats = (p, c, hand) => (p.bats !== "S" ? (p.bats === "R" ? "R" : "L") : (c && c.bats) || ((c ? c.throws : hand) === "R" ? "L" : "R"));
  const originalSide = (p, c = state.clip) => clipBats(p, c, state.hand);
  const sideWord = (p, hand) => (p.bats === "S" ? `bats ${hand === "R" ? "left" : "right"}` : hand === p.bats ? "same side" : "opposite side");
  let shownClip = null;
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

  // Point the state at a player, defaulting to their first clip's team and pitcher hand.
  function choosePlayer(p) {
    state.player = p;
    const first = p.clips[0];
    state.team = first ? first.team : p.teams[0].id;
    state.hand = first ? first.throws : "R";
    state.clip = first || null;
    state.side = originalSide(p, first);
  }
  function chooseTeam(teamId) {
    const p = state.player;
    state.team = teamId;
    if (!matches(p, teamId, state.hand).length) {
      const other = HANDS.find((h) => h !== state.hand);
      if (matches(p, teamId, other).length) state.hand = other;
    }
    state.clip = null;
  }

  // Remember choices between visits.
  (function restore() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem("swingMirror") || "{}"); } catch {}
    const p = players.find((x) => x.id === saved.playerId) || players.find((x) => x.clips.length) || players[0];
    if (!p) return;
    choosePlayer(p);
    if (p.teams.some((t) => t.id === saved.teamId)) state.team = saved.teamId;
    if (HANDS.includes(saved.hand)) state.hand = saved.hand;
    state.clip = matches(p, state.team, state.hand).find((c) => c.id === saved.clipId) || null;
    if (saved.side === "L" || saved.side === "R") state.side = saved.side;
    if (RATES.includes(saved.rate)) state.rate = saved.rate;
    if (typeof saved.loop === "boolean") state.loop = saved.loop;
  })();
  function save() {
    localStorage.setItem("swingMirror", JSON.stringify({
      playerId: state.player && state.player.id, teamId: state.team, hand: state.hand,
      clipId: state.clip && state.clip.id, side: state.side, rate: state.rate, loop: state.loop,
    }));
  }

  for (const p of players) {
    const o = document.createElement("option");
    o.value = p.id;
    o.textContent = `${p.name} (${p.clips.length ? plural(p.clips.length, "clip") : "no clips yet"})`;
    playerSel.append(o);
  }

  // Preload both sides of the current clip so switching sides is instant.
  const preloaded = new Map();
  function clipSrc(c, side) { return c.src + (side === "L" ? "left.mp4" : "right.mp4"); }
  function preload(c) {
    for (const src of [clipSrc(c, "L"), clipSrc(c, "R")]) {
      if (preloaded.has(src)) continue;
      const v = document.createElement("video");
      v.preload = "auto"; v.muted = true; v.src = src;
      preloaded.set(src, v);
    }
  }

  function load({ keepTime } = {}) {
    const p = state.player;
    if (!p) { caption.textContent = "No players yet. Add one in players.js."; return; }
    const list = matches(p, state.team, state.hand);
    if (!state.clip || !list.includes(state.clip)) state.clip = list[0] || null;
    if (!state.side) state.side = originalSide(p);
    // A switch hitter changes sides between clips, so start each new clip on the side he really batted.
    if (p.bats === "S" && state.clip && state.clip !== shownClip) state.side = originalSide(p);
    shownClip = state.clip;

    if (!state.clip) {
      video.pause();
      video.removeAttribute("src");
      video.load();
      video.hidden = true;
      empty.hidden = false;
      empty.textContent = `No clip yet: ${p.name} with the ${teamOf(p, state.team).name} vs a ${state.hand === "R" ? "right" : "left"}-handed pitcher.`;
    } else {
      video.hidden = false;
      empty.hidden = true;
      preload(state.clip);
      const t = keepTime ? video.currentTime : 0;
      const src = clipSrc(state.clip, state.side);
      if (video.getAttribute("src") !== src) {
        video.src = src;
        video.addEventListener("loadedmetadata", () => {
          video.currentTime = Math.min(t, video.duration || 0);
          applyPlayback();
          video.play().catch(() => {});
        }, { once: true });
      }
    }
    render();
    save();
  }

  function applyPlayback() {
    video.playbackRate = state.rate;
    video.defaultPlaybackRate = state.rate;
    video.loop = state.loop;
  }

  function renderTeams(p) {
    teamBox.replaceChildren();
    for (const t of p.teams) {
      const b = document.createElement("button");
      b.type = "button";
      b.dataset.team = t.id;
      b.title = t.years;
      const n = p.clips.filter((c) => c.team === t.id).length;
      b.textContent = t.name;
      if (!n) b.classList.add("none");
      b.setAttribute("aria-pressed", String(t.id === state.team));
      b.addEventListener("click", () => { chooseTeam(t.id); load(); });
      teamBox.append(b);
    }
  }

  function renderClips(p) {
    clipSel.replaceChildren();
    const list = matches(p, state.team, state.hand);
    for (const c of list) {
      const o = document.createElement("option");
      o.value = c.id;
      o.textContent = `${markPrefix(p, c)}${c.year} · ${c.label}${markSuffix(p, c)}`;
      clipSel.append(o);
    }
    if (!list.length) {
      const o = document.createElement("option");
      o.textContent = "No clip yet";
      clipSel.append(o);
    }
    clipSel.disabled = !list.length;
    if (state.clip) clipSel.value = state.clip.id;
  }

  function renderCoverage(p) {
    coverage.replaceChildren();
    const head = coverage.insertRow();
    for (const h of ["Team", "vs RHP", "vs LHP"]) {
      const th = document.createElement("th");
      th.textContent = h;
      head.append(th);
    }
    for (const t of p.teams) {
      const row = coverage.insertRow();
      const name = document.createElement("th");
      name.innerHTML = `${t.name} <small>${t.years}</small>`;
      row.append(name);
      for (const h of HANDS) {
        const cell = row.insertCell();
        const n = matches(p, t.id, h).length;
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = n ? plural(n, "clip") : "no clip yet";
        b.className = n ? "has" : "none";
        b.setAttribute("aria-pressed", String(t.id === state.team && h === state.hand));
        b.addEventListener("click", () => { state.team = t.id; state.hand = h; state.clip = null; load(); });
        cell.append(b);
      }
    }
  }

  function render() {
    const p = state.player;
    playerSel.value = p ? p.id : "";
    renderTeams(p);
    for (const b of handBtns) {
      const h = b.dataset.hand;
      b.setAttribute("aria-pressed", String(h === state.hand));
      b.classList.toggle("none", !matches(p, state.team, h).length);
      b.querySelector("small").textContent = sideWord(p, h);
    }
    renderClips(p);
    renderCoverage(p);
    for (const b of sideBtns) b.setAttribute("aria-pressed", String(b.dataset.side === state.side));
    for (const b of rateBtns) b.setAttribute("aria-pressed", String(Number(b.dataset.rate) === state.rate));
    loopBtn.setAttribute("aria-pressed", String(state.loop));
    loopBtn.textContent = state.loop ? "On" : "Off";

    const c = state.clip;
    if (c) {
      const mirrored = state.side !== originalSide(p);
      const sideName = state.side === "L" ? "left" : "right";
      caption.textContent = `${p.name}, ${teamOf(p, c.team).name} ${c.year} · ${c.label} off ${c.pitcher} (${c.throws}HP), batting ${sideName}-handed`;
      const tag = document.createElement("span");
      tag.className = "tag" + (mirrored ? " mirrored" : "");
      tag.textContent = mirrored ? "Mirrored" : "Original";
      if (mirrored) tag.title = "The whole frame is flipped, so the pitcher's hand looks reversed too.";
      caption.append(tag);
    } else {
      caption.textContent = `${p.name} · ${teamOf(p, state.team).name} · vs ${state.hand}HP`;
    }
    renderNotes(p);
    renderFlag(p, c);
    applyPlayback();
  }

  // ---- Swing notes: what people say (sentiment.js) and Brian's take on the mirror (analysis/<id>.md).
  const sentiment = window.SENTIMENT || {};
  const analysisCache = new Map();
  let notesFor = null;

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  // Tiny Markdown subset: paragraphs, "- " bullets, **bold**, *italic*. HTML comments are dropped.
  function renderMarkdown(md, into) {
    const text = md.replace(/<!--[\s\S]*?-->/g, "").trim();
    into.replaceChildren();
    if (!text) return false;
    const inline = (line, parent) => {
      const parts = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/);
      for (const part of parts) {
        if (/^\*\*[^*]+\*\*$/.test(part)) parent.append(el("strong", null, part.slice(2, -2)));
        else if (/^\*[^*]+\*$/.test(part)) parent.append(el("em", null, part.slice(1, -1)));
        else if (part) parent.append(document.createTextNode(part));
      }
    };
    for (const block of text.split(/\n\s*\n/)) {
      const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
      if (lines.every((l) => /^[-*] /.test(l))) {
        const ul = el("ul");
        for (const l of lines) { const li = el("li"); inline(l.slice(2), li); ul.append(li); }
        into.append(ul);
      } else {
        const para = el("p");
        lines.forEach((l, i) => { if (i) para.append(el("br")); inline(l, para); });
        into.append(para);
      }
    }
    return true;
  }

  function renderNotes(p) {
    const mirrored = state.side !== originalSide(p);
    $("#note-original").classList.toggle("active", !mirrored);
    $("#note-mirrored").classList.toggle("active", mirrored);
    if (notesFor === p.id) return;
    notesFor = p.id;

    sentimentBox.replaceChildren();
    const s = sentiment[p.id];
    if (!s) {
      sentimentBox.append(el("p", "muted", "No notes yet."));
    } else {
      sentimentBox.append(el("p", "summary", s.summary));
      const ul = el("ul");
      for (const pt of s.points) {
        const li = el("li", null, pt.text + " ");
        const src = s.sources[pt.source];
        if (src) {
          const a = el("a", "cite", `[${pt.source + 1}]`);
          a.href = src.url; a.target = "_blank"; a.rel = "noopener"; a.title = src.label;
          li.append(a);
        }
        ul.append(li);
      }
      sentimentBox.append(ul);
      const ol = el("ol", "sources");
      for (const src of s.sources) {
        const li = el("li");
        const a = el("a", null, src.label);
        a.href = src.url; a.target = "_blank"; a.rel = "noopener";
        li.append(a);
        ol.append(li);
      }
      const det = el("details");
      det.append(el("summary", null, "Sources"), ol);
      sentimentBox.append(det);
    }

    const id = p.id;
    const show = (md) => {
      if (notesFor !== id) return;
      if (!renderMarkdown(md || "", analysisBox)) {
        analysisBox.append(el("p", "muted", `Not written yet. Brian's take on ${p.name}'s swing from the other side of the plate will go here.`));
      }
      if (review) {
        const a = el("a", "edit", "Edit this analysis on GitHub");
        a.href = `https://github.com/${REPO}/edit/main/site/analysis/${id}.md`;
        a.target = "_blank"; a.rel = "noopener";
        analysisBox.append(a);
      }
    };
    if (analysisCache.has(id)) { show(analysisCache.get(id)); return; }
    analysisBox.replaceChildren(el("p", "muted", "Loading…"));
    fetch(`analysis/${id}.md?t=${Date.now()}`)
      .then((r) => (r.ok ? r.text() : ""))
      .catch(() => "")
      .then((md) => { analysisCache.set(id, md); show(md); });
  }

  // ---- Review mode (Brian only): add ?review to the URL once to turn it on, ?review=0 to turn it off.
  // Two marks per clip, each saved as a prefilled GitHub issue so it works on any device:
  //   flag:  grainy or wrong, needs fixing (label clip-flag). Closing the issue clears it.
  //   good:  reviewed and the quality looks great (label clip-approved). Closing the issue clears it.
  const review = (() => {
    const q = new URLSearchParams(location.search);
    if (q.has("review")) localStorage.setItem("swingMirrorReview", q.get("review") === "0" ? "0" : "1");
    return localStorage.getItem("swingMirrorReview") === "1";
  })();
  const MARKS = {
    good: { label: "clip-approved", text: "Looks great", title: "Clip looks great", store: "swingMirrorGood" },
    flag: { label: "clip-flag", text: "Flag this clip", title: "Clip flag", store: "swingMirrorFlags" },
  };
  // Ratings for clips that look great. They live as checkboxes in the clip-approved issue body,
  // so Brian can change them by ticking a box on GitHub.
  const RATINGS = {
    quality: { name: "Quality", options: [["good", "Good"], ["hd", "HD clear"]] },
    motion: { name: "Smoothness", options: [["smooth", "Smooth"], ["choppy", "A bit choppy"]] },
  };
  const ticked = (body, text) => new RegExp(`^\\s*[-*]\\s*\\[\\s*x\\s*\\]\\s*${text}\\s*$`, "im").test(body || "");
  function parseRatings(body) {
    const r = {};
    for (const [field, def] of Object.entries(RATINGS)) {
      // If more than one box is ticked, the last option (the stronger one for quality) wins.
      for (const [value, text] of def.options) if (ticked(body, text)) r[field] = value;
    }
    return r;
  }
  let pickFor = null;
  const pick = { quality: null, motion: null }; // choices made on the site before submitting a new mark
  const marks = {}; // kind -> Map("player/clip" -> { url, quality, motion }); url "" = not confirmed on GitHub yet
  for (const [kind, m] of Object.entries(MARKS)) {
    marks[kind] = new Map();
    try { for (const [k, v] of Object.entries(JSON.parse(localStorage.getItem(m.store) || "{}"))) marks[kind].set(k, typeof v === "string" ? { url: v } : v); } catch {}
  }
  const saveMarks = (kind) => localStorage.setItem(MARKS[kind].store, JSON.stringify(Object.fromEntries(marks[kind])));

  function loadOpenMarks() {
    for (const [kind, m] of Object.entries(MARKS)) {
      fetch(`https://api.github.com/repos/${REPO}/issues?labels=${m.label}&state=open&per_page=100&t=${Date.now()}`)
        .then((r) => (r.ok ? r.json() : null))
        .then((issues) => {
          if (!Array.isArray(issues)) return;
          // Open issues are the truth: a closed issue means the mark was cleared (or the clip fixed).
          marks[kind].clear();
          for (const i of issues) { const x = /\[([\w-]+\/[\w-]+)\]/.exec(i.title); if (x) marks[kind].set(x[1], { url: i.html_url, ...parseRatings(i.body) }); }
          saveMarks(kind);
          render();
        })
        .catch(() => {});
    }
  }

  function issueUrl(kind, p, c) {
    const key = `${p.id}/${c.id}`;
    const side = state.side === "L" ? "left" : "right";
    const title = `${MARKS[kind].title}: ${p.name} ${c.year} ${c.label} [${key}]`;
    const lines = [
      `**Clip:** ${p.name}, ${teamOf(p, c.team).name} ${c.year}, ${c.label}`,
      `**Game:** ${c.game}, off ${c.pitcher} (${c.throws}HP)`,
      `**Files:** site/${c.src}left.mp4, site/${c.src}right.mp4`,
      `**Watching:** batting ${side}-handed (${state.side === originalSide(p) ? "original" : "mirrored"})`,
      "",
    ];
    if (kind === "flag") {
      lines.push(
        "**What's wrong** (tick any, add notes):",
        "- [ ] Too grainy / low quality",
        "- [ ] Wrong player or wrong swing",
        "- [ ] Not a head-on angle",
        "- [ ] Bad trim (starts or ends in the wrong place)",
        "- [ ] Other:",
      );
    } else {
      lines.push(
        "Reviewed: the video quality looks great. Keep this clip as a model for others.",
        "",
        ...ratingLines(pick),
        "",
        "**What I like** (optional):",
        "- [ ] Sharp picture",
        "- [ ] Clean head-on angle",
        "- [ ] Good trim",
        "- [ ] Slow-motion / easy to study",
      );
    }
    lines.push("", "**Notes:**", "");
    const q = new URLSearchParams({ labels: MARKS[kind].label, title, body: lines.join("\n") });
    return `https://github.com/${REPO}/issues/new?${q}`;
  }

  // The rating checklist that goes in a clip-approved issue. Tick boxes on GitHub to change it.
  function ratingLines(chosen) {
    const out = [];
    for (const [field, def] of Object.entries(RATINGS)) {
      if (out.length) out.push("");
      out.push(`**${def.name}** (tick one):`);
      for (const [value, text] of def.options) out.push(`- [${chosen[field] === value ? "x" : " "}] ${text}`);
    }
    return out;
  }
  const ratingText = (field, value) => (RATINGS[field].options.find(([v]) => v === value) || [])[1];

  // Shown in the clip list in review mode so Brian can see what he's already reviewed.
  function markPrefix(p, c) {
    if (!review) return "";
    const key = `${p.id}/${c.id}`;
    if (marks.flag.has(key)) return "⚑ ";
    if (marks.good.has(key)) return "✓ ";
    return "";
  }
  function markSuffix(p, c) {
    if (!review) return "";
    const g = marks.good.get(`${p.id}/${c.id}`);
    if (!g) return "";
    const parts = ["quality", "motion"].map((f) => g[f] && ratingText(f, g[f])).filter(Boolean);
    return parts.length ? ` (${parts.join(", ")})` : "";
  }

  function renderFlag(p, c) {
    flagBox.hidden = !(review && c);
    if (flagBox.hidden) return;
    const key = `${p.id}/${c.id}`;
    if (key !== pickFor) { pick.quality = pick.motion = null; pickFor = key; }
    flagBox.replaceChildren();
    for (const [kind, m] of Object.entries(MARKS)) {
      const wrap = el("span", `mark mark-${kind}`);
      const label = el("label");
      const box = el("input");
      box.type = "checkbox";
      box.checked = marks[kind].has(key);
      label.append(box, document.createTextNode(" " + m.text));
      wrap.append(label);
      const url = (marks[kind].get(key) || {}).url;
      if (url) {
        const a = el("a", null, "issue");
        a.href = url; a.target = "_blank"; a.rel = "noopener";
        a.title = "To clear this mark, close the issue on GitHub.";
        wrap.append(document.createTextNode(" · "), a);
      }
      box.addEventListener("change", () => {
        if (box.checked) {
          marks[kind].set(key, kind === "good" ? { url: "", ...pick } : { url: "" });
          window.open(issueUrl(kind, p, c), "_blank", "noopener");
        } else if (url) {
          // The mark lives on GitHub; closing the issue is what clears it.
          box.checked = true;
          window.open(url, "_blank", "noopener");
          return;
        } else {
          marks[kind].delete(key);
        }
        saveMarks(kind);
        render();
      });
      flagBox.append(wrap);
    }
    renderRatings(key);
  }

  // Quality and smoothness buttons. Before the clip is marked, they preset the boxes in the new issue.
  // After, they show what the issue says; clicking one opens the issue so the box can be ticked there.
  function renderRatings(key) {
    const g = marks.good.get(key);
    const row = el("span", "ratings");
    for (const [field, def] of Object.entries(RATINGS)) {
      const seg = el("span", "seg mini");
      seg.setAttribute("role", "group");
      seg.setAttribute("aria-label", def.name);
      const current = g ? g[field] : pick[field];
      for (const [value, text] of def.options) {
        const b = el("button", null, text);
        b.type = "button";
        b.setAttribute("aria-pressed", String(current === value));
        if (g && g.url) b.title = "Saved on GitHub. Click to open the issue and tick a different box.";
        else if (g) b.title = "Submit the issue on GitHub to save this.";
        else b.title = "Pick before ticking Looks great.";
        b.addEventListener("click", () => {
          if (g && g.url) { window.open(g.url, "_blank", "noopener"); return; }
          if (g) return;
          pick[field] = pick[field] === value ? null : value;
          renderRatings(key);
        });
        seg.append(b);
      }
      row.append(seg);
    }
    const old = flagBox.querySelector(".ratings");
    if (old) old.replaceWith(row); else flagBox.prepend(row);
  }

  function setSide(side) { if (side !== state.side) { state.side = side; load({ keepTime: true }); } }
  function setRate(rate) { state.rate = rate; render(); save(); }
  function togglePlay() { if (state.clip) video.paused ? video.play() : video.pause(); }
  function step(dir) { if (!state.clip) return; video.pause(); video.currentTime = Math.max(0, Math.min(video.duration || 0, video.currentTime + dir / FPS)); }
  function restart() { if (!state.clip) return; video.currentTime = 0; video.play().catch(() => {}); }

  playerSel.addEventListener("change", () => {
    choosePlayer(players.find((p) => p.id === playerSel.value));
    load();
  });
  clipSel.addEventListener("change", () => {
    state.clip = state.player.clips.find((c) => c.id === clipSel.value) || null;
    load();
  });
  handBtns.forEach((b) => b.addEventListener("click", () => { state.hand = b.dataset.hand; state.clip = null; load(); }));
  sideBtns.forEach((b) => b.addEventListener("click", () => setSide(b.dataset.side)));
  rateBtns.forEach((b) => b.addEventListener("click", () => setRate(Number(b.dataset.rate))));
  loopBtn.addEventListener("click", () => {
    state.loop = !state.loop; render(); save();
    if (state.loop && video.ended) video.play();
  });
  playBtn.addEventListener("click", togglePlay);
  $("#back").addEventListener("click", () => step(-1));
  $("#fwd").addEventListener("click", () => step(1));
  $("#restart").addEventListener("click", restart);
  video.addEventListener("click", togglePlay);
  video.addEventListener("play", () => (playBtn.textContent = "Pause"));
  video.addEventListener("pause", () => (playBtn.textContent = "Play"));

  document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "SELECT" || e.metaKey || e.ctrlKey || e.altKey) return;
    const k = e.key.toLowerCase();
    if (k === " ") { e.preventDefault(); togglePlay(); }
    else if (k === "l") setSide("L");
    else if (k === "r") setSide("R");
    else if (k === "s") setRate(RATES[(RATES.indexOf(state.rate) + 1) % RATES.length]);
    else if (k === ",") step(-1);
    else if (k === ".") step(1);
    else if (k === "0") restart();
  });

  load();
  if (review) loadOpenMarks();
})();
