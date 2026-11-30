(() => {
  "use strict";

  const D = window.GAME_DB;
  const G = window.YourLife;
  const { copy: T, rules: R, calendar: C, economy: E } = D;
  const { fill, won, number, findId } = G;
  const app = document.querySelector("#app");
  const header = document.querySelector("#site-header");
  const footer = document.querySelector("#site-footer");
  const popup = document.querySelector("#popup");
  const toastBox = document.querySelector("#toast");
  const e = (value = "") => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const txt = (value, params) => e(fill(value, params));
  const n = value => number.format(value);
  const rates = new Intl.NumberFormat(D.meta.locale, { maximumFractionDigits: 3 });
  const signed = new Intl.NumberFormat(D.meta.locale, { maximumFractionDigits: 2, signDisplay: "exceptZero" });
  const pct = value => fill(T.common.pct, { value: rates.format(value) });
  const entries = Object.entries;

  const paths = {
    logo: '<path d="M12 20c-1.6-2.9-3.1-4.1-6.8-4.1H3.5V5.5H6c2.9 0 4.8 1 6 3 1.2-2 3.1-3 6-3h2.5v10.4h-1.7c-3.7 0-5.2 1.2-6.8 4.1Z"/><path d="M12 8.5V17m3-3.5v-3m-1.5 1.5h3"/>',
    person: '<circle cx="12" cy="8" r="3.4"/><path d="M5 20v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2"/>',
    pin: '<path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18m-13 5h2m4 0h2"/>',
    settings: '<path d="M4 7h16M4 17h16"/><circle cx="9" cy="7" r="2.5" fill="currentColor" stroke="none"/><circle cx="15" cy="17" r="2.5" fill="currentColor" stroke="none"/>',
    book: '<path d="M12 7a5 5 0 0 0-5-3H3v15h4a5 5 0 0 1 5 2 5 5 0 0 1 5-2h4V4h-4a5 5 0 0 0-5 3Zm0 0v14"/>',
    sparkles: '<path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2Zm6 10 1.2 3.8L23 17l-3.8 1.2L18 22l-1.2-3.8L13 17l3.8-1.2L18 12ZM4 13v6m-3-3h6"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.6 8.4-2.1 5.1-5.1 2.1 2.1-5.1 5.1-2.1Z"/>',
    briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V4h8v3m-13 6h18m-9-1v3"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M19 5l-1.5 1.5m-11 11L5 19"/>',
    heart: '<path d="M20.7 5.7a4.7 4.7 0 0 0-6.7 0L12 7.6l-2-1.9a4.7 4.7 0 0 0-6.7 6.7l8.7 8.1 8.7-8.1a4.7 4.7 0 0 0 0-6.7Z"/>',
    home: '<path d="m3 11 9-8 9 8m-2-2v11H5V9m4 11v-6h6v6"/>',
    music: '<path d="M9 17V5l11-2v12M9 8l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2"/><ellipse cx="17" cy="16" rx="3" ry="2"/>',
    palette: '<path d="M12 3a9 9 0 1 0 0 18h1.5a2.1 2.1 0 0 0 1.7-3.3 1.8 1.8 0 0 1 1.5-2.8H19a2 2 0 0 0 2-2A9 9 0 0 0 12 3Z"/><path d="M7.5 11h.01m2.5-4h.01m4.5 0h.01m3 3h.01" stroke-width="2.8"/>',
    activity: '<path d="M2 12h4l3-8 5 16 3-8h5"/>',
    message: '<path d="M21 11.5A8.5 8.5 0 0 1 12.5 20H4l1.4-3.5A8.5 8.5 0 1 1 21 11.5ZM8 11h8m-8 4h5"/>',
    ruler: '<path d="m3 16 13-13 5 5L8 21l-5-5Zm4-4 2.5 2.5m1-6 2.5 2.5m1-6 2.5 2.5"/>',
    brain: '<path d="M12 19V6a3 3 0 0 0-5.5-1.7A4 4 0 0 0 4 10a4 4 0 0 0 .8 6A3.6 3.6 0 0 0 12 19Zm0 0V6a3 3 0 0 1 5.5-1.7A4 4 0 0 1 20 10a4 4 0 0 1-.8 6A3.6 3.6 0 0 1 12 19ZM5 9l3 2m11-2-3 2m-9 6 2-2m8 2-2-2"/>',
    dice: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8 8h.01m8 0h.01m-4 4h.01m-4 4h.01m8 0h.01" stroke-width="2.8"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.9M16 3.2a4 4 0 0 1 0 7.6"/><circle cx="9" cy="7" r="4"/>',
    wallet: '<path d="M20 8V5H6a3 3 0 0 0 0 6h15v9H6a3 3 0 0 1-3-3V8m18 5h-5a2 2 0 0 0 0 4h5"/>',
    history: '<path d="M3 12a9 9 0 1 1 2.5 6.2M3 6v6h6m3-5v5l3 2"/>',
    landmark: '<path d="m2 8 10-5 10 5v2H2V8Zm3 5v5m5-5v5m4-5v5m5-5v5M2 21h20"/>',
    bolt: '<path d="m13.5 2-9 12H11l-.5 8 9-12H13l.5-8Z"/>',
    battery: '<rect x="3" y="6" width="16" height="12" rx="2"/><path d="M22 10v4M7 10v4m4-4v4m4-4v4"/>',
    moon: '<path d="M20.8 14.1A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14.1Z"/>',
    coffee: '<path d="M4 9h13v5a6 6 0 0 1-6 6h-1a6 6 0 0 1-6-6V9Zm13 1h2a2 2 0 1 1 0 4h-2M3 23h16M8 3v3m5-3v3"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v8h14v-8m-7-4v12m0-12H8.5a2.5 2.5 0 1 1 0-5c2 0 3.5 5 3.5 5Zm0 0h3.5a2.5 2.5 0 1 0 0-5C13.5 3 12 8 12 8Z"/>',
    car: '<path d="m5 9 2-4h10l2 4m1 7v3h-3m-10 0H4v-3m-1-5 2-2h14l2 2v5H3v-5Zm4 2h1m8 0h1"/>',
    chart: '<path d="M3 4v16h18M6 15l5-5 4 2 5-6m-4 0h4v4"/>',
    arrow: '<path d="M4 12h16m-6-6 6 6-6 6"/>',
    left: '<path d="m14 6-6 6 6 6"/>',
    right: '<path d="m10 6 6 6-6 6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    lock: '<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2"/>',
    play: '<path d="M8 5v14l11-7L8 5Z" fill="currentColor" stroke-linejoin="round"/>',
    pause: '<path d="M9 5v14m6-14v14" stroke-width="3"/>',
    step: '<path d="M6 5v14l10-7L6 5Zm13 0v14"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6m0-10h.01"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4m-4 6h4m10-6h4m-4 6h4"/>'
  };

  function icon(name, size = 20) {
    return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round">${paths[name] ?? paths.sparkles}</svg>`;
  }

  const navIcons = { life: "compass", relationships: "users", finances: "wallet", journal: "history", society: "landmark" };
  const ageTag = (born, date) => {
    const age = G.ages(born, date);
    const primary = fill(T.common.age, { age: age.year });
    const alternate = fill(T.common.fullAge, { age: age.full });
    return `<span class="age-tag" tabindex="0" aria-label="${e(primary + " · " + alternate)}">${e(primary)}<span class="age-tooltip" aria-hidden="true">${e(alternate)}</span></span>`;
  };
  const photo = id => `--photo:url('${window.GAME_IMAGES?.[id] ?? D.meta.art[id]}')`;
  const tone = (iconName, color = "green", size) => `<span class="tone-icon tone-${color}">${icon(iconName, size)}</span>`;
  const labelIcon = (text, iconName) => `${icon(iconName, 17)}<span>${e(text)}</span>`;
  const bar = (value, color, label = "") => `<span class="meter tone-${color}" role="meter" aria-label="${e(label)}" aria-valuenow="${Math.round(value)}" aria-valuemin="0" aria-valuemax="${R.statMax}"><span style="--value:${value / R.statMax * 100}%"></span></span>`;
  const option = (value, label, selected) => `<option value="${e(value)}"${String(value) === String(selected) ? " selected" : ""}>${e(label)}</option>`;
  const textPair = (label, value, variant = "") => `<div class="text-pair ${variant}"><span>${e(label)}</span><strong>${e(value)}</strong></div>`;
  const heading = (title, description, iconName, color = "green") => `<div class="section-heading">${tone(iconName, color)}<div><h2>${e(title)}</h2>${description ? `<p>${e(description)}</p>` : ""}</div></div>`;
  const lockNote = message => message ? `<span class="lock-note">${icon("lock", 13)}${e(message)}</span>` : "";
  const moneyClass = value => value < 0 ? "negative" : value > 0 ? "positive" : "";

  function button(label, action, { value = "", extra = "", glyph, end, variant = "secondary", locked = "", attrs = "" } = {}) {
    return `<button type="button" class="button ${variant}" data-action="${e(action)}" data-value="${e(value)}" data-extra="${e(extra)}"
      ${locked ? `disabled title="${e(locked)}"` : ""} ${attrs}>${glyph ? icon(glyph, 17) : ""}<span>${e(label)}</span>${end ? icon(end, 17) : ""}</button>`;
  }

  let canStore = true;
  function readSave() {
    try {
      return G.restore(localStorage.getItem(D.meta.saveKey));
    } catch {
      canStore = false;
      return null;
    }
  }
  let game = readSave();
  let view = "life";
  let group = "all";
  let logFilter = "all";
  let logPage = 0;
  let panel = null;
  let previousFocus = null;
  let toastTimer = 0;

  function newDraft() {
    return {
      genes: G.rollGenes(), mbti: G.rollMbti(), family: G.rollFamily(),
      region: T.profile.defaultRegion, district: T.profile.defaultDistrict
    };
  }

  let draft = newDraft();

  function persist() {
    try {
      if (game) localStorage.setItem(D.meta.saveKey, JSON.stringify(game));
      else localStorage.removeItem(D.meta.saveKey);
      canStore = true;
    } catch {
      canStore = false;
    }
  }

  function tell(message) {
    clearTimeout(toastTimer);
    const panelFeedback = popup.open ? popup.querySelector(".popup-feedback") : null;
    if (panelFeedback) {
      toastBox.classList.remove("shown");
      panelFeedback.textContent = message;
      toastTimer = setTimeout(() => { panelFeedback.textContent = ""; }, D.clock.toastMs);
      return;
    }
    toastBox.textContent = message;
    toastBox.classList.add("shown");
    toastTimer = setTimeout(() => toastBox.classList.remove("shown"), D.clock.toastMs);
  }

  function renderHeader() {
    header.innerHTML = `<div class="header-inner container">
      <button class="wordmark" type="button" data-action="navigate" data-value="life" aria-label="${e(D.meta.title)}">
        <span class="brand-icon">${icon("logo", 23)}</span><span>${e(D.meta.title)}</span>
      </button>
      ${game ? `<nav class="top-nav" aria-label="${e(T.common.menu)}">${entries(T.navigation).map(([id, label]) =>
        `<button type="button" data-action="navigate" data-value="${id}" ${id === view ? 'aria-current="page"' : ""}>${labelIcon(label, navIcons[id])}</button>`
      ).join("")}</nav>` : ""}
      <div class="header-tools">
        <span class="basis-pill">${icon("pin", 14)}<span>${e(D.meta.country)} <span class="middot">·</span> ${D.meta.basisYear}</span></span>
        ${game ? `<span class="saved-state ${canStore ? "" : "warn"}" title="${e(canStore ? T.common.saved : T.common.unsaved)}"><i></i><span>${e(T.common.save)}</span></span>` : ""}
        <button type="button" class="icon-button ghost" data-action="open" data-value="settings" aria-label="${e(T.common.settings)}" title="${e(T.common.settings)}">${icon("settings", 20)}</button>
      </div>
    </div>`;
  }

  function renderFooter() {
    footer.innerHTML = `<span class="footer-brand">${icon("logo", 16)} ${e(D.meta.title)}</span>
      <div class="footer-end">
        ${game ? `<span class="shortcut-row"><kbd>${e(T.life.space)}</kbd>${e(T.life.keySpace)} <kbd>${e(T.life.escape)}</kbd>${e(T.life.keyEscape)}</span>` :
        `<span>${e(T.settings.saveInfo)}</span>`}
      </div>`;
  }

  function regionOptions(selected) {
    return Object.keys(D.regions).sort((a, b) => a.localeCompare(b, D.meta.locale)).map(region => option(region, region, selected)).join("");
  }

  function districtOptions(place, date) {
    return G.districts(place.region, date).map(district => option(district, district, place.district)).join("");
  }

  function genesCard() {
    const inherited = findId(R.families, draft.family);
    return `<div class="side-heading">${heading(T.profile.genes, T.profile.genesIntro, "brain", "blue")}
      ${button(T.profile.reroll, "roll-genes", { glyph: "dice", variant: "small secondary", attrs: `aria-label="${e(T.profile.rerollGenes)}"` })}</div>
      <div class="gene-grid">${entries(D.genes).map(([id, gene]) => `<div class="gene">
        <div class="gene-head">${icon(gene.icon, 16)}<span>${e(gene.label)}</span><strong>${n(draft.genes[id])}</strong></div>
        ${bar(draft.genes[id], gene.color, gene.label)}
      </div>`).join("")}</div>
      <div class="genetics-foot"><span>${e(T.profile.family)}</span><strong>${e(inherited.label)}</strong></div>`;
  }

  function traitLists(row) {
    return `<div class="trait-lists">
      <div><h3>${e(T.profile.strengths)}</h3><ul>${row.strengths.map(text => `<li>${e(text)}</li>`).join("")}</ul></div>
      <div><h3>${e(T.profile.weaknesses)}</h3><ul>${row.weaknesses.map(text => `<li>${e(text)}</li>`).join("")}</ul></div>
    </div>`;
  }

  function personalityCard() {
    const trait = D.mbti[draft.mbti];
    return `<div class="side-heading">${heading(T.profile.personality, T.profile.personalityIntro, "sparkles", "purple")}
      ${button(T.profile.reroll, "roll-mbti", { glyph: "dice", variant: "small secondary", attrs: `aria-label="${e(T.profile.rerollMbti)}"` })}</div>
      <div class="type-sample"><strong>${e(draft.mbti)}</strong><span>${e(trait.label)}</span></div>${traitLists(trait)}`;
  }

  function profileScreen() {
    const p = T.profile;
    const birth = { year: G.birthYear, month: p.defaultMonth, day: p.defaultDay };
    return `<section class="hero profile-hero" aria-labelledby="profile-title" style="${photo("spring")}">
      <div class="hero-image" role="img" aria-label="${e(p.imageAlt)}"></div>
      <div class="hero-copy">
        <span class="hero-chip"><i></i>${e(p.kicker)}</span>
        <h1 id="profile-title">${e(p.title).replaceAll("\n", "<br>")}</h1>
        <p>${e(p.intro)}</p>
      </div>
      <div class="hero-date">${icon("calendar", 23)}
        <div><small>${e(p.firstDay)}</small><strong>${txt(T.common.numericDate, { year: G.start.year, month: String(G.start.month).padStart(2, "0") })}</strong></div>
      </div>
    </section>
    <div class="profile-grid">
      <section class="glass identity-card">
        ${heading(p.heading, p.introForm, "person")}
        <form id="profile-form">
        <div class="form-row form-pair">
            <label class="field"><span>${e(p.name)}</span><input id="char-name" name="character" type="text" maxlength="${R.nameMax}" placeholder="${e(p.namePlaceholder)}" autocomplete="off" required></label>
            <label class="field"><span>${e(p.sex)}</span><select name="gender">${entries(p.gender).map(([id, value]) => option(id, value, p.defaultGender)).join("")}</select></label>
          </div>
          <fieldset class="form-row"><legend><span class="legend-row">${e(p.birth)} <span id="profile-age">${ageTag(birth, G.start)}</span></span></legend>
            <div class="form-date">
              <input type="text" value="${txt(T.common.year, { year: G.birthYear })}" readonly aria-label="${e(p.birthYear)}">
              <select name="month" aria-label="${e(p.month)}">${G.dateRange(1, C.months).map(value => option(value, value + p.month, birth.month)).join("")}</select>
              <select name="day" aria-label="${e(p.day)}">${G.dateRange(1, G.daysIn(G.birthYear, birth.month)).map(value => option(value, value + p.day, birth.day)).join("")}</select>
            </div>
          </fieldset>
          <fieldset class="form-row"><legend>${e(p.location)}</legend>
            <div class="form-pair">
              <select name="region" aria-label="${e(p.region)}">${regionOptions(draft.region)}</select>
              <select name="district" aria-label="${e(p.district)}">${districtOptions(draft, G.start)}</select>
            </div>
          </fieldset>
          <div class="start-area">
            <div class="profile-facts">
              ${labelIcon(p.schoolSummary, "book")}<span class="fact-icon">${icon("calendar", 17)}</span><span>${e(p.ageSummary)}</span>
            </div>
            <button class="button primary start-button" type="submit"><span>${e(p.start)}</span>${icon("arrow", 21)}</button>
            <p id="form-feedback" aria-live="polite">${e(p.beginNote)}</p>
          </div>
        </form>
      </section>
      <div class="profile-side">
        <section class="glass heritage-card" id="genes-card">${genesCard()}</section>
        <section class="glass personality-card" id="personality-card">${personalityCard()}</section>
      </div>
      <div class="mobile-start">
        <button class="button primary start-button" type="submit" form="profile-form"><span>${e(p.start)}</span>${icon("arrow", 21)}</button>
        <p>${e(p.beginNote)}</p>
      </div>
    </div>`;
  }

  const panelTitle = (title, description, glyph, buttons = "") => `<div class="page-title">
    <div class="page-title-copy">${tone(glyph)}<div><h1>${e(title)}</h1><p>${e(description)}</p></div></div>${buttons}</div>`;

  function lifeHero() {
    const id = G.chapter(game);
    const current = findId(C.chapters, id);
    return `<section class="hero life-hero" aria-labelledby="life-title" style="${photo(id)}">
      <div class="hero-image" aria-hidden="true"></div>
      <div class="hero-copy">
        <span class="hero-chip">${icon(current.icon, 15)}${e(current.label)}</span>
        <h1 id="life-title">${txt(T.life.name, { name: game.profile.name })}</h1>
        <div class="hero-meta"><span>${e(G.schoolLabel(game))}</span>${ageTag(game.profile.birth, game.date)}<span>${labelIcon(G.placeText(game.location), "pin")}</span></div>
      </div>
      <div class="hero-date">${icon("calendar", 23)}
        <div><small>${e(C.seasons[game.date.month - 1])}</small><strong>${e(G.dateText(game.date))}</strong></div>
      </div>
    </section>`;
  }

  let running = false;
  let speed = D.clock.defaultSpeed;
  let frame = 0;
  let lastFrame = 0;
  let resumeAfterChoice = false;

  function clockMarkup() {
    const pending = G.nextEvent(game);
    return `<section class="glass game-clock" aria-label="${e(T.life.dateHeading)}">
      <div class="clock-readout">
        ${tone("clock", "green")}
        <div><div class="clock-date">${e(G.dateText(game.date))}</div><small id="clock-state"></small>
          <div id="time-meter" class="time-meter" role="progressbar" aria-label="${e(T.life.monthProgress)}" aria-valuemin="0" aria-valuemax="100"><i></i></div></div>
      </div>
      <div class="clock-buttons">
        <button class="button primary play-button" type="button" data-action="clock" id="play-toggle"></button>
        ${pending ? button(T.life.event, "open", { value: "event", end: "right", variant: "secondary step-button" }) :
          button(T.life.step, "month", { glyph: "step", variant: "secondary step-button" })}
        <div class="speed-list" role="group" aria-label="${e(T.life.speed)}">${D.clock.speeds.map(value => `<button type="button" data-action="speed" data-value="${value}" aria-pressed="${speed === value}">${txt(T.life.speedValue, { speed: value })}</button>`).join("")}</div>
      </div>
    </section>`;
  }

  function syncProgress() {
    const meter = document.querySelector("#time-meter");
    if (!meter) return;
    const value = Math.floor(game.monthProgress * 100);
    meter.style.setProperty("--progress", game.monthProgress * 100 + "%");
    if (meter.getAttribute("aria-valuenow") !== String(value)) meter.setAttribute("aria-valuenow", value);
  }

  function syncClock() {
    const button = document.querySelector("#play-toggle");
    if (!button) return;
    const pending = G.nextEvent(game);
    button.disabled = Boolean(pending);
    button.title = pending ? T.life.pendingHint : T.life.keySpace;
    button.setAttribute("aria-pressed", String(running));
    button.innerHTML = labelIcon(running ? T.life.pause : T.life.play, running ? "pause" : "play");
    const label = document.querySelector("#clock-state");
    label.textContent = pending ? T.life.clockChoice : running ? T.life.clockRunning : T.life.clockPaused;
    label.className = running ? "positive" : pending ? "waiting-state" : "";
    for (const item of document.querySelectorAll(".speed-list button")) item.setAttribute("aria-pressed", String(Number(item.dataset.value) === speed));
    syncProgress();
  }

  function pauseClock(save = true) {
    const wasRunning = running;
    running = false;
    if (frame) cancelAnimationFrame(frame);
    frame = lastFrame = 0;
    if (wasRunning && save) persist();
    syncClock();
  }

  function advanceTime(target) {
    if (!game || game.dead) return;
    const step = game.storyStep;
    const routine = game.automation.last;
    const event = G.progressEvents(game, target);
    if (event) {
      resumeAfterChoice = running;
      pauseClock(false);
      persist();
      render();
      openPanel("event");
      return;
    }
    if (game.monthProgress < 1) {
      if (step !== game.storyStep || routine !== game.automation.last) persist();
      if (routine !== game.automation.last) render();
      return;
    }
    if (!G.advance(game)) return;
    if (game.dead) {
      view = "life";
      montageIndex = 0;
    }
    if (game.dead) pauseClock(false);
    persist();
    render();
    if (game.dead) {
      app.focus({ preventScroll: true });
      window.scrollTo(0, 0);
      playMontage();
    }
  }

  function onFrame(time) {
    frame = 0;
    if (!running) return;
    const previous = lastFrame;
    lastFrame = time;
    if (previous) advanceTime(game.monthProgress + Math.min(D.clock.maxFrameMs, time - previous) * speed / D.clock.monthMs);
    syncProgress();
    if (running) frame = requestAnimationFrame(onFrame);
  }

  function toggleClock() {
    if (!game || game.dead || popup.open) return;
    if (G.nextEvent(game)) {
      openPanel("event");
      return;
    }
    if (running) {
      pauseClock();
    } else {
      startClock();
    }
  }

  function startClock() {
    running = true;
    lastFrame = 0;
    frame = requestAnimationFrame(onFrame);
    syncClock();
  }

  function resolveEvent(id, index) {
    if (!G.choose(game, id, index)) return;
    const remaining = G.nextEvent(game);
    const resume = resumeAfterChoice && !remaining;
    if (!remaining) resumeAfterChoice = false;
    changed(true, { dismiss: panel?.type === "event" && !remaining });
    if (resume) startClock();
  }

  function chapterRail() {
    const current = C.chapters.findIndex(row => row.id === G.chapter(game));
    return `<div class="glass chapter-rail" aria-label="${e(T.life.chapter)}">${C.chapters.map((row, index) =>
      `<span class="chapter-step ${index === current ? "current" : index < current ? "past" : ""}" ${index === current ? 'aria-current="step"' : ""}>${icon(row.icon, 16)}${e(row.label)}</span>`
    ).join("")}</div>`;
  }

  function meterLabel(item) {
    if (item.type === "relation") return T.impact.affinity;
    return (item.type === "skills" ? D.genes : D.stats)[item.key].label;
  }

  const visibleEffects = changes => (changes ?? []).filter(item => Number(item.delta.toFixed(2)) !== 0);
  const effectText = item => fill(T.impact.change, { stat: meterLabel(item), delta: signed.format(item.delta) });

  function meterLimits(effects) {
    const limits = [];
    for (const type of ["stats", "skills"]) {
      for (const [key, delta] of entries(effects[type] ?? {})) {
        const value = game[type][key];
        if (delta < 0 && value === 0 || delta > 0 && value === R.statMax) {
          limits.push(fill(delta < 0 ? T.impact.alreadyMin : T.impact.alreadyMax, { stat: meterLabel({ type, key }), value: n(value) }));
        }
      }
    }
    return limits;
  }

  function effectBadges(changes, { limits = [], fallback = false } = {}) {
    const visible = visibleEffects(changes);
    if (!visible.length && !limits.length) return fallback ? `<span class="impact-empty">${e(T.impact.noChange)}</span>` : "";
    return `<span class="impact-list">${visible.map(item => {
      const beneficial = item.key === "stress" ? item.delta < 0 : item.delta > 0;
      return `<span class="impact-tag ${beneficial ? "impact-gain" : "impact-loss"}">${e(effectText(item))}</span>`;
    }).join("")}${limits.map(label => `<span class="impact-tag">${e(label)}</span>`).join("")}</span>`;
  }

  function activityResult(message) {
    const changes = visibleEffects(game.history.at(-1)?.changes).map(effectText).join(" · ");
    return changes ? fill(T.life.activityResult, { message, changes }) : message;
  }

  function conditionBadges(tests) {
    if (!tests.length) return "";
    return `<span class="impact-list">${tests.map(test => {
      const rule = fill(test.atLeast ? T.impact.atLeast : T.impact.atMost, { stat: meterLabel(test), limit: n(test.limit) });
      return `<span class="impact-tag ${test.met ? "impact-ready" : "impact-needs"}">${txt(T.impact.check, { rule, value: n(test.value) })}</span>`;
    }).join("")}</span>`;
  }

  function personalityMark(personality) {
    if (!personality) return "";
    return `<span class="personality-mark">${e(T.personalityEvents.badge)}</span>`;
  }

  function eventContent(event) {
    const { row, person, context, causes } = event;
    return `<p class="event-description">${txt(row.description, context)}</p>
      ${causes.length || row.reason ? `<div class="event-cause">
        <strong>${labelIcon(T.impact.cause, "chart")}</strong>
        ${row.reason ? `<p>${e(row.reason)}</p>` : ""}${conditionBadges(causes)}
      </div>` : ""}
      <div class="choices">${G.eventChoices(game, row).map((choice, index) => {
        const locked = G.choiceLock(game, choice, person);
        const styling = choice.personality ? " personality-choice" : "";
        return `<button type="button" class="choice${styling}" data-action="choose" data-value="${row.id}" data-extra="${index}" ${locked ? "disabled" : ""}>
          <span class="choice-body"><span class="choice-heading">${personalityMark(choice.personality)}<strong>${e(choice.label)}</strong></span>
            <small>${txt(choice.detail, context)}</small>
            ${conditionBadges(G.conditions(game, choice.requires))}${effectBadges(G.effectChanges(game, choice.effects, choice.tags))}
            ${locked !== T.impact.needs ? lockNote(locked) : ""}</span>
          ${choice.cost ? `<span class="choice-cost">${won(choice.cost)}</span>` : ""}${icon(locked ? "lock" : "right", 18)}
        </button>`;
      }).join("")}</div>
      <div class="hint">${labelIcon(resumeAfterChoice ? T.impact.resume : T.life.pendingHint, "info")}</div>`;
  }

  function eventCard() {
    const event = G.nextEvent(game);
    if (!event && G.eventsOfferedThisMonth(game) >= R.eventTiming.monthlyLimit) return "";
    if (!event) return `<section class="glass event-card quiet-card">
      ${heading(T.life.quietTitle, T.life.quiet, "sun", "gold")}
    </section>`;
    const { row } = event;
    const category = D.categories[row.category];
    return `<section class="glass event-card" aria-labelledby="event-title">
      <div class="card-eyebrow"><span class="category-pill tone-${category.color}">${labelIcon(category.label, category.icon)}</span><span>${e(T.life.event)}</span></div>
      <h2 id="event-title">${e(row.title)}</h2>${eventContent(event)}
    </section>`;
  }

  function outcomeBadges(record) {
    return `${record.personality ? `<span class="impact-list">${personalityMark(record.personality)}</span>` : ""}${effectBadges(record.changes)}
      ${Object.keys(record.outcomes ?? {}).length ? `<span class="impact-list">${entries(record.outcomes).map(([key, value]) => {
        const text = key === "referral" ? fill(T.career.referral, { job: value }) :
          fill(T.impact[key], { value, delta: key === "salary" ? fill(T.common.won, { money: signed.format(value) }) : "" });
        return `<span class="impact-tag impact-ready">${e(text)}</span>`;
      }).join("")}</span>` : ""}`;
  }

  function latestOutcome() {
    const record = game.decisions.at(-1);
    if (!record) return "";
    return `<section class="glass choice-outcome">
      <div class="card-eyebrow">${labelIcon(T.impact.recent, "check")}<span>${e(G.dateText(G.dateAt(record.month)))}</span></div>
      <h2>${e(record.title)}</h2><p>${e(record.detail)}</p>
      ${outcomeBadges(record)}
    </section>`;
  }

  function eventLeads() {
    const leads = G.eventLeads(game);
    if (!leads.length) return "";
    return `<section class="glass side-card event-leads">
      <div class="card-heading"><h2>${e(T.impact.leads)}</h2></div>
      ${leads.map(lead => `<div class="lead-row">
        <strong>${e(lead.title)}</strong><small class="subtle">${e(lead.distance > 0 ? T.impact.needs : T.impact.possible)}</small>
        ${conditionBadges(lead.tests)}
      </div>`).join("")}</section>`;
  }

  function automationCheck(kind, id, name, person = "") {
    return `<label class="auto-check">
      <input type="checkbox" data-recurring="${kind}" data-id="${id}" data-person="${person}" aria-label="${txt(T.automation.checkLabel, { name })}"
        ${G.scheduled(game, kind, id, person) ? "checked" : ""} ${game.dead ? "disabled" : ""}>
      <span>${e(T.automation.monthly)}</span>
    </label>`;
  }

  function automationSummary(report) {
    const skipped = report.steps.filter(item => item.reason).length;
    return fill(T.automation.result, { date: G.dateText(G.dateAt(report.month)), done: report.steps.length - skipped, skipped });
  }

  function automationBar(showManage = true) {
    if (game.dead) return "";
    const { enabled, last } = game.automation;
    const state = enabled ? T.automation.on : T.automation.off;
    return `<div class="automation-bar">
      <button class="auto-switch" type="button" data-action="toggle-automation" role="switch" aria-checked="${enabled}" aria-label="${e(T.automation.title)}">
        <i aria-hidden="true"></i><span>${txt(T.automation.switchLabel, { state })}</span>
      </button>
      ${last ? `<small>${e(automationSummary(last))}</small>` : ""}
      ${showManage ? button(T.automation.manage, "open", { value: "automation", variant: "text small", end: "right" }) : ""}
    </div>`;
  }

  function activityCard(activity) {
    const cost = G.activityCost(game, activity);
    const locked = G.activityLock(game, activity);
    const changes = G.effectChanges(game, activity.effects, activity.tags);
    return `<div class="activity-tile">
      <button type="button" class="activity-card" data-action="activity" data-value="${activity.id}" ${locked ? `disabled title="${e(locked)}"` : ""}>
        ${tone(activity.icon, activity.color)}
        <span class="activity-copy"><strong>${e(activity.name)}</strong><small>${e(activity.description)}</small>
          ${effectBadges(changes, { limits: meterLimits(activity.effects), fallback: true })}</span>
        ${icon(locked ? "lock" : "right", 16)}
      </button>
      <div class="activity-controls">
        <span>${txt(T.relations.use, { count: R.activityUse })}${cost ? " · " + won(cost) : ""}</span>
        ${automationCheck("activity", activity.id, activity.name)}
      </div></div>`;
  }

  function activityList(limit = Infinity) {
    const available = D.activities.filter(activity => G.eligible(game, activity.unlocked));
    const priority = limit !== Infinity && G.schoolAt(game.elapsed) ? R.ui.schoolActivityOrder : [];
    const ordered = [...priority.map(id => findId(available, id)).filter(Boolean), ...available.filter(row => !priority.includes(row.id))];
    return ordered.slice(0, limit).map(activityCard).join("");
  }

  function statuses() {
    return entries(D.stats).map(([id, row]) => `<div class="stat-item tone-${row.color}">
      <div>${icon(row.icon, 17)}<span>${e(row.label)}</span><strong>${n(game.stats[id])}</strong></div>
      ${bar(game.stats[id], row.color, row.label)}
    </div>`).join("");
  }

  function recentRecords(items) {
    if (!items.length) return `<p class="subtle">${e(T.life.noneLog)}</p>`;
    return `<ul class="recent-records">${items.map(item => {
      const category = D.categories[item.category];
      return `<li>${tone(category.icon, category.color, 15)}<div><strong>${e(item.title)}</strong><small>${e(G.dateText(G.dateAt(item.month)))}</small></div></li>`;
    }).join("")}</ul>`;
  }

  function lifeScreen() {
    const totals = G.ledgerTotals(game.ledger);
    return `${lifeHero()}${clockMarkup()}${chapterRail()}
      <div class="life-grid"><div class="life-main">
        ${eventCard()}${latestOutcome()}
        <section class="glass activity-section">
          <div class="card-heading"><div><h2>${e(T.life.activities)}</h2><span class="subtle">${txt(T.life.activitySlots, { remaining: game.actions })}</span></div>
            <div class="activity-heading-buttons">
              ${button(T.relations.quickLink, "quick-contacts", { glyph: "users", variant: "small secondary" })}
              ${button(T.life.activityAll, "open", { value: "activities", variant: "small secondary", end: "right" })}
            </div></div>
          ${automationBar()}
          <div class="activity-grid">${activityList(R.ui.activityCards)}</div>
          ${lifeContacts()}
        </section>
      </div><aside class="life-side">
        <section class="glass side-card"><div class="card-heading"><h2>${e(T.life.status)}</h2>${button(T.life.statsDetail, "open", { value: "stats", variant: "text small", end: "right" })}</div>
          <div class="stat-list">${statuses()}</div></section>${eventLeads()}
        <section class="glass side-card wallet-card"><div class="card-heading"><h2>${e(G.schoolAt(game.elapsed) ? T.life.schoolMoney : T.life.monthMoney)}</h2>
          <button type="button" class="icon-button quiet" data-action="navigate" data-value="finances" aria-label="${e(T.navigation.finances)}">${icon("right", 17)}</button></div>
          <small class="subtle">${e(T.life.balance)}</small><strong class="wallet-amount">${won(game.cash)}</strong>
          ${textPair(T.finances.income, won(totals.income), "positive")}${textPair(T.finances.expense, won(totals.expense))}
        </section>
        <section class="glass side-card next-card"><div class="card-heading"><h2>${e(T.life.career)}</h2>${tone("briefcase", "blue", 16)}</div>
          <p class="career-current">${e(G.schoolLabel(game))}</p>${button(T.life.careerLink, "open", { value: "career", end: "right", variant: "small secondary full" })}</section>
        <section class="glass side-card"><div class="card-heading"><h2>${e(T.life.last)}</h2>
          ${button(T.life.viewAll, "navigate", { value: "journal", variant: "text small", end: "right" })}</div>
          ${recentRecords(game.history.slice(-R.ui.recentRecords).reverse())}
        </section>
      </aside></div>`;
  }

  const pill = (label, action, value, selected) => `<button type="button" class="filter-pill" data-action="${action}" data-value="${e(value)}" aria-pressed="${selected}">${e(label)}</button>`;
  const shortName = name => Array.from(name)[0] ?? "";

  function relationGroup(person) {
    if (G.familyRoles.includes(person.role)) return "family";
    if (person.role === "teacher") return "mentor";
    if (["partner", "spouse", "interest", "ex"].includes(person.role)) return "romance";
    return "friends";
  }

  function relationAge(person) {
    return ageTag(person.birth, person.dead ? G.dateAt(person.died) : game.date);
  }

  function relationActions(person, { short = false, featured = false } = {}) {
    if (person.dead || game.dead) return "";
    const romantic = game.partner === person.id;
    return `<div class="relation-actions">
      ${entries(D.relationshipActions).filter(([id]) => {
        if (id === "date" && !romantic) return false;
        return !featured || id === "talk" || id === (romantic ? "date" : "hangout");
      }).map(([id, action]) => {
        const locked = G.relationLock(game, person, id);
        const cost = G.activityCost(game, action);
        const changes = G.relationChanges(game, person, action);
        const title = fill(T.relations.contactAction, { person: person.name, action: action.label });
        return `<div class="relation-action">
          ${button(short ? action.short : action.label, "interact", {
            value: id, extra: person.id, glyph: action.icon, locked, variant: "secondary small",
            attrs: `aria-label="${e(title)}"`
          })}
          <div class="relation-action-cost"><span>${txt(T.relations.use, { count: R.activityUse })}${cost ? " · " + won(cost) : ""}</span>
            ${automationCheck("relation", id, title, person.id)}</div>
          ${effectBadges(changes, { limits: meterLimits({ stats: action.stats }) })}
        </div>`;
      }).join("")}</div>`;
  }

  function sharedBudget() {
    return `<span class="activity-budget">${labelIcon(fill(T.relations.sharedBudget, { remaining: game.actions }), "calendar")}</span>`;
  }

  function lifeContacts() {
    const people = game.people.filter(person => !person.dead).sort((a, b) =>
      Number(b.id === game.partner) - Number(a.id === game.partner) || b.touched - a.touched || b.since - a.since)
      .slice(0, R.ui.quickContacts);
    if (!people.length) return "";
    return `<section class="life-contacts" id="life-contacts" tabindex="-1">
      <div class="card-heading"><h3>${e(T.relations.quickTitle)}</h3>
        ${button(T.life.viewAll, "navigate", { value: "relationships", variant: "text small", end: "right" })}</div>
      <div class="life-contacts-grid">${people.map(person => `<div class="life-contact">
        <div><strong>${e(G.personText(person).person)}</strong></div>
        ${relationActions(person, { short: true, featured: true })}
      </div>`).join("")}</div>
    </section>`;
  }

  function relationsScreen() {
    const p = T.relations;
    const selected = group === "all" ? game.people : game.people.filter(person => relationGroup(person) === group);
    const priority = ["spouse", "partner", "mother", "father", "grandparent", "child", "grandchild", "friend", "interest", "ex", "teacher"];
    const people = [...selected].sort((a, b) =>
      Number(a.dead) - Number(b.dead) || priority.indexOf(a.role) - priority.indexOf(b.role) || b.touched - a.touched);
    return `${panelTitle(p.title, p.monthlyCost, "users", !game.dead ? sharedBudget() : "")}
      ${automationBar()}
      <div class="filter-row" role="group" aria-label="${e(p.title)}">
        ${pill(p.all, "relation-filter", "all", group === "all")}
        ${entries(p.groups).map(([id, label]) => pill(label, "relation-filter", id, group === id)).join("")}
      </div>
      ${people.length ? `<div class="relationship-grid">${people.map(person => {
        const role = relationGroup(person);
        const color = ({ family: "green", romance: "pink", friends: "cyan", mentor: "purple" })[role];
        return `<article class="glass person-card ${person.dead ? "is-deceased" : ""}">
          <div class="person-heading"><div class="person-avatar tone-${color}">${e(shortName(person.name))}</div><div><h2>${e(person.name)}</h2>
            <div class="person-meta"><span>${e(p.roles[person.role])}</span>${relationAge(person)}${person.dead ? `<span>${e(p.deceased)}</span>` : ""}</div></div></div>
          <div class="affinity-head"><span>${e(p.affinity)}</span><strong>${n(Math.round(person.affinity))}</strong></div>
          ${bar(person.affinity, color, p.affinity)}
          ${relationActions(person, { short: true })}
          ${button(T.life.statsDetail, "open", { value: "person", extra: person.id, end: "right", variant: "small secondary full" })}
        </article>`;
      }).join("")}</div>` : `<div class="glass empty-card">${heading(p.empty, T.life.friendlyHint, "users", "cyan")}</div>`}`;
  }

  function ledgerList(ledger) {
    const sorted = entries(ledger).sort((a, b) => b[1] - a[1]);
    if (!sorted.length) return `<p class="subtle">${e(T.finances.emptyLedger)}</p>`;
    return `<div class="ledger-list">${sorted.map(([id, amount]) => textPair(T.finances.entries[id],
      (amount > 0 ? "+" : "") + won(amount), moneyClass(amount))).join("")}</div>`;
  }

  function moneyChart() {
    const f = T.finances;
    const data = [...game.trends.slice(1 - R.ui.trendsShown), { month: game.elapsed, ...G.ledgerTotals(game.ledger) }];
    const max = Math.max(1, ...data.flatMap(row => [row.income, row.expense]));
    return `<div class="money-chart">
      <div class="chart-columns">${data.map(row => {
        const date = G.dateAt(row.month);
        const summary = G.dateText(date) + " · " + f.income + " " + won(row.income) + " · " + f.expense + " " + won(row.expense);
        return `<div class="chart-column" tabindex="0" aria-label="${e(summary)}" title="${e(summary)}">
          <div class="chart-bars"><i style="--height:${100 * row.income / max}%"></i><i style="--height:${100 * row.expense / max}%"></i></div>
          <small>${n(date.month)}</small></div>`;
      }).join("")}</div>
      <div class="chart-legend"><span><i></i>${e(f.income)}</span><span><i></i>${e(f.expense)}</span></div>
    </div>`;
  }

  function headMetric(label, value, glyph, color, style = "") {
    return `<section class="glass head-metric ${style}">${tone(glyph, color)}<div><span>${e(label)}</span><strong>${e(value)}</strong></div></section>`;
  }

  function toolCard(title, detail, glyph, color, body, buttons = "") {
    return `<section class="glass tool-card">${heading(title, detail, glyph, color)}${body}<div class="tool-buttons">${buttons}</div></section>`;
  }

  function financesScreen() {
    const f = T.finances;
    const totals = G.ledgerTotals(game.ledger);
    const netWorth = G.wealth(game);
    const ready = G.adult(game) && !game.dead;
    const home = findId(E.homes, game.home.id);
    const car = findId(E.cars, game.car?.model);
    const property = game.property;
    const homeLabel = game.home.type === "family" ? f.parentHome : game.home.type === "rent" ? f.rent : f.homeOwned;
    const viewFinance = (label, value, glyph, locked) => button(label, "open", {
      value, glyph, end: "right", locked: ready ? "" : game.dead ? T.common.notAvailable : locked, variant: "secondary"
    });
    return `${panelTitle(f.title, f.realWon, "wallet")}
      <div class="metric-grid">
        ${headMetric(f.cash, won(game.cash), "wallet", "green", "featured")}
        ${headMetric(f.income, won(totals.income), "chart", "cyan", "positive")}
        ${headMetric(f.expense, won(totals.expense), "chart", "pink")}
        ${headMetric(f.net, won(netWorth.net), "landmark", "purple", moneyClass(netWorth.net))}
      </div>
      <div class="finance-grid">
        <div class="finance-column">
          ${toolCard(f.home, G.placeText(game.location), "home", "green",
            textPair(homeLabel, home?.label ?? "") + (game.home.type === "rent" ?
              textPair(f.deposit, won(game.home.deposit)) + textPair(f.rentPerMonth, won(game.home.rent)) : "") +
              (game.home.type === "owned" ? textPair(f.position, won(G.homeValue(game, game.home))) + textPair(f.principal, won(game.home.loan)) +
                (game.home.loan ? textPair(f.loanPayment, won(game.home.payment)) : "") : ""),
            viewFinance(T.common.move, "home", "pin", f.homeUnlocked))}
          ${toolCard(f.car, car?.label ?? f.carNone, "car", "blue",
            car ? textPair(f.carCost, won(G.carCost(car))) + textPair(f.resale, won(G.vehicleValue(game))) : "",
            viewFinance(f.carMarket, "car", "car", f.carUnlocked) +
            (ready && car ? button(f.sellCar, "sell-car", { variant: "text" }) : ""))}
          ${toolCard(f.stocks, fill(f.cashRate, { rate: n(E.savingsRate * 100) }), "chart", "purple",
            textPair(f.stockValue, won(netWorth.stocks)) + textPair(f.market, E.market.regimes[game.market.regime].label),
            viewFinance(f.stocksOpen, "stocks", "chart", f.stocksUnlocked))}
          ${toolCard(f.property, f.propertyIntro, "landmark", "gold", property ?
            textPair(G.placeText(property.location), f.position) + textPair(f.position, won(G.homeValue(game, property))) : "",
            property ? (ready ? button(f.sellProperty, "sell-property", { variant: "secondary" }) : "") :
              viewFinance(f.propertyBuy, "property", "home", f.stocksUnlocked))}
        </div>
        <div class="finance-column">
          <section class="glass tool-card">${heading(f.trend, "", "chart", "cyan")}${moneyChart()}</section>
          <section class="glass tool-card">
            <div class="card-heading">${heading(f.ledger, "", "history", "green")}${button(f.lastMonth, "open", { value: "last-ledger", variant: "text small", end: "right" })}</div>
            ${ledgerList(game.ledger)}
            ${G.schoolAt(game.elapsed) ? `<p class="hint">${e(f.schoolBudget)}</p>` : ""}
            <div class="ledger-total">${textPair(f.monthNet, won(totals.net), moneyClass(totals.net))}
              ${textPair(f.debt, won(game.debt), game.debt ? "negative" : "")}
              ${game.debt ? `<p class="hint">${e(T.common.debtNotice)}</p>` : ""}</div>
          </section>
        </div>
      </div>`;
  }

  function journalStats() {
    const j = T.journal;
    return `<div class="mini-metrics">
      ${textPair(j.monthCount, n(game.elapsed))}${textPair(j.choiceCount, n(game.choiceCount))}
      ${textPair(j.relationshipCount, n(game.people.length))}${textPair(j.workCount, n(game.monthsWorked))}
      ${textPair(j.voteCount, n(game.votes))}${textPair(j.moments, n(game.memories.length))}
    </div>`;
  }

  function journalRecords() {
    if (logFilter === "milestones") return [...game.memories].reverse();
    if (logFilter === "monthly") return [...game.history].reverse();
    return [...new Map([...game.memories, ...(game.decisions ?? []), ...game.history].map(row => [row.id, row])).values()]
      .sort((a, b) => b.id - a.id);
  }

  function journalScreen() {
    const j = T.journal;
    const rows = journalRecords();
    const pages = Math.max(1, Math.ceil(rows.length / R.ui.recordsPerPage));
    logPage = Math.min(logPage, pages - 1);
    const chosen = rows.slice(logPage * R.ui.recordsPerPage, (logPage + 1) * R.ui.recordsPerPage);
    return `${panelTitle(j.title, j.intro, "history")}
      <div class="journal-grid">
        <section class="glass tool-card journal-main">
          <div class="filter-row" role="group" aria-label="${e(j.filter)}">${["all", "milestones", "monthly"].map(id =>
            pill(j[id], "log-filter", id, logFilter === id)).join("")}</div>
          ${chosen.length ? `<ol class="timeline-list">${chosen.map(row => {
            const category = D.categories[row.category];
            const date = G.dateAt(row.month);
            return `<li>${tone(category.icon, category.color)}
              <div><div class="timeline-meta"><span>${e(G.dateText(date))}</span>${ageTag(game.profile.birth, date)}<span>${e(category.label)}</span></div>
                <h2>${e(row.title)}</h2>${row.detail ? `<p>${e(row.detail)}</p>` : ""}${outcomeBadges(row)}</div></li>`;
          }).join("")}</ol>` : `<p class="subtle">${e(j.empty)}</p>`}
          ${pages > 1 ? `<div class="pagination">
            ${button(j.historyPrev, "log-page", { value: -1, glyph: "left", variant: "small secondary", locked: logPage === 0 ? T.common.notAvailable : "" })}
            <span>${txt(j.page, { page: logPage + 1, total: pages })}</span>
            ${button(j.historyNext, "log-page", { value: 1, end: "right", variant: "small secondary", locked: logPage >= pages - 1 ? T.common.notAvailable : "" })}
          </div>` : ""}
        </section>
        <aside class="finance-column">
          <section class="glass tool-card">${heading(j.stats, "", "chart", "purple")}${journalStats()}</section>
          <section class="glass tool-card">${heading(j.recent, "", "activity", "green")}${statuses()}
            <div class="recent-table">
              <table><thead><tr><th>${e(T.life.dateHeading)}</th><th>${e(D.stats.health.label)}</th><th>${e(D.stats.happiness.label)}</th><th>${e(D.stats.stress.label)}</th></tr></thead>
                <tbody>${game.trends.slice(-R.ui.trendsShown).reverse().map(row => `<tr><th scope="row">${e(G.dateText(G.dateAt(row.month)))}</th>
                  <td>${n(Math.round(row.stats.health))}</td><td>${n(Math.round(row.stats.happiness))}</td><td>${n(Math.round(row.stats.stress))}</td></tr>`).join("")}</tbody></table>
            </div>
          </section>
        </aside>
      </div>`;
  }

  function societyScreen() {
    const p = T.society;
    const election = G.nextElection(game);
    const policy = G.currentPolicy(game);
    const region = D.regions[game.location.region];
    const sourceList = D.sources.map(source => `<li><a href="${e(source.url)}" target="_blank" rel="noopener noreferrer">
      <strong>${e(source.label)}</strong><span>${e(source.note)}</span>${icon("right", 17)}</a></li>`).join("");
    return `${panelTitle(p.title, p.intro, "landmark")}
    <div class="society-grid">
      ${toolCard(p.rates, p.basis, "wallet", "green",
        textPair(p.minWage, won(E.wageHour)) + textPair(p.fullWage, won(E.wageHour * E.wageHoursFull)) +
        textPair(p.pension, pct(E.pension * 100)) + textPair(p.insurance, pct(E.health * 100)) +
        textPair(p.welfare, won(E.welfare.thresholds[0])) +
        textPair(T.finances.entries.longTerm, pct(E.longTerm * 100)))}
      ${toolCard(p.politics, G.placeText(game.location), "landmark", "blue",
        textPair(p.upcomingElection, G.dateText(election) + " · " + election.label) +
        textPair(p.civic, n(game.civic)) + textPair(T.journal.voteCount, n(game.votes)) +
        textPair(p.policy, policy?.label ?? T.common.none) +
        `<p class="subtle">${policy ? txt(p.periodLeft, { months: game.policy.until - game.elapsed }) : e(p.noPolicy)}</p>`)}
      ${toolCard(p.market, G.placeText(game.location), "chart", "purple",
        textPair(T.finances.market, E.market.regimes[game.market.regime].label) +
        textPair(p.local, pct(region.cost * 100)) +
        E.market.securities.map(asset => textPair(asset.label, n(game.market.securities[asset.id]))).join(""))}
      <section class="glass tool-card society-note">${heading(p.basis, "", "info", "cyan")}<p>${e(p.simulation)}</p><p>${e(p.ageNote)}</p></section>
      <section class="glass tool-card source-card">${heading(p.sources, "", "book", "green")}<ul class="sources">${sourceList}</ul></section>
    </div>`;
  }

  let montageIndex = 0;
  let montageTimer = 0;
  let montagePlaying = false;

  function endingScreen() {
    const p = T.ending;
    const count = game.memories.length;
    const scene = game.memories[montageIndex];
    const date = G.dateAt(scene?.month ?? game.elapsed);
    const final = montageIndex === count - 1;
    const category = D.categories[scene?.category ?? "retire"];
    return `<section class="ending-shell" aria-labelledby="ending-title">
      <div class="ending-stage hero ${montagePlaying ? "montage-playing" : ""}" style="${photo(final ? "ending" : scene.chapter)};--duration:${D.clock.montageMs}ms" data-scene="${montageIndex}">
        <div class="hero-image" aria-hidden="true"></div>
        <div class="ending-head"><span class="hero-chip">${labelIcon(p.montage, "film")}</span>
          <span>${txt(T.common.valueOf, { value: montageIndex + 1, max: count })}</span></div>
        <div class="ending-caption">
          <div class="film-meta"><span>${e(G.dateText(date))}</span>${ageTag(game.profile.birth, date)}<span>${e(category.label)}</span></div>
          <h1 id="ending-title">${e(final ? fill(p.title, { name: game.profile.name }) : scene.title)}</h1>
          <p>${e(final ? p.farewell : scene.detail)}</p>
        </div>
        <div class="film-progress"><i style="--scene:${100 * montageIndex / count}%;--segment:${100 / count}%"></i></div>
      </div>
      <div class="glass film-controls">
        ${button(T.common.back, "scene", { value: -1, glyph: "left", locked: montageIndex === 0 ? T.common.notAvailable : "" })}
        ${button(montagePlaying ? p.pause : final ? p.replay : p.play, "montage", { glyph: montagePlaying ? "pause" : "play", variant: "primary" })}
        ${button(T.common.forward, "scene", { value: 1, end: "right", locked: final ? T.common.notAvailable : "" })}
        ${!final ? button(p.skip, "scene-last", { variant: "text", end: "step" }) : ""}
      </div>
    </section>
    <div class="journal-grid ending-grid">
      <section class="glass tool-card">
        ${heading(p.timeline, "", "film", "purple")}
        <ol class="film-scenes">${game.memories.map((row, index) => `<li><button type="button" data-action="scene-jump" data-value="${index}" ${index === montageIndex ? 'aria-current="step"' : ""}>
          <span>${e(G.dateText(G.dateAt(row.month)))}</span><strong>${e(row.title)}</strong>${icon("right", 16)}</button></li>`).join("")}</ol>
      </section>
      <section class="glass tool-card">
        ${heading(p.summary, p.label, "sun", "gold")}${journalStats()}
        ${textPair(T.finances.net, won(G.wealth(game).net))}
        <div class="tool-buttons">${button(p.openJournal, "navigate", { value: "journal", glyph: "history" })}
          ${button(p.newLife, "restart", { variant: "primary", end: "arrow" })}</div>
      </section>
    </div>`;
  }

  function stopMontage() {
    clearTimeout(montageTimer);
    montageTimer = 0;
    montagePlaying = false;
  }

  function timeMontage() {
    clearTimeout(montageTimer);
    montageTimer = setTimeout(() => {
      montageIndex++;
      if (montageIndex >= game.memories.length - 1) {
        stopMontage();
      } else {
        timeMontage();
      }
      render();
    }, D.clock.montageMs);
  }

  function playMontage() {
    if (!game?.dead || game.memories.length < 2 || view !== "life" || popup.open) return;
    if (montageIndex >= game.memories.length - 1) montageIndex = 0;
    montagePlaying = true;
    timeMontage();
    render();
  }

  function sceneTo(index) {
    stopMontage();
    montageIndex = G.clamp(index, 0, game.memories.length - 1);
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function settingsPanel() {
    const p = T.settings;
    return {
      title: p.title, glyph: "settings", body: `<p class="subtle">${e(canStore ? p.saveInfo : T.common.unsaved)}</p>
      <div class="shortcut-box"><h3>${e(p.shortcuts)}</h3>
        ${textPair(T.life.space, T.life.keySpace)}${textPair(T.life.escape, T.life.keyEscape)}</div>
      <div class="tool-buttons">${button(p.export, "export", { glyph: "download" })}
        ${game ? button(p.restart, "restart", { variant: "danger" }) : ""}</div>`
    };
  }

  function statsPanel() {
    const p = T.life;
    const temperament = G.personality(game);
    return {
      title: p.personality, glyph: "sparkles", wide: true, body: `
      <div class="stats-panel-grid">
        <section><h3>${e(p.status)}</h3><div class="stat-list">${statuses()}</div></section>
        <section><h3>${e(p.temperament)}</h3><div class="type-sample"><strong>${e(game.profile.mbti)}</strong><span>${e(temperament.label)}</span></div>${traitLists(temperament)}</section>
      </div>
      <section class="talent-panel"><h3>${e(p.talent)}</h3><div class="gene-grid skill-grid">
        ${entries(D.genes).filter(([id]) => id !== "height").map(([id, row]) => `<div class="gene">
          <div class="gene-head">${icon(row.icon, 17)}<span>${e(row.label)}</span><strong>${n(game.skills[id])}</strong></div>${bar(game.skills[id], row.color, row.label)}</div>`).join("")}</div>
        ${textPair(p.height, fill(p.heightValue, { value: n(G.height(game)) }))}${textPair(T.profile.family, findId(R.families, game.profile.family).label)}
      </section>`
    };
  }

  function activitiesPanel() {
    return { title: T.life.activities, glyph: "sparkles", wide: true,
      body: `${sharedBudget()}${automationBar()}
      <div class="activity-grid all-activities">${activityList()}</div>` };
  }

  function personPanel(id) {
    const p = T.relations;
    const person = G.personById(game, id);
    if (!person) return null;
    const romantic = game.partner === id;
    const living = !person.dead && !game.dead;
    return {
      title: person.name, glyph: p.icons[person.role] ?? "users",
      body: `<div class="person-dialog-meta">
        <span class="filter-pill static">${e(p.roles[person.role])}</span>${relationAge(person)}
        ${person.dead ? `<span class="subtle">${e(p.deceased)}</span>` : ""}</div>
        <div class="affinity-head"><span>${e(p.affinity)}</span><strong>${n(Math.round(person.affinity))}</strong></div>${bar(person.affinity, "pink", p.affinity)}
        ${living ? `<div class="person-budget">${sharedBudget()}</div>${relationActions(person)}
          <div class="tool-buttons">
            ${G.canDate(game, person) ? button(p.begin, "interact", { value: "begin", extra: id, glyph: "heart", variant: "primary" }) : ""}
            ${G.canMarry(game, person) ? button(p.marry, "interact", { value: "marry", extra: id, glyph: "heart", variant: "primary" }) : ""}
            ${romantic && G.canPlanChild(game) ? button(p.planChild, "interact", { value: "child", extra: id, glyph: "gift" }) : ""}
            ${romantic ? button(p.break, "separate", { value: id, variant: "text danger" }) : ""}
          </div>
          ${romantic && game.childDue !== null ? `<p class="hint">${e(p.waiting)}</p>` : ""}` : ""}`
    };
  }

  function careerPanel() {
    const p = T.career;
    const school = G.schoolAt(game.elapsed);
    if (school) return { title: p.title, glyph: "briefcase", body: `<p>${e(G.schoolLabel(game))}</p><p class="subtle">${e(p.schoolHint)}</p>` };
    const job = findId(D.jobs, game.career.job?.id);
    const enrollment = game.career.enrollment;
    const jobListings = game.offers.map(id => {
      const row = findId(D.jobs, id);
      const locked = G.jobLock(game, id);
      const need = fill(p.requirements, { skill: D.genes[row.skill].label, level: row.threshold });
      return `<article class="listing-card"><h4>${e(row.label)}</h4>
        ${textPair(p.wage, won(G.salary(game, id, 0, 0)))}<p class="subtle">${e(need)}</p>
        ${G.referralFor(game) === id ? `<p class="referral-note">${e(p.referChance)}</p>` : ""}
        ${button(p.apply, "apply", { value: id, locked, variant: "primary small full" })}${lockNote(locked)}</article>`;
    });
    const colleges = entries(D.education.majors).map(([id, row]) => {
      const locked = G.enrollmentLock(game, id);
      return `<article class="listing-card"><h4>${e(row.label)}</h4>
        ${textPair(p.tuition, won(G.tuition(game, id)))}
        ${button(p.enroll, "enroll", { value: id, locked, variant: "secondary small full" })}${lockNote(locked)}</article>`;
    }).join("");
    return {
      title: p.title, glyph: "briefcase", wide: true, body: `<div class="career-banner">
        ${textPair(p.currentJob, job?.label ?? G.schoolLabel(game))}
        ${job ? textPair(p.wage, won(G.salary(game))) + `<p class="subtle">${txt(p.tenure, { months: game.career.job.months })}</p>` : ""}
        ${enrollment ? `<p>${e(D.education.majors[enrollment.id].label)} · ${txt(p.collegeRemaining, { months: enrollment.ends - game.elapsed })}</p>` : ""}
        <p class="subtle">${txt(p.pensionSince, { months: game.pensionMonths })}</p>
      </div>
      ${!game.dead ? `<div class="tool-buttons">
        ${job ? button(p.quit, "career-confirm", { value: "quit", variant: "text danger" }) : ""}
        ${!enrollment && game.career.path !== "freelance" ? button(p.freelance, "career-action", { value: "freelance", glyph: "briefcase" }) : ""}
        ${!enrollment && game.career.path !== "retired" && G.ageOf(game).full >= C.retireAge ?
          button(p.retire, "career-confirm", { value: "retire", glyph: "sun" }) : ""}
      </div>` : ""}
      <h3>${e(p.jobs)}</h3>${jobListings.length ? `<div class="listing-grid">${jobListings.join("")}</div>` : `<p class="subtle">${e(p.noOffers)}</p>`}
      <h3>${e(p.college)}</h3><div class="listing-grid">${colleges}</div>`
    };
  }

  function homePanel() {
    const f = T.finances;
    const rental = panel.type === "property" ? "property" : panel.mode;
    const location = panel.location;
    const homeTitle = rental === "property" ? f.propertyBuy : f.home;
    const selectArea = `<div class="form-pair housing-selects">
      <label class="field"><span>${e(T.profile.region)}</span><select data-field="home-region">${regionOptions(location.region)}</select></label>
      <label class="field"><span>${e(T.profile.district)}</span><select data-field="home-district">${districtOptions(location, game.date)}</select></label>
    </div>`;
    const homeOptions = E.homes.map(row => {
      const quote = G.homeQuote(game, location, row.id, rental);
      const locked = !quote?.permitted || quote.total > quote.available ? f.mortgageLock : "";
      return `<article class="listing-card home-listing"><h4>${e(row.label)} <small>${e(row.size)}</small></h4>
        ${rental === "rent" ? textPair(f.rentPerMonth, won(quote.rent)) + textPair(f.deposit, won(quote.deposit)) : textPair(f.purchasePrice, won(quote.price))}
        ${rental !== "property" ? textPair(f.care, won(quote.care)) : ""}
        ${quote.payment ? textPair(f.loanPayment, won(quote.payment)) : ""}
        ${textPair(f.cashRequired, won(quote.total))}
        ${button(rental === "property" ? f.propertyBuy : T.common.move, "home-buy", { value: row.id, locked, variant: "primary small full" })}${lockNote(locked)}</article>`;
    }).join("");
    const canReturn = panel.type === "home" && game.home.type !== "family";
    const family = canReturn ? G.homeQuote(game, location, null, "family") : null;
    return { title: homeTitle, glyph: "home", wide: true, body: `${selectArea}
      ${panel.type === "home" ? `<div class="filter-row" role="group" aria-label="${e(f.site)}">
        ${pill(f.rentCatalog, "home-mode", "rent", rental === "rent")}${pill(f.buyCatalog, "home-mode", "owned", rental === "owned")}</div>` : ""}
      <div class="listing-grid">${homeOptions}</div>
      ${family?.permitted ? `<div class="tool-buttons">${button(f.parentHome, "home-family", { glyph: "home", locked: family.total > family.available ? f.mortgageLock : "" })}</div>` : ""}` };
  }

  function carPanel() {
    const f = T.finances;
    return { title: f.carMarket, glyph: "car", wide: true, body: `<div class="listing-grid">
      ${E.cars.map(model => {
        const price = Math.round(model.price * (1 + E.carTax));
        const locked = game.cash + G.vehicleValue(game) < price ? T.common.moneyLock : "";
        return `<article class="listing-card"><h4>${e(model.label)}</h4>
          ${textPair(f.carPrice, won(model.price))}${textPair(f.cashRequired, won(price))}${textPair(f.carCost, won(G.carCost(model)))}
          ${button(f.carBuy, "car-buy", { value: model.id, locked, variant: "primary small full" })}${lockNote(locked)}</article>`;
      }).join("")}</div>` };
  }

  function stocksPanel() {
    const f = T.finances;
    return { title: f.stocks, glyph: "chart", wide: true, body: `<p class="subtle">${txt(f.cashRate, { rate: n(E.savingsRate * 100) })}</p>
      <div class="listing-grid">${E.market.securities.map(asset => {
        const value = G.stockValue(game, asset.id);
        const basis = game.holdings[asset.id]?.basis ?? 0;
        const gain = basis ? (value / basis - 1) * 100 : 0;
        const locked = game.cash < E.market.minBuy;
        return `<article class="listing-card"><h4>${e(asset.label)}</h4>
          ${textPair(f.market, n(game.market.securities[asset.id]))}${textPair(f.position, won(value))}${textPair(f.return, pct(gain), moneyClass(gain))}
          <form class="stock-form" data-asset="${asset.id}">
            <label class="field"><span>${e(f.investmentAmount)}</span><input name="investment" inputmode="numeric" value="${n(E.market.minBuy)}" maxlength="${E.market.inputLength}" ${locked ? "disabled" : ""}></label>
            <button class="button primary small" type="submit" ${locked ? 'disabled title="' + e(T.common.moneyLock) + '"' : ""}>${e(f.invest)}</button>
          </form>
          ${basis ? button(f.divest, "stock-sell", { value: asset.id, variant: "text small" }) : ""}</article>`;
      }).join("")}</div>` };
  }

  function confirmationPanel() {
    return { title: panel.title, glyph: "info", body: `<p>${e(panel.body)}</p>
      <div class="tool-buttons confirm-buttons">
        ${button(T.common.cancel, "close", { variant: "secondary" })}
        ${button(T.common.confirm, "confirm", { variant: "danger" })}
      </div>` };
  }

  function eventPanel() {
    const event = G.nextEvent(game);
    if (!event) return null;
    const category = D.categories[event.row.category];
    return {
      title: event.row.title, glyph: category.icon, wide: true,
      body: `<div class="card-eyebrow"><span class="category-pill tone-${category.color}">${labelIcon(category.label, category.icon)}</span>
        <span>${event.at == null ? e(T.life.event) : txt(T.impact.progressStory, { value: Math.round(event.at * 100) })}</span></div>${eventContent(event)}`
    };
  }

  function scheduledName(item) {
    if (item.kind === "activity") return findId(D.activities, item.id)?.name ?? T.common.notAvailable;
    const person = G.personById(game, item.person);
    const action = D.relationshipActions[item.id]?.label;
    return person && action ? fill(T.relations.contactAction, { person: G.personText(person).person, action }) : T.common.notAvailable;
  }

  function automationPanel() {
    const p = T.automation;
    const { items, last } = game.automation;
    return {
      title: p.title, glyph: "calendar",
      body: `<p class="subtle">${e(p.intro)}</p>${automationBar(false)}
        ${items.length ? `<ul class="routine-list">${items.map(item => `<li><strong>${e(scheduledName(item))}</strong>
          ${automationCheck(item.kind, item.id, scheduledName(item), item.person)}</li>`).join("")}</ul>` :
          `<p class="subtle">${e(p.empty)}</p>`}
        ${last ? `<ul class="routine-list routine-results" aria-label="${e(automationSummary(last))}">${last.steps.map(item => `<li>
          <strong>${e(scheduledName(item))}</strong><small>${item.reason ? e(p.skipped + " · " + item.reason) : e(p.completed)}</small>
          ${item.changes ? effectBadges(item.changes, { fallback: true }) : ""}</li>`).join("")}</ul>` : ""}`
    };
  }

  function panelContents() {
    switch (panel.type) {
      case "settings": return settingsPanel();
      case "stats": return statsPanel();
      case "activities": return activitiesPanel();
      case "event": return eventPanel();
      case "automation": return automationPanel();
      case "person": return personPanel(panel.person);
      case "career": return careerPanel();
      case "home":
      case "property": return homePanel();
      case "car": return carPanel();
      case "stocks": return stocksPanel();
      case "last-ledger": return { title: T.finances.lastMonth, glyph: "history", body: ledgerList(game.priorLedger) };
      case "confirm": return confirmationPanel();
      default: return null;
    }
  }

  function renderPanel() {
    const contents = panel && panelContents();
    if (!contents) return;
    const active = document.activeElement;
    const focus = focusedAction(active);
    const field = popup.contains(active) ? active.dataset.field : null;
    const scroll = popup.querySelector(".popup-body")?.scrollTop ?? 0;
    popup.className = "popup" + (contents.wide ? " wide" : "");
    popup.innerHTML = `<div class="popup-heading">
        <div>${tone(contents.glyph)}<h2 id="popup-title">${e(contents.title)}</h2></div>
        <button class="icon-button quiet" type="button" data-action="close" aria-label="${e(T.common.close)}">${icon("close", 20)}</button>
      </div><div class="popup-body">${contents.body}</div><div class="popup-feedback" role="status" aria-live="polite"></div>`;
    popup.querySelector(".popup-body").scrollTop = scroll;
    if (!popup.open) {
      popup.showModal();
    } else if (field) {
      [...popup.querySelectorAll("select")].find(select => select.dataset.field === field)?.focus({ preventScroll: true });
    } else if (focus) {
      focusAction(focus, popup);
    }
  }

  function openPanel(type, argument) {
    if (!game && type !== "settings") return;
    if (type === "event" && !G.nextEvent(game)) return;
    if (["home", "property", "car", "stocks"].includes(type) && (!G.adult(game) || game.dead)) return;
    if (!popup.open) previousFocus = focusedAction(document.activeElement);
    pauseClock();
    const playing = montagePlaying;
    stopMontage();
    if (playing) render();
    panel = { type };
    if (type === "person") panel.person = argument;
    if (type === "home" || type === "property") {
      panel.location = { ...game.location };
      panel.mode = "rent";
    }
    renderPanel();
  }

  function confirmOperation(title, body, operation) {
    if (!popup.open) previousFocus = focusedAction(document.activeElement);
    pauseClock();
    if (montagePlaying) {
      stopMontage();
      render();
    }
    panel = { type: "confirm", title, body, operation, previous: panel };
    renderPanel();
  }

  function closePanel(returnToPrevious = true) {
    if (returnToPrevious && panel?.type === "confirm" && panel.previous) {
      panel = panel.previous;
      renderPanel();
      return;
    }
    panel = null;
    if (popup.open) popup.close();
    popup.replaceChildren();
    focusAction(previousFocus, document);
    previousFocus = null;
  }

  function focusedAction(element) {
    if (!element?.dataset.action) return null;
    const { action, value, extra } = element.dataset;
    return { action, value, extra };
  }

  function focusAction(focus, root) {
    if (!focus) return;
    const button = Array.from(root.querySelectorAll("button[data-action]:not(:disabled)")).find(element =>
      element.dataset.action === focus.action && element.dataset.value === focus.value && element.dataset.extra === focus.extra);
    button?.focus({ preventScroll: true });
  }

  const screens = { life: lifeScreen, relationships: relationsScreen, finances: financesScreen, journal: journalScreen, society: societyScreen };

  function render() {
    const active = document.activeElement;
    const focus = !popup.contains(active) ? focusedAction(active) : null;
    renderHeader();
    renderFooter();
    app.className = "container " + (game ? "view-" + view : "view-profile");
    if (!game) {
      app.innerHTML = profileScreen();
    } else if (view === "life" && game.dead) {
      app.innerHTML = endingScreen();
    } else {
      app.innerHTML = (view !== "life" && !game.dead ? clockMarkup() : "") + screens[view]();
      syncClock();
    }
    focusAction(focus, document);
  }

  function changed(result, { message, dismiss = false } = {}) {
    if (!result) return false;
    persist();
    render();
    if (dismiss && popup.open) closePanel(false);
    else if (popup.open) renderPanel();
    if (message) tell(message);
    return true;
  }

  function navigate(target) {
    if (!game || !screens[target] || view === target) {
      if (target === "life") window.scrollTo(0, 0);
      return;
    }
    stopMontage();
    view = target;
    render();
    window.scrollTo(0, 0);
    app.focus({ preventScroll: true });
  }

  function startOver() {
    stopMontage();
    closePanel(false);
    game = null;
    draft = newDraft();
    view = "life";
    resumeAfterChoice = false;
    speed = D.clock.defaultSpeed;
    group = logFilter = "all";
    logPage = montageIndex = 0;
    persist();
    render();
    window.scrollTo(0, 0);
    document.querySelector("#char-name").focus({ preventScroll: true });
  }

  async function fetched(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(String(response.status));
    return response;
  }

  async function embeddedFile(url) {
    const file = await (await fetched(url)).blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  let exporting = false;
  async function exportGame() {
    if (exporting) return;
    exporting = true;
    tell(T.settings.exportBusy);
    try {
      const clone = document.documentElement.cloneNode(true);
      for (const id of ["app", "site-header", "site-footer", "popup", "toast"]) clone.querySelector("#" + id).replaceChildren();
      clone.querySelector("#popup").removeAttribute("open");
      clone.querySelector("#toast").removeAttribute("class");
      const styleLink = clone.querySelector("link[data-game-style]");
      const scripts = [...clone.querySelectorAll("script[src][data-game-code]")];
      if (styleLink) {
        const art = Promise.all(entries(D.meta.art).map(async ([id, url]) => [id, await embeddedFile(url)]));
        const [css, font, license, files, photos] = await Promise.all([
          fetched(styleLink.getAttribute("href")).then(file => file.text()), embeddedFile(D.meta.font),
          fetched(D.meta.fontLicense).then(file => file.text()),
          Promise.all(scripts.map(script => fetched(script.getAttribute("src")).then(file => file.text()))), art
        ]);
        const style = document.createElement("style");
        style.textContent = "/*\n" + license + "\n*/\n" + css.replace(D.meta.font, font);
        styleLink.replaceWith(style);
        const assets = document.createElement("script");
        assets.textContent = "window.GAME_IMAGES = " + JSON.stringify(Object.fromEntries(photos)) + ";";
        scripts[0].before(assets);
        scripts.forEach((script, index) => {
          script.removeAttribute("src");
          script.textContent = files[index].replace(new RegExp("</" + "script", "gi"), "<\\/" + "script");
        });
      }
      const url = URL.createObjectURL(new Blob(["<!doctype html>\n", clone.outerHTML], { type: "text/html;charset=utf-8" }));
      const link = document.createElement("a");
      link.href = url;
      link.download = T.settings.exportName;
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), D.clock.downloadCleanupMs);
      tell(T.settings.exportDone);
    } catch {
      tell(T.settings.exportFail);
    } finally {
      exporting = false;
    }
  }

  const actions = {
    navigate: navigate,
    open: openPanel,
    close: () => closePanel(),
    clock: toggleClock,
    month: () => { pauseClock(false); advanceTime(1); },
    speed: value => { if (D.clock.speeds.includes(Number(value))) { speed = Number(value); syncClock(); } },
    choose: (id, index) => resolveEvent(id, Number(index)),
    "toggle-automation": () => changed(G.toggleAutomation(game)),
    "quick-contacts": () => {
      const section = document.querySelector("#life-contacts");
      section?.scrollIntoView({ block: "start" });
      section?.focus({ preventScroll: true });
    },
    activity: id => {
      const name = findId(D.activities, id)?.name;
      if (G.doActivity(game, id)) changed(true, { message: activityResult(fill(T.life.activityDone, { name })) });
    },
    interact: (id, person) => {
      const repeated = D.relationshipActions[id];
      const message = repeated ? fill(T.relations.actionDone, { ...G.personText(G.personById(game, person)), action: repeated.label }) : undefined;
      if (G.interact(game, person, id)) changed(true, { message: message && activityResult(message) });
    },
    separate: id => confirmOperation(T.relations.breakHeading,
      fill(T.relations.breakBody, G.personText(G.personById(game, id))), () => changed(G.interact(game, id, "separate"), { dismiss: true })),
    "relation-filter": value => { group = value; render(); },
    "log-filter": value => { logFilter = value; logPage = 0; render(); },
    "log-page": value => { logPage = Math.max(0, logPage + Number(value)); render(); },
    "home-mode": value => { panel.mode = value; renderPanel(); },
    "home-buy": value => changed(G.move(game, panel.location, value, panel.type === "property" ? "property" : panel.mode), {
      dismiss: true, message: panel.type === "property" ? T.finances.propertyBought : T.finances.houseMove
    }),
    "home-family": () => changed(G.move(game, panel.location, null, "family"), { dismiss: true, message: T.finances.houseMove }),
    "car-buy": value => changed(G.buyCar(game, value), { message: T.finances.carBought, dismiss: true }),
    "sell-car": () => confirmOperation(T.finances.sellCar, fill(T.finances.saleBody, { amount: won(G.vehicleValue(game)) }),
      () => changed(G.sellCar(game), { dismiss: true, message: T.finances.carSold })),
    "sell-property": () => confirmOperation(T.finances.sellProperty,
      fill(T.finances.saleBody, { amount: won(G.homeValue(game, game.property) * (1 - E.housing.saleFee)) }),
      () => changed(G.sellProperty(game), { dismiss: true, message: T.finances.propertySold })),
    "stock-sell": value => changed(G.trade(game, value, null)),
    apply: id => {
      const result = G.hire(game, id);
      changed(result, { message: result === "hired" ? T.career.hired : T.career.failed });
    },
    enroll: id => changed(G.enroll(game, id), { message: T.career.enrolled }),
    "career-action": id => changed(G.careerAction(game, id)),
    "career-confirm": id => confirmOperation(T.career[id + "Confirm"], T.career[id + "Body"],
      () => changed(G.careerAction(game, id), { dismiss: true })),
    restart: () => confirmOperation(T.settings.restartTitle, T.settings.restartBody, startOver),
    confirm: () => panel?.operation(),
    scene: value => sceneTo(montageIndex + Number(value)),
    "scene-jump": value => sceneTo(Number(value)),
    "scene-last": () => sceneTo(game.memories.length - 1),
    montage: () => {
      if (montagePlaying) { stopMontage(); render(); }
      else playMontage();
    },
    "roll-genes": () => {
      draft.genes = G.rollGenes();
      document.querySelector("#genes-card").innerHTML = genesCard();
      document.querySelector('#genes-card [data-action="roll-genes"]').focus({ preventScroll: true });
    },
    "roll-mbti": () => {
      draft.mbti = G.rollMbti(draft.mbti);
      document.querySelector("#personality-card").innerHTML = personalityCard();
      document.querySelector('#personality-card [data-action="roll-mbti"]').focus({ preventScroll: true });
    },
    export: exportGame
  };

  document.addEventListener("click", event => {
    const target = event.target.closest?.("button[data-action]");
    if (target && !target.disabled) actions[target.dataset.action]?.(target.dataset.value, target.dataset.extra);
  });

  popup.addEventListener("click", event => {
    if (event.target !== popup) return;
    const box = popup.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) closePanel();
  });

  popup.addEventListener("cancel", event => {
    event.preventDefault();
    closePanel();
  });

  document.addEventListener("keydown", event => {
    if (event.code !== "Space" || event.repeat || event.ctrlKey || event.altKey || event.metaKey || !game || popup.open) return;
    if (event.target.closest?.("input,select,textarea,[contenteditable]")) return;
    event.preventDefault();
    if (game.dead && view === "life") actions.montage();
    else toggleClock();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && running) pauseClock();
    if (document.hidden && montagePlaying) { stopMontage(); render(); }
  });

  document.addEventListener("change", event => {
    const field = event.target;
    if (field.dataset.recurring) {
      const { recurring, id, person } = field.dataset;
      if (changed(G.setScheduled(game, recurring, id, person, field.checked))) {
        const root = popup.open ? popup : app;
        [...root.querySelectorAll("input[data-recurring]")].find(input =>
          input.dataset.recurring === recurring && input.dataset.id === id && input.dataset.person === person)?.focus({ preventScroll: true });
      }
      return;
    }
    const form = field.closest?.("#profile-form");
    if (form && field.name === "region") {
      draft.region = field.value;
      draft.district = G.districts(draft.region)[0];
      form.elements.district.innerHTML = districtOptions(draft, G.start);
    }
    if (form && field.name === "district") draft.district = field.value;
    if (form && ["month", "day"].includes(field.name)) {
      const month = Number(form.elements.month.value);
      const days = G.daysIn(G.birthYear, month);
      const day = Math.min(days, Number(form.elements.day.value));
      if (field.name === "month") form.elements.day.innerHTML = G.dateRange(1, days).map(value =>
        option(value, value + T.profile.day, day)).join("");
      document.querySelector("#profile-age").innerHTML = ageTag({ year: G.birthYear, month, day }, G.start);
    }
    if (field.dataset.field === "home-region") {
      panel.location.region = field.value;
      panel.location.district = G.districts(field.value, game.date)[0];
      renderPanel();
    }
    if (field.dataset.field === "home-district") {
      panel.location.district = field.value;
      renderPanel();
    }
  });

  document.addEventListener("input", event => {
    const field = event.target;
    if (field.name !== "investment") return;
    const digits = field.value.replace(/\D/g, "");
    field.value = digits ? n(Number(digits)) : "";
  });

  document.addEventListener("submit", event => {
    const form = event.target;
    if (form.id === "profile-form") {
      event.preventDefault();
      const values = new FormData(form);
      try {
        game = G.create({
          ...draft, name: values.get("character"), gender: values.get("gender"),
          birth: { month: Number(values.get("month")), day: Number(values.get("day")) },
          region: values.get("region"), district: values.get("district")
        });
      } catch {
        const feedback = document.querySelector("#form-feedback");
        feedback.textContent = T.profile.formError;
        feedback.classList.add("form-error");
        document.querySelector("#char-name").focus();
        return;
      }
      changed(true);
      window.scrollTo(0, 0);
      app.focus({ preventScroll: true });
    }
    if (form.classList.contains("stock-form")) {
      event.preventDefault();
      const amount = Number(form.elements.investment.value.replace(/\D/g, ""));
      if (!changed(G.trade(game, form.dataset.asset, amount))) tell(T.finances.investmentError);
    }
  });

  window.addEventListener("storage", event => {
    if (event.key !== D.meta.saveKey) return;
    const updated = G.restore(event.newValue);
    if (!updated && event.newValue) return;
    pauseClock(false);
    stopMontage();
    closePanel(false);
    if (!updated || updated.lifeId !== game?.lifeId) {
      view = "life";
      montageIndex = 0;
    }
    game = updated;
    resumeAfterChoice = false;
    render();
  });

  document.title = D.meta.title;
  const description = document.createElement("meta");
  description.name = "description";
  description.content = D.meta.description;
  if (!document.head.querySelector('meta[name="description"]')) document.head.append(description);
  render();
})();
