(() => {
  "use strict";
  // Shared helpers for the homepage scripts (home-v16-media.js, home-v16-dock.js,
  // home-figures.js). Loaded after script-v6.js, which owns routing, language and copy.
  const root = document.documentElement;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = navigator.connection?.saveData === true;
  if (reduceMotion || saveData) root.classList.add("reduce-media");

  const read = (object, path) => path.split(".").reduce((value, key) => (value == null ? undefined : value[key]), object);
  const lang = () => (root.dataset.language === "zh" ? "zh" : "en");
  const content = () => window.PORTFOLIO_V6?.[lang()];
  const t = (key, fallback = "") => {
    const value = read(content() || {}, key);
    return typeof value === "string" ? value : fallback;
  };

  // aria-label from the copy object: <el data-copy-aria="home.path.navLabel">
  function localizeAria(scope = document) {
    const copy = content();
    if (!copy) return;
    scope.querySelectorAll("[data-copy-aria]").forEach((element) => {
      const value = read(copy, element.dataset.copyAria);
      if (typeof value === "string" && value) element.setAttribute("aria-label", value);
    });
  }

  const languageCallbacks = new Set();
  new MutationObserver(() => {
    localizeAria();
    languageCallbacks.forEach((callback) => {
      try { callback(lang()); } catch (error) { console.error(error); }
    });
  }).observe(root, { attributes: true, attributeFilter: ["data-language"] });

  const bus = new EventTarget();
  let mediaRefresh = () => {};

  window.Home16 = {
    reduceMotion,
    saveData,
    autoplayAllowed: !(reduceMotion || saveData),
    read,
    lang,
    content,
    t,
    localizeAria,
    onLanguage(callback) { languageCallbacks.add(callback); return () => languageCallbacks.delete(callback); },
    projectOpen: () => document.body.classList.contains("project-open"),
    menuOpen: () => document.body.classList.contains("menu-open"),
    viewerOpen: () => Boolean(window.PortfolioMedia?.isOpen),
    on(name, callback) { bus.addEventListener(name, (event) => callback(event.detail)); },
    emit(name, detail) { bus.dispatchEvent(new CustomEvent(name, { detail })); },
    setMediaController(refresh) { mediaRefresh = refresh; },
    refreshMedia() { mediaRefresh(); },
  };

  // Keep the fixed paper header legible while a dark homepage band sits beneath it.
  // The Path stage remains the compact header's neutral transition area.
  const darkSections = new Set();
  const darkBandObserver = "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) darkSections.add(entry.target);
        else darkSections.delete(entry.target);
      });
      root.classList.toggle("band-dark", darkSections.size > 0);
    }, { rootMargin: "-72px 0px -70% 0px", threshold: 0 })
    : null;
  document.querySelectorAll(".h16-contact").forEach((section) => darkBandObserver?.observe(section));

  localizeAria();
})();
