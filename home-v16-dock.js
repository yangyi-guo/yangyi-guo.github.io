(() => {
  "use strict";
  // 01 Path dock (SPEC 3). Pinned on screens >= 1000 x 600: the stage sticks while the page scrolls
  // through max(300, 0.45 * innerHeight) px per stage. Smaller screens: a sticky chip rail and one
  // stage at a time. Without this script every stage is shown in order.
  // Also: the compact header while the Path is on screen, the header status button (go to NOW),
  // and the header's section highlight.
  const dock = document.querySelector("[data-dock]");
  if (!dock) return;

  const H = window.Home16 || null;
  const root = document.documentElement;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];
  const clamp = (value, low, high) => Math.min(high, Math.max(low, value));

  const DOCK_TOP = 56;          // compact header (48) + 8; the same number as --dock-top
  const HEADER_COMPACT = 48;
  const HYSTERESIS = 0.56;
  const wide = matchMedia("(min-width: 1000px) and (min-height: 600px)");
  const instant = () => root.classList.contains("reduce-media") || matchMedia("(prefers-reduced-motion: reduce)").matches;

  const panelsBox = $(".dock-panels", dock);
  const panels = $$("[data-dock-panel]", dock).sort((a, b) => a.dataset.dockPanel - b.dataset.dockPanel);
  const TOTAL = panels.length;
  const links = $$("[data-dock-link]", dock).sort((a, b) => a.dataset.dockLink - b.dataset.dockLink);
  const rows = links.map((link) => link.closest("li"));
  const nav = $(".dock-nav", dock);
  const list = nav ? $("ol", nav) : null;
  const rail = $(".dock-rail", dock);
  const counts = $$("[data-dock-count]");
  const bars = $$(".tbar[data-stage]", dock);
  const fig3 = $("[data-fig3]", dock);
  if (!TOTAL || !panelsBox) return;

  let active = -1;
  let pinned = false;
  let step = 0;
  let engaged = false;
  let lockTarget = -1;
  let lockUntil = 0;
  let ticking = false;
  let drawn = false;

  const dockY = () => dock.getBoundingClientRect().top + scrollY;
  const locked = () => performance.now() < lockUntil;

  /* ---------- Time strip (3.3) and NOW progress ---------- */
  const T0 = 2023;
  const T1 = 2027.75;
  const tx = (t) => ((t - T0) / (T1 - T0)) * 100;
  $$(".tbar[data-from]", dock).forEach((bar) => {
    const from = parseFloat(bar.dataset.from);
    const to = parseFloat(bar.dataset.to);
    bar.style.left = `${tx(from).toFixed(3)}%`;
    bar.style.width = `${(tx(to) - tx(from)).toFixed(3)}%`;
  });
  $$(".tyear[data-t]", dock).forEach((year) => { year.style.left = `${tx(parseFloat(year.dataset.t)).toFixed(3)}%`; });
  const today = $("[data-today]", dock);
  if (today) {
    const now = new Date();
    const y = now.getFullYear();
    const t = y + (now - new Date(y, 0, 1)) / (new Date(y + 1, 0, 1) - new Date(y, 0, 1));
    if (t < T0 || t > T1) today.classList.add("is-hidden");
    else today.style.left = `${tx(t).toFixed(3)}%`;
  }
  const progress = $("[data-now-progress]", dock);
  if (progress) {
    const from = Date.UTC(2026, 10, 1);
    const to = Date.UTC(2027, 0, 31);
    const f = clamp((Date.now() - from) / (to - from), 0.04, 1);
    progress.style.setProperty("--now-p", `${(f * 100).toFixed(1)}%`);
  }

  /* ---------- Chinese line ends (slate fact and quote) ----------
     Chinese running text may break between any two characters; what reads badly is a last line of one
     or two characters (调试。, 返回。). The end of each zh paragraph is bound in a nowrap span so the
     last line keeps at least three characters, starting at a natural phrase start where there is one
     (after punctuation or 的, before 和 / 与 / 在 …), otherwise five characters from the end. Only the
     line breaking changes; the text is the same. script-v6.js rewrites the text on a language switch,
     so this runs again then. */
  const TAIL_SEL = ".dp-text .fact, .dp-text blockquote";
  const HAN = /\p{Script=Han}/u;
  const BREAK_AFTER = /[，、；：。！？,;:\s·的]/;
  const STARTS = "和与及或并再把从让对为将用在";
  const LATIN = /[A-Za-z0-9]/;
  function tailStart(chars) {
    let han = 0;
    let fallback = -1;
    for (let s = chars.length - 1; s > 0; s -= 1) {
      if (HAN.test(chars[s])) han += 1;
      if (han > 10) break;
      if (han === 5 && fallback < 0) fallback = s;
      if (han < 3 || !HAN.test(chars[s])) continue;
      const prev = chars[s - 1];
      const cur = chars[s];
      if (BREAK_AFTER.test(prev) || (STARTS.includes(cur) && !(cur === "在" && "正现存所".includes(prev)))) return s;
    }
    let start = fallback;
    while (start > 0 && LATIN.test(chars[start]) && LATIN.test(chars[start - 1])) start -= 1;
    return start;
  }
  // Status bars: the org line "place · role" becomes segments, so a wrapped bar (tablet, phone) breaks
  // between whole segments; markBreaks() hides a separator that would end a line.
  function segmentOrgs() {
    let changed = false;
    $$(".dp-org [data-copy]:not(.dp-seg)", dock).forEach((element) => {
      if (element.childElementCount || !element.textContent) return;
      const parts = element.textContent.split(" · ");
      const nodes = [];
      parts.forEach((part, k) => {
        if (k) { const sep = document.createElement("span"); sep.className = "dp-sep"; sep.textContent = "\u00a0· "; nodes.push(sep); }
        const seg = document.createElement("span");
        seg.className = "dp-seg";
        seg.textContent = part;
        nodes.push(seg);
      });
      element.replaceChildren(...nodes);
      changed = true;
    });
    return changed;
  }
  function markBreaks() {
    $$(".dp-org .dp-sep", dock).forEach((sep) => sep.classList.remove("is-break"));
    if (pinned) return;
    $$(".dp-org .dp-sep", dock).forEach((sep) => {
      let next = sep.nextElementSibling;
      if (next && !next.matches(".dp-seg")) next = next.querySelector(".dp-seg") || next;
      const a = sep.getClientRects()[0];
      const b = next?.getClientRects()[0];
      const previous = sep.previousElementSibling;
      const p = previous?.getClientRects()[0];
      if (a && ((p && a.top >= p.bottom - 1) || (b && b.top >= a.bottom - 1))) sep.classList.add("is-break");
    });
  }

  function bindLineEnds() {
    let changed = segmentOrgs();
    if (H?.lang() !== "zh") return changed;
    $$(TAIL_SEL, dock).forEach((element) => {
      if (element.childElementCount || !element.firstChild || element.firstChild.nodeType !== 3) return;
      const chars = Array.from(element.textContent);
      const start = tailStart(chars);
      if (start <= 0) return;
      const tail = document.createElement("span");
      tail.className = "nw";
      tail.textContent = chars.slice(start).join("");
      element.replaceChildren(chars.slice(0, start).join(""), tail);
      changed = true;
    });
    return changed;
  }

  /* ---------- Layout ---------- */
  // The slate row has one height for all six stages: the larger of the CSS value and the tallest
  // slate, so no slate clips and the bar, media row and slate keep the same rectangles on every stage.
  function fitSlate() {
    panelsBox.style.removeProperty("--slate-h");
    delete dock.dataset.slateClip;
    if (!pinned) return;
    const ref = panels[Math.max(0, active)];
    const base = ref.querySelector(".dp-slate")?.getBoundingClientRect().height || 0;
    const panelHeight = ref.getBoundingClientRect().height;
    const barHeight = ref.querySelector(".dp-bar")?.getBoundingClientRect().height || 36;
    panelsBox.style.setProperty("--slate-h", "auto");
    let need = 0;
    for (const panel of panels) {
      const slate = panel.querySelector(".dp-slate");
      if (slate) need = Math.max(need, slate.getBoundingClientRect().height);
    }
    const cap = Math.floor((panelHeight - barHeight) * 0.6);
    const height = Math.min(Math.max(Math.ceil(base), Math.ceil(need)), cap);
    if (need > cap + 0.5) dock.dataset.slateClip = String(Math.ceil(need - cap));
    panelsBox.style.setProperty("--slate-h", `${height}px`);
  }

  // The hairline runs from the centre of node 1 to the centre of node 6.
  function placeRail() {
    if (!rail || !nav || !pinned) return;
    const first = rows[0]?.querySelector(".node");
    const last = rows[TOTAL - 1]?.querySelector(".node");
    if (!first || !last) return;
    const top = nav.getBoundingClientRect().top;
    const centre = (node) => { const box = node.getBoundingClientRect(); return box.top + box.height / 2 - top; };
    const a = centre(first);
    const b = centre(last);
    rail.style.setProperty("--rail-top", `${a.toFixed(1)}px`);
    rail.style.setProperty("--rail-h", `${Math.max(0, b - a).toFixed(1)}px`);
  }

  // The meter hint is dropped when the column is too narrow for it (it never shows cut off).
  const hint = $(".dock-meter em", dock);
  function fitHint() {
    if (!hint) return;
    hint.classList.remove("is-clipped");
    if (pinned && hint.scrollWidth > hint.clientWidth + 1) hint.classList.add("is-clipped");
  }

  function layout() {
    pinned = wide.matches;
    dock.classList.add("is-live");
    dock.classList.toggle("is-pinned", pinned);
    dock.classList.toggle("is-tabbed", !pinned);
    const perStep = pinned ? Math.max(300, innerHeight * 0.45) : 0;
    step = perStep;
    dock.style.height = pinned ? `${Math.round(innerHeight + perStep * (TOTAL - 1))}px` : "";
    if (active < 0) setActive(0, { silent: true });
    fitSlate();
    fitHint();
    placeRail();
    markBreaks();
    // Where a stage sits on screen once it is in place; the browser's own #stop-N scroll uses it
    // (scroll-margin-top), so a late fragment scroll does not move the page away from go().
    const stage = $(".dock-stage", dock);
    const snap = pinned && stage
      ? panelsBox.getBoundingClientRect().top - stage.getBoundingClientRect().top
      : HEADER_COMPACT + (nav ? nav.getBoundingClientRect().height : 0) + 10;
    dock.style.setProperty("--panel-snap", `${Math.round(snap)}px`);
    update();
  }

  /* ---------- Stage state ---------- */
  function preload(index) {
    const panel = panels[index];
    if (!panel) return;
    panel.querySelectorAll("img[loading='lazy']").forEach((img) => { img.loading = "eager"; });
    panel.querySelectorAll("video[poster]").forEach((video) => {
      if (!video.dataset.posterWarm) { video.dataset.posterWarm = "1"; const img = new Image(); img.src = video.poster; }
    });
  }

  function drawPlot() {
    if (drawn || !fig3) return;
    drawn = true;
    if (!fig3.classList.contains("will-draw")) return;
    requestAnimationFrame(() => requestAnimationFrame(() => fig3.classList.add("is-drawn")));
  }

  function setActive(index, { silent = false } = {}) {
    index = clamp(index, 0, TOTAL - 1);
    if (index === active) return;
    const previous = active;
    active = index;
    panels.forEach((panel, k) => {
      const on = k === index;
      panel.classList.toggle("is-active", on);
      panel.inert = !on;
      if (on) panel.removeAttribute("aria-hidden");
      else panel.setAttribute("aria-hidden", "true");
      panel.classList.remove("is-entering");
    });
    if (previous >= 0 && !instant()) {
      void panels[index].offsetWidth;
      panels[index].classList.add("is-entering");
    }
    rows.forEach((row, k) => {
      row.classList.toggle("is-on", k === index);
      row.classList.toggle("is-past", k < index);
      if (k === index) links[k].setAttribute("aria-current", "step");
      else links[k].removeAttribute("aria-current");
    });
    bars.forEach((bar) => {
      const k = Number(bar.dataset.stage);
      bar.classList.toggle("is-on", k === index);
      bar.classList.toggle("is-past", k < index);
    });
    rail?.style.setProperty("--rail-p", (index / (TOTAL - 1)).toFixed(4));
    counts.forEach((count) => { count.textContent = String(index + 1).padStart(2, "0"); });
    if (panels[index].querySelector("[data-fig3]")) drawPlot();
    preload(index);
    preload(index + 1);
    if (!pinned) { showChip(index); markBreaks(); }
    if (engaged && pinned) writeHash();
    if (!silent) H?.emit("stage", { index });
  }

  function writeHash() {
    if (H?.projectOpen()) return;
    const hash = `#stop-${active + 1}`;
    if (location.hash !== hash && (!location.hash || /^#(stop-\d|path)$/.test(location.hash))) {
      history.replaceState(history.state, "", `${location.pathname}${location.search}${hash}`);
    }
  }

  function clearHash() {
    if (/^#stop-\d$/.test(location.hash) && !H?.projectOpen()) {
      history.replaceState(history.state, "", `${location.pathname}${location.search}`);
    }
  }

  function setEngaged(value) {
    if (value === engaged) return;
    engaged = value;
    root.classList.toggle("dock-engaged", value);
    if (value) { document.getElementById("site-header")?.classList.remove("is-hidden"); if (pinned) writeHash(); }
    else clearHash();
  }

  function update() {
    ticking = false;
    if (H?.projectOpen()) return;
    const box = dock.getBoundingClientRect();
    if (pinned) {
      const f = step ? -box.top / step : 0;
      let index = clamp(Math.round(f), 0, TOTAL - 1);
      if (active >= 0 && Math.abs(f - active) < HYSTERESIS) index = active;
      if (locked()) index = lockTarget;
      setActive(index);
      setEngaged(box.top <= DOCK_TOP + 2 && box.bottom >= innerHeight - 2);
    } else {
      setEngaged(box.top < innerHeight * 0.5 && box.bottom > HEADER_COMPACT + 120);
    }
  }

  function requestUpdate() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  /* ---------- Navigation ---------- */
  function focusTitle(index) {
    const title = panels[index]?.querySelector("h3");
    if (!title) return;
    if (!title.hasAttribute("tabindex")) title.setAttribute("tabindex", "-1");
    title.focus({ preventScroll: true });
  }

  function showChip(index) {
    if (!list || pinned) return;
    const row = rows[index];
    if (!row) return;
    const delta = row.getBoundingClientRect().left - list.getBoundingClientRect().left;
    const target = list.scrollLeft + delta - 24;
    if (Math.abs(target - list.scrollLeft) > 2) list.scrollTo({ left: Math.max(0, target), behavior: instant() ? "instant" : "smooth" });
  }

  function go(index, { focus = false, smooth = true } = {}) {
    index = clamp(index, 0, TOTAL - 1);
    const behavior = smooth && !instant() ? "smooth" : "instant";
    if (pinned) {
      const top = Math.round(dockY() + step * index);
      lockTarget = index;
      lockUntil = performance.now() + (behavior === "smooth" ? 2200 : 120);
      setActive(index);
      if (Math.abs(scrollY - top) > 1) scrollTo({ top, behavior });
      else lockUntil = 0;
    } else {
      setActive(index);
      const railHeight = nav ? nav.getBoundingClientRect().height : 0;
      const panelTop = panelsBox.getBoundingClientRect().top;
      const wanted = HEADER_COMPACT + railHeight + 10;
      const title = panels[index]?.querySelector("h3");
      const titleBottom = title ? title.getBoundingClientRect().bottom : 0;
      if (panelTop < wanted - 2 || panelTop > innerHeight * 0.6 || (focus && titleBottom > innerHeight - 8)) {
        scrollTo({ top: Math.max(0, panelTop + scrollY - wanted), behavior });
      }
      if (focus && title) title.scrollIntoView({ block: "nearest", behavior });
    }
    if (focus) focusTitle(index);
  }

  // A project, the menu or the viewer may be open when a [data-dock-go] control outside the Path is used.
  function whenHomeVisible(run) {
    if (H?.menuOpen()) document.getElementById("menu-toggle")?.click();
    if (!H?.projectOpen()) { requestAnimationFrame(run); return; }
    const started = performance.now();
    const wait = () => {
      if (!H.projectOpen()) { requestAnimationFrame(() => requestAnimationFrame(run)); return; }
      if (performance.now() - started < 2000) setTimeout(wait, 40);
    };
    setTimeout(wait, 40);
  }

  const plainClick = (event) => event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

  // Contents rows and [data-dock-go] controls anywhere on the page.
  document.addEventListener("click", (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    const link = target.closest("[data-dock-link]");
    const goer = link ? null : target.closest("[data-dock-go]");
    const control = link || goer;
    if (!control) return;
    if (control.matches("a[href]") && !plainClick(event)) return;
    event.preventDefault();
    const index = Number(link ? link.dataset.dockLink : goer.dataset.dockGo);
    if (Number.isNaN(index)) return;
    const inside = dock.contains(control);
    if (inside && !H?.projectOpen()) go(index, { focus: true });
    else whenHomeVisible(() => go(index, { focus: true }));
  });

  // Arrow keys move between contents rows (and show that stage).
  nav?.addEventListener("keydown", (event) => {
    const link = event.target instanceof Element ? event.target.closest("[data-dock-link]") : null;
    if (!link || event.altKey || event.ctrlKey || event.metaKey) return;
    const k = links.indexOf(link);
    let next = -1;
    if (event.key === "ArrowDown" || event.key === "ArrowRight") next = Math.min(TOTAL - 1, k + 1);
    else if (event.key === "ArrowUp" || event.key === "ArrowLeft") next = Math.max(0, k - 1);
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = TOTAL - 1;
    if (next < 0) return;
    event.preventDefault();
    links[next].focus({ preventScroll: true });
    go(next);
  });

  // One key press = one stage while the pinned dock is engaged (3.7.2).
  addEventListener("keydown", (event) => {
    if (event.defaultPrevented || !pinned || event.metaKey || event.ctrlKey || event.altKey) return;
    if (H?.projectOpen() || H?.menuOpen() || H?.viewerOpen()) return;
    const box = dock.getBoundingClientRect();
    if (!(box.top <= DOCK_TOP + 2 && box.bottom >= innerHeight - 2)) return;
    const target = event.target instanceof Element ? event.target : null;
    const tag = target?.tagName.toLowerCase() || "";
    if (["input", "textarea", "select", "video", "audio"].includes(tag) || target?.isContentEditable) return;
    let dir = 0;
    if (event.key === "PageDown" || event.key === "ArrowDown") dir = 1;
    else if (event.key === "PageUp" || event.key === "ArrowUp") dir = -1;
    else if (event.key === " " || event.key === "Spacebar") {
      if (target?.closest("button, a[href], [role='button'], summary")) return;
      dir = event.shiftKey ? -1 : 1;
    }
    if (!dir) return;
    const from = locked() ? lockTarget : active;
    const next = from + dir;
    if (next < 0 || next > TOTAL - 1) return; // native scrolling leaves the Path
    event.preventDefault();
    go(next);
  });

  addEventListener("scrollend", () => { if (locked()) { lockUntil = 0; requestUpdate(); } });

  // Tabbed mode: swipe the stage left or right.
  let touch = null;
  panelsBox.addEventListener("touchstart", (event) => {
    if (pinned || event.touches.length !== 1) { touch = null; return; }
    touch = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  }, { passive: true });
  panelsBox.addEventListener("touchend", (event) => {
    if (!touch || pinned) return;
    const point = event.changedTouches[0];
    const dx = point.clientX - touch.x;
    const dy = point.clientY - touch.y;
    touch = null;
    if (Math.abs(dx) > 56 && Math.abs(dx) > 1.4 * Math.abs(dy)) go(active + (dx < 0 ? 1 : -1));
  }, { passive: true });

  // Stage 1: a still opens the full recording in the viewer at that moment.
  dock.addEventListener("click", (event) => {
    const still = event.target instanceof Element ? event.target.closest(".dp-still") : null;
    if (!still || !window.PortfolioMedia?.open) return;
    const holder = still.closest("[data-full-src]");
    const src = holder?.dataset.fullSrc;
    if (!src) return;
    const video = document.createElement("video");
    video.dataset.fullSrc = src;
    video.muted = true;
    video.preload = "none";
    const img = still.querySelector("img");
    if (img) video.poster = img.currentSrc || img.src;
    const title = still.closest(".dock-panel")?.querySelector("h3")?.textContent.trim() || "";
    const label = still.querySelector("span")?.textContent.trim() || "";
    video.setAttribute("aria-label", [title, label].filter(Boolean).join(" · "));
    window.PortfolioMedia.open(video);
    // A detached video has no metadata, so its currentTime cannot carry the moment; seek the
    // viewer's player once it knows the duration (after the viewer's own seek to the start).
    const time = parseFloat(still.dataset.stillTime) || 0;
    const player = document.getElementById("media-viewer-video");
    if (!player || time <= 0) return;
    const seek = () => {
      if (Number.isFinite(player.duration) && player.duration > 0) player.currentTime = Math.min(time, player.duration - 0.05);
    };
    if (player.readyState >= 1) seek();
    else player.addEventListener("loadedmetadata", seek, { once: true });
  });

  /* ---------- Header: the section in view ---------- */
  const navLinks = $$(".site-header [data-nav-section]");
  if (navLinks.length && "IntersectionObserver" in window) {
    const sections = navLinks.map((link) => document.getElementById(link.dataset.navSection)).filter(Boolean);
    const visible = new Set();
    const mark = () => {
      const current = sections.find((section) => visible.has(section))?.id || "";
      navLinks.forEach((link) => {
        const on = link.dataset.navSection === current;
        link.classList.toggle("is-current", on);
        if (on) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    };
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) visible.add(entry.target); else visible.delete(entry.target); });
      mark();
    }, { rootMargin: "-42% 0px -52% 0px" });
    sections.forEach((section) => spy.observe(section));
  }

  /* ---------- Start ---------- */
  if (fig3 && !instant()) fig3.classList.add("will-draw");
  const relayout = () => { requestAnimationFrame(layout); };
  addEventListener("scroll", requestUpdate, { passive: true });
  addEventListener("resize", relayout);
  if (wide.addEventListener) wide.addEventListener("change", relayout);
  H?.onLanguage(() => { bindLineEnds(); relayout(); document.fonts?.ready.then(layout); });
  new MutationObserver(() => { if (!H?.projectOpen()) requestUpdate(); })
    .observe(document.body, { attributes: true, attributeFilter: ["class"] });
  // If the copy is re-applied without a language change, bind the line ends again.
  let rebinding = false;
  new MutationObserver(() => {
    if (rebinding) return;
    rebinding = true;
    requestAnimationFrame(() => { rebinding = false; if (bindLineEnds()) layout(); });
  }).observe(panelsBox, { childList: true, subtree: true });

  bindLineEnds();
  layout();

  const hashStage = () => {
    const match = /^#stop-([1-9])$/.exec(location.hash);
    return match ? Number(match[1]) - 1 : -1;
  };
  const initial = hashStage();
  const ready = document.fonts?.ready || Promise.resolve();
  // #stop-N on load: go after the fonts are in, and once more after "load" (the browser's own
  // fragment scroll can run late), unless the reader has started to scroll by then.
  let readerMoved = false;
  const moved = () => { readerMoved = true; };
  if (initial >= 0 && initial < TOTAL) {
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach((type) => addEventListener(type, moved, { once: true, passive: true }));
  }
  const jumpToInitial = () => { if (initial >= 0 && initial < TOTAL && !readerMoved) go(initial, { smooth: false }); };
  ready.then(() => {
    layout();
    jumpToInitial();
  });
  if (document.readyState !== "complete") {
    addEventListener("load", () => { ready.then(() => requestAnimationFrame(jumpToInitial)); }, { once: true });
  }
  addEventListener("hashchange", () => {
    const index = hashStage();
    if (index >= 0 && index < TOTAL && !H?.projectOpen()) go(index, { smooth: false });
  });
  addEventListener("load", () => { fitSlate(); placeRail(); });

  window.Home16Dock = { go, get active() { return active; }, get pinned() { return pinned; }, layout };
})();
