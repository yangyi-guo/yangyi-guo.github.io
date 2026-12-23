(() => {
  "use strict";
  // Project detail pages: thesis robot, elephant detection, OmniEgo rig / architecture / clocks,
  // MimicLite stages, plus the Path panes that reuse them. Copy lives in content-v6.js under "detail".
  const H = window.Home16;
  if (!H) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const get = (key) => H.read(H.content() || {}, key);
  const D = (key) => get(`detail.${key}`);
  const still = H.reduceMotion;
  const M = "assets/media/";
  const css = (el, name) => getComputedStyle(el).getPropertyValue(name).trim();

  // Everything started by one render stops at the next one (language switch).
  let cleanup = [];
  const onCleanup = (fn) => cleanup.push(fn);

  function whileVisible(el, start, stop, threshold = 0.15) {
    let on = false;
    const io = new IntersectionObserver((entries) => {
      const visible = entries[entries.length - 1].isIntersecting;
      if (visible === on) return;
      on = visible;
      (on ? start : stop)();
    }, { threshold });
    io.observe(el);
    onCleanup(() => { io.disconnect(); if (on) stop(); });
  }

  function animate(el, draw) {
    let id = 0;
    const loop = (now) => { draw(now); id = requestAnimationFrame(loop); };
    whileVisible(el, () => { id = requestAnimationFrame(loop); }, () => cancelAnimationFrame(id), 0.05);
  }

  function autoplay(video, threshold = 0.35) {
    const load = () => { if (!video.getAttribute("src") && video.dataset.src) video.src = video.dataset.src; };
    whileVisible(video, () => { load(); if (H.autoplayAllowed && !video.dataset.userPaused) video.play().catch(() => {}); }, () => video.pause(), threshold);
    if (!H.autoplayAllowed) { load(); video.controls = true; }
  }

  function fit(canvas) {
    const box = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(box.width * dpr), h = Math.round(box.height * dpr);
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w: box.width, h: box.height };
  }

  const chapter = (id, micro, title, intro, body) => `<section class="chapter p10-section dt-chapter" id="${id}">
    <header class="chapter-heading"><div><p class="micro">${micro}</p><h2>${esc(title)}</h2></div>${intro ? `<p>${esc(intro)}</p>` : ""}</header>${body}</section>`;

  /* ---------- Wires: animated links between any elements of a container ---------- */
  function wires(root, edges) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "dt-wires");
    svg.setAttribute("aria-hidden", "true");
    root.prepend(svg);
    const draw = () => {
      const base = root.getBoundingClientRect();
      if (!base.width) return;
      svg.setAttribute("viewBox", `0 0 ${base.width} ${base.height}`);
      const rect = (el) => { const b = el.getBoundingClientRect(); return { l: b.left - base.left, r: b.right - base.left, t: b.top - base.top, b: b.bottom - base.top, x: (b.left + b.right) / 2 - base.left, y: (b.top + b.bottom) / 2 - base.top }; };
      svg.innerHTML = edges().map((e, i) => {
        if (!e.from || !e.to) return "";
        const a = rect(e.from), b = rect(e.to);
        let path, label = null;
        if (e.loop) {
          if (Math.abs(a.x - b.x) > Math.abs(a.y - b.y)) {
            const y = Math.max(a.b, b.b) + 34;
            path = `M${a.x} ${a.b} V${y - 10} Q${a.x} ${y} ${a.x + Math.sign(b.x - a.x) * 10} ${y} H${b.x - Math.sign(b.x - a.x) * 10} Q${b.x} ${y} ${b.x} ${y - 10} V${b.b + 7}`;
            label = [(a.x + b.x) / 2, y + 20];
          } else {
            const x = Math.max(a.r, b.r) + 20;
            path = `M${a.r} ${a.y} H${x - 8} Q${x} ${a.y} ${x} ${a.y - 8} V${b.y + 8} Q${x} ${b.y} ${x - 8} ${b.y} H${b.r + 7}`;
          }
        } else if (e.curve || Math.abs(a.y - b.y) < 6 || (Math.abs(a.x - b.x) >= Math.abs(a.y - b.y) && Math.abs(a.x - b.x) > 40)) {
          const right = b.x > a.x, x1 = e.center ? a.x : right ? a.r : a.l, x2 = right ? b.l - 7 : b.r + 7;
          const y2 = e.toY != null ? b.t + (b.b - b.t) * e.toY : b.y, mid = (x1 + x2) / 2;
          path = `M${x1} ${a.y} C${mid} ${a.y} ${mid} ${y2} ${x2} ${y2}`;
          label = [mid, (a.y + y2) / 2 - 9];
        } else {
          const down = b.y > a.y, y1 = down ? a.b : a.t, y2 = down ? b.t - 7 : b.b + 7;
          path = `M${a.x} ${y1} L${b.x} ${y2}`;
          label = [a.x + 10, (y1 + y2) / 2 + 4, "start"];
        }
        const dots = still || e.quiet ? "" : [0, 0.5].map((k) => `<circle r="3.5" class="dt-dot"><animateMotion dur="${e.dur || 2.6}s" begin="${-(k * (e.dur || 2.6) + i * 0.37).toFixed(2)}s" repeatCount="indefinite" path="${path}"/></circle>`).join("");
        const text = e.label && label ? `<text x="${label[0]}" y="${label[1]}" text-anchor="${label[2] || "middle"}">${esc(e.label)}</text>` : "";
        return `<g data-edge="${e.key ?? i}" style="--w:${e.color || "currentColor"}"${e.dash ? ' class="is-dash"' : ""}><path d="${path}"/>${e.center ? "" : `<path class="dt-head" d="M-6 -4 L0 0 L-6 4"><animateMotion dur=".01s" fill="freeze" keyPoints="1;1" keyTimes="0;1" calcMode="linear" rotate="auto" path="${path}"/></path>`}${dots}${text}</g>`;
      }).join("");
    };
    const ro = new ResizeObserver(draw);
    ro.observe(root);
    document.fonts?.ready.then(draw);
    onCleanup(() => ro.disconnect());
    draw();
    return draw;
  }

  /* ---------- Drone view: simulated clip with boxes drawn live from its ground truth ---------- */
  let boxData;
  const loadBoxes = () => (boxData ||= fetch(`${M}tower-sim-boxes.json`).then((r) => (r.ok ? r.json() : null)).catch(() => null));
  function droneBoxes(video, canvas, state) {
    let data = null;
    loadBoxes().then((d) => { data = d; });
    animate(canvas, () => {
      const { ctx, w, h } = fit(canvas);
      ctx.clearRect(0, 0, w, h);
      if (!data) return;
      const t = video.currentTime || 0, n = data.frames.length;
      const f = (t * data.fps) / data.step, i = Math.floor(f) % n, k = f - Math.floor(f);
      const A = data.frames[i], B = data.frames[(i + 1) % n], sx = w / data.w, sy = h / data.h;
      const zh = H.lang() === "zh", size = w < 520 ? 11 : 13;
      let falseCount = 0, herd = 0;
      ctx.font = `600 ${size}px ${zh ? '"Noto Sans SC", sans-serif' : "ui-monospace, monospace"}`;
      data.objects.forEach((o, index) => {
        const a = A[o.id];
        if (!a) return;
        const b = B[o.id] || a, box = a.map((v, j) => v + (b[j] - v) * k);
        const real = /elephant|calf/.test(o.kind);
        if (!real && state.mode === "after" && (t + index * 2.3) % 7 > 1) return;
        const x = box[0] * sx - 5, y = box[1] * sy - 5, bw = box[2] * sx + 10, bh = box[3] * sy + 10, c = Math.min(bw, bh) * 0.24;
        const color = real ? "#d9f36a" : "#ff7a66";
        real ? herd++ : falseCount++;
        ctx.strokeStyle = color; ctx.lineWidth = 2;
        ctx.beginPath();
        [[x, y, 1, 1], [x + bw, y, -1, 1], [x, y + bh, 1, -1], [x + bw, y + bh, -1, -1]].forEach(([px, py, dx, dy]) => { ctx.moveTo(px + dx * c, py); ctx.lineTo(px, py); ctx.lineTo(px, py + dy * c); });
        ctx.stroke();
        if (w < 520) return;
        const label = `${real ? (zh ? "大象" : "elephant") : (zh ? "误报" : "false alarm")} ${o.conf.toFixed(2)}`;
        const tw = ctx.measureText(label).width + 10, ly = o.id === "e3" || y - size - 8 < 0 ? y + bh + 2 : y - size - 8;
        const lx = Math.max(0, Math.min(w - tw, x));
        ctx.fillStyle = color; ctx.fillRect(lx, ly, tw, size + 7);
        ctx.fillStyle = "#101414"; ctx.fillText(label, lx + 5, ly + size + 1);
      });
      state.onCount?.(herd, falseCount);
    });
  }
  const droneMarkup = (chip) => `<div class="dt-drone"><video data-src="${M}tower-sim.mp4" poster="${M}tower-sim-poster.jpg" muted loop playsinline preload="none" width="1280" height="720"></video><canvas aria-hidden="true"></canvas><span class="feature-chip">${esc(chip)}</span></div>`;

  /* ---------- 06 · Thesis robot ---------- */
  // Times and moves are read off the recording. Lap 1 order: red, green, blue. Lap 2: red, blue, green.
  const RUN = [0, 2, 8, 28, 57, 98, 155, 187, 250, 284];
  const ZONES = ["start", "start", "raw", "rough", "rough", "fine", "raw", "rough", "fine", "start"];
  const MOVES = [
    ["r", [[0, "raw-0"], [11, "tray-0"], [61, "rough-r"], [82, "tray-0"], [140, "fine2-r"]]],
    ["g", [[0, "raw-1"], [18, "tray-1"], [68, "rough-g"], [89, "tray-1"], [147, "fine2-g"]]],
    ["b", [[0, "raw-2"], [26, "tray-2"], [77, "rough-b"], [95, "tray-2"], [154, "fine2-b"]]],
    ["r", [[0, "raw-3"], [168, "tray-0"], [213, "rough-r"], [234, "tray-0"], [266, "fine1-r"]]],
    ["b", [[0, "raw-4"], [178, "tray-1"], [221, "rough-b"], [242, "tray-1"], [275, "fine1-b"]]],
    ["g", [[0, "raw-5"], [186, "tray-2"], [229, "rough-g"], [248, "tray-2"], [283, "fine1-g"]]]
  ];
  const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

  function renderUndergrad() {
    const root = $("[data-detail='undergrad']");
    if (!root) return;
    const c = D("undergrad"), rgb = ["r", "g", "b"];
    const slot = (id, ring) => `<i data-slot="${id}"${ring ? ` class="ring-${ring}"` : ""}></i>`;
    root.innerHTML = chapter("undergrad-run", "A / REAL HARDWARE", c.run.title, c.run.intro, `
      <div class="ug-run">
        <figure class="ug-video"><video data-src="${M}undergrad-logistics-robot.mp4" poster="${M}undergrad-logistics-robot-poster.jpg" width="480" height="848" controls muted playsinline preload="none"></video><span class="feature-chip">${esc(c.run.chip)}</span></figure>
        <div class="ug-log">
          <div class="ug-board" role="img" aria-label="${esc(c.run.boardAlt)}">
            <div class="ug-code"><span>${esc(c.run.code)}</span><b data-lap="0">1 2 3</b><em>+</em><b data-lap="1">1 3 2</b><small>${esc(c.run.codeNote)}</small></div>
            <div class="ug-zones">
              <div data-zone="raw"><span>${esc(c.run.zones[0])}</span><div class="ug-slots ug-slots--raw">${[0, 1, 2, 3, 4, 5].map((i) => slot(`raw-${i}`)).join("")}</div></div>
              <div data-zone="tray"><span>${esc(c.run.zones[1])}</span><div class="ug-slots ug-slots--tray">${[0, 1, 2].map((i) => slot(`tray-${i}`)).join("")}</div></div>
              <div data-zone="rough"><span>${esc(c.run.zones[2])}</span><div class="ug-slots">${rgb.map((k) => slot(`rough-${k}`, k)).join("")}</div></div>
              <div data-zone="fine"><span>${esc(c.run.zones[3])}</span><div class="ug-slots ug-slots--fine">${rgb.map((k) => slot(`fine2-${k}`, k)).join("")}${rgb.map((k) => slot(`fine1-${k}`, k)).join("")}</div></div>
              ${MOVES.map(([k], i) => `<b class="ug-block is-${k}" data-block="${i}"></b>`).join("")}
            </div>
          </div>
          <ol class="ug-steps">${c.run.steps.map((s, i) => `<li><button type="button" data-seek="${RUN[i]}"><time>${clock(RUN[i])}</time><b>${esc(s.title)}</b><span>${esc(s.copy)}</span></button></li>`).join("")}</ol>
          <p class="dt-note">${esc(c.run.note)}</p>
        </div>
      </div>`)
      + chapter("undergrad-system", "B / SYSTEM", c.system.title, "", `
      <div class="dt-flow dt-flow--5" data-flow>${c.system.nodes.map((n) => `<div class="dt-node"><b>${esc(n.title)}</b><span>${esc(n.copy)}</span></div>`).join("")}</div>`)
      + chapter("undergrad-aim", "C / VISUAL ALIGNMENT", c.aim.title, c.aim.intro, `
      <div class="ug-aim"><canvas role="img" aria-label="${esc(c.aim.alt)}"></canvas><div class="dt-bar"><span class="chip chip--sch">${esc(c.aim.chip)}</span><output></output><button type="button">${esc(c.aim.nudge)}</button></div></div>`);

    // Recording, board and log share one clock.
    const video = $(".ug-video video", root), zones = $(".ug-zones", root), steps = $$(".ug-steps button", root);
    let last = -1;
    const place = (t) => {
      const base = zones.getBoundingClientRect();
      if (!base.width) return;
      MOVES.forEach(([, path], i) => {
        const id = path.filter(([at]) => at <= t).pop()[1], b = $(`[data-slot="${id}"]`, zones).getBoundingClientRect();
        $(`[data-block="${i}"]`, zones).style.transform = `translate(${b.left - base.left + b.width / 2 - 9}px, ${b.top - base.top + b.height / 2 - 9}px)`;
      });
      const step = RUN.filter((at) => at <= t + 0.05).length - 1;
      if (step !== last) {
        last = step;
        steps.forEach((b, i) => { b.classList.toggle("is-active", i === step); b.setAttribute("aria-current", i === step ? "step" : "false"); });
        $$("[data-zone]", zones).forEach((z) => z.classList.toggle("is-active", z.dataset.zone === ZONES[step]));
        $$("[data-lap]", root).forEach((b) => b.classList.toggle("is-active", Number(b.dataset.lap) === (t >= 155 ? 1 : 0)));
      }
    };
    video.addEventListener("timeupdate", () => place(video.currentTime));
    video.addEventListener("seeked", () => place(video.currentTime));
    const ro = new ResizeObserver(() => place(video.currentTime || 0));
    ro.observe(zones);
    onCleanup(() => ro.disconnect());
    autoplay(video, 0.4);
    video.addEventListener("pause", () => { if (!video.seeking && video.getBoundingClientRect().top < innerHeight && video.getBoundingClientRect().bottom > 0) video.dataset.userPaused = "1"; });
    video.addEventListener("play", () => { delete video.dataset.userPaused; });
    steps.forEach((b) => b.addEventListener("click", () => {
      const at = Number(b.dataset.seek);
      if (!video.getAttribute("src")) video.src = video.dataset.src;
      if (video.getBoundingClientRect().bottom < 120) video.scrollIntoView({ block: "center" });
      const go = () => { video.currentTime = at; place(at); video.play().catch(() => {}); };
      video.readyState >= 1 ? go() : (video.addEventListener("loadedmetadata", go, { once: true }), video.load());
    }));

    const flow = $("[data-flow]", root), n = $$(".dt-node", flow);
    wires(flow, () => [...c.system.links.map((label, i) => ({ from: n[i], to: n[i + 1], label, dur: 1.8 })), { from: n[4], to: n[1], loop: true, dash: true, color: "var(--coral)", label: c.system.feedback, dur: 5 }]);
    aimDemo($(".ug-aim", root), c.aim);
  }

  // Camera view of a ring target; the offset shrinks each control step until it is inside tolerance.
  function aimDemo(root, c) {
    const canvas = $("canvas", root), out = $("output", root), rings = ["#e0604f", "#3f9a68", "#4a7fd0"];
    const DT = 0.12, TOL = 2;
    let k = -1, x, y, hist, hold, acc, lastNow;
    const nudge = () => { k = (k + 1) % 3; const a = 0.7 + k * 2.1; x = Math.cos(a) * 34; y = Math.sin(a) * 26; hist = [Math.hypot(x, y)]; hold = 0; acc = 0; };
    nudge();
    if (still) for (let i = 0; i < 30; i++) { x *= 0.86; y *= 0.86; hist.push(Math.hypot(x, y)); }
    $("button", root).addEventListener("click", nudge);
    const paint = () => {
      const { ctx, w, h } = fit(canvas), tall = w < 620;
      const V = tall ? { x: 0, y: 0, w, h: h * 0.58 } : { x: 0, y: 0, w: w * 0.5, h };
      const P = tall ? { x: 44, y: h * 0.58 + 26, w: w - 60, h: h * 0.42 - 56 } : { x: w * 0.5 + 62, y: 44, w: w * 0.5 - 90, h: h - 92 };
      ctx.clearRect(0, 0, w, h);
      ctx.save(); ctx.beginPath(); ctx.rect(V.x, V.y, V.w, V.h); ctx.clip();
      ctx.fillStyle = "#e9ebe6"; ctx.fillRect(V.x, V.y, V.w, V.h);
      const cx = V.x + V.w / 2, cy = V.y + V.h / 2, s = Math.min(V.w, V.h) / 110, tx = cx + x * s, ty = cy + y * s;
      ctx.strokeStyle = rings[k];
      for (let r = 1; r <= 6; r++) { ctx.lineWidth = r % 2 ? 2.4 : 1.2; ctx.beginPath(); ctx.arc(tx, ty, r * 6.4 * s, 0, 7); ctx.stroke(); }
      ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(tx - 42 * s, ty); ctx.lineTo(tx + 42 * s, ty); ctx.moveTo(tx, ty - 42 * s); ctx.lineTo(tx, ty + 42 * s); ctx.stroke();
      const e = Math.hypot(x, y), done = e < TOL;
      ctx.strokeStyle = "#14191b"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, 13, 0, 7); ctx.moveTo(cx - 24, cy); ctx.lineTo(cx - 6, cy); ctx.moveTo(cx + 6, cy); ctx.lineTo(cx + 24, cy); ctx.moveTo(cx, cy - 24); ctx.lineTo(cx, cy - 6); ctx.moveTo(cx, cy + 6); ctx.lineTo(cx, cy + 24); ctx.stroke();
      if (!done) {
        const a = Math.atan2(ty - cy, tx - cx);
        ctx.strokeStyle = "#963c2d"; ctx.fillStyle = "#963c2d"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(tx, ty); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(tx - 11 * Math.cos(a - 0.4), ty - 11 * Math.sin(a - 0.4)); ctx.lineTo(tx - 11 * Math.cos(a + 0.4), ty - 11 * Math.sin(a + 0.4)); ctx.fill();
      } else { ctx.fillStyle = rings[k]; ctx.globalAlpha = Math.min(1, hold / 0.6) * 0.9; ctx.beginPath(); ctx.arc(tx, ty, 9.5 * s, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
      ctx.restore();
      // offset over control steps
      ctx.font = '500 12px "Noto Sans SC", sans-serif'; ctx.fillStyle = "rgba(255,255,255,.72)";
      ctx.fillText(c.axisY, P.x, P.y - 14); ctx.textAlign = "right"; ctx.fillText(c.axisX, P.x + P.w, P.y + P.h + 24); ctx.textAlign = "left";
      ctx.strokeStyle = "rgba(255,255,255,.18)"; ctx.lineWidth = 1;
      ctx.beginPath(); for (let g = 0; g <= 4; g++) { const gy = P.y + (P.h * g) / 4; ctx.moveTo(P.x, gy); ctx.lineTo(P.x + P.w, gy); } ctx.stroke();
      const Y = (v) => P.y + P.h * (1 - Math.min(1, v / 44)), X = (i) => P.x + (P.w * i) / 44;
      ctx.fillStyle = "rgba(217,243,106,.16)"; ctx.fillRect(P.x, Y(TOL), P.w, P.y + P.h - Y(TOL));
      ctx.strokeStyle = "#d9f36a"; ctx.lineWidth = 2.5; ctx.beginPath(); hist.forEach((v, i) => ctx[i ? "lineTo" : "moveTo"](X(i), Y(v))); ctx.stroke();
      const i = hist.length - 1; ctx.fillStyle = "#d9f36a"; ctx.beginPath(); ctx.arc(X(i), Y(hist[i]), 5, 0, 7); ctx.fill();
      out.textContent = done ? c.done : c.moving;
      out.classList.toggle("is-done", done);
    };
    if (still) { const ro = new ResizeObserver(paint); ro.observe(canvas); onCleanup(() => ro.disconnect()); hold = 1; return; }
    animate(canvas, (now) => {
      const dt = Math.min(0.05, (now - (lastNow || now)) / 1000); lastNow = now; acc += dt;
      if (Math.hypot(x, y) < TOL) { hold += dt; if (hold > 2.6) nudge(); }
      else while (acc > DT) { acc -= DT; const j = hist.length; x = x * 0.89 + Math.sin(j * 2.1) * 0.35; y = y * 0.89 + Math.cos(j * 1.7) * 0.35; if (hist.length < 45) hist.push(Math.hypot(x, y)); }
      paint();
    });
  }

  /* ---------- 07 · Elephant detection ---------- */
  function renderTower() {
    const root = $("[data-detail='tower']");
    if (!root) return;
    const c = D("tower");
    root.innerHTML = chapter("tower-sim", "A / SIMULATION", c.sim.title, c.sim.intro, `
      <div class="tw-sim">${droneMarkup(c.sim.chip)}
        <div class="dt-bar"><div class="dt-toggle" role="group" aria-label="${esc(c.sim.title)}"><button type="button" data-mode="before" aria-pressed="true">${esc(c.sim.before)}</button><button type="button" data-mode="after" aria-pressed="false">${esc(c.sim.after)}</button></div><p><span>${esc(c.sim.herd)} <b data-herd>0</b></span><span>${esc(c.sim.false)} <b data-false>0</b></span></p></div></div>`)
      + chapter("tower-pipeline", "B / PIPELINE", c.pipe.title, c.pipe.intro, `
      <div class="tw-pipe" data-flow><h3 class="tw-row-a">${esc(c.pipe.rows[0])}</h3><h3 class="tw-row-b">${esc(c.pipe.rows[1])}</h3>${c.pipe.nodes.map((n, i) => `<div class="dt-node" data-n="${i}"><b>${esc(n.title)}</b><span>${esc(n.copy)}</span></div>`).join("")}</div>`)
      + chapter("tower-simam", "C / ATTENTION", c.simam.title, c.simam.intro, `
      <div class="tw-simam">${c.simam.panes.map((p) => `<figure><canvas width="320" height="180" role="img" aria-label="${esc(p)}"></canvas><figcaption>${esc(p)}</figcaption></figure>`).join("")}</div>
      <p class="dt-note">${esc(c.simam.note)}</p>`);

    const video = $(".dt-drone video", root), state = { mode: "before" };
    const herd = $("[data-herd]", root), wrong = $("[data-false]", root);
    state.onCount = (a, b) => { herd.textContent = a; wrong.textContent = b; };
    droneBoxes(video, $(".dt-drone canvas", root), state);
    autoplay(video);
    $$("[data-mode]", root).forEach((b) => b.addEventListener("click", () => {
      state.mode = b.dataset.mode;
      $$("[data-mode]", root).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    }));

    const flow = $("[data-flow]", root), n = $$(".dt-node", flow), L = c.pipe.links;
    wires(flow, () => [
      { from: n[0], to: n[1] }, { from: n[3], to: n[2] }, { from: n[2], to: n[1] },
      { from: n[1], to: n[5], label: L[0], color: "var(--forest)" },
      { from: n[4], to: n[5] }, { from: n[5], to: n[6] }, { from: n[6], to: n[7] },
      { from: n[7], to: n[3], loop: flow.clientWidth < 700, label: L[1], color: "var(--coral)", dash: true }
    ]);
    simam($(".tw-simam", root));
  }

  // SimAM on one hand-made feature channel (dark and low-saturation response) of the current frame.
  function simam(root) {
    const [src, feat, att] = $$("canvas", root), W = 320, Hh = 180;
    const video = document.createElement("video");
    Object.assign(video, { muted: true, loop: true, playsInline: true, preload: "auto" });
    const a = src.getContext("2d", { willReadFrequently: true }), b = feat.getContext("2d"), d = att.getContext("2d");
    const poster = new Image(); poster.src = `${M}tower-sim-poster.jpg`;
    const x = new Float32Array(W * Hh), out = b.createImageData(W, Hh), low = [23, 28, 30], high = [217, 243, 106];
    const show = (ctx, values, min, max) => {
      for (let i = 0; i < values.length; i++) { const v = Math.max(0, Math.min(1, (values[i] - min) / (max - min))); for (let j = 0; j < 3; j++) out.data[i * 4 + j] = low[j] + (high[j] - low[j]) * v; out.data[i * 4 + 3] = 255; }
      ctx.putImageData(out, 0, 0);
    };
    // Subtract the local average so animal-sized regions stand out from broad flat areas such as water.
    const sum = new Float32Array((W + 1) * (Hh + 1)), R = 17;
    const surround = (v) => {
      for (let y = 0; y < Hh; y++) for (let i = 0, row = 0; i < W; i++) { row += v[y * W + i]; sum[(y + 1) * (W + 1) + i + 1] = sum[y * (W + 1) + i + 1] + row; }
      for (let y = 0; y < Hh; y++) for (let i = 0; i < W; i++) {
        const l = Math.max(0, i - R), t = Math.max(0, y - R), e = Math.min(W, i + R + 1), b2 = Math.min(Hh, y + R + 1);
        const avg = (sum[b2 * (W + 1) + e] - sum[t * (W + 1) + e] - sum[b2 * (W + 1) + l] + sum[t * (W + 1) + l]) / ((e - l) * (b2 - t));
        v[y * W + i] = Math.max(0, v[y * W + i] - avg * 1.5);
      }
    };
    const step = (image) => {
      a.filter = "blur(2px)"; a.drawImage(image, 0, 0, W, Hh);
      const p = a.getImageData(0, 0, W, Hh).data;
      a.filter = "none"; a.drawImage(image, 0, 0, W, Hh);
      let mean = 0, varSum = 0;
      for (let i = 0; i < x.length; i++) { const r = p[i * 4], g = p[i * 4 + 1], u = p[i * 4 + 2], hi = Math.max(r, g, u), lo = Math.min(r, g, u); x[i] = Math.max(0, 1 - (hi - lo) / (hi + 1) * 2.6) * Math.exp(-(((hi - 105) / 62) ** 2)); }
      surround(x);
      for (const v of x) mean += v;
      mean /= x.length;
      for (const v of x) varSum += (v - mean) ** 2;
      varSum /= x.length - 1;
      show(b, x, 0, 0.6);
      const w = x.map((v) => 1 / (1 + Math.exp(-((v - mean) ** 2 / (4 * (varSum + 1e-4)) + 0.5))));
      let top = 0; for (const v of w) if (v > top) top = v;
      show(d, w, 0.622, top);
    };
    poster.onload = () => { if (video.readyState < 2) step(poster); };
    if (!H.autoplayAllowed) return;
    let id = 0;
    whileVisible(root, () => { if (!video.src) video.src = `${M}tower-sim.mp4`; video.play().catch(() => {}); id = setInterval(() => { if (video.readyState >= 2) step(video); }, 90); }, () => { clearInterval(id); video.pause(); });
  }

  /* ---------- 02 · OmniEgo ---------- */
  const LAYERS = ["vision", "tracking", "headset", "hands", "audio", "touch"];
  /* ---------- 03 · MimicLite stages ---------- */
  function renderMimic() {
    const root = $("#humanoid-mimic-chapter");
    if (!root) return;
    $(".mimic-journey", root)?.remove();
    $(".mm", root)?.remove();
    // file, poster, width / height
    const media = {
      deployment: [["mimiclite-g1-deployment.mp4", "mimiclite-g1-deployment-poster.jpg", 540 / 960], ["mimiclite-g1-throw-rubbish.mp4", "mimiclite-g1-throw-rubbish-poster.jpg", 1280 / 720]],
      model: [["mimiclite-a3u-mujoco.png"]], collision: [["mimiclite-a3u-collision-overlay.png"]],
      retarget: [["mimiclite-retarget-sim.mp4", "mimiclite-retarget-sim-poster.jpg", 1232 / 604]],
      policy: [["mimiclite-a3u-policy-sim.mp4", "mimiclite-a3u-policy-sim-poster.jpg", 1180 / 602]],
      stability: [["mimiclite-a3u-motion-comparison.png"]],
      teleop: [["mimiclite-a3u-pico-teleop-hardware.mp4", "mimiclite-a3u-pico-teleop-hardware-poster.jpg", 1024 / 720]]
    };
    const keys = Object.keys(media), names = D("mimic");
    root.insertAdjacentHTML("beforeend", `<div class="mm"><div class="mm-rail" role="group" aria-label="MimicLite">${keys.map((k, i) => `<button type="button" data-stage="${k}"><i>${i + 1}</i><span>${esc(names[i])}</span></button>`).join("")}</div><div class="mm-pane"><div class="mm-media"></div><div class="mm-copy" aria-live="polite"></div></div></div>`);
    const box = $(".mm-media", root), copy = $(".mm-copy", root);
    const set = (key) => {
      const s = get(`humanoid.a3uStages.${key}`) || {};
      $$("[data-stage]", root).forEach((b) => { const on = b.dataset.stage === key; b.classList.toggle("is-active", on); b.setAttribute("aria-pressed", String(on)); });
      box.innerHTML = media[key].map(([file, poster, ar]) => (poster ? `<video src="${M}${file}" poster="${M}${poster}" style="flex:${ar} 1 0;aspect-ratio:${ar};max-width:${Math.round(ar * 620)}px" muted loop playsinline preload="metadata"${H.autoplayAllowed ? "" : " controls"}></video>` : `<img src="${M}${file}" alt="${esc(s.title)}">`)).join("");
      copy.innerHTML = `<div><h3>${esc(s.title)}</h3><p>${esc(s.copy)}</p></div><dl>${["context", "evidence", "result"].map((k) => `<div><dt>${esc(get(`humanoid.stageMeta.${k}`))}</dt><dd>${esc(s[k])}</dd></div>`).join("")}</dl>`;
      if (H.autoplayAllowed && box.dataset.on) $$("video", box).forEach((v) => v.play().catch(() => {}));
    };
    $$("[data-stage]", root).forEach((b) => b.addEventListener("click", () => set(b.dataset.stage)));
    set("deployment");
    whileVisible(box, () => { box.dataset.on = "1"; if (H.autoplayAllowed) $$("video", box).forEach((v) => v.play().catch(() => {})); }, () => { delete box.dataset.on; $$("video", box).forEach((v) => v.pause()); }, 0.2);
  }

  /* ---------- Path panes ---------- */
  function renderPath() {
    const drone = $("[data-path-drone]");
    if (drone) {
      drone.innerHTML = droneMarkup(D("tower.sim.chip"));
      const video = $("video", drone);
      video.dataset.autoplay = "path";
      droneBoxes(video, $("canvas", drone), { mode: "after" });
    }
    H.refreshMedia();
    window.Home16.scanMedia?.();
  }

  // home-v16-r14.js adds the RPO, OmniEgo and arm figures here so they share one cleanup cycle.
  const extra = [];
  H.detail = { $, $$, esc, get, still, M, onCleanup, whileVisible, animate, autoplay, fit, wires, LAYERS, add(...fns) { extra.push(...fns); fns.forEach((fn) => { try { fn(); } catch (error) { console.error(fn.name, error); } }); } };

  function render() {
    cleanup.splice(0).forEach((fn) => fn());
    [renderUndergrad, renderTower, renderMimic, renderPath, ...extra].forEach((fn) => { try { fn(); } catch (error) { console.error(fn.name, error); } });
  }
  render();
  H.onLanguage(render);
})();
