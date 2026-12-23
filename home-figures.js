(() => {
  "use strict";
  // Operable figures in the Projects twin panels (SPEC 5.3):
  //   [data-clock]  OmniEgo: device clock → host clock (static SVG; this toggles the mode and the readout)
  //   [data-a3u-fig] Humanoid: swap between the two A3U diagnostic plots
  //   [data-fillet] Manipulation: Fillet / Zone corner blending on five waypoints (planner output, HOME_FIG.motion)
  // Plain script, no dependencies. Nothing animates in a loop and nothing runs while a figure is off-screen:
  // every update is a response to a click, a slider input, a resize or a language change.
  const H = window.Home16;
  const t = (key, fallback = "") => (H ? H.t(key, fallback) : fallback);
  const onLanguage = (callback) => (H && H.onLanguage ? H.onLanguage(callback) : null);
  const NS = "http://www.w3.org/2000/svg";

  // Calls onEnter the first time the element comes within `margin` of the viewport and keeps
  // state.visible current afterwards.
  function watch(element, margin, onEnter) {
    const state = { visible: false, seen: false };
    if (!("IntersectionObserver" in window)) {
      state.visible = state.seen = true;
      onEnter?.();
      return state;
    }
    new IntersectionObserver((entries) => {
      for (const entry of entries) {
        state.visible = entry.isIntersecting;
        if (entry.isIntersecting && !state.seen) { state.seen = true; onEnter?.(); }
      }
    }, { rootMargin: margin }).observe(element);
    return state;
  }

  function el(name, attrs, parent) {
    const node = document.createElementNS(NS, name);
    for (const [key, value] of Object.entries(attrs || {})) node.setAttribute(key, value);
    if (parent) parent.appendChild(node);
    return node;
  }

  function press(buttons, active) {
    buttons.forEach((button) => button.setAttribute("aria-pressed", String(button === active)));
  }

  /* ---------- OmniEgo: device clock → host clock ---------- */
  function setupClock(figure) {
    const buttons = [...figure.querySelectorAll("[data-clock-mode]")];
    const readout = figure.querySelector("[data-clock-read]");
    const keys = { raw: "ego.time.rawReadout", mapped: "ego.time.mappedReadout" };
    const fallbacks = { raw: "offset ≈ 60 ms · drift ≈ 800 ppm", mapped: "residual ≈ 0 after fitting a and b" };
    function set(mode) {
      figure.dataset.mode = mode;
      press(buttons, buttons.find((button) => button.dataset.clockMode === mode));
      if (!readout) return;
      // Each " · " part is one unbreakable unit and the separator starts the next part, so a wrapped
      // readout never ends a line with "·".
      readout.replaceChildren(...t(keys[mode], fallbacks[mode]).split(" · ").flatMap((part, index) => {
        const span = document.createElement("span");
        span.textContent = index ? "· " + part : part;
        return index ? [" ", span] : [span];
      }));
    }
    buttons.forEach((button) => button.addEventListener("click", () => set(button.dataset.clockMode)));
    onLanguage(() => set(figure.dataset.mode || "raw"));
    set(figure.dataset.mode || "raw");
  }

  /* ---------- Humanoid: A3U diagnostic plots ---------- */
  function setupA3U(figure) {
    const plots = {
      cond: { src: "assets/media/mimiclite-a3u-motion-comparison.png", alt: "home.projects.fig.a3uAltCond" },
      gain: { src: "assets/media/mimiclite-a3u-delay-comparison.png", alt: "home.projects.fig.a3uAltGain" },
    };
    const image = figure.querySelector("[data-a3u-img]");
    const link = figure.querySelector("[data-a3u-link]");
    const buttons = [...figure.querySelectorAll("[data-a3u-plot]")];
    if (!image) return;
    let current = "cond";
    function set(key) {
      current = key;
      const plot = plots[key];
      if (image.getAttribute("src") !== plot.src) image.setAttribute("src", plot.src);
      image.alt = t(plot.alt, image.alt);
      if (link) link.setAttribute("href", plot.src);
      press(buttons, buttons.find((button) => button.dataset.a3uPlot === key));
    }
    buttons.forEach((button) => button.addEventListener("click", () => set(button.dataset.a3uPlot)));
    onLanguage(() => set(current));
    // Both plots are fetched once the panel is within one viewport, so the switch is instant.
    watch(figure, "100% 0px", () => {
      Object.values(plots).forEach((plot) => { const preload = new Image(); preload.decoding = "async"; preload.src = plot.src; });
    });
    set(current);
  }

  /* ---------- Manipulation: Fillet / Zone on five waypoints ---------- */
  function setupFillet(figure) {
    const M = window.HOME_FIG && window.HOME_FIG.motion;
    const plot = figure.querySelector(".motion-plot");
    const svg = plot && plot.querySelector("svg");
    if (!M || !svg) return;
    const range = figure.querySelector("[data-fillet-r]");
    const value = figure.querySelector("[data-fillet-val]");
    const main = figure.querySelector("[data-fillet-main]");
    const base = figure.querySelector("[data-fillet-base]");
    const keyActive = figure.querySelector(".k-act");
    const keyName = keyActive && keyActive.querySelector("b");
    const modeButtons = [...figure.querySelectorAll("[data-fillet-mode]")];
    const state = { mode: "fillet", r: "40" };
    const parsed = new Map();
    const parse = (d) => {
      if (!parsed.has(d)) parsed.set(d, d.slice(1).split("L").map((pair) => pair.trim().split(/\s+/).map(Number)));
      return parsed.get(d);
    };
    const round = (n) => Math.round(n * 10) / 10;
    const pathOf = (points) => "M" + points.map((p) => round(p[0]) + " " + round(p[1])).join("L");
    const view = { visible: false };
    let geo = null;
    let dirty = true;
    let activeXY = null;
    let activeV = null;
    let endTick = null;

    function label(mode, r) { return (mode === "fillet" ? "Fillet R " : "Zone d ") + r + " mm"; }
    // axis numbers use a true minus sign (U+2212), like the rest of the site
    function tick(n) { return n < 0 ? "\u2212" + Math.abs(n) : String(n); }

    function build() {
      const W = Math.round(plot.clientWidth);
      const Hh = Math.round(plot.clientHeight);
      if (W < 60 || Hh < 80) return false;
      svg.setAttribute("viewBox", `0 0 ${W} ${Hh}`);
      svg.textContent = "";
      const [bx0, by0, bx1, by1] = M.box;
      // vertical budget, bottom up: time labels, speed strip, strip label, separator, X–Y plot (+ its axis labels)
      const timeH = 16;
      const stripH = Math.round(Math.max(40, Math.min(66, Hh * 0.2)));
      const floor = Hh - timeH;
      const top = floor - stripH;
      const sepY = top - 22;
      const padL = 4, padR = 30, padT = 10, padB = 20;
      const xyBottom = sepY - 4;
      const s = Math.min((W - padL - padR) / (bx1 - bx0), (xyBottom - padT - padB) / (by1 - by0));
      const ox = padL + (W - padL - padR - (bx1 - bx0) * s) / 2;
      const oy = padT + (xyBottom - padT - padB - (by1 - by0) * s) / 2;
      const P = (p) => [ox + (p[0] - bx0) * s, oy + (by1 - p[1]) * s];
      const xyFloor = oy + (by1 - by0) * s;

      // X–Y grid every 100 mm, labelled under the plot and just right of the data box
      // (not at the frame edge, which is far away when the plot is height-limited)
      const grid = el("g", {}, svg);
      const dataL = P([bx0, 0])[0];
      const dataR = P([bx1, 0])[0];
      const labelX = Math.min(W - 2, dataR + 34);
      for (let gx = -200; gx <= 200; gx += 100) {
        const x = P([gx, 0])[0];
        el("line", { x1: x, x2: x, y1: oy - 4, y2: xyFloor + 4, class: "grid" }, grid);
        el("text", { x, y: xyFloor + 16, class: "ax", "text-anchor": "middle" }, grid).textContent = tick(gx);
      }
      for (const gy of [-100, 0]) {
        const y = P([0, gy])[1];
        el("line", { x1: dataL - 4, x2: dataR + 4, y1: y, y2: y, class: "grid" }, grid);
        el("text", { x: labelX, y: y + 3.5, class: "ax", "text-anchor": "end" }, grid).textContent = tick(gy);
      }
      el("text", { x: labelX, y: xyFloor + 16, class: "ax-title", "text-anchor": "end" }, grid).textContent = "mm";

      // waypoints, quintic baseline, active blended path
      el("path", { d: pathOf(M.way.map(P)), fill: "none", stroke: "var(--coral)", "stroke-width": 1, "stroke-dasharray": "4 4", opacity: 0.85 }, svg);
      el("path", { d: pathOf(parse(M.quintic.d).map(P)), fill: "none", stroke: "var(--blue)", "stroke-width": 1.5, "stroke-linejoin": "round" }, svg);
      activeXY = el("path", { fill: "none", stroke: "var(--lime)", "stroke-width": 2.4, "stroke-linejoin": "round", "stroke-linecap": "round" }, svg);
      const nodes = el("g", {}, svg);
      M.way.forEach((w, i) => {
        const [x, y] = P(w);
        el("circle", { cx: x, cy: y, r: 4, fill: "var(--deep)", stroke: "var(--coral)", "stroke-width": 1.5 }, nodes);
        const place = [[0, -10, "middle"], [10, 14, "start"], [-9, -7, "end"], [10, 4, "start"], [10, 4, "start"]][i];
        el("text", { x: x + place[0], y: y + place[1], class: "wp-label", "text-anchor": place[2] }, nodes).textContent = "P" + (i + 1);
      });

      // speed along the path, shared time axis 0 … tMax
      const vAxis = 300;
      const sx0 = padL;
      const sx1 = W - padR;
      const S = (p) => [sx0 + (p[0] / M.tMax) * (sx1 - sx0), floor - (p[1] / vAxis) * stripH];
      el("line", { x1: 0, x2: W, y1: sepY, y2: sepY, class: "sep" }, svg);
      const strip = el("g", {}, svg);
      el("line", { x1: sx0, x2: sx1, y1: floor, y2: floor, class: "grid" }, strip);
      const y250 = floor - (250 / vAxis) * stripH;
      el("line", { x1: sx0, x2: sx1, y1: y250, y2: y250, class: "grid" }, strip);
      el("text", { x: W - 2, y: y250 + 3.5, class: "ax", "text-anchor": "end" }, strip).textContent = "250";
      el("text", { x: W - 2, y: floor + 3.5, class: "ax", "text-anchor": "end" }, strip).textContent = "0";
      for (let sec = 0; sec <= Math.floor(M.tMax); sec += 1) {
        const x = S([sec, 0])[0];
        el("line", { x1: x, x2: x, y1: floor, y2: floor + 4, class: "sep" }, strip);
        el("text", { x, y: floor + 15, class: "ax", "text-anchor": sec ? "middle" : "start" }, strip).textContent = sec + (sec === Math.floor(M.tMax) ? " s" : "");
      }
      el("text", { x: sx0, y: top - 7, class: "ax-title" }, strip).textContent = t("home.projects.fig.speed", "Speed along path") + " · mm/s";
      el("path", { d: pathOf(parse(M.quintic.v).map(S)), fill: "none", stroke: "var(--blue)", "stroke-width": 1.2, opacity: 0.9, "stroke-linejoin": "round" }, strip);
      activeV = el("path", { fill: "none", stroke: "var(--lime)", "stroke-width": 1.8, "stroke-linejoin": "round" }, strip);
      endTick = el("line", { y1: top, y2: floor, stroke: "var(--lime)", "stroke-width": 1, "stroke-dasharray": "2 3" }, strip);
      geo = { P, S };
      dirty = false;
      return true;
    }

    function draw() {
      const entry = M[state.mode][state.r];
      if (!entry) return;
      const name = label(state.mode, state.r);
      const points = t("home.projects.fig.points", "points");
      if (main) main.textContent = `${entry.n} ${points} · ${entry.len.toFixed(1)} mm · ${entry.dur.toFixed(2)} s`;
      if (base) base.textContent = `${t("home.projects.fig.quintic", "Quintic")} ${M.quintic.n} ${points} · ${M.quintic.len.toFixed(1)} mm · ${M.quintic.dur.toFixed(2)} s`;
      if (keyName) keyName.textContent = name;
      if (keyActive) keyActive.toggleAttribute("data-dashed", state.mode === "zone");
      if (value) value.textContent = (state.mode === "fillet" ? "R " : "d ") + state.r + " mm";
      if (range) {
        range.value = state.r;
        range.setAttribute("aria-valuetext", name);
        range.style.setProperty("--fill", `${((Number(state.r) - 10) / 70) * 100}%`);
      }
      press(modeButtons, modeButtons.find((button) => button.dataset.filletMode === state.mode));
      if (dirty && !(view.visible && build())) return;
      activeXY.setAttribute("d", pathOf(parse(entry.d).map(geo.P)));
      activeXY.setAttribute("stroke-dasharray", state.mode === "zone" ? "7 4" : "none");
      activeV.setAttribute("d", pathOf(parse(entry.v).map(geo.S)));
      const x = geo.S([entry.dur, 0])[0];
      endTick.setAttribute("x1", x);
      endTick.setAttribute("x2", x);
    }

    modeButtons.forEach((button) => button.addEventListener("click", () => { state.mode = button.dataset.filletMode; draw(); }));
    if (range) {
      range.addEventListener("input", () => {
        const r = String(Math.round(Number(range.value) / 5) * 5);
        if (M[state.mode][r]) { state.r = r; draw(); }
      });
    }
    // The plot is drawn when it comes within 200 px of the viewport; resizes and language changes
    // while it is off-screen only mark it dirty, and it is redrawn when it comes back.
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        view.visible = entries.some((entry) => entry.isIntersecting);
        if (view.visible && dirty) draw();
      }, { rootMargin: "200px 0px" }).observe(figure);
    } else {
      view.visible = true;
    }
    if ("ResizeObserver" in window) {
      let lastW = 0;
      let lastH = 0;
      new ResizeObserver(() => {
        const W = Math.round(plot.clientWidth);
        const Hh = Math.round(plot.clientHeight);
        if (W === lastW && Hh === lastH) return;
        lastW = W; lastH = Hh;
        dirty = true;
        if (view.visible) draw();
      }).observe(plot);
    }
    onLanguage(() => { dirty = true; draw(); });
    draw();
  }

  /* ---------- Live project strips ---------- */
  // These canvases are deliberately self-contained. They are illustrative engineering views rather
  // than measured plots, and only consume a frame while their figure is visible in a visible tab.
  function liveColors() {
    const styles = getComputedStyle(document.documentElement);
    const read = (name, fallback) => styles.getPropertyValue(name).trim() || fallback;
    return {
      deep: read("--deep", "#121414"),
      mat: read("--mat", "#141616"),
      white: read("--white", "#f5f6ef"),
      dim: read("--dim", "rgba(245,246,239,.64)"),
      line: read("--line-l", "rgba(245,246,239,.22)"),
      lime: read("--lime", "#d9f36a"),
      coral: read("--coral", "#ef6958"),
      blue: read("--blue", "#89b9d9"),
    };
  }
  function canvasSize(canvas) {
    const box = canvas.getBoundingClientRect();
    const ratio = Math.min(3, window.devicePixelRatio || 1);
    const width = Math.max(1, Math.round(box.width || canvas.width));
    const height = Math.max(1, Math.round(box.height || canvas.height));
    if (canvas.width !== width * ratio || canvas.height !== height * ratio) {
      canvas.width = width * ratio;
      canvas.height = height * ratio;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    return { ctx, width, height };
  }
  function roundRect(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }
  function installLiveFigure(figure) {
    const canvas = figure.querySelector("[data-live-canvas]");
    if (!canvas) return;
    const kind = figure.dataset.liveFigure;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");
    const video = kind === "capture"
      ? (figure.closest(".oe-page")?.querySelector("[data-oe-sim]") || figure.closest(".feature")?.querySelector(".feature-frame--ego video"))
      : (figure.closest(".project-page")?.querySelector("#sync-g1, #mimiclite-g1-video") || figure.closest(".feature")?.querySelector(".feature-frame--portrait video"));
    const state = { visible: false, raf: 0, last: 0, drawn: false };
    const covered = () => Boolean(H && (H.projectOpen() || H.menuOpen() || H.viewerOpen()));
    const live = () => state.visible && document.visibilityState === "visible" && !covered();
    const getTime = () => {
      const current = video && Number.isFinite(video.currentTime) ? video.currentTime : 0;
      const duration = video && Number.isFinite(video.duration) && video.duration > 0 ? video.duration : 0;
      if (current > 0 || (video && video.readyState > 1)) return { current, duration };
      if (reduced?.matches) return kind === "capture"
        ? { current: 3.6, duration: 15 }
        : { current: 2, duration: 6.4 };
      const cycle = kind === "capture" ? 7.2 : 6.4;
      return { current: (performance.now() / 1000) % cycle, duration: cycle };
    };
    const draw = (now = performance.now()) => {
      if (kind === "capture") drawCapture(canvas, getTime(), now);
      else drawRetarget(canvas, getTime(), now);
      state.drawn = true;
    };
    const stop = () => {
      if (state.raf) cancelAnimationFrame(state.raf);
      state.raf = 0;
    };
    const loop = (now) => {
      state.raf = 0;
      if (!live()) return;
      draw(now);
      if (!reduced?.matches && (!video || video.readyState <= 1 || !video.paused)) state.raf = requestAnimationFrame(loop);
    };
    const sync = () => {
      if (live()) {
        if (!state.drawn || reduced?.matches) draw();
        stop();
        if (!reduced?.matches && (!video || video.readyState <= 1 || !video.paused)) state.raf = requestAnimationFrame(loop);
      } else stop();
    };
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        state.visible = entries.some((entry) => entry.isIntersecting);
        sync();
      }, { rootMargin: "0px" }).observe(figure);
    } else {
      state.visible = true;
      sync();
    }
    if ("ResizeObserver" in window) new ResizeObserver(() => { if (live()) draw(); }).observe(canvas);
    document.addEventListener("visibilitychange", sync, { passive: true });
    reduced?.addEventListener?.("change", sync);
    video?.addEventListener("play", sync);
    video?.addEventListener("pause", sync);
    video?.addEventListener("loadeddata", sync);
    video?.addEventListener("seeked", () => { if (state.visible) draw(); });
    H?.onLanguage?.(() => { if (state.visible) draw(); });
    new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    draw();
  }
  function drawCapture(canvas, clock, now) {
    const { ctx, width: W, height: Hh } = canvasSize(canvas);
    const c = liveColors();
    ctx.clearRect(0, 0, W, Hh);
    ctx.fillStyle = c.mat;
    ctx.fillRect(0, 0, W, Hh);
    const narrow = W < 520;
    const left = narrow ? 78 : Math.min(150, Math.max(110, W * .14));
    const right = W - 18;
    const top = 22;
    const bottom = Hh - 22;
    const laneH = (bottom - top) / 6;
    const play = left + (right - left) * .67;
    const time = clock.current;
    const phase = ((time % (clock.duration || 7.2)) / (clock.duration || 7.2));
    // The sEMG bursts mark closure onset. Touch stays high through each carry until release.
    const grasp = (phase > .16 && phase < .24) || (phase > .63 && phase < .70);
    const touch = (phase > .165 && phase < .38) || (phase > .635 && phase < .875);
    const localizedLanes = H?.content?.()?.home?.path?.panes?.s5lanes;
    const lanes = (Array.isArray(localizedLanes) ? localizedLanes : [
      { n: "RGB-D", s: "head + wrists" }, { n: "Pose", s: "Vive / Quest" },
      { n: "Gloves", s: "hand pose" }, { n: "sEMG", s: "muscle activity" },
      { n: "Audio ×16", s: "MEMS ring" }, { n: "Touch", s: "pressure / Hall" },
    ]).map((lane, index) => [lane.n, lane.s, ["ticks", "ticks", "ticks", "noise", "wave", "events"][index]]);
    ctx.font = "600 10px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textBaseline = "middle";
    lanes.forEach(([name, detail, type], index) => {
      const y = top + laneH * (index + .5);
      ctx.strokeStyle = "rgba(245,246,239,.14)";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
      ctx.fillStyle = c.white; ctx.font = "600 11px 'IBM Plex Mono', ui-monospace, monospace"; ctx.fillText(name, 12, y);
      if (!narrow) {
        const nameWidth = ctx.measureText(name).width;
        ctx.fillStyle = c.dim; ctx.font = "500 10.5px 'IBM Plex Mono', ui-monospace, monospace"; ctx.fillText(detail, 18 + nameWidth, y);
      }
      ctx.font = "600 11px 'IBM Plex Mono', ui-monospace, monospace";
      const count = type === "noise" ? 95 : type === "events" ? 10 : type === "wave" ? 44 : index === 1 ? 34 : 23;
      const span = right - left;
      const drift = Math.sin(time * .42 + index * 1.7) * 4;
      const burst = index === 3 ? grasp : index === 5 ? touch : false;
      ctx.strokeStyle = type === "noise" ? c.coral : type === "events" ? c.coral : c.blue;
      ctx.fillStyle = type === "events" ? c.coral : c.blue;
      if (type === "wave") {
        ctx.globalAlpha = .75;
        ctx.beginPath();
        for (let i = 0; i <= 120; i += 1) {
          const x = left + span * i / 120;
          const amp = 2.5 + 2 * Math.abs(Math.sin(i * .37 + time * 2));
          const yy = y + Math.sin(i * .21 + time * 2.4) * amp;
          if (i === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
        }
        ctx.stroke(); ctx.globalAlpha = 1;
      } else {
        for (let i = 0; i < count; i += 1) {
          let x = left + ((i / count + phase * .11) % 1) * span + drift;
          if (x < left) x += span;
          const before = x < play;
          if (!before) {
            const step = type === "events" ? span / 10 : span / 24;
            x = play + Math.round((x - play) / step) * step;
          } else x += Math.sin(i * 2.7 + time * .7) * (type === "noise" ? 3.5 : 2.2);
          if (type === "noise") {
            const amp = burst ? 8 + Math.abs(Math.sin(i * 2.4 + time * 5)) * 7 : 3 + Math.abs(Math.sin(i * 1.9 + time)) * 2;
            ctx.beginPath(); ctx.moveTo(x, y - amp); ctx.lineTo(x, y + amp); ctx.stroke();
          } else if (type === "events") {
            const r = burst ? 3.5 + Math.abs(Math.sin(i + time * 7)) * 2 : 2;
            ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
          } else {
            ctx.beginPath(); ctx.moveTo(x, y - 6); ctx.lineTo(x, y + 6); ctx.stroke();
          }
        }
      }
    });
    ctx.strokeStyle = c.lime;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(play, 9); ctx.lineTo(play, Hh - 11); ctx.stroke();
    ctx.fillStyle = c.lime;
    ctx.font = "600 10.5px 'IBM Plex Mono', ui-monospace, monospace";
    const label = t("home.path.panes.hostNow", "HOST CLOCK · NOW");
    const lx = play + 8 + ctx.measureText(label).width > W - 6 ? play - 8 : play + 8;
    ctx.textAlign = lx < play ? "right" : "left";
    ctx.fillText(label, lx, 12);
    ctx.textAlign = "left";
    ctx.strokeStyle = "rgba(245,246,239,.2)";
    ctx.beginPath(); ctx.moveTo(left, Hh - 10); ctx.lineTo(right, Hh - 10); ctx.stroke();
    ctx.fillStyle = c.dim; ctx.font = "500 10.5px 'IBM Plex Mono', ui-monospace, monospace";
    ctx.fillText(t("home.path.panes.deviceTime", "device time"), left, Hh - 5);
    ctx.textAlign = "right"; ctx.fillText(t("home.path.panes.mappedHost", "mapped → host"), right, Hh - 5); ctx.textAlign = "left";
  }
  function drawRetarget(canvas, clock, now) {
    const { ctx, width: W, height: Hh } = canvasSize(canvas);
    const c = liveColors();
    ctx.clearRect(0, 0, W, Hh);
    ctx.fillStyle = c.mat; ctx.fillRect(0, 0, W, Hh);
    const time = clock.current;
    const phase = (time % (clock.duration || 6.4)) / (clock.duration || 6.4) * Math.PI * 2;
    const band = 36;
    const top = 30;
    const s = Math.min(1.35, W / 900, (Hh - band - 6 - top) / 140);
    const centers = [W * .2, W * .5, W * .8];
    const defs = [["SMPL", "24 JOINTS", 1], ["G1", "MOTION REPLAY", .94], ["A3U", "31-DOF", .98]];
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, W, Hh - band); ctx.clip();
    const poses = defs.map((def, index) => drawSkeleton(ctx, centers[index], top, def[2] * s, phase, index === 2, c, index));
    ctx.setLineDash([3, 4]); ctx.lineWidth = 1; ctx.strokeStyle = "rgba(245,246,239,.28)";
    ["hip", "kneeL", "ankleL", "shoulderL", "elbowL", "wristL"].forEach((joint) => {
      for (let pair = 0; pair < 2; pair += 1) {
        const a = poses[pair][joint]; const b = poses[pair + 1][joint];
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
      }
    });
    ctx.restore();
    ctx.setLineDash([]);
    defs.forEach(([name, detail], index) => {
      ctx.fillStyle = index === 2 ? c.lime : c.white;
      ctx.font = "700 12px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textAlign = "center"; ctx.fillText(name, centers[index], 15);
      ctx.fillStyle = c.dim; ctx.font = "500 9px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.fillText(detail, centers[index], 27);
    });
    const sx = 26; const sy = Hh - 10; const sw = W - 52;
    ctx.strokeStyle = "rgba(245,246,239,.12)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, sy - band + 1); ctx.lineTo(W, sy - band + 1); ctx.stroke();
    ctx.strokeStyle = "rgba(245,246,239,.18)"; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + sw, sy); ctx.stroke();
    ctx.strokeStyle = c.coral; ctx.lineWidth = 1.5; ctx.beginPath();
    for (let i = 0; i <= 100; i += 1) {
      const x = sx + sw * i / 100;
      const q = i / 100 * Math.PI * 2;
      const err = .2 + .12 * Math.abs(Math.sin(q * 1.7 + phase));
      const sat = Math.sin(phase) > .52;
      const y = sy - (sat ? err + .9 * Math.exp(-Math.pow((i - 80) / 8, 2)) : err) * 20;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.fillStyle = c.dim; ctx.font = "500 10.5px 'IBM Plex Mono', ui-monospace, monospace"; ctx.textBaseline = "bottom"; ctx.textAlign = "left";
    ctx.fillText("TRACKING ERROR", sx, sy - 14);
    if (W >= 520) { ctx.textAlign = "right"; ctx.fillText("JOINT LIMIT", sx + sw, sy - 14); }
    ctx.textAlign = "left"; ctx.textBaseline = "middle";
  }
  function drawSkeleton(ctx, cx, top, scale, phase, limited, c, index = 0) {
    const sway = Math.sin(phase) * 7;
    const reach = (Math.sin(phase * .7 - .8) + 1) / 2;
    const legScale = index === 1 ? .88 : 1;
    const armScale = index === 1 ? .9 : 1;
    const hip = { x: cx, y: top + 75 * scale };
    const shoulder = { x: cx + sway * .15 * scale, y: top + 35 * scale };
    const head = { x: shoulder.x, y: top + 17 * scale };
    const shoulderL = { x: shoulder.x - 12 * scale * armScale, y: shoulder.y };
    const shoulderR = { x: shoulder.x + 12 * scale * armScale, y: shoulder.y };
    const elbowL = { x: shoulderL.x - (17 + 7 * reach) * scale * armScale, y: shoulderL.y + (12 - 8 * reach) * scale * armScale };
    const elbowR = { x: shoulderR.x + (17 + 7 * reach) * scale * armScale, y: shoulderR.y + (12 + 5 * reach) * scale * armScale };
    const wristL = { x: elbowL.x - 13 * scale * armScale, y: elbowL.y + 12 * scale * armScale };
    const wristR = { x: elbowR.x + 13 * scale * armScale, y: elbowR.y + (12 - 13 * reach) * scale * armScale };
    const kneeL = { x: hip.x - 9 * scale + sway * legScale, y: hip.y + 32 * scale * legScale };
    const kneeR = { x: hip.x + 9 * scale - sway * legScale, y: hip.y + 32 * scale * legScale };
    const ankleL = { x: kneeL.x - sway * .45 * legScale, y: kneeL.y + 29 * scale * legScale };
    const ankleR = { x: kneeR.x + sway * .45 * legScale, y: kneeR.y + 29 * scale * legScale };
    const joints = { head, shoulderL, shoulderR, elbowL, elbowR, wristL, wristR, hip, kneeL, kneeR, ankleL, ankleR };
    const stroke = limited ? c.lime : c.white;
    ctx.strokeStyle = stroke; ctx.lineWidth = 1.4; ctx.lineCap = "round";
    const link = (a, b) => { ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke(); };
    link(head, shoulder); link(shoulderL, shoulderR); link(shoulderL, elbowL); link(elbowL, wristL); link(shoulderR, elbowR); link(elbowR, wristR); link(shoulder, hip); link(hip, kneeL); link(kneeL, ankleL); link(hip, kneeR); link(kneeR, ankleR);
    ctx.fillStyle = c.mat;
    Object.values(joints).forEach((point) => { ctx.beginPath(); ctx.arc(point.x, point.y, 2.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); });
    if (limited && Math.sin(phase) > .52) {
      ctx.fillStyle = c.coral; ctx.beginPath(); ctx.arc(elbowR.x, elbowR.y, 4.5, 0, Math.PI * 2); ctx.fill();
    }
    return joints;
  }

  /* ---------- Line breaks in copy that script-v6.js sets as plain text ---------- */
  // 1. The hero identity line: each " · " segment stays whole and keeps its separator at its end,
  //    so a wrapped line never starts with "·".
  // 2. "2-DoF" (and any "N-DoF") never breaks at its hyphen.
  // Re-run after every language switch (script-v6.js rewrites the text first).
  function segments(element) {
    const text = element.textContent;
    if (!text.includes(" · ") || element.querySelector(".seg")) return;
    const parts = text.split(" · ");
    element.replaceChildren(...parts.flatMap((part, index) => {
      const span = document.createElement("span");
      span.className = "seg";
      span.textContent = index < parts.length - 1 ? part + " ·" : part;
      return index ? [" ", span] : [span];
    }));
  }
  function keepTogether(root, pattern) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const hits = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      if (!node.parentElement.closest(".nw") && pattern.test(node.data)) hits.push(node);
      pattern.lastIndex = 0;
    }
    for (const node of hits) {
      const fragment = document.createDocumentFragment();
      let last = 0;
      node.data.replace(pattern, (match, offset) => {
        if (offset > last) fragment.append(node.data.slice(last, offset));
        const span = document.createElement("span");
        span.className = "nw";
        span.textContent = match;
        fragment.append(span);
        last = offset + match.length;
        return match;
      });
      if (last < node.data.length) fragment.append(node.data.slice(last));
      node.replaceWith(fragment);
    }
  }
  function typeset() {
    document.querySelectorAll(".home-view .hero-affiliation").forEach(segments);
    document.querySelectorAll(".h16-projects .feature-copy, .h16-projects .ch-t, .h16-projects .feature-facts dd")
      .forEach((element) => keepTogether(element, /\d+-DoF/g));
  }
  typeset();
  onLanguage(typeset);

  document.querySelectorAll("[data-clock]").forEach(setupClock);
  document.querySelectorAll("[data-a3u-fig]").forEach(setupA3U);
  document.querySelectorAll("[data-fillet]").forEach(setupFillet);
  document.querySelectorAll("[data-live-figure]").forEach(installLiveFigure);
})();
