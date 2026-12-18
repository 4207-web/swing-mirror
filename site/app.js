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

  const state = { player: null, team: null, hand: "R", clip: null, side: null, rate: 1, loop: true };

  const matches = (p, teamId, hand) => p.clips.filter((c) => c.team === teamId && c.throws === hand);
  const teamOf = (p, id) => p.teams.find((t) => t.id === id) || p.teams[0];
  const originalSide = (p) => (p.bats === "R" ? "R" : "L");
  const sideWord = (p, hand) => (hand === p.bats ? "same side" : "opposite side");
  const plural = (n, w) => `${n} ${w}${n === 1 ? "" : "s"}`;

  // Point the state at a player, defaulting to their first clip's team and pitcher hand.
  function choosePlayer(p) {
    state.player = p;
    const first = p.clips[0];
    state.team = first ? first.team : p.teams[0].id;
    state.hand = first ? first.throws : "R";
    state.clip = first || null;
    state.side = originalSide(p);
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
      o.textContent = `${c.year} · ${c.label}`;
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
    applyPlayback();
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
})();
