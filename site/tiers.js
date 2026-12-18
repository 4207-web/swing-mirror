(() => {
  const REPO = "4207-web/swing-mirror";
  const KEY = "swing-mirror-tiers-v1";
  const all = window.HITTERS.filter((h) => !h.onSite);
  const order = new Map(all.map((h, i) => [h.id, i]));
  let tiers = {};
  try { tiers = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { tiers = {}; }

  const $ = (id) => document.getElementById(id);
  const list = $("list"), counts = $("counts"), status = $("status");
  const decadeSel = $("decade"), showSel = $("show"), sortSel = $("sort"), alsoBox = $("also");

  const decades = [...new Set(all.flatMap((h) => h.decades.map((d) => d.slice(0, 5))))].sort();
  for (const d of decades) decadeSel.append(new Option(d, d));

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  function persist() {
    localStorage.setItem(KEY, JSON.stringify(tiers));
  }

  function setTier(id, t) {
    if (t && tiers[id] !== t) tiers[id] = t; else delete tiers[id];
    persist();
    status.textContent = "";
    render(id);
  }

  function visible() {
    const dec = decadeSel.value, show = showSel.value;
    let rows = all.filter((h) =>
      (alsoBox.checked || h.top10) &&
      (!dec || h.decades.some((d) => d.startsWith(dec))) &&
      (show === "all" || (show === "untiered" ? !tiers[h.id] : tiers[h.id] === Number(show))));
    const s = sortSel.value;
    if (s === "name") rows.sort((a, b) => a.name.localeCompare(b.name));
    else if (s === "tier") rows.sort((a, b) => (tiers[a.id] || 9) - (tiers[b.id] || 9) || order.get(a.id) - order.get(b.id));
    return rows;
  }

  function row(h) {
    const li = el("li", "hitter");
    li.tabIndex = 0;
    li.dataset.id = h.id;
    if (tiers[h.id]) li.dataset.tier = tiers[h.id];
    const info = el("div");
    const name = el("div", "name", h.name);
    name.append(el("span", "bats", h.bats));
    name.querySelector(".bats").title = { L: "Bats left", R: "Bats right", S: "Switch hitter" }[h.bats] || "";
    info.append(name);
    info.append(el("div", "meta", h.decades.join(", ")));
    info.append(el("div", "meta" + (h.top10 ? "" : " also"), h.why || "Also considered, not in a top ten"));
    const btns = el("div", "tiers");
    btns.setAttribute("role", "group");
    btns.setAttribute("aria-label", `Tier for ${h.name}`);
    for (let t = 1; t <= 5; t++) {
      const b = el("button", "", String(t));
      b.type = "button";
      b.dataset.t = t;
      b.title = `Tier ${t}`;
      b.setAttribute("aria-pressed", tiers[h.id] === t ? "true" : "false");
      b.addEventListener("click", () => setTier(h.id, t));
      btns.append(b);
    }
    li.append(info, btns);
    li.addEventListener("keydown", (e) => {
      if (e.target !== li) return;
      if (/^[1-5]$/.test(e.key)) { e.preventDefault(); setTier(h.id, Number(e.key)); focusNext(h.id); }
      else if (e.key === "0" || e.key === "Backspace") { e.preventDefault(); setTier(h.id, 0); }
      else if (e.key === "ArrowDown" || e.key === "j") { e.preventDefault(); li.nextElementSibling?.focus(); }
      else if (e.key === "ArrowUp" || e.key === "k") { e.preventDefault(); li.previousElementSibling?.focus(); }
    });
    return li;
  }

  function focusNext(id) {
    const li = list.querySelector(`[data-id="${id}"]`);
    (li?.nextElementSibling || li)?.focus();
  }

  function render(keepFocusId) {
    const rows = visible();
    list.replaceChildren(...rows.map(row));
    const pool = all.filter((h) => alsoBox.checked || h.top10 || tiers[h.id]);
    const n = (t) => pool.filter((h) => (tiers[h.id] || 0) === t).length;
    counts.replaceChildren(
      ...[1, 2, 3, 4, 5].map((t) => { const s = el("span", "", `Tier ${t}: `); s.append(el("b", "", n(t))); return s; }),
      (() => { const s = el("span", "", "Not tiered: "); s.append(el("b", "", n(0))); return s; })(),
      (() => { const s = el("span", "", "Showing: "); s.append(el("b", "", rows.length)); return s; })());
    if (keepFocusId) list.querySelector(`[data-id="${keepFocusId}"]`)?.focus();
  }

  function asText() {
    const lines = [];
    for (let t = 1; t <= 5; t++) {
      const names = all.filter((h) => tiers[h.id] === t).map((h) => h.name);
      lines.push(`Tier ${t} (${names.length}): ${names.join(", ") || "none"}`);
    }
    return lines.join("\n");
  }

  function asJson() {
    const out = { updated: new Date().toISOString().slice(0, 10), tiers: {} };
    for (let t = 1; t <= 5; t++) out.tiers[t] = all.filter((h) => tiers[h.id] === t).map((h) => h.id);
    return JSON.stringify(out);
  }

  $("save").addEventListener("click", () => {
    const body = [
      "Tier list from the tiering page. Claude saves this to `data/tiers.json` and the next capture batch runs Tier 1 first.",
      "", asText(), "", "```json", asJson(), "```", "",
    ].join("\n");
    const q = new URLSearchParams({ labels: "tiers", title: "Hitter tiers for the next batch", body });
    window.open(`https://github.com/${REPO}/issues/new?${q}`, "_blank", "noopener");
    status.textContent = "Opened a GitHub issue with your tiers. Press Create on that page to send them.";
  });

  $("copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(asText()); status.textContent = "Copied. Paste it in the chat."; }
    catch { status.textContent = "Copy was blocked by the browser."; }
  });

  for (const c of [decadeSel, showSel, sortSel, alsoBox]) c.addEventListener("change", () => render());

  // First visit in a browser: start from the saved repo copy, if there is one.
  if (!Object.keys(tiers).length) {
    fetch("../data/tiers.json", { cache: "no-store" }).then((r) => (r.ok ? r.json() : null)).then((d) => {
      if (!d || !d.tiers) return;
      for (const [t, ids] of Object.entries(d.tiers)) for (const id of ids) tiers[id] = Number(t);
      persist(); render();
    }).catch(() => {});
  }
  render();
})();
