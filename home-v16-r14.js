(() => {
  "use strict";
  // Interactive figures: the RPO teardown and build log, OmniEgo's layers and one shared moment,
  // and the arms on the Manipulation page. Copy lives in content-v6.js under "r14".
  const H = window.Home16, K = H?.detail;
  if (!K) return;
  const { $, $$, esc, get, still, M, onCleanup, whileVisible, animate, autoplay, fit, wires, LAYERS } = K;
  const T = (key) => get(`r14.${key}`);
  const R = `${M}r14/`;
  const pad = (n) => String(n).padStart(2, "0");
  const hex = (n) => `0x${n.toString(16).toUpperCase().padStart(2, "0")}`;
  const head = (micro, title, intro) => `<header class="chapter-heading"><div><p class="micro">${micro}</p><h2>${esc(title)}</h2></div>${intro ? `<p>${esc(intro)}</p>` : ""}</header>`;
  const press = (buttons, on) => buttons.forEach((b) => b.setAttribute("aria-pressed", String(on(b))));

  /* ---------- Frame sequences rendered in MuJoCo ---------- */
  const cache = {};
  function frames(prefix, count) {
    return (cache[prefix] ||= Array.from({ length: count }, (_, i) => { const im = new Image(); im.decoding = "async"; im.src = `${R}${prefix}${pad(i)}.webp`; return im; }));
  }
  const paintFrame = (ctx, list, at, w, h) => {
    let i = Math.max(0, Math.min(list.length - 1, Math.round(at)));
    for (let d = 0; d < list.length; d++) { // nearest frame that has arrived
      const im = [list[i - d], list[i + d]].find((x) => x?.complete && x.naturalWidth);
      if (im) { ctx.drawImage(im, 0, 0, w, h); return true; }
    }
    return false;
  };
  const json = (name) => (cache[`${name}.json`] ||= fetch(`${R}${name}.json`).then((r) => r.json()));

  /* ---------- 01 · RPO ---------- */
  // Motor n belongs to part n-1; the pelvis is the last part and carries no motor of its own.
  const GROUPS = [[1, 6, 0], [7, 12, 1], [13, 13, 1], [14, 18, 2], [19, 23, 3]];
  const jointName = (id) => T("joints")[id <= 12 ? (id - 1) % 6 : id === 13 ? 6 : 7 + ((id - 14) % 5)];

  function renderTeardown(root) {
    const c = T("explode"), groups = get("rp0.body.groups");
    root.innerHTML = `<div class="xp"><div class="xp-stage"><canvas role="img" aria-label="${esc(c.alt)}"></canvas>
        <div class="xp-ctl"><button type="button" class="xp-go"></button><input type="range" min="0" max="100" value="0" aria-label="${esc(c.range)}"></div></div>
      <div class="xp-side"><div class="xp-groups">${groups.map((g, i) => `<button type="button" data-g="${i}"><b>${esc(g.name.split(" · ")[0])}</b><i>${GROUPS[i][1] - GROUPS[i][0] + 1}</i></button>`).join("")}</div>
        <div class="xp-info" aria-live="polite"></div></div></div><p class="dt-note">${esc(c.source)}</p>`;
    const canvas = $("canvas", root), go = $(".xp-go", root), range = $("input", root), info = $(".xp-info", root), buttons = $$("[data-g]", root);
    let list = null, meta = null, ids = null, group = 0, part = -1, u = 0, goal = 0, touched = false, dirty = true;
    const masks = {};
    const mask = (key, test) => (masks[key] ||= (() => { // tinted silhouette of the chosen parts, from the part-id image
      const cv = document.createElement("canvas"); cv.width = cv.height = 480;
      const x = cv.getContext("2d"), d = x.createImageData(480, 480);
      for (let i = 0; i < ids.length; i++) if (ids[i] && test(ids[i])) d.data.set([190, 226, 60, 255], i * 4);
      x.putImageData(d, 0, 0); return cv;
    })());
    const inGroup = (id) => id >= GROUPS[group][0] && id <= GROUPS[group][1];
    const show = () => {
      const [a, b, bus] = GROUPS[group], g = groups[group];
      buttons.forEach((x, i) => { x.classList.toggle("is-active", i === group); x.setAttribute("aria-pressed", String(i === group)); });
      info.innerHTML = `<h3>${esc(g.name.split(" · ")[0])}</h3><p>${esc(get(`rp0.body.${group < 2 ? "legCopy" : group === 2 ? "waistCopy" : "armCopy"}`))}</p>
        <ul class="xp-motors">${Array.from({ length: b - a + 1 }, (_, i) => `<li><button type="button" data-part="${a + i}" aria-pressed="${part === a + i}"><code>${hex(a + i)}</code><span>${esc(jointName(a + i))}</span></button></li>`).join("")}</ul>
        <ol class="xp-chain"><li>${esc(c.chain[0])}</li><li>${esc(c.chain[1])}</li><li class="is-hot">CAN${bus}</li><li>${b - a + 1} ${esc(c.chain[2])}</li></ol>`;
      $$("[data-part]", info).forEach((x) => x.addEventListener("click", () => { const id = Number(x.dataset.part); part = part === id ? -1 : id; touched = true; goal = 1; show(); info.querySelector(`[data-part="${id}"]`)?.focus({ preventScroll: true }); }));
      dirty = true;
    };
    const label = () => { go.textContent = goal > 0.5 ? c.close : c.open; };
    const paint = () => {
      const { ctx, w, h } = fit(canvas);
      ctx.clearRect(0, 0, w, h);
      if (!list) return;
      paintFrame(ctx, list, u * (list.length - 1), w, h);
      if (u < 0.985 || !ids) return;
      const one = part > 0, m = mask(one ? `p${part}` : `g${group}`, one ? (id) => id === part : inGroup);
      ctx.save(); ctx.globalCompositeOperation = "multiply"; ctx.imageSmoothingEnabled = true; ctx.drawImage(m, 0, 0, w, h); ctx.restore();
      if (w < 420) return;
      ctx.font = "600 13px ui-monospace, Menlo, monospace"; ctx.textBaseline = "middle";
      for (let id = GROUPS[group][0]; id <= GROUPS[group][1]; id++) {
        const p = meta.center[id - 1]; if (!p || (one && id !== part)) continue;
        if (id === 14 || id === 19) { ctx.fillStyle = "#14191b"; ctx.textAlign = "center"; ctx.fillText(hex(id), p[0] * w, p[1] * h - h * 0.045); continue; } // shoulder pitch sits beside shoulder roll
        const right = p[0] >= 0.5, x = p[0] * w, y = p[1] * h, off = id === 13 ? w * 0.1 : w * 0.055, tx = x + (right ? off : -off);
        ctx.strokeStyle = "rgba(20,25,27,.55)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x + (right ? 14 : -14), y); ctx.lineTo(tx, y); ctx.stroke();
        ctx.fillStyle = "#14191b"; ctx.textAlign = right ? "left" : "right"; ctx.fillText(hex(id), tx + (right ? 5 : -5), y);
      }
    };
    buttons.forEach((b, i) => b.addEventListener("click", () => { group = i; part = -1; touched = true; goal = 1; label(); show(); if (still) { u = 1; range.value = 100; paint(); } }));
    go.addEventListener("click", () => { touched = true; goal = goal > 0.5 ? 0 : 1; label(); if (still) { u = goal; range.value = u * 100; paint(); } });
    range.addEventListener("input", () => { touched = true; u = goal = range.value / 100; label(); paint(); });
    canvas.addEventListener("click", (e) => {
      if (!ids || u < 0.985) { goal = 1; touched = true; label(); return; }
      const r = canvas.getBoundingClientRect(), cx = ((e.clientX - r.left) / r.width) * 480, cy = ((e.clientY - r.top) / r.height) * 480;
      let best = 0, near = 26 * 26;
      meta.center.forEach((p, i) => { if (!p || i > 22) return; const d = (p[0] * 480 - cx) ** 2 + (p[1] * 480 - cy) ** 2; if (d < near) { near = d; best = i + 1; } });
      best = ids[(Math.round(cy) * 480 + Math.round(cx))] || best;
      if (!best || best > 23) return;
      group = GROUPS.findIndex(([a, b]) => best >= a && best <= b); part = best; touched = true; show(); paint();
    });
    show(); label();
    const start = async () => {
      if (list) return;
      list = frames("rpo-x", 28); list[0].addEventListener("load", paint, { once: true });
      meta = await json("rpo-x");
      const im = new Image(); im.src = `${R}rpo-x-id.png`; await im.decode();
      const cv = document.createElement("canvas"); cv.width = cv.height = 480;
      const x = cv.getContext("2d", { willReadFrequently: true }); x.drawImage(im, 0, 0);
      const d = x.getImageData(0, 0, 480, 480).data; ids = new Uint8Array(480 * 480);
      for (let i = 0; i < ids.length; i++) ids[i] = Math.round(d[i * 4] / 10);
      dirty = true; paint();
    };
    let wait = 0, last = 0;
    if (still) { whileVisible(canvas, start, () => {}, 0.05); const ro = new ResizeObserver(paint); ro.observe(canvas); onCleanup(() => ro.disconnect()); return; }
    animate(canvas, (now) => {
      start();
      const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now; wait += dt;
      if (!touched && wait > 0.9 && goal === 0) { goal = 1; label(); }
      if (u !== goal) { const step = dt / 1.7; u = Math.abs(goal - u) <= step ? goal : u + Math.sign(goal - u) * step; range.value = u * 100; dirty = true; }
      if (dirty || canvas.width !== Math.round(canvas.getBoundingClientRect().width * Math.min(devicePixelRatio || 1, 2)) || !list?.[27]?.complete) { paint(); dirty = false; }
    });
  }

  /* Power-on: nine steps the visitor carries out. One MuJoCo frame sequence holds the whole run:
     0 two joints off · 6 elbow zeroed · 12 knee zeroed · 17 limbs loose · 26 guided close · 30 reset · 42 on the floor */
  const PAD_KEYS = [["X", 308, 110], ["A", 334, 136], ["B", 360, 110], ["Y", 334, 84]];
  const gamepad = () => {
    const stick = (id, x, y) => `<g class="pad-stick" data-stick="${id}" role="button" tabindex="-1" aria-label="${id === "l" ? "L" : "R"} stick"><circle class="well" cx="${x}" cy="${y}" r="31"/><g class="arcs">${Array.from({ length: 12 }, (_, i) => { const t = (k) => ((i * 30 + k) * Math.PI) / 180, q = (k) => `${(x + 36 * Math.cos(t(k))).toFixed(1)} ${(y + 36 * Math.sin(t(k))).toFixed(1)}`; return `<path d="M${q(3)}A36 36 0 0 1 ${q(27)}"/>`; }).join("")}</g><circle class="cap" cx="${x}" cy="${y}" r="19"/><circle class="hit" cx="${x}" cy="${y}" r="42"/></g>`;
    const key = (k, inner) => `<g class="pad-key" data-key="${k}" role="button" tabindex="0" aria-label="${k}">${inner}</g>`;
    return `<svg class="pad" viewBox="6 6 428 250" role="group" aria-label="${esc(T("on.pad"))}">${key("LT", `<rect x="82" y="12" width="78" height="48" rx="12"/><text x="121" y="33">LT</text>`)}${key("RT", `<rect x="280" y="12" width="78" height="48" rx="12"/><text x="319" y="33">RT</text>`)}
      <path class="shell" d="M120 46H320C372 46 400 84 414 150C428 214 420 250 390 250C362 250 348 216 322 204H118C92 216 78 250 50 250C20 250 12 214 26 150C40 84 68 46 120 46Z"/>
      <path class="cross" d="M155 142h16v13h13v16h-13v13h-16v-13h-13v-16h13Z"/>${stick("l", 104, 110)}${stick("r", 268, 162)}
      ${key("Home", `<circle cx="214" cy="92" r="16"/><path class="glyph" d="M206 92l8-7 8 7M208.500 91v8h11v-8"/><circle class="hit" cx="214" cy="92" r="26"/>`)}
      ${PAD_KEYS.map(([k, x, y]) => key(k, `<circle cx="${x}" cy="${y}" r="14"/><text x="${x}" y="${y + 5}">${k}</text><circle class="hit" cx="${x}" cy="${y}" r="18"/>`)).join("")}</svg>`;
  };

  function renderPowerOn(root) {
    const c = T("on"), steps = get("rp0.launch.steps"), LAST = steps.length - 1;
    const START = [0, 0, 0, 0, 0, 17, 30, 42, 42], KEY_STEP = { Home: 2, X: 3, A: 5, LT: 7, RT: 7, B: 8 }, OFF = [16, 9];
    const base = Array.from({ length: 23 }, (_, i) => +(2.6 * Math.sin(i * 2.7 + 0.6)).toFixed(1));
    root.innerHTML = `<ol class="on-rail">${steps.map((s, i) => `<li><button type="button" data-step="${i}" aria-label="${i + 1} ${esc(s.title)}"><i>${i + 1}</i><span>${esc(s.title)}</span></button></li>`).join("")}</ol>
      <div class="on-main"><div class="on-stage"><canvas role="img" aria-label="${esc(c.alt)}"></canvas><video src="" muted playsinline preload="none" hidden></video><span class="feature-chip">SIM · MuJoCo</span><code class="on-status"></code><div class="on-spots"></div></div>
      <div class="on-panel"><p class="on-count"></p><h3></h3><p class="on-copy"></p><p class="on-do" aria-live="polite"></p><div class="on-ctl"></div>
      <div class="on-foot"><button type="button" class="on-demo">${esc(c.demo)}</button><button type="button" class="on-next"></button></div></div></div>`;
    const canvas = $("canvas", root), video = $("video", root), spots = $(".on-spots", root), ctl = $(".on-ctl", root), say = $(".on-do", root), status = $(".on-status", root), next = $(".on-next", root), demo = $(".on-demo", root), rail = $$("[data-step]", root);
    let list, data, ankle, f = 0, goal = 0, zoom = 0, last = 0, led = "off", ledFrom = "off", ledAt = -9, S = {}, step = 0, done = false, token = 0, buzz = 0;

    const setLed = (to) => { if (to === led) return; ledFrom = led; led = to; ledAt = performance.now() / 1000; };
    const state = (text, ok) => { status.textContent = ok ? `✓ ${text}` : text; status.classList.toggle("is-ok", ok); };
    const tell = (text) => { say.textContent = text; };
    const need = (...keys) => $$("[data-key]", ctl).forEach((k) => { const on = keys.includes(k.dataset.key); k.classList.toggle("is-need", on); });
    const flash = (k) => { const el = $(`[data-key="${k}"]`, ctl); if (!el) return; el.classList.remove("is-hit"); void el.getBoundingClientRect(); el.classList.add("is-hit"); };
    const finish = () => {
      if (done) return;
      done = true; S.passed = Math.max(S.passed || 0, step + 1);
      paintRail(); root.classList.add("is-done");
    };
    function paintRail() {
      rail.forEach((b, i) => { b.classList.toggle("is-active", i === step); b.classList.toggle("is-done", i < step || (i === step && done)); if (i === step) b.setAttribute("aria-current", "step"); else b.removeAttribute("aria-current"); });
      state(done ? steps[step].status : c.waiting, done);
      next.textContent = step < LAST ? `${c.next}${steps[step + 1].title}` : c.restart; next.classList.toggle("is-ready", done); demo.hidden = done;
    }
    const spot = (x, y, label, fn, extra = "") => { const b = document.createElement("button"); b.type = "button"; b.className = `on-spot ${extra}`; b.style.left = `${x / 10}%`; b.style.top = `${y / 10}%`; b.innerHTML = `<span>${esc(label)}</span>`; b.addEventListener("click", () => { token++; fn(b); }); spots.append(b); return b; };

    /* one action set per step */
    const act = {
      charge(dt) { S.v = Math.min(52, S.v + dt * 2.1); drawVolt(); if (S.v >= 50.4) { tell(c.did[0]); finish(); } },
      bolt(i) { if (S.bolts[i]) return; S.bolts[i] = 1; $$(".on-spot", spots)[i].classList.add("is-done"); $$(".tq i", ctl)[i].style.width = "100%"; $$(".tq b", ctl)[i].textContent = c.torqued; if (S.bolts[0] && S.bolts[1]) setTimeout(() => { if (step === 1) { tell(c.did[1]); finish(); } }, still ? 0 : 700); },
      zero() {
        const k = S.zero; if (k > 1) return;
        S.zero++; goal = 6 * S.zero; S.offset[OFF[k]] = base[OFF[k]]; drawBars(); spots.innerHTML = "";
        if (S.zero < 2) setTimeout(() => { if (step === 4 && S.zero === 1) zeroSpot(); }, still ? 0 : 650); else { tell(c.did[4]); finish(); }
      },
      guide(u) { if (S.reset) return; S.guide = u; goal = 17 + 9 * u; const r = $("input", ctl); if (r) r.value = u * 100; const ok = u > 0.92; if (ok !== S.near) { S.near = ok; tell(c.do[5][ok ? 1 : 0]); need(...(ok ? ["A"] : [])); } },
      lower(u) { S.down = u; goal = 30 + 12 * u; const r = $("input", ctl); if (r) r.value = u * 100; const g = $(".on-grip", spots); if (g) g.style.top = `${25 + 36 * u}%`; const load = Math.max(0, (u - 0.86) / 0.14); $$(".tq i", ctl).forEach((e) => { e.style.width = `${load * 100}%`; }); $$(".tq b", ctl).forEach((e) => { e.textContent = `${Math.round(load * 50)}%`; }); if (load >= 1 && !done) { tell(c.did[6]); finish(); } },
      stick(id, x, y) { // x, y in -1..1
        const g = $(`[data-stick="${id}"]`, ctl), k = S.sticks[id]; if (!g) return;
        const n = Math.hypot(x, y) || 1, m = Math.min(1, n); x = (x / n) * m; y = (y / n) * m;
        $(".cap", g).style.transform = `translate(${x * 14}px, ${y * 14}px)`;
        if (m > 0.75) { k[Math.floor(((Math.atan2(y, x) * 180) / Math.PI + 360) / 30) % 12] = 1; $$(".arcs path", g).forEach((p, i) => p.classList.toggle("is-on", !!k[i])); }
        sweep();
      },
      rest(id) { const g = $(`[data-stick="${id}"]`, ctl), full = S.sticks[id].filter(Boolean).length === 12, d = id === "l" ? [4, -3] : [-3, 4]; if (g) $(".cap", g).style.transform = full ? "" : `translate(${d[0]}px, ${d[1]}px)`; }
    };
    const swept = () => ["l", "r"].every((id) => S.sticks[id].filter(Boolean).length === 12);
    function sweep() {
      const ok = swept();
      if (ok && !S.swept) { S.swept = true; tell(c.do[7][1]); need("LT", "RT"); }
      if (S.swept && S.taps.LT >= 2 && S.taps.RT >= 2 && !done) { need(); tell(c.did[7]); finish(); }
    }
    function run() {
      S.run = "on"; need("X"); tell(c.running); setLed("green"); finish(); state(steps[LAST].status, true); tell(c.running);
      if (!video.getAttribute("src")) video.src = `${R}rpo-on-laugh.mp4`;
      video.currentTime = 0; video.play().catch(() => {});
    }
    video.addEventListener("ended", () => { if (S.run !== "on") return; S.run = "ready"; state(c.finished, true); need("B"); tell(c.ended); });
    function press1(k) {
      flash(k);
      if (step === 8) {
        if (k === "X" && S.run === "on") { video.pause(); S.run = "off"; f = 42; goal = 34; setLed("red"); state("motors: disabled", false); need("X"); tell(c.stopped); return; }
        if (k === "X" && S.run === "off") { S.run = "ready"; goal = 42; setLed("green"); state("motors: enabled", true); need("B"); tell(c.again); return; }
        if (k === "B" && S.run === "ready") { run(); return; }
        if (k === "B" || k === "X") return;
      } else if (step === 2 && k === "Home") { if (!done) { $(".pad", ctl).classList.add("is-paired"); need(); tell(c.did[2]); finish(); } return; }
      else if (step === 3 && k === "X") { if (done) return; S.x++; setLed(S.x % 2 ? "green" : "red"); if (S.x < 3) tell(c.do[3][S.x]); else { need(); tell(c.did[3]); finish(); } return; }
      else if (step === 5 && k === "A") { if (done) return; if (S.near) { S.reset = true; goal = 30; need(); tell(c.did[5]); finish(); } else tell(c.do[5][0]); return; }
      else if (step === 7 && (k === "LT" || k === "RT")) { S.taps[k]++; if (!S.swept) tell(c.do[7][0]); sweep(); return; }
      const n = KEY_STEP[k];
      if (n === undefined || n === step) return;
      buzz = 1; tell(c.wrong.replace("{k}", k).replace("{n}", n + 1).replace("{t}", steps[n].title));
    }
    const hit = (k) => { token++; press1(k); };

    function drawVolt() { $(".volt b", ctl).textContent = S.v.toFixed(1); $(".volt .bar i", ctl).style.width = `${((S.v - 44) / 10) * 100}%`; $(".volt", ctl).classList.toggle("is-ok", S.v >= 50); }
    function drawBars() { $$(".dev i", ctl).forEach((e, i) => { const v = S.offset[i], h = Math.min(46, Math.abs(v) * 1.28 + 1); e.style.height = `${h}%`; e.style[v < 0 ? "top" : "bottom"] = "50%"; e.classList.toggle("is-bad", Math.abs(v) > 10); }); }
    function zeroSpot() { const i = OFF[S.zero], [x, y] = [0, 1].map((k) => data.frames[6 * S.zero][i * 3 + k]); spot(x, y, c.joints[S.zero], () => act.zero()); }
    const slider = (label, v, fn) => { ctl.insertAdjacentHTML("afterbegin", `<label class="on-range"><span>${esc(label)}</span><input type="range" min="0" max="100" value="${v * 100}"></label>`); $("input", ctl).addEventListener("input", (e) => { token++; fn(e.target.value / 100); }); };
    const meters = (names, text) => `<div class="tqs">${names.map((n) => `<p class="tq"><span>${esc(n)}</span><em><i></i></em><b>${esc(text)}</b></p>`).join("")}</div>`;

    const build = [
      () => { ctl.innerHTML = `<div class="volt"><p><b></b> V</p><div class="bar"><i></i><u></u></div><small>50 V</small></div><button type="button" class="on-hold">${esc(c.hold)}</button>`; drawVolt();
        const b = $(".on-hold", ctl), off = () => { S.hold = false; b.classList.remove("is-held"); }, on = () => { token++; S.hold = true; b.classList.add("is-held"); };
        b.addEventListener("pointerdown", (e) => { b.setPointerCapture?.(e.pointerId); on(); }); ["pointerup", "pointercancel", "blur"].forEach((t) => b.addEventListener(t, off));
        b.addEventListener("keydown", (e) => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); on(); } }); b.addEventListener("keyup", off); b.addEventListener("contextmenu", (e) => e.preventDefault()); },
      () => { ctl.innerHTML = meters(c.ankles, c.loose); [0, 1].forEach((i) => spot(data.ankle[i * 2], data.ankle[i * 2 + 1], c.ankles[i], () => act.bolt(i), "is-bolt")); },
      () => { ctl.innerHTML = gamepad(); need("Home"); },
      () => { ctl.innerHTML = gamepad(); $(".pad", ctl).classList.add("is-paired"); need("X"); },
      () => { ctl.innerHTML = `<div class="dev"><span class="band"></span>${base.map((_, i) => `<p><i></i></p>`).join("")}</div><p class="dev-x"><span>${hex(1)}</span><span>${esc(c.devLabel)}</span><span>${hex(23)}</span></p>`; drawBars(); zeroSpot(); },
      () => { ctl.innerHTML = gamepad(); $(".pad", ctl).classList.add("is-paired"); slider(c.guide, 0, act.guide); need(); },
      () => { ctl.innerHTML = meters(c.feet, "0%"); slider(c.rope, 0, act.lower);
        const g = spot(730, 250, c.pull, () => {}, "on-grip"); spots.insertAdjacentHTML("afterbegin", `<span class="on-track"></span>`); let y0 = null, u0 = 0;
        g.tabIndex = -1; g.addEventListener("pointerdown", (e) => { token++; g.setPointerCapture(e.pointerId); y0 = e.clientY; u0 = S.down; });
        g.addEventListener("pointermove", (e) => { if (y0 !== null) act.lower(Math.max(0, Math.min(1, u0 + (e.clientY - y0) / (canvas.clientHeight * 0.36)))); });
        ["pointerup", "pointercancel"].forEach((t) => g.addEventListener(t, () => { y0 = null; })); },
      () => { ctl.innerHTML = gamepad(); $(".pad", ctl).classList.add("is-paired", "is-sticks"); need(); ["l", "r"].forEach((id) => {
        const g = $(`[data-stick="${id}"]`, ctl), well = $(".well", g); g.setAttribute("tabindex", "0"); act.rest(id); let down = false;
        const move = (e) => { const b = well.getBoundingClientRect(); act.stick(id, (e.clientX - b.left - b.width / 2) / (b.width * 0.42), (e.clientY - b.top - b.height / 2) / (b.width * 0.42)); };
        g.addEventListener("pointerdown", (e) => { token++; down = true; g.setPointerCapture(e.pointerId); g.classList.add("is-held"); move(e); });
        g.addEventListener("pointermove", (e) => { if (down) (e.getCoalescedEvents?.() || [e]).forEach(move); });
        ["pointerup", "pointercancel"].forEach((t) => g.addEventListener(t, () => { down = false; g.classList.remove("is-held"); act.rest(id); }));
        g.addEventListener("keydown", (e) => { const a = { ArrowRight: 0, ArrowDown: 90, ArrowLeft: 180, ArrowUp: 270 }[e.key]; if (a === undefined) return; e.preventDefault(); token++; [-29, 1, 31].forEach((k) => act.stick(id, Math.cos(((a + k) * Math.PI) / 180), Math.sin(((a + k) * Math.PI) / 180))); }); }); },
      () => { ctl.innerHTML = gamepad(); $(".pad", ctl).classList.add("is-paired"); need("B"); if (!video.getAttribute("src")) { video.preload = "auto"; video.src = `${R}rpo-on-laugh.mp4`; } }
    ];
    function enter(i, focus) {
      token++; step = i; done = false; root.classList.remove("is-done"); video.pause();
      S = { v: i ? 52 : 47.6, bolts: [0, 0], x: 0, zero: i > 4 ? 2 : 0, guide: 0, near: false, down: 0, sticks: { l: Array(12).fill(0), r: Array(12).fill(0) }, taps: { LT: 0, RT: 0 }, run: "ready", offset: base.map((v, k) => (i < 5 && k === OFF[0] ? 35 : i < 5 && k === OFF[1] ? 34 : v)) };
      goal = START[i]; if (still || Math.abs(goal - f) > 14) f = goal;
      setLed(i < 2 ? "off" : i < 4 ? "red" : "green");
      $(".on-count", root).textContent = c.count.replace("{n}", i + 1); $("h3", root).textContent = steps[i].title; $(".on-copy", root).textContent = steps[i].copy;
      spots.innerHTML = ""; tell([c.do[i]].flat()[0]); build[i](); paintRail();
      if (focus) root.focus({ preventScroll: true });
    }

    /* the "show me" button plays the step through the same actions */
    const wait = (ms) => new Promise((r) => setTimeout(r, still ? 0 : ms));
    async function show() {
      const my = ++token, ok = () => my === token && root.isConnected, tween = async (ms, fn) => { const n = still ? 1 : Math.round(ms / 16); for (let i = 1; i <= n && ok(); i++) { fn(i / n); await wait(16); } };
      const go = [
        () => { S.hold = true; $(".on-hold", ctl).classList.add("is-held"); },
        async () => { act.bolt(0); await wait(700); if (ok()) act.bolt(1); },
        () => press1("Home"),
        async () => { while (ok() && S.x < 3) { press1("X"); await wait(1300); } },
        async () => { act.zero(); await wait(1200); if (ok()) act.zero(); },
        async () => { const from = S.guide; await tween(1200, (u) => act.guide(from + (1 - from) * u)); await wait(500); if (ok()) press1("A"); },
        async () => { const from = S.down; await tween(1500, (u) => act.lower(from + (1 - from) * u)); },
        async () => { for (const id of ["l", "r"]) { await tween(900, (u) => { for (let k = 0; k < (still ? 24 : 1); k++) { const a = still ? (k / 24) * 6.283 : u * 6.6; act.stick(id, Math.cos(a), Math.sin(a)); } }); act.rest(id); } for (const k of ["LT", "RT", "LT", "RT"]) { if (!ok()) return; press1(k); await wait(260); } },
        () => press1("B")
      ];
      await go[step]();
    }

    /* drawing */
    const COLOR = { off: [120, 132, 136], red: [255, 74, 56], green: [104, 255, 132] };
    function draw(now) {
      const t = now / 1000, real = Math.min(0.5, t - last), dt = Math.min(0.05, real); last = t;
      if (S.hold && step === 0) act.charge(real);
      if (S.hold && done) { S.hold = false; $(".on-hold", ctl)?.classList.remove("is-held"); }
      f = still || Math.abs(goal - f) < 0.02 ? goal : f + Math.sign(goal - f) * Math.min(Math.abs(goal - f), dt * Math.max(9, Math.abs(goal - f) * 7));
      const zt = step === 1 ? 1 : 0; zoom = still ? zt : zoom + (zt - zoom) * Math.min(1, dt * 7); if (Math.abs(zt - zoom) < 0.004) zoom = zt;
      buzz = Math.max(0, buzz - dt * 2.6);
      const box = fit(canvas), { ctx } = box, w = Math.max(box.w, box.h), h = w, playing = step === 8 && S.run === "on" && video.readyState >= 2;
      ctx.save(); ctx.clearRect(0, 0, box.w, box.h); ctx.translate((box.w - w) / 2, (box.h - h) / 2);
      if (buzz && !still) ctx.translate(Math.sin(buzz * 34) * 5 * buzz, 0);
      if (zoom < 1) {
        ctx.save(); const k = 1 + zoom * 1.5; ctx.translate(w * 0.5, h * 0.76); ctx.scale(k, k); ctx.translate(-w * 0.5, -h * 0.76);
        if (playing) ctx.drawImage(video, 0, 0, w, h); else paintFrame(ctx, list, f, w, h);
        const pts = playing ? data.laugh[Math.min(data.laugh.length - 1, Math.round(video.currentTime * 10))] : data.frames[Math.round(f)];
        for (let i = 0; i < 23; i++) {
          const on = still || t - ledAt > i * 0.028, col = COLOR[on ? led : ledFrom], x = (pts[i * 3] / 1000) * w, y = (pts[i * 3 + 1] / 1000) * h, seen = pts[i * 3 + 2] ? 1 : 0.22, r = w * 0.0062, pop = on ? Math.max(0, 1 - (t - ledAt - i * 0.028) * 3) : 0;
          if ((on ? led : ledFrom) !== "off") { const g = ctx.createRadialGradient(x, y, 0, x, y, r * (3.4 + pop * 4)); g.addColorStop(0, `rgba(${col},${0.6 * seen})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * (3.4 + pop * 4), 0, 7); ctx.fill(); }
          ctx.fillStyle = `rgba(${col},${seen})`; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
        }
        ctx.restore();
      }
      if (zoom > 0.02 && ankle.complete && ankle.naturalWidth) { ctx.globalAlpha = zoom; const k = 0.72 + 0.28 * zoom; ctx.drawImage(ankle, (w * (1 - k)) / 2, h * 0.76 * (1 - k), w * k, h * k); }
      ctx.restore();
    }

    rail.forEach((b, i) => b.addEventListener("click", () => data && enter(i)));
    next.addEventListener("click", () => data && enter(step < LAST ? step + 1 : 0, true));
    demo.addEventListener("click", () => { if (data) show(); });
    ctl.addEventListener("click", (e) => { const k = e.target.closest("[data-key]"); if (k) hit(k.dataset.key); });
    root.addEventListener("keydown", (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const focused = e.target.closest?.("[data-key]");
      if (focused && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); hit(focused.dataset.key); return; }
      const k = { x: "X", a: "A", b: "B", h: "Home" }[e.key.toLowerCase()];
      if (k && $("[data-key]", ctl)) { e.preventDefault(); hit(k); }
    });
    let sx = null, g0 = 0; // swing the limbs by dragging across the robot
    canvas.addEventListener("pointerdown", (e) => { if (step !== 5 || S.reset) return; token++; sx = e.clientX; g0 = S.guide; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener("pointermove", (e) => { if (sx !== null) act.guide(Math.max(0, Math.min(1, g0 + Math.abs(e.clientX - sx) / (canvas.clientWidth * 0.35)))); });
    ["pointerup", "pointercancel"].forEach((t) => canvas.addEventListener(t, () => { sx = null; }));

    let ready = false;
    onCleanup(() => { token++; video.pause(); });
    animate($(".on-stage", root), (now) => {
      if (!ready) { ready = "wait"; list = frames("rpo-on-", 43); ankle = new Image(); ankle.src = `${R}rpo-on-ankle.webp`; json("rpo-on").then((d) => { data = d; ready = true; last = performance.now() / 1000; enter(0); }); }
      if (ready === true) draw(now);
    });
    whileVisible(root, () => {}, () => { if (S.run === "on") { video.pause(); S.run = "ready"; state(c.finished, true); need("B"); tell(c.ended); } }, 0.05);
  }

  function renderRpo() {
    const page = $("#project-rp0");
    if (!page) return;
    $$(".r14-rpo", page).forEach((el) => el.remove());
    const x = T("explode"), live = T("live"), alts = T("alts"), chip = (kind) => `<span class="feature-chip">${esc(kind)}</span>`;
    const media = [
      `<img src="${R}ddc-torso.jpg" alt="${esc(alts[0])}" width="1440" height="960" loading="lazy" decoding="async">`,
      `<video data-src="${R}rpo-motors.mp4" poster="${R}rpo-motors-poster.jpg" aria-label="${esc(alts[1])}" width="1080" height="720" muted loop playsinline preload="none"></video>`,
      `<img src="${R}ddc-table.jpg" alt="${esc(alts[2])}" width="1440" height="960" loading="lazy" decoding="async">`,
      `<img src="${R}ddc-gantry.jpg" alt="${esc(alts[3])}" width="1440" height="961" loading="lazy" decoding="async">`,
      `<img src="${R}ddc-laptop.jpg" alt="${esc(alts[4])}" width="1440" height="960" loading="lazy" decoding="async">`
    ];
    const stages = get("rp0.log.stages").map((s, i) => { const d = T(`stages.${i}`); return `<article class="st"><div class="st-copy"><p class="st-n">0${i + 1}</p><h3>${esc(s.title)}</h3><p>${esc(d.copy)}</p><dl>${d.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div><figure>${media[i]}${chip(i === 1 ? "SIM · MuJoCo" : "REAL · DDC 2026")}</figure></article>`; }).join("");
    const html = `<section class="chapter p10-section r14-rpo" id="rp0-body">${head("A / BODY", get("rp0.body.title"), x.hint)}<div data-xp></div></section>
      <section class="chapter p10-section r14-rpo" id="rp0-log">${head("B / BUILD LOG", get("rp0.log.title"), get("rp0.log.intro"))}<div class="sts">${stages}</div></section>
      <section class="chapter p10-section r14-rpo" id="rp0-launch">${head("C / POWER-ON", get("rp0.launch.title"), get("rp0.launch.intro"))}
        <div class="on" data-on tabindex="-1"></div><p class="dt-note">${esc(get("rp0.launch.source"))} ${esc(T("on.note"))}</p></section>
      <section class="chapter p10-section r14-rpo" id="rp0-laugh">${head("D / LIVE", live.title, live.intro)}
        <figure class="lv"><video src="${R}rpo-live-laugh.mp4" poster="${R}rpo-live-laugh-poster.jpg" width="1280" height="726" aria-label="${esc(live.alt)}" controls muted loop playsinline preload="metadata"></video>${chip(live.chip)}</figure>
        <ol class="lv-steps">${live.steps.map((s) => `<li>${esc(s)}</li>`).join("")}</ol>
        <div class="lv-pair">${[["walk", live.walk], ["group", live.group]].map(([f, t]) => `<figure><img src="${R}ddc-${f}.jpg" alt="${esc(t)}" width="1440" height="960" loading="lazy" decoding="async"><figcaption>${esc(t)}</figcaption></figure>`).join("")}</div>
        <div class="lv-note"><h3>${esc(get("rp0.takeawayTitle"))}</h3><p>${esc(get("rp0.takeaway"))}</p><a href="https://weixin.qq.com/sph/AejxJTKFR7" target="_blank" rel="noopener">${esc(get("rp0.interview"))}</a></div></section>`;
    $(".next-project", page).insertAdjacentHTML("beforebegin", html);
    renderTeardown($("[data-xp]", page));
    autoplay($(".st video", page), 0.3);

    renderPowerOn($("[data-on]", page));

    const clip = $(".lv video", page);
    clip.addEventListener("pause", () => { if (clip.dataset.on) clip.dataset.userPaused = "1"; });
    clip.addEventListener("play", () => { delete clip.dataset.userPaused; });
    whileVisible(clip, () => { clip.dataset.on = "1"; if (H.autoplayAllowed && !clip.dataset.userPaused) clip.play().catch(() => {}); }, () => { delete clip.dataset.on; clip.pause(); }, 0.45);
  }

  /* ---------- 02 · OmniEgo: a layer on the body and its way to the host ---------- */
  function renderRig() {
    const root = $("#ego-rig [data-detail]");
    if (!root) return;
    const c = get("detail.ego.rig"), a = get("detail.ego.arch"), r = T("rig"), names = LAYERS.map((_, i) => get(`ego.rig.layers.${i}.name`));
    root.innerHTML = `<div class="eg-rig"><figure class="eg-stage"><div class="eg-clip"><video data-src="${M}omniego-twin-sim.mp4" poster="${M}omniego-twin-sim-poster.jpg" muted loop playsinline preload="none" width="1280" height="720"></video><span class="feature-chip">SIM · MuJoCo</span></div></figure>
      <div class="eg-layers" role="group" aria-label="${esc(c.pick)}"><button type="button" data-layer="whole" style="--layer:#eef0ee"><b>${esc(c.whole)}</b><span>${esc(c.wholeNote)}</span></button>${LAYERS.map((k, i) => `<button type="button" data-layer="${k}" style="--layer:var(--oe-l${i})"><b>${esc(names[i])}</b><span>${esc(c.parts[i])}</span></button>`).join("")}</div>
      <div class="eg-way" aria-live="polite">${r.heads.map((h, i) => `<div data-way="${i}"><small>${esc(h)}</small><b></b><p></p></div>`).join("")}</div></div>
      <p class="eg-foot"><span>${esc(a.note)}</span> <a href="${M}omniego-architecture-v1-2.webp" target="_blank" rel="noopener">${esc(get("ego.archx.openOriginal"))}</a></p>`;
    const video = $("video", root), way = $(".eg-way", root), cells = $$("[data-way]", way);
    let layer = "whole";
    const redraw = wires(way, () => {
      if (way.clientWidth < 720) return [];
      const i = LAYERS.indexOf(layer), color = i < 0 ? "#d9f36a" : `var(--oe-l${i})`;
      return [{ from: cells[0], to: cells[1], color, dash: i > 1, label: i < 0 ? "" : a.links[i], dur: 1.8 }, { from: cells[1], to: cells[2], color, dash: i > 1, dur: 1.8 }];
    });
    const pick = (key, user) => {
      layer = key;
      const i = LAYERS.indexOf(key), l = i < 0 ? null : get(`ego.archx.lanes.${i}`);
      $$("[data-layer]", root).forEach((b) => { const on = b.dataset.layer === key; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", String(on)); });
      [l ? [l.sensor, c.captions[i]] : r.all, l ? [l.adapter.replace(/^[A-F] /, ""), l.adapterSub] : r.allLinks, r.host].forEach(([t, p], k) => { $("b", cells[k]).textContent = t; $("p", cells[k]).textContent = p; });
      way.style.setProperty("--layer", i < 0 ? "#d9f36a" : `var(--oe-l${i})`);
      redraw();
      if (!user) return;
      const name = i < 0 ? "omniego-twin-sim" : `omniego-layer-${key}`;
      video.classList.add("is-changing"); video.poster = `${M}${name}-poster.jpg`; video.src = `${M}${name}.mp4`;
      video.addEventListener("loadeddata", () => video.classList.remove("is-changing"), { once: true });
      if (H.autoplayAllowed) video.play().catch(() => {}); else video.load();
    };
    $$("[data-layer]", root).forEach((b) => b.addEventListener("click", () => pick(b.dataset.layer, true)));
    pick("whole", false);
    autoplay(video, 0.3);
  }

  // One touch, six records. Each stream carries a single bump; "mapped" slides the bumps onto the host's contact line.
  function renderMoment() {
    const root = $("#ego-time [data-detail]");
    if (!root) return;
    const c = T("moment"), names = LAYERS.map((_, i) => get(`ego.rig.layers.${i}.name`)), off = [60, -45, 105, 30, -80, 75];
    root.innerHTML = `<div class="mo"><div class="mo-clip"><video data-src="${M}omniego-layer-touch.mp4" poster="${M}omniego-layer-touch-poster.jpg" muted loop playsinline preload="none" width="1280" height="720"></video><span class="feature-chip">SIM · MuJoCo</span></div>
      <div class="mo-plot"><canvas role="img" aria-label="${esc(c.alt)}"></canvas></div>
      <div class="dt-bar"><div class="dt-toggle" role="group" aria-label="${esc(c.title)}"><button type="button" data-mode="raw">${esc(c.raw)}</button><button type="button" data-mode="mapped">${esc(c.mapped)}</button></div><output></output></div></div>
      <p class="dt-note">${esc(c.note)}</p>
      <div class="eg-steps">${[["how", "howCopy"], ["check", "checkCopy"]].map(([t, p]) => `<article><h3>${esc(get(`ego.time.${t}`))}</h3><p>${esc(get(`ego.time.${p}`))}</p></article>`).join("")}</div>`;
    autoplay($("video", root), 0.3);
    const canvas = $("canvas", root), out = $("output", root), colors = LAYERS.map((_, i) => getComputedStyle(root).getPropertyValue(`--oe-l${i}`).trim() || "#d9f36a"), buttons = $$("[data-mode]", root);
    let mode = "raw", mix = 0, user = false, last = 0, held = 0;
    const set = (m) => { mode = m; held = 0; press(buttons, (b) => b.dataset.mode === m); out.textContent = m === "raw" ? c.readRaw : c.readMapped; out.classList.toggle("is-done", m === "mapped"); };
    const paint = () => {
      const { ctx, w, h } = fit(canvas), small = w < 480, left = small ? 78 : 118, right = small ? 14 : 28, top = 34, rh = (h - top - 12) / 6, mid = left + (w - left - right) / 2, px = (w - left - right) / 460, e = mix * mix * (3 - 2 * mix);
      ctx.clearRect(0, 0, w, h);
      ctx.textBaseline = "middle";
      ctx.strokeStyle = "#fff"; ctx.globalAlpha = 0.3 + 0.7 * e; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(mid, top - 6); ctx.lineTo(mid, h - 8); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.fillStyle = "#fff"; ctx.textAlign = "center"; ctx.font = '600 14px "Noto Sans SC", system-ui, sans-serif'; ctx.fillText(c.contact, mid, 14);
      for (let i = 0; i < 6; i++) {
        const base = top + rh * (i + 0.78), at = mid + off[i] * (1 - e) * px, amp = rh * 0.56, s = 17 * px;
        ctx.fillStyle = "#fff"; ctx.textAlign = "left"; ctx.font = `600 ${small ? 12 : 14}px "Noto Sans SC", system-ui, sans-serif`; ctx.fillText(names[i], 0, base - rh * 0.16, left - 8);
        const y = (x) => base - amp * Math.exp(-((x - at) ** 2) / (2 * s * s));
        ctx.beginPath(); ctx.moveTo(left, base); for (let x = left; x <= w - right; x += 2) ctx.lineTo(x, y(x)); ctx.lineTo(w - right, base);
        ctx.fillStyle = colors[i]; ctx.globalAlpha = 0.2; ctx.fill(); ctx.globalAlpha = 1;
        ctx.beginPath(); for (let x = left; x <= w - right; x += 2) x === left ? ctx.moveTo(x, y(x)) : ctx.lineTo(x, y(x));
        ctx.strokeStyle = colors[i]; ctx.lineWidth = 2.5; ctx.stroke();
        ctx.beginPath(); ctx.arc(at, base - amp, 5, 0, 7); ctx.fillStyle = colors[i]; ctx.fill();
        if (e < 0.6) { const side = off[i] > 0 ? 1 : -1; ctx.globalAlpha = 1 - e / 0.6; ctx.fillStyle = "#fff"; ctx.textAlign = side > 0 ? "left" : "right"; ctx.font = `600 ${small ? 11 : 13}px ui-monospace, Menlo, monospace`; ctx.fillText(`${side > 0 ? "+" : "−"}${Math.abs(off[i])} ms`, at + side * 14, base - amp); ctx.globalAlpha = 1; }
      }
    };
    set("raw");
    buttons.forEach((b) => b.addEventListener("click", () => { user = true; set(b.dataset.mode); if (still) { mix = mode === "mapped" ? 1 : 0; paint(); } }));
    if (still) { const ro = new ResizeObserver(paint); ro.observe(canvas); onCleanup(() => ro.disconnect()); return; }
    animate(canvas, (now) => {
      const dt = Math.min(0.05, (now - (last || now)) / 1000), goal = mode === "mapped" ? 1 : 0; last = now; held += dt;
      if (!user && held > 5.5) set(mode === "raw" ? "mapped" : "raw");
      mix += Math.sign(goal - mix) * Math.min(Math.abs(goal - mix), dt / 1.4);
      paint();
    });
  }

  /* ---------- 04 · Two arms, one recording ---------- */
  function renderFollow() {
    const root = $("#arm-follow");
    if (!root) return;
    const c = T("follow"), keys = ["filter", "interpolation", "tracking"], sig = [["raw", "filtered"], ["target", "command"], ["command", "actual"]], tint = [["#78b4dc", "#f2f4f0"], ["#78b4dc", "#f2f4f0"], ["#d9f36a", "#f2f4f0"]], START = 16.5, SPAN = 11;
    root.innerHTML = `<div class="fo"><div class="fo-tabs" role="group">${c.tabs.map((t, i) => `<button type="button" data-k="${i}"><i>${i + 1}</i>${esc(t)}</button>`).join("")}</div>
      <div class="fo-clip"><video muted loop playsinline preload="none" width="1200" height="676" aria-label="${esc(c.alt)}"></video><span class="feature-chip">SIM · MuJoCo</span></div>
      <div class="fo-side"><h3></h3><p class="fo-copy" aria-live="polite"></p><ul class="fo-key"><li><i></i><span></span></li><li><i></i><span></span></li></ul><p class="fo-curve">${esc(c.curve)}</p><canvas aria-hidden="true"></canvas></div></div><p class="dt-note">${esc(c.note)}</p>`;
    const video = $("video", root), canvas = $("canvas", root), buttons = $$("[data-k]", root), li = $$(".fo-key li", root);
    let k = 0, data = null;
    fetch("assets/data/teleop-evidence.json").then((r) => r.json()).then((d) => { data = d; paint(); }).catch(() => {});
    const set = (i, user) => {
      k = i; press(buttons, (b) => Number(b.dataset.k) === i); buttons.forEach((b, n) => b.classList.toggle("is-active", n === i));
      $("h3", root).textContent = c.tabs[i]; $(".fo-copy", root).textContent = c.copy[i];
      li.forEach((el, n) => { $("span", el).textContent = c.pairs[i][n]; el.style.setProperty("--c", tint[i][n]); el.classList.toggle("is-ghost", n === 0); });
      const at = video.currentTime || 0;
      video.poster = `${R}fr3-${keys[i]}-poster.jpg`; video.dataset.src = `${R}fr3-${keys[i]}.mp4`;
      if (user) { video.src = video.dataset.src; video.addEventListener("loadedmetadata", () => { video.currentTime = at; }, { once: true }); if (H.autoplayAllowed) video.play().catch(() => {}); }
      paint();
    };
    const paint = () => {
      const { ctx, w, h } = fit(canvas);
      ctx.clearRect(0, 0, w, h);
      if (!data || !w) return;
      const t = data.time_s, j = data.joints[1], X = (s) => ((s - START) / SPAN) * w, all = sig[k].flatMap((n) => j[n].filter((v, i) => v != null && t[i] >= START && t[i] <= START + SPAN)), lo = Math.min(...all), hi = Math.max(...all), Y = (v) => 8 + (1 - (v - lo) / (hi - lo)) * (h - 16), now = START + (video.currentTime || 0);
      sig[k].forEach((name, n) => {
        ctx.beginPath(); let on = false, prev = null;
        t.forEach((s, i) => { const v = j[name][i]; if (v == null || s < START || s > START + SPAN) return; if (on && name === "target") ctx.lineTo(X(s), Y(prev)); ctx[on ? "lineTo" : "moveTo"](X(s), Y(v)); on = true; prev = v; });
        ctx.strokeStyle = tint[k][n]; ctx.lineWidth = n ? 2.4 : 1.8; ctx.stroke();
      });
      ctx.strokeStyle = "#ff7a66"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(X(now), 0); ctx.lineTo(X(now), h); ctx.stroke();
    };
    buttons.forEach((b, i) => b.addEventListener("click", () => set(i, true)));
    set(0, false);
    autoplay(video, 0.3);
    if (still) { video.addEventListener("timeupdate", paint); const ro = new ResizeObserver(paint); ro.observe(canvas); onCleanup(() => ro.disconnect()); } else animate(canvas, paint);
  }

  /* ---------- 04 · Arms the visitor can push ---------- */
  function arrow(ctx, x, y, dx, color) {
    if (Math.abs(dx) < 6) return;
    const s = Math.sign(dx), tip = x + dx;
    ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = 7; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tip - s * 12, y); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(tip + s * 4, y); ctx.lineTo(tip - s * 14, y - 12); ctx.lineTo(tip - s * 14, y + 12); ctx.fill();
  }
  // Pointer drags report a horizontal offset in canvas widths; the range input covers keyboards.
  function draggable(canvas, onDrag, onEnd) {
    let from = null;
    canvas.addEventListener("pointerdown", (e) => { from = e.clientX; canvas.setPointerCapture(e.pointerId); onDrag(0, e, true); });
    canvas.addEventListener("pointermove", (e) => { if (from != null) onDrag((e.clientX - from) / canvas.clientWidth, e, false); });
    ["pointerup", "pointercancel"].forEach((n) => canvas.addEventListener(n, () => { if (from != null) { from = null; onEnd(); } }));
  }

  function renderPush() {
    const root = $("#arm-push");
    if (!root) return;
    const c = T("push"), presets = { soft: [26, 3.2], mid: [80, 9], stiff: [420, 24] };
    root.innerHTML = `<div class="ar"><div class="ar-stage" style="aspect-ratio:960/600"><canvas role="img" aria-label="${esc(c.alt)}"></canvas><span class="feature-chip">${esc(c.chip)}</span></div>
      <div class="ar-side"><h3>${esc(c.title)}</h3><p>${esc(c.hint)}</p><p class="ar-label">${esc(c.group)}</p><div class="dt-toggle" role="group" aria-label="${esc(c.group)}">${Object.keys(presets).map((k) => `<button type="button" data-p="${k}">${esc(c[k])}</button>`).join("")}</div><p class="ar-say" aria-live="polite"></p><label class="ar-range"><span>${esc(c.force)}</span><input type="range" min="-100" max="100" value="0"></label></div></div>`;
    const canvas = $("canvas", root), range = $("input", root), say = $(".ar-say", root), buttons = $$("[data-p]", root);
    let list, tip, key = "mid", x = 0, v = 0, force = 0, holding = false, user = false, clock = 0, last = 0;
    const set = (k) => { key = k; press(buttons, (b) => b.dataset.p === k); say.textContent = c.say[k]; };
    const paint = () => {
      const { ctx, w, h } = fit(canvas);
      if (!list) return;
      const at = 20 + x * 20; ctx.clearRect(0, 0, w, h); paintFrame(ctx, list, at, w, h);
      const p = tip?.[Math.max(0, Math.min(40, Math.round(at)))]; if (!p) return;
      const px = p[0] * w, py = (p[1] + 0.035) * h, home = tip[20][0] * w;
      ctx.setLineDash([5, 6]); ctx.strokeStyle = "rgba(255,255,255,.6)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(home, py - h * 0.1); ctx.lineTo(home, py + h * 0.2); ctx.stroke(); ctx.setLineDash([]);
      const s = Math.sign(force); if (Math.abs(force) > 1) arrow(ctx, px - s * (w * 0.045 + Math.abs(force) * w * 0.0021), py, force * w * 0.0021, "#ff7a66");
    };
    const start = () => { if (list) return; list = frames("fr3-p", 41); list[20].addEventListener("load", paint, { once: true }); json("fr3-p").then((d) => { tip = d.tip; paint(); }); };
    const rest = () => { x = Math.max(-1, Math.min(1, force / presets[key][0])); v = 0; paint(); };
    buttons.forEach((b) => b.addEventListener("click", () => { set(b.dataset.p); if (still) rest(); }));
    draggable(canvas, (d, e, first) => { user = holding = true; force = first ? 0 : Math.max(-60, Math.min(60, d * 190)); range.value = force / 0.6; if (still) rest(); }, () => { holding = false; force = 0; range.value = 0; clock = 0; if (still) rest(); });
    range.addEventListener("input", () => { user = holding = true; force = range.value * 0.6; if (still) rest(); });
    range.addEventListener("change", () => { if (still) return; setTimeout(() => { holding = false; force = 0; range.value = 0; }, 500); });
    set("mid");
    if (still) { whileVisible(canvas, start, () => {}, 0.05); const ro = new ResizeObserver(paint); ro.observe(canvas); onCleanup(() => ro.disconnect()); return; }
    animate(canvas, (now) => {
      start();
      const dt = Math.min(0.04, (now - (last || now)) / 1000); last = now; clock += dt;
      if (!user) { const q = clock % 7; force = q > 1 && q < 2.4 ? 52 * Math.min(1, (q - 1) * 3) : q > 4.4 && q < 5.8 ? -52 * Math.min(1, (q - 4.4) * 3) : 0; range.value = force / 0.6; }
      for (let n = 0; n < 4; n++) { const [stiff, damp] = presets[key]; v += ((force - stiff * x - damp * v) / 1) * (dt / 4) * 1.0; x += v * (dt / 4); if (x > 1 || x < -1) { x = Math.sign(x); v = 0; } }
      paint();
    });
  }

  function renderPull() {
    const root = $("#arm-pull");
    if (!root) return;
    const c = T("pull"), TOUCH = 0.56;
    root.innerHTML = `<div class="ar"><div class="ar-stage" style="aspect-ratio:1120/512"><canvas role="img" aria-label="${esc(c.alt)}"></canvas><span class="feature-chip">${esc(c.chip)}</span></div>
      <div class="ar-side"><h3>${esc(c.title)}</h3><p>${esc(c.hint)}</p><p class="ar-say" aria-live="polite"></p><label class="ar-range"><span>${esc(c.range)}</span><input type="range" min="0" max="100" value="0"></label></div></div>`;
    const canvas = $("canvas", root), range = $("input", root), say = $(".ar-say", root);
    let list, meta, u = 0, goal = 0, base = 0, user = false, clock = 0, last = 0, touching = null;
    const paint = () => {
      const { ctx, w, h } = fit(canvas);
      if (!list) return;
      ctx.clearRect(0, 0, w, h); paintFrame(ctx, list, u * 40, w, h);
      const hit = u > TOUCH + 0.01;
      if (hit !== touching) { touching = hit; say.textContent = hit ? c.touch : c.free; say.classList.toggle("is-hit", hit); }
      const f = meta?.[Math.round(u * 40)]; if (!f) return;
      ctx.font = `600 ${w < 520 ? 12 : 15}px "Noto Sans SC", system-ui, sans-serif`; ctx.textAlign = "center"; ctx.fillStyle = "#fff";
      ctx.fillText(c.leader, w * 0.135, h * 0.93); ctx.fillText(c.follower, w * 0.67, h * 0.93);
      if (hit) { const len = w * (0.03 + 0.09 * f[2]); arrow(ctx, f[0][0] * w - w * 0.022, f[0][1] * h, -len, "#ff7a66"); arrow(ctx, f[1][0] * w - w * 0.03 - len, f[1][1] * h - h * 0.1, len, "#d9f36a"); }
    };
    const start = () => { if (list) return; list = frames("bi-", 41); list[0].addEventListener("load", paint, { once: true }); json("bi").then((d) => { meta = d.f; paint(); }); };
    const aim = (want) => { want = Math.max(0, Math.min(1.4, want)); goal = Math.min(1, want <= TOUCH ? want : TOUCH + (want - TOUCH) * 0.55); if (still) { u = goal; range.value = u * 100; paint(); } };
    draggable(canvas, (d, e, first) => { user = true; if (first) base = u; aim(base + d * 11); }, () => { goal = Math.min(goal, TOUCH); if (still) aim(goal); });
    range.addEventListener("input", () => { user = true; goal = range.value / 100; if (still) { u = goal; paint(); } });
    if (still) { whileVisible(canvas, start, () => {}, 0.05); const ro = new ResizeObserver(paint); ro.observe(canvas); onCleanup(() => ro.disconnect()); return; }
    animate(canvas, (now) => {
      start();
      const dt = Math.min(0.05, (now - (last || now)) / 1000); last = now; clock += dt;
      if (!user) goal = (() => { const q = clock % 8; return q < 0.8 ? 0 : q < 3.4 ? (q - 0.8) / 2.6 : q < 4.6 ? 1 : q < 5.4 ? TOUCH : Math.max(0, TOUCH - (q - 5.4) * 0.32); })();
      u += (goal - u) * Math.min(1, dt * 9);
      if (document.activeElement !== range) range.value = u * 100;
      paint();
    });
  }

  K.add(renderRpo, renderRig, renderMoment, renderFollow, renderPull, renderPush);
})();
