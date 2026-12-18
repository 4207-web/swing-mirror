(() => {
  const FPS = 30; // used for frame stepping
  const RATES = [0.25, 0.5, 1];
  const players = window.PLAYERS || [];

  const $ = (s) => document.querySelector(s);
  const video = $("#video");
  const playerSel = $("#player");
  const clipSel = $("#clip");
  const sideBtns = [...document.querySelectorAll("[data-side]")];
  const rateBtns = [...document.querySelectorAll("[data-rate]")];
  const loopBtn = $("#loop");
  const playBtn = $("#play");
  const caption = $("#caption");

  const state = { player: players[0], clip: null, side: null, rate: 1, loop: true };

  // Remember choices between visits.
  try { Object.assign(state, pick(JSON.parse(localStorage.getItem("swingMirror") || "{}"))); } catch {}
  function pick(saved) {
    const out = {};
    if (saved.playerId) out.player = players.find((p) => p.id === saved.playerId) || players[0];
    const pl = out.player || players[0];
    if (pl && saved.clipId) out.clip = pl.clips.find((c) => c.id === saved.clipId) || null;
    if (saved.side === "L" || saved.side === "R") out.side = saved.side;
    if (RATES.includes(saved.rate)) out.rate = saved.rate;
    if (typeof saved.loop === "boolean") out.loop = saved.loop;
    return out;
  }
  function save() {
    localStorage.setItem("swingMirror", JSON.stringify({
      playerId: state.player && state.player.id, clipId: state.clip && state.clip.id, side: state.side, rate: state.rate, loop: state.loop,
    }));
  }

  for (const p of players) {
    const o = document.createElement("option");
    o.value = p.id;
    o.textContent = `${p.name} (${p.clips.length} clip${p.clips.length === 1 ? "" : "s"})`;
    playerSel.append(o);
  }

  // Preload every clip of the current player so switching sides is instant.
  const preloaded = new Map();
  function clipSrc(c, side) { return c.src + (side === "L" ? "left.mp4" : "right.mp4"); }
  function fillClips() {
    clipSel.replaceChildren();
    for (const c of state.player.clips) {
      const o = document.createElement("option");
      o.value = c.id;
      o.textContent = `${c.year} · ${c.label}`;
      clipSel.append(o);
    }
  }
  function preload(c) {
    for (const src of [clipSrc(c, "L"), clipSrc(c, "R")]) {
      if (preloaded.has(src)) continue;
      const v = document.createElement("video");
      v.preload = "auto"; v.muted = true; v.src = src;
      preloaded.set(src, v);
    }
  }

  function originalSide(p) { return p.bats === "R" ? "R" : "L"; }

  function load({ keepTime } = {}) {
    const p = state.player;
    if (!p) { caption.textContent = "No players yet. Add one in players.js."; return; }
    if (!state.clip || !p.clips.includes(state.clip)) state.clip = p.clips[0];
    if (!state.side) state.side = originalSide(p);
    if (clipSel.options.length === 0 || clipSel.dataset.player !== p.id) { fillClips(); clipSel.dataset.player = p.id; }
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
    render();
    save();
  }

  function applyPlayback() {
    video.playbackRate = state.rate;
    video.defaultPlaybackRate = state.rate;
    video.loop = state.loop;
  }

  function render() {
    const p = state.player;
    playerSel.value = p ? p.id : "";
    if (state.clip) clipSel.value = state.clip.id;
    for (const b of sideBtns) b.setAttribute("aria-pressed", String(b.dataset.side === state.side));
    for (const b of rateBtns) b.setAttribute("aria-pressed", String(Number(b.dataset.rate) === state.rate));
    loopBtn.setAttribute("aria-pressed", String(state.loop));
    loopBtn.textContent = state.loop ? "On" : "Off";
    if (p) {
      const mirrored = state.side !== originalSide(p);
      const sideName = state.side === "L" ? "left" : "right";
      caption.textContent = `${p.name}, ${state.clip.year} ${state.clip.label.toLowerCase()}, batting ${sideName}-handed`;
      const tag = document.createElement("span");
      tag.className = "tag" + (mirrored ? " mirrored" : "");
      tag.textContent = mirrored ? "Mirrored" : "Original";
      caption.append(tag);
    }
    applyPlayback();
  }

  function setSide(side) { if (side !== state.side) { state.side = side; load({ keepTime: true }); } }
  function setRate(rate) { state.rate = rate; render(); save(); }
  function togglePlay() { video.paused ? video.play() : video.pause(); }
  function step(dir) { video.pause(); video.currentTime = Math.max(0, Math.min(video.duration || 0, video.currentTime + dir / FPS)); }
  function restart() { video.currentTime = 0; video.play().catch(() => {}); }

  playerSel.addEventListener("change", () => {
    state.player = players.find((p) => p.id === playerSel.value);
    state.clip = state.player.clips[0];
    state.side = originalSide(state.player);
    load();
  });
  clipSel.addEventListener("change", () => {
    state.clip = state.player.clips.find((c) => c.id === clipSel.value);
    load();
  });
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
