/* NisiOS 3 — window manager, desktop, dock, spotlight, impostazioni */

const OS = (function () {
  const $ = s => document.querySelector(s);
  const DEFAULTS = { theme: "dark", accent: "#5b8cff", wallpaper: "aurora", reduceMotion: false, widgets: true };
  const DESKTOP_APPS = ["about", "experience", "skills", "certs", "projects", "refs", "resume", "files", "terminal", "contact"];
  const DOCK_APPS = ["about", "experience", "skills", "certs", "files", "terminal", "resume", "contact", "settings"];
  const MOBILE_DOCK = ["about", "experience", "terminal", "contact"];

  let settings = Object.assign({}, DEFAULTS);
  try { Object.assign(settings, JSON.parse(localStorage.getItem("nisios-settings") || "{}")); } catch (e) { /* ignore */ }

  const wins = new Map(); // id -> { el, body, min, max, prev }
  let z = 100;
  let focused = null;
  let cascade = 0;

  const isMobile = () => window.matchMedia("(max-width: 760px)").matches;
  const reduced = () => settings.reduceMotion || window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- impostazioni ---------- */
  function applySettings() {
    const root = document.documentElement;
    const theme = settings.theme === "auto" ? (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark") : settings.theme;
    root.dataset.theme = theme;
    root.style.setProperty("--accent", settings.accent);
    root.dataset.wallpaper = settings.wallpaper;
    root.classList.toggle("reduce-motion", !!settings.reduceMotion);
    root.classList.toggle("no-widgets", !settings.widgets);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === "light" ? "#eef1f6" : "#0b0d12";
  }
  function save() { try { localStorage.setItem("nisios-settings", JSON.stringify(settings)); } catch (e) { /* ignore */ } }
  function setSetting(k, v) { settings[k] = v; save(); applySettings(); }
  function resetSettings() { Object.keys(settings).forEach(k => delete settings[k]); Object.assign(settings, DEFAULTS); save(); applySettings(); }

  /* ---------- boot & lock ---------- */
  function boot(fast) {
    const bootEl = $("#boot"), log = $("#boot-log");
    bootEl.classList.remove("hidden", "out");
    $("#lock").classList.add("hidden");
    $("#desktop").classList.add("hidden");
    log.textContent = "";
    const lines = [
      "[ ok ] Caricamento kernel nisi-3.0 …",
      "[ ok ] Montaggio /home/davide",
      "[ ok ] Active Directory: dominio NISI.LOCAL raggiungibile",
      "[ ok ] Sincronizzazione Microsoft 365",
      "[ ok ] Verifica backup Veeam: 100%",
      "[ ok ] " + EXPERIENCE.length + " esperienze · " + CERTS.length + " certificazioni caricate",
      "[ ok ] Avvio interfaccia grafica"
    ];
    const step = fast ? 70 : 230;
    bootEl.style.setProperty("--boot-dur", (lines.length * step + 300) + "ms");
    lines.forEach((l, i) => setTimeout(() => { log.textContent += l + "\n"; }, 200 + i * step));
    setTimeout(() => {
      bootEl.classList.add("out");
      setTimeout(() => { bootEl.classList.add("hidden"); showLock(); }, 500);
    }, 400 + lines.length * step);
    try { sessionStorage.setItem("nisios-booted", "1"); } catch (e) { /* ignore */ }
  }

  function showLock() {
    const lock = $("#lock");
    lock.classList.remove("hidden", "out");
    $("#desktop").classList.add("hidden");
    const unlock = () => {
      document.removeEventListener("keydown", onKey);
      lock.removeEventListener("click", unlock);
      lock.classList.add("out");
      setTimeout(() => { lock.classList.add("hidden"); showDesktop(); }, 450);
    };
    const onKey = e => { if (!e.metaKey && !e.ctrlKey) unlock(); };
    lock.addEventListener("click", unlock);
    document.addEventListener("keydown", onKey);
  }

  let firstDesktop = true;
  function showDesktop() {
    const d = $("#desktop");
    d.classList.remove("hidden");
    d.classList.add("enter");
    setTimeout(() => d.classList.remove("enter"), 700);
    if (firstDesktop) {
      firstDesktop = false;
      setTimeout(() => {
        if (!isMobile()) open("about");
        toast("Benvenuto in NisiOS", "Esplora il CV di " + PROFILE.name.split(" ")[0] + (isMobile() ? " — tocca un'app per iniziare." : " — premi Ctrl+K per cercare."), "star");
      }, 500);
      setTimeout(() => toast("Suggerimento", "Apri il Terminale e prova: neofetch", "terminal", "terminal"), 5200);
    }
  }

  /* ---------- clock ---------- */
  function tick() {
    const n = new Date();
    const hm = n.toLocaleTimeString("it-IT", { hour: "2-digit", minute: "2-digit" });
    $("#lock-time").textContent = hm;
    $("#lock-date").textContent = n.toLocaleDateString("it-IT", { weekday: "long", day: "numeric", month: "long" });
    $("#mb-clock").textContent = isMobile() ? hm : n.toLocaleDateString("it-IT", { weekday: "short", day: "numeric", month: "short" }) + "  " + hm;
  }

  /* ---------- desktop ---------- */
  function buildDesktop() {
    $("#lock-name").textContent = PROFILE.name;
    $("#lock-role").textContent = PROFILE.role + " · " + PROFILE.company;
    $("#lock-avatar").textContent = PROFILE.initials;
    $("#mb-search").innerHTML = svg("search");
    $("#mb-wifi").innerHTML = svg("wifi");
    $("#mb-batt").innerHTML = svg("battery");
    $("#sl-ico").innerHTML = svg("search");

    $("#mb-menus").innerHTML =
      '<button type="button" data-menu="file">File</button><button type="button" data-menu="window">Finestra</button><button type="button" data-menu="help">Aiuto</button>';

    const icons = $("#icons");
    icons.innerHTML = DESKTOP_APPS.map(id => {
      const a = APPS[id];
      return '<button type="button" class="dicon" data-app="' + id + '">' + appTile(a) + "<span>" + a.title.replace(".pdf", "") + "</span></button>";
    }).join("") + '<button type="button" class="dicon only-mobile" data-app="settings">' + appTile(APPS.settings) + "<span>Impostazioni</span></button>";
    icons.addEventListener("click", e => {
      const b = e.target.closest(".dicon"); if (!b) return;
      if (isMobile() || isTouch()) return open(b.dataset.app);
      icons.querySelectorAll(".dicon").forEach(x => x.classList.toggle("sel", x === b));
    });
    icons.addEventListener("dblclick", e => { const b = e.target.closest(".dicon"); if (b && !isMobile()) open(b.dataset.app); });
    icons.addEventListener("keydown", e => { const b = e.target.closest(".dicon"); if (b && e.key === "Enter") open(b.dataset.app); });

    buildWidgets();
    buildDock();
  }

  function buildWidgets() {
    const cur = EXPERIENCE[0];
    $("#widgets").innerHTML =
      '<div class="widget w-profile">' +
        '<div class="avatar">' + PROFILE.initials + "</div>" +
        '<div><b>' + PROFILE.name + '</b><span>' + PROFILE.role + " · " + PROFILE.company + "</span></div>" +
        '<span class="w-status"><i></i> Attivo da ' + fmtYM(cur.start) + "</span>" +
      "</div>" +
      '<div class="widget w-stats">' +
        '<div><b>' + totalYears() + '+</b><span>anni IT</span></div>' +
        '<div><b>' + companyCount() + "</b><span>aziende</span></div>" +
        '<div><b>' + CERTS.length + "</b><span>cert.</span></div>" +
      "</div>" +
      '<div class="widget w-now"><p class="w-h">Ora in carica</p><b>' + cur.title + "</b><span>" + cur.company + " · " + fmtDuration(monthsBetween(cur.start, null)) + "</span>" +
        '<button type="button" class="w-link" data-app="experience">Vedi carriera ' + svg("right") + "</button></div>" +
      '<div class="widget w-quote"><p>“' + RECOMMENDATIONS[0].text.split(". ")[1] + ".”</p><span>— " + RECOMMENDATIONS[0].author + "</span></div>";
    $("#widgets").addEventListener("click", e => { const b = e.target.closest("[data-app]"); if (b) open(b.dataset.app); });
  }

  function buildDock() {
    const dock = $("#dock");
    const list = isMobile() ? MOBILE_DOCK : DOCK_APPS;
    dock.innerHTML = '<div class="dock-inner">' + list.map((id, i) =>
      (id === "settings" ? '<span class="dock-sep"></span>' : "") +
      '<button type="button" class="dock-item" data-app="' + id + '" aria-label="' + APPS[id].title + '"><span class="dock-tip">' + APPS[id].title + "</span>" + appTile(APPS[id]) + '<i class="dock-dot"></i></button>'
    ).join("") + "</div>";
    dock.onclick = e => {
      const b = e.target.closest(".dock-item"); if (!b) return;
      const id = b.dataset.app, w = wins.get(id);
      if (!w) open(id);
      else if (w.min) restore(id);
      else if (focused === id && !isMobile()) minimize(id);
      else focus(id);
    };
    updateDock();
  }
  function updateDock() {
    document.querySelectorAll(".dock-item").forEach(b => {
      const w = wins.get(b.dataset.app);
      b.classList.toggle("running", !!w);
      b.classList.toggle("active", !!w && focused === b.dataset.app && !w.min);
    });
  }

  /* ---------- finestre ---------- */
  function open(id, payload) {
    const app = APPS[id];
    if (!app) return;
    closePopovers();
    if (wins.has(id)) {
      const w = wins.get(id);
      if (w.min) restore(id); else focus(id);
      if (app.onReopen) app.onReopen(w.body, payload);
      return;
    }
    const ws = $("#workspace").getBoundingClientRect();
    const W = Math.min(app.w, ws.width - 40), H = Math.min(app.h, ws.height - 30);
    const off = (cascade++ % 6) * 28;
    const left = Math.max(12, Math.min((ws.width - W) / 2 + off - 60, ws.width - W - 12));
    const top = Math.max(10, Math.min((ws.height - H) / 2 + off - 50, ws.height - H - 10));

    const el = h(
      '<section class="win" role="dialog" aria-label="' + esc(app.title) + '" data-app="' + id + '">' +
        '<header class="win-bar">' +
          '<div class="lights">' +
            '<button type="button" class="l-close" aria-label="Chiudi"></button>' +
            '<button type="button" class="l-min" aria-label="Riduci"></button>' +
            '<button type="button" class="l-max" aria-label="Ingrandisci"></button>' +
          "</div>" +
          '<button type="button" class="win-back" aria-label="Torna alla Home">' + svg("left") + " Home</button>" +
          '<div class="win-title">' + appTile(app, "xs") + "<span>" + esc(app.title) + "</span></div>" +
          '<div class="win-spacer"></div>' +
        "</header>" +
        '<div class="win-body"></div>' +
        '<div class="win-rs" aria-hidden="true"></div>' +
      "</section>"
    );
    el.style.cssText = "left:" + left + "px;top:" + top + "px;width:" + W + "px;height:" + H + "px";
    $("#windows").appendChild(el);
    const body = el.querySelector(".win-body");
    const w = { el, body, min: false, max: false, prev: null };
    wins.set(id, w);

    app.render(body, payload);
    if (app.onOpen) app.onOpen(body, payload);

    el.querySelector(".l-close").onclick = e => { e.stopPropagation(); close(id); };
    el.querySelector(".l-min").onclick = e => { e.stopPropagation(); minimize(id); };
    el.querySelector(".l-max").onclick = e => { e.stopPropagation(); toggleMax(id); };
    el.querySelector(".win-back").onclick = e => { e.stopPropagation(); minimize(id); };
    el.addEventListener("pointerdown", () => focus(id), true);
    body.addEventListener("click", e => { const b = e.target.closest("[data-open]"); if (b) open(b.dataset.open); });
    makeDraggable(w, id);
    makeResizable(w);

    if (!reduced()) { el.classList.add("opening"); setTimeout(() => el.classList.remove("opening"), 320); }
    focus(id);
  }

  function focus(id) {
    const w = wins.get(id); if (!w) return;
    w.el.style.zIndex = ++z;
    focused = id;
    wins.forEach((x, k) => x.el.classList.toggle("focused", k === id));
    $("#mb-app").textContent = APPS[id].title.replace(".pdf", "");
    updateDock();
  }
  function focusTop() {
    let best = null, bz = -1;
    wins.forEach((w, k) => { if (!w.min && +w.el.style.zIndex > bz) { bz = +w.el.style.zIndex; best = k; } });
    if (best) focus(best);
    else { focused = null; $("#mb-app").textContent = "Desktop"; wins.forEach(x => x.el.classList.remove("focused")); updateDock(); }
  }
  function close(id) {
    const w = wins.get(id); if (!w) return;
    wins.delete(id);
    const done = () => { w.el.remove(); };
    if (reduced()) done(); else { w.el.classList.add("closing"); setTimeout(done, 200); }
    focusTop();
  }
  function minimize(id) {
    const w = wins.get(id); if (!w || w.min) return;
    w.min = true;
    const dockItem = document.querySelector('.dock-item[data-app="' + id + '"]');
    if (dockItem && !reduced()) {
      const r = w.el.getBoundingClientRect(), d = dockItem.getBoundingClientRect();
      w.el.style.setProperty("--tx", (d.left + d.width / 2 - (r.left + r.width / 2)) + "px");
      w.el.style.setProperty("--ty", (d.top - (r.top + r.height / 2)) + "px");
    } else { w.el.style.setProperty("--tx", "0px"); w.el.style.setProperty("--ty", "60px"); }
    w.el.classList.add("minimized");
    focusTop();
  }
  function restore(id) {
    const w = wins.get(id); if (!w) return;
    w.min = false;
    w.el.classList.remove("minimized");
    focus(id);
  }
  function toggleMax(id) {
    const w = wins.get(id); if (!w || isMobile()) return;
    w.max = !w.max;
    w.el.classList.add("animating");
    w.el.classList.toggle("max", w.max);
    setTimeout(() => w.el.classList.remove("animating"), 260);
  }

  function makeDraggable(w, id) {
    const bar = w.el.querySelector(".win-bar");
    let sx, sy, ox, oy, dragging = false;
    bar.addEventListener("dblclick", e => { if (!e.target.closest("button")) toggleMax(id); });
    bar.addEventListener("pointerdown", e => {
      if (e.target.closest("button") || isMobile() || e.button !== 0) return;
      if (w.max) return;
      dragging = true; sx = e.clientX; sy = e.clientY; ox = w.el.offsetLeft; oy = w.el.offsetTop;
      bar.setPointerCapture(e.pointerId);
      w.el.classList.add("dragging");
    });
    bar.addEventListener("pointermove", e => {
      if (!dragging) return;
      const ws = $("#workspace").getBoundingClientRect();
      const nx = Math.max(-w.el.offsetWidth + 80, Math.min(ox + e.clientX - sx, ws.width - 80));
      const ny = Math.max(0, Math.min(oy + e.clientY - sy, ws.height - 40));
      w.el.style.left = nx + "px"; w.el.style.top = ny + "px";
    });
    const end = () => { dragging = false; w.el.classList.remove("dragging"); };
    bar.addEventListener("pointerup", end);
    bar.addEventListener("pointercancel", end);
  }
  function makeResizable(w) {
    const rs = w.el.querySelector(".win-rs");
    let sx, sy, sw, sh, on = false;
    rs.addEventListener("pointerdown", e => {
      if (w.max || isMobile()) return;
      e.stopPropagation();
      on = true; sx = e.clientX; sy = e.clientY; sw = w.el.offsetWidth; sh = w.el.offsetHeight;
      rs.setPointerCapture(e.pointerId);
    });
    rs.addEventListener("pointermove", e => {
      if (!on) return;
      w.el.style.width = Math.max(340, sw + e.clientX - sx) + "px";
      w.el.style.height = Math.max(240, sh + e.clientY - sy) + "px";
    });
    rs.addEventListener("pointerup", () => { on = false; });
  }

  /* ---------- notifiche ---------- */
  function toast(title, text, icon, app) {
    const t = h('<div class="toast" role="status"><span class="toast-ico">' + svg(icon || "info") + '</span><div><b>' + esc(title) + "</b><p>" + esc(text) + '</p></div><button type="button" class="toast-x" aria-label="Chiudi">×</button></div>');
    $("#toasts").appendChild(t);
    const kill = () => { t.classList.add("out"); setTimeout(() => t.remove(), 300); };
    t.querySelector(".toast-x").onclick = e => { e.stopPropagation(); kill(); };
    if (app) { t.classList.add("clickable"); t.onclick = () => { open(app); kill(); }; }
    setTimeout(kill, 6000);
  }

  /* ---------- popover: menu di sistema, menu, contestuale ---------- */
  function closePopovers() {
    ["#sysmenu", "#ctxmenu", "#panel"].forEach(s => $(s).classList.add("hidden"));
    document.querySelectorAll("#mb-menus button, #mb-logo").forEach(b => b.classList.remove("on"));
  }
  function showMenu(el, items, x, y) {
    el.innerHTML = items.map(it => it === "-" ? '<hr>' :
      '<button type="button" data-i="' + items.indexOf(it) + '"' + (it.disabled ? " disabled" : "") + ">" + (it.icon ? svg(it.icon) : '<span class="ico"></span>') + "<span>" + it.label + "</span>" + (it.kbd ? "<kbd>" + it.kbd + "</kbd>" : "") + "</button>").join("");
    el.classList.remove("hidden");
    const r = el.getBoundingClientRect();
    el.style.left = Math.max(6, Math.min(x, window.innerWidth - r.width - 6)) + "px";
    el.style.top = Math.max(6, Math.min(y, window.innerHeight - r.height - 6)) + "px";
    el.onclick = e => {
      const b = e.target.closest("[data-i]"); if (!b) return;
      closePopovers();
      items[+b.dataset.i].run();
    };
  }
  const SYS_ITEMS = () => [
    { label: "Info su NisiOS", icon: "info", run: about },
    { label: "Impostazioni…", icon: "sliders", run: () => open("settings") },
    "-",
    { label: "Cerca", icon: "search", kbd: "Ctrl K", run: openSpotlight },
    { label: "Profilo LinkedIn", icon: "external", run: () => window.open(PROFILE.linkedin, "_blank", "noopener") },
    "-",
    { label: "Blocca schermo", icon: "lock", run: lock },
    { label: "Riavvia…", icon: "power", run: reboot }
  ];
  const MENUS = {
    file: () => [
      { label: "Nuova finestra Terminale", icon: "terminal", run: () => open("terminal") },
      { label: "Esplora file", icon: "folder", run: () => open("files") },
      { label: "Apri curriculum.pdf", icon: "file", run: () => open("resume") },
      "-",
      { label: "Chiudi finestra", icon: "", kbd: "Alt W", disabled: !focused, run: () => focused && close(focused) }
    ],
    window: () => {
      const list = [];
      wins.forEach((w, k) => list.push({ label: APPS[k].title + (w.min ? " (ridotta)" : ""), icon: APPS[k].icon, run: () => (w.min ? restore(k) : focus(k)) }));
      return [
        { label: "Riduci", icon: "", disabled: !focused, run: () => focused && minimize(focused) },
        { label: "Ingrandisci", icon: "", disabled: !focused, run: () => focused && toggleMax(focused) },
        { label: "Mostra desktop", icon: "grid", run: () => Array.from(wins.keys()).forEach(minimize) },
        { label: "Chiudi tutte", icon: "", disabled: !wins.size, run: () => Array.from(wins.keys()).forEach(close) }
      ].concat(list.length ? ["-"].concat(list) : []);
    },
    help: () => [
      { label: "Tour rapido", icon: "star", run: tour },
      { label: "Comandi del terminale", icon: "terminal", run: () => { open("terminal"); } },
      { label: "Scorciatoie da tastiera", icon: "info", run: () => toast("Scorciatoie", "Ctrl+K cerca · Alt+W chiude · Esc chiude i menu · doppio clic sulla barra ingrandisce", "info") }
    ]
  };
  function about() {
    const p = $("#panel");
    p.innerHTML = '<div class="about-os"><div class="boot-mark sm"><span>DN</span></div><h2>Nisi<b>OS</b> 3.0</h2>' +
      '<p class="muted">Il sistema operativo che racconta ' + PROFILE.name + ".</p>" +
      '<dl><dt>Utente</dt><dd>' + PROFILE.name + "</dd><dt>Ruolo</dt><dd>" + PROFILE.role + "</dd><dt>Uptime</dt><dd>" + totalYears() + "+ anni nell'IT</dd><dt>Build</dt><dd>HTML · CSS · JS vanilla</dd></dl>" +
      '<button class="btn primary" type="button" data-x>OK</button></div>';
    p.classList.remove("hidden");
    p.querySelector("[data-x]").onclick = closePopovers;
  }
  function tour() {
    const steps = [
      ["Su di me", "Parti da qui: chi sono e cosa faccio.", "about"],
      ["Carriera", "Ogni ruolo è espandibile con dettagli e tecnologie.", "experience"],
      ["Terminale", "Per i più tecnici: ls, cat, tree, neofetch…", "terminal"]
    ];
    steps.forEach((s, i) => setTimeout(() => { open(s[2]); toast(s[0], s[1], APPS[s[2]].icon); }, i * 2200));
  }

  /* ---------- spotlight ---------- */
  let slIndex = [];
  function buildIndex() {
    slIndex = [];
    Object.keys(APPS).filter(k => !APPS[k].hidden).forEach(k => slIndex.push({ kind: "App", label: APPS[k].title, sub: "Applicazione", icon: APPS[k].icon, app: k, terms: APPS[k].title + " " + k }));
    EXPERIENCE.forEach(e => slIndex.push({ kind: "Carriera", label: e.company, sub: e.title + " · " + periodLabel(e), icon: "briefcase", app: "experience", payload: { id: e.id }, terms: [e.company, e.title, e.summary, e.bullets.join(" "), e.tags.join(" ")].join(" ") }));
    CERTS.forEach(c => slIndex.push({ kind: "Certificazione", label: c.name, sub: c.issuer + " · " + fmtYM(c.date), icon: "award", app: "certs", terms: c.name + " " + c.issuer }));
    SKILLS.forEach(g => g.items.forEach(s => slIndex.push({ kind: "Competenza", label: s.name, sub: g.group + " · " + s.level + "%", icon: "chip", app: "skills", terms: s.name + " " + g.group })));
    PROJECTS.forEach(p => slIndex.push({ kind: "Progetto", label: p.name, sub: p.company, icon: "layers", app: "projects", terms: p.name + " " + p.summary + " " + p.tags.join(" ") }));
    RECOMMENDATIONS.forEach(r => slIndex.push({ kind: "Referenza", label: r.author, sub: r.relation, icon: "quote", app: "refs", terms: r.author + " " + r.text }));
  }
  let slSel = 0, slRes = [];
  function openSpotlight() {
    closePopovers();
    $("#spotlight").classList.remove("hidden");
    const inp = $("#sl-input");
    inp.value = "";
    renderSpotlight("");
    setTimeout(() => inp.focus(), 20);
  }
  function closeSpotlight() { $("#spotlight").classList.add("hidden"); }
  function renderSpotlight(q) {
    const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
    const nq = norm(q.trim());
    if (!nq) slRes = slIndex.filter(x => x.kind === "App").slice(0, 8);
    else {
      slRes = slIndex.map(x => {
        const l = norm(x.label), t = norm(x.terms);
        const score = l.startsWith(nq) ? 3 : l.includes(nq) ? 2 : t.includes(nq) ? 1 : 0;
        return { x, score };
      }).filter(r => r.score).sort((a, b) => b.score - a.score).slice(0, 9).map(r => r.x);
    }
    slSel = 0;
    $("#sl-results").innerHTML = slRes.length ? slRes.map((r, i) =>
      '<button type="button" class="sl-item' + (i === 0 ? " on" : "") + '" data-i="' + i + '">' +
        (r.kind === "App" ? appTile(APPS[r.app], "sm") : '<span class="sl-kind-ico">' + svg(r.icon) + "</span>") +
        '<span class="sl-txt"><b>' + esc(r.label) + "</b><small>" + esc(r.sub) + "</small></span><em>" + r.kind + "</em></button>"
    ).join("") : '<div class="sl-empty">Nessun risultato per “' + esc(q) + "”.<br><small>Prova: Veeam, Apple, TECMA, Active Directory…</small></div>";
  }
  function pickSpotlight(i) {
    const r = slRes[i]; if (!r) return;
    closeSpotlight();
    open(r.app, r.payload);
  }

  /* ---------- lock / reboot ---------- */
  function lock() { closePopovers(); showLock(); }
  function reboot() {
    closePopovers();
    Array.from(wins.keys()).forEach(k => { wins.get(k).el.remove(); wins.delete(k); });
    focused = null;
    firstDesktop = true;
    boot(false);
  }

  /* ---------- eventi globali ---------- */
  function bind() {
    $("#mb-logo").addEventListener("click", e => {
      e.stopPropagation();
      const was = !$("#sysmenu").classList.contains("hidden");
      closePopovers();
      if (was) return;
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.classList.add("on");
      showMenu($("#sysmenu"), SYS_ITEMS(), r.left, r.bottom + 6);
    });
    $("#mb-menus").addEventListener("click", e => {
      const b = e.target.closest("[data-menu]"); if (!b) return;
      e.stopPropagation();
      const was = b.classList.contains("on");
      closePopovers();
      if (was) return;
      b.classList.add("on");
      const r = b.getBoundingClientRect();
      showMenu($("#sysmenu"), MENUS[b.dataset.menu](), r.left, r.bottom + 6);
    });
    $("#mb-search").addEventListener("click", e => { e.stopPropagation(); openSpotlight(); });
    $("#mb-clock").addEventListener("click", e => { e.stopPropagation(); openSpotlight(); });

    $("#workspace").addEventListener("contextmenu", e => {
      if (e.target.closest(".win") || e.target.closest(".widget")) return;
      e.preventDefault();
      closePopovers();
      const wpKeys = Object.keys(WALLPAPERS);
      showMenu($("#ctxmenu"), [
        { label: "Cambia sfondo", icon: "image", run: () => { const k = wpKeys[(wpKeys.indexOf(settings.wallpaper) + 1) % wpKeys.length]; setSetting("wallpaper", k); toast("Sfondo", WALLPAPERS[k], "image"); } },
        { label: settings.theme === "light" ? "Tema scuro" : "Tema chiaro", icon: "eye", run: () => setSetting("theme", settings.theme === "light" ? "dark" : "light") },
        "-",
        { label: "Apri Terminale", icon: "terminal", run: () => open("terminal") },
        { label: "Esplora file", icon: "folder", run: () => open("files") },
        { label: "Impostazioni…", icon: "sliders", run: () => open("settings") },
        "-",
        { label: "Info su NisiOS", icon: "info", run: about }
      ], e.clientX, e.clientY);
    });

    document.addEventListener("click", e => {
      if (!e.target.closest(".popover") && !e.target.closest("#panel")) closePopovers();
      if (!e.target.closest(".dicon")) document.querySelectorAll(".dicon.sel").forEach(x => x.classList.remove("sel"));
    });
    $("#spotlight").addEventListener("click", e => {
      if (e.target.id === "spotlight") return closeSpotlight();
      const it = e.target.closest(".sl-item"); if (it) pickSpotlight(+it.dataset.i);
    });
    $("#sl-input").addEventListener("input", e => renderSpotlight(e.target.value));
    $("#sl-input").addEventListener("keydown", e => {
      const items = document.querySelectorAll(".sl-item");
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        if (!items.length) return;
        slSel = (slSel + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
        items.forEach((x, i) => x.classList.toggle("on", i === slSel));
        items[slSel].scrollIntoView({ block: "nearest" });
      } else if (e.key === "Enter") { pickSpotlight(slSel); }
    });

    document.addEventListener("keydown", e => {
      if ($("#desktop").classList.contains("hidden")) return;
      const k = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && (k === "k" || k === " ")) { e.preventDefault(); $("#spotlight").classList.contains("hidden") ? openSpotlight() : closeSpotlight(); }
      else if (e.key === "Escape") { closeSpotlight(); closePopovers(); }
      else if (e.altKey && k === "w" && focused) { e.preventDefault(); close(focused); }
    });

    let wasMobile = isMobile();
    window.addEventListener("resize", () => {
      const m = isMobile();
      if (m !== wasMobile) { wasMobile = m; buildDock(); }
      tick();
    });
    window.matchMedia("(prefers-color-scheme: light)").addEventListener("change", applySettings);
    window.addEventListener("afterprint", () => { $("#print-root").innerHTML = ""; });
  }

  /* ---------- init ---------- */
  function init() {
    applySettings();
    buildDesktop();
    buildIndex();
    bind();
    tick();
    setInterval(tick, 1000 * 15);
    let booted = false;
    try { booted = sessionStorage.getItem("nisios-booted") === "1"; } catch (e) { /* ignore */ }
    boot(booted);
  }

  document.addEventListener("DOMContentLoaded", init);

  return {
    open, close, minimize, restore, focus, toast, lock, reboot, setSetting, resetSettings,
    get settings() { return settings; }
  };
})();
