(() => {
  "use strict";
  // One controller for every homepage clip, so at most one decodes at a time.
  // A clip opts in with <video data-autoplay="hero|path|project|contact" data-src=… poster=… muted loop playsinline preload="none">.
  // Among eligible clips the one most in view plays; the rest pause.
  // Eligible: autoplay allowed (no reduced motion, no Save-Data), tab visible, no project,
  // menu or media viewer open, not paused by the visitor, enough of it on screen, and for
  // "path" clips, inside the active .dock-panel.
  const H = window.Home16;
  if (!H) return;

  const MIN_RATIO = { hero: 0.3, path: 0.55, project: 0.55, contact: 0.55 };
  const ratios = new WeakMap();
  const clips = () => [...document.querySelectorAll("video[data-autoplay]")];
  const host = (video) => video.closest(".frame, .dp-pane, .hero-media-frame, [data-clip-host]") || video.parentElement;
  const inControl = (video) => Boolean(video.closest("button, a, [role='button']"));
  const liveFigure = (video) => video.closest(".feature")?.querySelector("[data-live-figure]");
  const visibilityRatio = (video) => {
    const observed = Math.max(ratios.get(video) || 0, ratios.get(liveFigure(video)) || 0);
    if (observed || !video.closest(".a3u-retarget-clips")) return observed;
    const box = video.getBoundingClientRect();
    if (!box.width || !box.height) return 0;
    const visibleHeight = Math.max(0, Math.min(innerHeight, box.bottom) - Math.max(0, box.top));
    return visibleHeight / box.height;
  };

  function eligible(video) {
    const overlayPreview = video.closest(".a3u-retarget-clips");
    if (!H.autoplayAllowed || document.hidden || (H.projectOpen() && !overlayPreview) || H.menuOpen() || H.viewerOpen()) return false;
    if (video.dataset.userPaused === "true") return false;
    const kind = video.dataset.autoplay;
    if (kind === "path") {
      const panel = video.closest(".dock-panel");
      if (panel && !panel.classList.contains("is-active")) return false;
    }
    return visibilityRatio(video) >= (MIN_RATIO[kind] ?? 0.55);
  }

  function hydrate(video) {
    if (window.PortfolioMedia?.hydrate) window.PortfolioMedia.hydrate(video);
    else if (video.dataset.src && !video.getAttribute("src")) video.src = video.dataset.src;
  }

  function refresh() {
    const all = clips();
    let best = null;
    let bestRatio = 0;
    for (const video of all) {
      if (!eligible(video)) continue;
      const ratio = visibilityRatio(video);
      if (ratio > bestRatio) { best = video; bestRatio = ratio; }
    }
    for (const video of all) {
      // A clip the visitor started by hand (reduced motion) keeps playing until it leaves the screen.
      if (video === best || video.dataset.userPlay === "true") continue;
      if (!video.paused) video.pause();
    }
    if (best && best.paused) {
      hydrate(best);
      best.muted = true;
      const playing = best.play();
      if (playing?.catch) playing.catch(() => {});
    }
  }

  const observer = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
        for (const entry of entries) {
          ratios.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
          if (!entry.isIntersecting) delete entry.target.dataset.userPlay;
        }
        refresh();
      }, { threshold: [0, .1, .2, .3, .4, .5, .55, .6, .7, .8, .9, 1] })
    : null;

  function addToggle(video) {
    const parent = host(video);
    if (!parent || parent.querySelector(":scope > .clip-toggle")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "clip-toggle";
    const label = () => {
      const playing = !video.paused && !video.ended;
      button.textContent = playing ? "Ⅱ" : "▶";
      button.setAttribute("aria-label", H.lang() === "zh" ? (playing ? "暂停视频" : "播放视频") : (playing ? "Pause video" : "Play video"));
    };
    button.addEventListener("click", () => {
      if (!video.paused) { video.pause(); delete video.dataset.userPlay; return; }
      hydrate(video);
      video.dataset.userPlay = "true";
      video.play().catch(() => {});
    });
    ["play", "pause", "ended"].forEach((name) => video.addEventListener(name, label));
    H.onLanguage(label);
    label();
    parent.append(button);
  }

  function bind(video) {
    if (video.dataset.mediaBound) return;
    video.dataset.mediaBound = "true";
    video.muted = true;
    video.playsInline = true;
    video.removeAttribute("autoplay");
    const frame = host(video);
    video.addEventListener("playing", () => { video.classList.add("is-playing"); frame?.classList.add("is-playing"); });
    video.addEventListener("pause", () => { video.classList.remove("is-playing"); frame?.classList.remove("is-playing"); });
    if (frame?.querySelector(".scrub")) {
      video.addEventListener("timeupdate", () => {
        if (video.duration > 0) frame.style.setProperty("--p", (video.currentTime / video.duration).toFixed(4));
      });
    }
    if (!H.autoplayAllowed && !inControl(video) && video.id !== "hero-video") addToggle(video);
    observer?.observe(video);
    const figure = liveFigure(video);
    if (figure) observer?.observe(figure);
  }

  function scan() { clips().forEach(bind); refresh(); }

  // The hero's own play button (script-v6.js bindVideoControl): a manual pause sticks
  // until the visitor presses play again; scrolling away and back restarts it otherwise.
  const heroPlay = document.getElementById("hero-play");
  const heroVideo = document.getElementById("hero-video");
  heroPlay?.addEventListener("click", () => {
    if (!heroVideo) return;
    if (heroVideo.paused) {
      delete heroVideo.dataset.userPaused;
      heroVideo.dataset.userPlay = "true";
    } else {
      heroVideo.dataset.userPaused = "true";
      delete heroVideo.dataset.userPlay;
    }
  }, true);

  document.addEventListener("visibilitychange", refresh);
  document.addEventListener("portfolio:media-open", () => clips().forEach((video) => video.pause()));
  document.addEventListener("portfolio:media-close", () => setTimeout(refresh, 0));
  new MutationObserver(refresh).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  H.setMediaController(refresh);
  H.on("stage", refresh);

  // Loaded at the end of <body>, so the clips are already parsed; scan again once the DOM is complete.
  scan();
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", scan, { once: true });
  window.Home16.scanMedia = scan;
})();
