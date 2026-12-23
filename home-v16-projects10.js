(() => {
  "use strict";
  const H = window.Home16;
  if (!H) return;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>\"]/g, (c) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'\"':"&quot;"}[c]));
  const text = (key) => H.t(key, "");
  const value = (key) => H.read(H.content() || {}, key);
  const node = (tag, key, cls = "") => `<${tag}${cls ? ` class="${cls}"` : ""} data-copy="${key}">${esc(text(key))}</${tag}>`;
  const staticText = (key) => esc(text(key));
  function specStrip(prefix) {
    return `<div class="p10-spec-strip" data-p10-specs="${prefix}">${[0,1,2,3,4,5].map((i) => `<div class="p10-spec"><strong data-copy="${prefix}.specs.${i}.value">${staticText(`${prefix}.specs.${i}.value`)}</strong><span data-copy="${prefix}.specs.${i}.label">${staticText(`${prefix}.specs.${i}.label`)}</span></div>`).join("")}${prefix === "rp0" ? `<small data-copy="rp0.specsSource">${staticText("rp0.specsSource")}</small>` : ""}</div>`;
  }

  function renderRp0() { // chapters come from home-v16-r14.js
    const page = $("#project-rp0");
    if (!page) return;
    $(".p10-spec-strip", page)?.remove();
    $(".project-lead", page)?.insertAdjacentHTML("afterend", specStrip("rp0"));
  }

  function egoSection(prefix, key) { return `<section class="chapter p10-section oe-chapter" id="${key}">${prefix}</section>`; }
  function renderEgo() {
    const page=$("#project-egocentric"); if(!page)return;
    $(".p10-spec-strip", page)?.remove(); page.querySelectorAll(".oe-chapter, .oe-status").forEach((el)=>el.remove());
    $(".project-lead", page)?.insertAdjacentHTML("afterend", specStrip("ego"));
    const roles=[0,1,2,3].map((i)=>{const role=value(`ego.week.roles.${i}`);return `<article class="p10-role"><b>${esc(role.name)}</b><p>${esc(role.copy)}</p></article>`;}).join("");
    const days=[0,1,2,3,4].map((i)=>`<button type="button" data-week-day="${i}" aria-pressed="${i===0}">D${i+1}</button>`).join("");
    const targets=[0,1,2,3,4,5].map((i)=>{const target=value(`ego.week.targets.${i}`);return `<li><span>${esc(target.metric)}</span><b>${esc(target.value)}</b><i><em></em></i></li>`;}).join("");
    const weekDay=(i)=>{const d=value(`ego.week.days.${i}`);return `<h3 data-week-title>${esc(d.title)}</h3><p data-week-work>${esc(d.work)}</p><div class="p10-deliver"><b>DELIVER</b><span data-week-deliver>${esc(d.deliver)}</span></div>`;};
    const html=`
      ${egoSection(`<header class="chapter-heading"><div><p class="micro">A / ${staticText("r14.rig.micro")}</p><h2 data-copy="r14.rig.title">${staticText("r14.rig.title")}</h2></div><p>${staticText("r14.rig.intro")}</p></header><div data-detail></div>`,"ego-rig")}
      ${egoSection(`<header class="chapter-heading"><div><p class="micro">B / TIME</p><h2>${staticText("r14.moment.title")}</h2></div><p>${staticText("r14.moment.intro")}</p></header><div data-detail></div>`,"ego-time")}
      ${egoSection(`<header class="chapter-heading"><div><p class="micro">C / WEEK-1 PLAN</p><h2 data-copy="ego.week.title">${staticText("ego.week.title")}</h2></div><p data-copy="ego.week.intro">${staticText("ego.week.intro")}</p></header><div class="p10-week-scope"><article><b>E1</b><p data-copy="ego.week.scope.e1">${staticText("ego.week.scope.e1")}</p></article><article><b>E2</b><p data-copy="ego.week.scope.e2">${staticText("ego.week.scope.e2")}</p></article></div><div class="p10-roles">${roles}</div><p class="p10-plan-for" data-copy="ego.week.planFor">${staticText("ego.week.planFor")}</p><div class="p10-week"><div class="p10-day-tabs">${days}</div><div class="p10-day-progress"><i></i></div><div class="p10-day-content">${weekDay(0)}</div></div><p class="p10-audit" data-copy="ego.week.audit">${staticText("ego.week.audit")}</p><div class="p10-targets"><h3 data-copy="ego.week.targetsTitle">${staticText("ego.week.targetsTitle")}</h3><ul>${targets}</ul><p data-copy="ego.week.targetsNote">${staticText("ego.week.targetsNote")}</p></div>`,"ego-week")}
      ${egoSection(`<header class="chapter-heading"><div><p class="micro">D / POWER + RECORDING</p><h2 data-copy="ego.power.title">${staticText("ego.power.title")}</h2></div></header><div class="oe-grid">${[0,1,2,3].map((i)=>`<article><span>0${i+1}</span><h3 data-copy="ego.power.items.${i}.title">${staticText(`ego.power.items.${i}.title`)}</h3><p data-copy="ego.power.items.${i}.copy">${staticText(`ego.power.items.${i}.copy`)}</p></article>`).join("")}</div>`,"ego-power")}
      `;
    $(".next-project",page)?.insertAdjacentHTML("beforebegin",html);
    bindEgo(page);
  }

  function bindEgo(page) {
    let day=0; const setDay=(i)=>{day=Math.max(0,Math.min(4,i));$$("[data-week-day]",page).forEach((b)=>{b.setAttribute("aria-pressed",String(Number(b.dataset.weekDay)===day));b.classList.toggle("is-active",Number(b.dataset.weekDay)===day);});const d=value(`ego.week.days.${day}`);$("[data-week-title]",page).textContent=d.title;$("[data-week-work]",page).textContent=d.work;$("[data-week-deliver]",page).textContent=d.deliver;$(".p10-day-progress i",page).style.width=`${(day+1)*20}%`;};
    $$("[data-week-day]",page).forEach((b,i)=>{b.addEventListener("click",()=>setDay(i));b.addEventListener("keydown",(e)=>{if(e.key==="ArrowRight"){e.preventDefault();setDay((i+1)%5);$$("[data-week-day]",page)[(i+1)%5].focus();}if(e.key==="ArrowLeft"){e.preventDefault();setDay((i+4)%5);$$("[data-week-day]",page)[(i+4)%5].focus();}})});setDay(0);
  }

  // Split localized text in place, including any existing zero-width spaces.
  function wrapHeadings() {
    const breaks = {
      "ego.week.title": "上半身联调",
      "r14.rig.title": "接入一台主机"
    };
    for (const [key, suffix] of Object.entries(breaks)) {
      const title = $(`.p10-section h2[data-copy="${key}"], .p10-section h2 [data-copy="${key}"]`);
      const copy = title?.textContent;
      if (!copy?.endsWith(suffix)) continue;
      title.replaceChildren(...[copy.slice(0, -suffix.length), copy.slice(-suffix.length)].map(part => {
        const line = document.createElement("span");
        line.className = "nobr";
        line.textContent = part;
        return line;
      }));
    }
  }

  function renderAll() {
    renderRp0();
    renderEgo();
    if (H.lang() === "zh") wrapHeadings();
    H.localizeAria();
  }
  renderAll();
  H.onLanguage(renderAll);
})();
