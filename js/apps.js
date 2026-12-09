/* NisiOS 3 — icone, applicazioni, file system virtuale, terminale */

/* ---------- helpers ---------- */
function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}
function h(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}
const isTouch = () => window.matchMedia("(pointer: coarse)").matches;

/* ---------- icone (SVG stroke 24x24) ---------- */
const ICONS = {
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>',
  chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
  award: '<circle cx="12" cy="9" r="6"/><path d="M8.5 14 7 22l5-3 5 3-1.5-8"/>',
  layers: '<path d="M12 3 2 8l10 5 10-5-10-5z"/><path d="m2 12.5 10 5 10-5"/><path d="m2 17 10 5 10-5"/>',
  quote: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><path d="M8 9h8M8 13h5"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6M9 9h2"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  terminal: '<path d="m5 8 4 4-4 4M12 17h7"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  sliders: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
  cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  printer: '<path d="M6 9V3h12v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M6 14h12v7H6z"/>',
  left: '<path d="m15 18-6-6 6-6"/>',
  up: '<path d="m18 15-6-6-6 6"/>',
  right: '<path d="m9 18 6-6-6-6"/>',
  wifi: '<path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r=".8" fill="currentColor"/>',
  battery: '<rect x="2" y="7" width="18" height="10" rx="2.5"/><path d="M22 11v2"/><rect x="4.5" y="9.5" width="11" height="5" rx="1" fill="currentColor" stroke="none"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  external: '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  power: '<path d="M12 2v10M18.4 6.6a9 9 0 1 1-12.8 0"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
  star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>'
};
function svg(name, cls) {
  return '<svg class="ico ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || "") + "</svg>";
}
function appTile(app, size) {
  return '<span class="tile ' + (size || "") + '" style="--g1:' + app.colors[0] + ';--g2:' + app.colors[1] + '">' + svg(app.icon) + "</span>";
}

/* ---------- file system virtuale ---------- */
function slug(s) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function wrapText(text, width) {
  const out = [];
  text.split("\n").forEach(par => {
    let line = "";
    par.split(" ").forEach(w => {
      if ((line + " " + w).trim().length > width) { out.push(line); line = w; }
      else line = (line + " " + w).trim();
    });
    out.push(line);
  });
  return out.join("\n");
}
function buildFS() {
  const dir = children => ({ type: "dir", children });
  const file = content => ({ type: "file", content });

  const carriera = {};
  EXPERIENCE.forEach((e, i) => {
    carriera[String(i + 1).padStart(2, "0") + "-" + slug(e.company) + ".txt"] = file(
      e.title + " — " + e.company + "\n" + periodLabel(e) + " (" + fmtDuration(monthsBetween(e.start, e.end)) + ")\n" +
      e.location + "\n\n" + wrapText(e.summary, 64) + "\n\n" + e.bullets.map(b => "• " + b).join("\n") + "\n\n#" + e.tags.join(" #")
    );
  });
  const certs = {};
  CERTS.forEach(c => {
    certs[slug(c.name).slice(0, 36) + ".cert"] = file(
      "CERTIFICAZIONE\n==============\n" + c.name + "\nEnte:    " + c.issuer + "\nRilascio: " + fmtYM(c.date) + "\nStato:   ✓ verificata (LinkedIn)"
    );
  });
  certs["corsi.txt"] = file("Corsi e formazione interna\n\n" + COURSES.map(c => "• " + c).join("\n"));
  const progetti = {};
  PROJECTS.forEach(p => {
    progetti[slug(p.name) + ".md"] = file(
      "# " + p.name + "\n" + p.company + " · " + periodLabel(p) + "\n\n" + wrapText(p.summary, 64) + "\n\n" +
      p.phases.map((ph, i) => "## " + (i + 1) + ". " + ph.t + "\n" + wrapText(ph.d, 64)).join("\n\n")
    );
  });
  const referenze = {};
  RECOMMENDATIONS.forEach(r => {
    referenze[slug(r.author) + ".txt"] = file("“" + wrapText(r.text, 64) + "”\n\n— " + r.author + " · " + r.relation);
  });

  return dir({
    home: dir({
      davide: dir({
        "about.txt": file(PROFILE.name + "\n" + PROFILE.role + " @ " + PROFILE.company + "\n" + PROFILE.location + "\n\n" + PROFILE.bio.map(p => wrapText(p, 64)).join("\n\n")),
        "contatti.txt": file("LinkedIn: " + PROFILE.linkedin + "\nSede:     " + PROFILE.location + "\n\nPer opportunità e collaborazioni scrivimi su LinkedIn."),
        "competenze.txt": file(SKILLS.map(g => "[" + g.group + "]\n" + g.items.map(s => "  " + s.name.padEnd(42, " ") + "█".repeat(Math.round(s.level / 10)) + "░".repeat(10 - Math.round(s.level / 10)) + " " + s.level + "%").join("\n")).join("\n\n")),
        "formazione.txt": file(PROFILE.education.school + " — " + PROFILE.education.field + "\n" + PROFILE.education.period + " · Votazione " + PROFILE.education.grade),
        "curriculum.pdf": { type: "link", app: "resume" },
        carriera: dir(carriera),
        certificazioni: dir(certs),
        progetti: dir(progetti),
        referenze: dir(referenze)
      })
    })
  });
}
const FS = buildFS();
const HOME = "/home/davide";

function resolvePath(cwd, p) {
  if (!p || p === "~") return HOME;
  if (p.startsWith("~")) p = HOME + p.slice(1);
  const parts = (p.startsWith("/") ? p : cwd + "/" + p).split("/");
  const stack = [];
  parts.forEach(seg => {
    if (!seg || seg === ".") return;
    if (seg === "..") stack.pop(); else stack.push(seg);
  });
  return "/" + stack.join("/");
}
function getNode(path) {
  if (path === "/") return FS;
  let node = FS;
  for (const seg of path.split("/").filter(Boolean)) {
    if (!node || node.type !== "dir" || !node.children[seg]) return null;
    node = node.children[seg];
  }
  return node;
}
function prettyPath(p) { return p === HOME ? "~" : p.startsWith(HOME + "/") ? "~" + p.slice(HOME.length) : p; }
function openFsPath(path) {
  const node = getNode(path);
  if (!node) return false;
  if (node.type === "dir") OS.open("files", { path });
  else if (node.type === "link") OS.open(node.app);
  else OS.open("viewer", { path });
  return true;
}

/* ---------- applicazioni ---------- */
const APPS = {};

APPS.about = {
  title: "Su di me", icon: "user", colors: ["#5b8cff", "#8b5cf6"], w: 720, h: 600,
  render(el) {
    const cur = EXPERIENCE[0];
    el.innerHTML =
      '<div class="about">' +
        '<div class="about-hero">' +
          '<div class="avatar lg">' + PROFILE.initials + "</div>" +
          '<div class="about-id">' +
            "<h1>" + PROFILE.name + "</h1>" +
            '<p class="about-role">' + PROFILE.role + " @ <b>" + PROFILE.company + "</b></p>" +
            '<p class="muted small">' + svg("pin") + " " + PROFILE.location + "</p>" +
          "</div>" +
        "</div>" +
        '<div class="stats">' +
          '<div class="stat"><b>' + totalYears() + '+</b><span>anni nell\'IT</span></div>' +
          '<div class="stat"><b>' + companyCount() + "</b><span>aziende</span></div>" +
          '<div class="stat"><b>' + CERTS.length + "</b><span>certificazioni</span></div>" +
          '<div class="stat"><b>' + fmtDuration(monthsBetween(cur.start, null)).split(" ").slice(0, 2).join(" ") + "</b><span>in " + cur.company + "</span></div>" +
        "</div>" +
        '<section class="card"><h3>Chi sono</h3>' + PROFILE.bio.map(p => "<p>" + p + "</p>").join("") + "</section>" +
        '<div class="two-col">' +
          '<section class="card"><h3>' + svg("cap") + " Formazione</h3><p><b>" + PROFILE.education.school + "</b><br>" + PROFILE.education.field +
            '</p><p class="muted small">' + PROFILE.education.period + " · Votazione " + PROFILE.education.grade + "</p></section>" +
          '<section class="card"><h3>' + svg("bolt") + ' Focus</h3><div class="chips">' + PROFILE.focus.map(f => '<span class="chip">' + f + "</span>").join("") + "</div></section>" +
        "</div>" +
        '<div class="actions">' +
          '<button class="btn primary" data-open="experience">' + svg("briefcase") + " Carriera</button>" +
          '<button class="btn" data-open="resume">' + svg("file") + " Curriculum</button>" +
          '<button class="btn" data-open="contact">' + svg("link") + " Contattami</button>" +
        "</div>" +
      "</div>";
  }
};

APPS.experience = {
  title: "Carriera", icon: "briefcase", colors: ["#ff8a3d", "#ff4d6d"], w: 760, h: 620,
  render(el) {
    el.innerHTML =
      '<div class="exp">' +
        '<div class="exp-head"><div><h2>Esperienza professionale</h2><p class="muted">' + totalYears() + "+ anni · " + EXPERIENCE.length + " ruoli · " + companyCount() + " aziende</p></div>" +
        '<div class="exp-bar" title="Linea del tempo">' + timelineBar() + "</div></div>" +
        '<ol class="timeline">' +
          EXPERIENCE.map((e, i) =>
            '<li class="tl-item' + (i === 0 ? " open" : "") + '" data-id="' + e.id + '">' +
              '<span class="tl-dot' + (e.end ? "" : " live") + '"></span>' +
              '<button class="tl-head" type="button">' +
                '<span class="tl-main"><b>' + e.title + "</b><span>" + e.company + "</span></span>" +
                '<span class="tl-meta"><span>' + periodLabel(e) + "</span><span class=\"muted\">" + fmtDuration(monthsBetween(e.start, e.end)) + "</span></span>" +
                svg("right", "tl-chev") +
              "</button>" +
              '<div class="tl-body">' +
                '<p class="muted small">' + svg("pin") + " " + e.location + "</p>" +
                "<p>" + e.summary + "</p>" +
                "<ul>" + e.bullets.map(b => "<li>" + b + "</li>").join("") + "</ul>" +
                '<div class="chips">' + e.tags.map(t => '<span class="chip">' + t + "</span>").join("") + "</div>" +
              "</div>" +
            "</li>"
          ).join("") +
        "</ol>" +
      "</div>";
    el.querySelectorAll(".tl-head").forEach(b => b.addEventListener("click", () => b.parentElement.classList.toggle("open")));
  },
  onReopen(el, payload) {
    if (payload && payload.id) {
      const it = el.querySelector('[data-id="' + payload.id + '"]');
      if (it) { it.classList.add("open"); it.scrollIntoView({ behavior: "smooth", block: "center" }); }
    }
  }
};
APPS.experience.onOpen = APPS.experience.onReopen;

function timelineBar() {
  const first = parseYM(EXPERIENCE[EXPERIENCE.length - 1].start);
  const total = monthsBetween(EXPERIENCE[EXPERIENCE.length - 1].start, null);
  const segs = EXPERIENCE.slice().reverse().map((e, i) => {
    const s = parseYM(e.start);
    const off = (s.y - first.y) * 12 + (s.m - first.m);
    const len = monthsBetween(e.start, e.end);
    return '<i style="left:' + (off / total * 100) + "%;width:" + (len / total * 100) + '%" class="seg s' + (i % 5) + '" title="' + e.company + '"></i>';
  }).join("");
  return '<div class="tb-track">' + segs + '</div><div class="tb-labels"><span>' + first.y + "</span><span>oggi</span></div>";
}

APPS.skills = {
  title: "Competenze", icon: "chip", colors: ["#22c55e", "#0ea5e9"], w: 700, h: 620,
  render(el) {
    el.innerHTML =
      '<div class="skills">' +
        '<div class="skill-grid">' +
          SKILLS.map(g =>
            '<section class="card"><h3>' + g.group + "</h3>" +
              g.items.map(s =>
                '<div class="bar"><div class="bar-label"><span>' + s.name + "</span><b>" + s.level + '%</b></div><div class="bar-track"><i style="--v:' + s.level + '%"></i></div></div>'
              ).join("") +
            "</section>"
          ).join("") +
        "</div>" +
        '<section class="card"><h3>Stack & strumenti</h3><div class="chips">' + STACK.map(s => '<span class="chip">' + s + "</span>").join("") + "</div></section>" +
      "</div>";
    requestAnimationFrame(() => setTimeout(() => el.querySelector(".skills").classList.add("go"), 60));
  }
};

const CERT_KINDS = { all: "Tutte", apple: "Apple", android: "Android", ms: "Microsoft / IT", ai: "AI" };
APPS.certs = {
  title: "Certificazioni", icon: "award", colors: ["#f5b94a", "#f97316"], w: 720, h: 600,
  render(el) {
    el.innerHTML =
      '<div class="certs">' +
        '<div class="seg-ctl" role="tablist">' + Object.keys(CERT_KINDS).map((k, i) =>
          '<button type="button" class="' + (i === 0 ? "on" : "") + '" data-k="' + k + '">' + CERT_KINDS[k] +
          ' <small>' + (k === "all" ? CERTS.length : CERTS.filter(c => c.kind === k).length) + "</small></button>").join("") +
        "</div>" +
        '<div class="cert-grid">' +
          CERTS.map(c =>
            '<article class="cert k-' + c.kind + '" data-k="' + c.kind + '">' +
              '<div class="cert-seal">' + svg("award") + "</div>" +
              '<div><h4>' + c.name + '</h4><p class="muted small">' + c.issuer + " · " + fmtYM(c.date) + "</p></div>" +
            "</article>"
          ).join("") +
        "</div>" +
        '<section class="card"><h3>Corsi & formazione</h3><div class="chips">' + COURSES.map(c => '<span class="chip">' + c + "</span>").join("") + "</div></section>" +
      "</div>";
    el.querySelectorAll(".seg-ctl button").forEach(b => b.addEventListener("click", () => {
      el.querySelectorAll(".seg-ctl button").forEach(x => x.classList.toggle("on", x === b));
      el.querySelectorAll(".cert").forEach(c => c.classList.toggle("hide", b.dataset.k !== "all" && c.dataset.k !== b.dataset.k));
    }));
  }
};

APPS.projects = {
  title: "Progetti", icon: "layers", colors: ["#ec4899", "#8b5cf6"], w: 680, h: 520,
  render(el) {
    el.innerHTML = '<div class="projects">' + PROJECTS.map(p =>
      '<article class="card project">' +
        '<div class="proj-head"><div><h2>' + p.name + '</h2><p class="muted">' + p.company + " · " + periodLabel(p) + "</p></div>" + appTile(APPS.projects, "md") + "</div>" +
        "<p>" + p.summary + "</p>" +
        '<ol class="phases">' + p.phases.map((ph, i) => '<li><span class="ph-n">' + (i + 1) + "</span><div><b>" + ph.t + "</b><p>" + ph.d + "</p></div></li>").join("") + "</ol>" +
        '<div class="chips">' + p.tags.map(t => '<span class="chip">' + t + "</span>").join("") + "</div>" +
      "</article>"
    ).join("") + '<p class="muted small center">Altri progetti in arrivo — la cartella <code>~/progetti</code> è sempre aperta.</p></div>';
  }
};

APPS.refs = {
  title: "Referenze", icon: "quote", colors: ["#14b8a6", "#22c55e"], w: 620, h: 500,
  render(el) {
    el.innerHTML = '<div class="refs">' + RECOMMENDATIONS.map(r =>
      '<figure class="card ref"><span class="ref-mark">“</span><blockquote>' + r.text + "</blockquote>" +
      '<figcaption><span class="avatar sm">' + r.author.split(" ").map(x => x[0]).join("") + "</span><span><b>" + r.author + '</b><br><span class="muted small">' + r.relation + "</span></span></figcaption></figure>"
    ).join("") + "</div>";
  }
};

APPS.contact = {
  title: "Contatti", icon: "link", colors: ["#6366f1", "#06b6d4"], w: 520, h: 520,
  render(el) {
    el.innerHTML =
      '<div class="contact">' +
        '<div class="avatar lg">' + PROFILE.initials + "</div>" +
        "<h2>Parliamone</h2>" +
        '<p class="muted">Aperto a confronti su infrastrutture IT, sistemi e progetti di trasformazione digitale.</p>' +
        '<a class="btn primary big" href="' + PROFILE.linkedin + '" target="_blank" rel="noopener">' + svg("external") + " Scrivimi su LinkedIn</a>" +
        '<div class="contact-rows">' +
          '<div class="row">' + svg("link") + "<span>" + PROFILE.linkedinLabel + '</span><button class="icon-btn" id="copy-li" type="button" title="Copia link">' + svg("copy") + "</button></div>" +
          '<div class="row">' + svg("pin") + "<span>" + PROFILE.location + "</span></div>" +
          '<div class="row">' + svg("briefcase") + "<span>" + PROFILE.role + " @ " + PROFILE.company + "</span></div>" +
        "</div>" +
      "</div>";
    el.querySelector("#copy-li").addEventListener("click", () => {
      (navigator.clipboard ? navigator.clipboard.writeText(PROFILE.linkedin) : Promise.reject())
        .then(() => OS.toast("Link copiato", "Il profilo LinkedIn è negli appunti.", "check"))
        .catch(() => OS.toast("Copia non riuscita", PROFILE.linkedin, "info"));
    });
  }
};

function resumeHTML() {
  return '<article class="resume-page">' +
    '<header class="rp-head"><div><h1>' + PROFILE.name + "</h1><p>" + PROFILE.headline + '</p></div><div class="rp-contact"><span>' + PROFILE.location + "</span><span>" + PROFILE.linkedinLabel + "</span></div></header>" +
    '<section><h2>Profilo</h2><p>' + PROFILE.bio.join(" ") + "</p></section>" +
    "<section><h2>Esperienza</h2>" + EXPERIENCE.map(e =>
      '<div class="rp-item"><div class="rp-row"><b>' + e.title + " · " + e.company + "</b><span>" + periodLabel(e) + "</span></div>" +
      '<div class="rp-sub">' + e.location + "</div><ul>" + e.bullets.map(b => "<li>" + b + "</li>").join("") + "</ul></div>").join("") + "</section>" +
    '<div class="rp-cols">' +
      "<section><h2>Certificazioni</h2><ul class=\"rp-list\">" + CERTS.map(c => "<li><b>" + c.name + "</b> — " + c.issuer + ", " + fmtYM(c.date) + "</li>").join("") + "</ul></section>" +
      "<section><h2>Competenze</h2><ul class=\"rp-list\">" + SKILLS.map(g => "<li><b>" + g.group + ":</b> " + g.items.map(i => i.name).join(", ") + "</li>").join("") + "</ul>" +
      "<h2>Formazione</h2><p>" + PROFILE.education.school + " — " + PROFILE.education.field + ", " + PROFILE.education.period + "</p>" +
      "<h2>Progetti</h2><p>" + PROJECTS.map(p => "<b>" + p.name + "</b> (" + p.company + ", " + periodLabel(p) + ")").join("<br>") + "</p></section>" +
    "</div>" +
  "</article>";
}
APPS.resume = {
  title: "Curriculum.pdf", icon: "file", colors: ["#ef4444", "#f97316"], w: 780, h: 680,
  render(el) {
    el.innerHTML =
      '<div class="resume">' +
        '<div class="toolbar"><span class="muted small">' + svg("doc") + " curriculum.pdf · 1 pagina</span>" +
        '<button class="btn primary sm" type="button" id="rp-print">' + svg("printer") + " Stampa / Salva PDF</button></div>" +
        '<div class="resume-scroll">' + resumeHTML() + "</div>" +
      "</div>";
    el.querySelector("#rp-print").addEventListener("click", () => {
      document.getElementById("print-root").innerHTML = resumeHTML();
      window.print();
    });
  }
};

/* ----- Esplora file ----- */
APPS.files = {
  title: "File", icon: "folder", colors: ["#38bdf8", "#3b82f6"], w: 760, h: 520,
  render(el, payload) {
    const st = { path: (payload && payload.path) || HOME, hist: [], sel: null };
    el.innerHTML =
      '<div class="files">' +
        '<div class="toolbar">' +
          '<button class="icon-btn" data-act="back" type="button" title="Indietro">' + svg("left") + "</button>" +
          '<button class="icon-btn" data-act="up" type="button" title="Cartella superiore">' + svg("up") + "</button>" +
          '<div class="crumbs"></div>' +
        "</div>" +
        '<div class="files-body">' +
          '<aside class="side">' +
            '<p class="side-h">Preferiti</p>' +
            [["~", "Home", "user"], ["~/carriera", "Carriera", "briefcase"], ["~/certificazioni", "Certificazioni", "award"], ["~/progetti", "Progetti", "layers"], ["~/referenze", "Referenze", "quote"]]
              .map(s => '<button type="button" data-go="' + s[0] + '">' + svg(s[2]) + s[1] + "</button>").join("") +
          "</aside>" +
          '<div class="grid-wrap"><div class="fgrid"></div></div>' +
        "</div>" +
        '<div class="status muted small"></div>' +
      "</div>";
    const grid = el.querySelector(".fgrid"), crumbs = el.querySelector(".crumbs"), status = el.querySelector(".status");

    function go(path, push) {
      const node = getNode(path);
      if (!node || node.type !== "dir") return;
      if (push !== false && st.path !== path) st.hist.push(st.path);
      st.path = path;
      draw();
    }
    function draw() {
      const node = getNode(st.path);
      const segs = st.path.split("/").filter(Boolean);
      crumbs.innerHTML = '<button type="button" data-p="/">/</button>' + segs.map((s, i) =>
        '<button type="button" data-p="/' + segs.slice(0, i + 1).join("/") + '">' + s + "</button>").join(svg("right", "sep"));
      const names = Object.keys(node.children).sort((a, b) => {
        const da = node.children[a].type === "dir", db = node.children[b].type === "dir";
        return da === db ? a.localeCompare(b) : da ? -1 : 1;
      });
      grid.innerHTML = names.map(n => {
        const c = node.children[n];
        const ext = c.type === "dir" ? "" : n.split(".").pop();
        return '<button type="button" class="fitem" data-n="' + esc(n) + '">' +
          (c.type === "dir" ? '<span class="fico folder">' + svg("folder") + "</span>" : '<span class="fico file ext-' + ext + '">' + svg("doc") + "<em>" + ext + "</em></span>") +
          "<span class=\"fname\">" + esc(n) + "</span></button>";
      }).join("");
      status.textContent = names.length + " elementi · " + prettyPath(st.path);
      el.querySelectorAll(".side button").forEach(b => b.classList.toggle("on", resolvePath(HOME, b.dataset.go) === st.path));
    }
    function openItem(n) {
      const p = (st.path === "/" ? "" : st.path) + "/" + n;
      const node = getNode(p);
      if (node.type === "dir") go(p); else openFsPath(p);
    }
    el.addEventListener("click", e => {
      const it = e.target.closest(".fitem");
      if (it) {
        grid.querySelectorAll(".fitem").forEach(x => x.classList.toggle("sel", x === it));
        if (isTouch()) openItem(it.dataset.n);
        return;
      }
      const c = e.target.closest("[data-p]"); if (c) return go(c.dataset.p);
      const s = e.target.closest("[data-go]"); if (s) return go(resolvePath(HOME, s.dataset.go));
      const a = e.target.closest("[data-act]");
      if (a && a.dataset.act === "back" && st.hist.length) go(st.hist.pop(), false);
      if (a && a.dataset.act === "up") go(resolvePath(st.path, ".."));
    });
    el.addEventListener("dblclick", e => { const it = e.target.closest(".fitem"); if (it) openItem(it.dataset.n); });
    el._go = go;
    draw();
  },
  onReopen(el, payload) { if (payload && payload.path && el._go) el._go(payload.path); }
};

/* ----- Anteprima ----- */
APPS.viewer = {
  title: "Anteprima", icon: "eye", colors: ["#94a3b8", "#475569"], w: 600, h: 480, hidden: true,
  render(el, payload) { this.show(el, payload); },
  onReopen(el, payload) { this.show(el, payload); },
  show(el, payload) {
    const path = (payload && payload.path) || HOME + "/about.txt";
    const node = getNode(path);
    el.innerHTML = '<div class="viewer"><div class="toolbar"><span class="muted small">' + svg("doc") + " " + esc(prettyPath(path)) +
      '</span></div><pre class="viewer-pre"></pre></div>';
    el.querySelector("pre").textContent = node && node.type === "file" ? node.content : "File non trovato.";
    const w = el.closest(".win"); if (w) w.querySelector(".win-title > span:last-child").textContent = path.split("/").pop();
  }
};

/* ----- Impostazioni ----- */
const ACCENTS = ["#5b8cff", "#8b5cf6", "#ec4899", "#ff7a1a", "#22c55e", "#14b8a6"];
const WALLPAPERS = { aurora: "Aurora", horizon: "Orizzonte", grid: "Circuito", dune: "Duna", graphite: "Grafite" };
APPS.settings = {
  title: "Impostazioni", icon: "sliders", colors: ["#64748b", "#334155"], w: 620, h: 560,
  render(el) {
    const s = OS.settings;
    el.innerHTML =
      '<div class="settings">' +
        '<section class="card"><h3>Aspetto</h3>' +
          '<div class="set-row"><span>Tema</span><div class="seg-ctl small" data-set="theme">' +
            [["dark", "Scuro"], ["light", "Chiaro"], ["auto", "Auto"]].map(o => '<button type="button" data-v="' + o[0] + '" class="' + (s.theme === o[0] ? "on" : "") + '">' + o[1] + "</button>").join("") +
          "</div></div>" +
          '<div class="set-row"><span>Colore d\'accento</span><div class="swatches">' +
            ACCENTS.map(c => '<button type="button" class="sw' + (s.accent === c ? " on" : "") + '" data-accent="' + c + '" style="--c:' + c + '" aria-label="Accento ' + c + '"></button>').join("") +
          "</div></div>" +
        "</section>" +
        '<section class="card"><h3>Sfondo</h3><div class="wp-list">' +
          Object.keys(WALLPAPERS).map(k => '<button type="button" class="wp-thumb wp-' + k + (s.wallpaper === k ? " on" : "") + '" data-wp="' + k + '"><span>' + WALLPAPERS[k] + "</span></button>").join("") +
        "</div></section>" +
        '<section class="card"><h3>Sistema</h3>' +
          '<label class="set-row"><span>Riduci animazioni</span><input type="checkbox" class="toggle" data-set="reduceMotion"' + (s.reduceMotion ? " checked" : "") + "></label>" +
          '<label class="set-row"><span>Widget sul desktop</span><input type="checkbox" class="toggle" data-set="widgets"' + (s.widgets ? " checked" : "") + "></label>" +
          '<div class="set-row"><span>Sequenza di avvio</span><button class="btn sm" type="button" data-act="reboot">' + svg("power") + " Riavvia</button></div>" +
          '<div class="set-row"><span>Ripristina</span><button class="btn sm" type="button" data-act="reset">Impostazioni predefinite</button></div>' +
        "</section>" +
        '<p class="muted small center">NisiOS 3.0 · costruito in HTML, CSS e JavaScript puro</p>' +
      "</div>";
    el.onclick = e => {
      const t = e.target.closest("[data-v]");
      if (t) { OS.setSetting("theme", t.dataset.v); t.parentElement.querySelectorAll("button").forEach(b => b.classList.toggle("on", b === t)); }
      const a = e.target.closest("[data-accent]");
      if (a) { OS.setSetting("accent", a.dataset.accent); el.querySelectorAll(".sw").forEach(b => b.classList.toggle("on", b === a)); }
      const w = e.target.closest("[data-wp]");
      if (w) { OS.setSetting("wallpaper", w.dataset.wp); el.querySelectorAll(".wp-thumb").forEach(b => b.classList.toggle("on", b === w)); }
      const act = e.target.closest("[data-act]");
      if (act && act.dataset.act === "reboot") OS.reboot();
      if (act && act.dataset.act === "reset") { OS.resetSettings(); APPS.settings.render(el); }
    };
    el.onchange = e => { if (e.target.dataset.set) OS.setSetting(e.target.dataset.set, e.target.checked); };
  }
};

/* ----- Terminale ----- */
APPS.terminal = {
  title: "Terminale", icon: "terminal", colors: ["#1f2937", "#030712"], w: 680, h: 440,
  render(el) { new Terminal(el); }
};

const COMMANDS = {
  help: "mostra questo elenco",
  whoami: "chi sono",
  about: "biografia",
  carriera: "esperienza professionale (alias: exp)",
  certs: "certificazioni",
  skills: "competenze",
  progetti: "progetti",
  contatti: "come contattarmi",
  ls: "elenca file  · ls [percorso]",
  cd: "cambia cartella · cd <percorso>",
  cat: "mostra un file · cat <file>",
  pwd: "cartella corrente",
  tree: "albero dei file",
  open: "apre app o file · open <app|file>",
  apps: "elenca le applicazioni",
  neofetch: "info di sistema",
  theme: "theme dark|light|auto",
  history: "comandi recenti",
  date: "data e ora",
  echo: "stampa testo",
  clear: "pulisce lo schermo",
  exit: "chiude il terminale"
};

function Terminal(el) {
  this.el = el;
  this.cwd = HOME;
  this.hist = [];
  this.hi = 0;
  el.innerHTML = '<div class="term"><div class="term-out"></div><div class="term-line"><span class="term-ps"></span><input class="term-in" spellcheck="false" autocomplete="off" autocapitalize="off" enterkeyhint="go" aria-label="Comando"></div></div>';
  this.out = el.querySelector(".term-out");
  this.input = el.querySelector(".term-in");
  this.ps = el.querySelector(".term-ps");
  this.updatePS();
  this.print('<span class="t-dim">NisiOS 3.0 · tty1 — ' + new Date().toLocaleString("it-IT") + "</span>");
  this.print('Benvenuto nel terminale di <span class="t-acc">' + PROFILE.name + '</span>. Digita <span class="t-ok">help</span> per iniziare, <span class="t-ok">ls</span> per esplorare.');
  this.print("");
  el.querySelector(".term").addEventListener("click", () => { if (!window.getSelection().toString()) this.input.focus(); });
  this.input.addEventListener("keydown", e => this.onKey(e));
  setTimeout(() => { if (!isTouch()) this.input.focus(); }, 80);
}
Terminal.prototype.updatePS = function () {
  this.ps.innerHTML = '<span class="t-ok">davide@nisios</span>:<span class="t-acc">' + esc(prettyPath(this.cwd)) + "</span>$";
};
Terminal.prototype.print = function (html) {
  const d = document.createElement("div");
  d.className = "t-row";
  d.innerHTML = html;
  this.out.appendChild(d);
  this.el.querySelector(".term").scrollTop = 1e9;
};
Terminal.prototype.text = function (txt, cls) {
  const d = document.createElement("div");
  d.className = "t-row t-pre " + (cls || "");
  d.textContent = txt;
  this.out.appendChild(d);
  this.el.querySelector(".term").scrollTop = 1e9;
};
Terminal.prototype.onKey = function (e) {
  if (e.key === "Enter") {
    const cmd = this.input.value;
    this.print(this.ps.innerHTML + " " + esc(cmd));
    this.input.value = "";
    if (cmd.trim()) { this.hist.push(cmd); }
    this.hi = this.hist.length;
    this.run(cmd.trim());
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    if (this.hi > 0) this.input.value = this.hist[--this.hi];
  } else if (e.key === "ArrowDown") {
    e.preventDefault();
    if (this.hi < this.hist.length - 1) this.input.value = this.hist[++this.hi];
    else { this.hi = this.hist.length; this.input.value = ""; }
  } else if (e.key === "Tab") {
    e.preventDefault();
    this.complete();
  } else if (e.key === "l" && e.ctrlKey) {
    e.preventDefault(); this.out.innerHTML = "";
  }
};
Terminal.prototype.complete = function () {
  const v = this.input.value;
  const parts = v.split(" ");
  if (parts.length === 1) {
    const m = Object.keys(COMMANDS).filter(c => c.startsWith(parts[0]));
    if (m.length === 1) this.input.value = m[0] + " ";
    else if (m.length > 1) this.print('<span class="t-dim">' + m.join("  ") + "</span>");
    return;
  }
  const arg = parts[parts.length - 1];
  const slash = arg.lastIndexOf("/");
  const base = slash >= 0 ? arg.slice(0, slash + 1) : "";
  const frag = slash >= 0 ? arg.slice(slash + 1) : arg;
  const dirNode = getNode(resolvePath(this.cwd, base || "."));
  if (parts[0] === "open" && !base) {
    const am = Object.keys(APPS).filter(a => !APPS[a].hidden && a.startsWith(frag));
    if (am.length === 1 && (!dirNode || !Object.keys(dirNode.children).some(n => n.startsWith(frag)))) { parts[parts.length - 1] = am[0]; this.input.value = parts.join(" "); return; }
  }
  if (!dirNode || dirNode.type !== "dir") return;
  const m = Object.keys(dirNode.children).filter(n => n.startsWith(frag));
  if (m.length === 1) {
    parts[parts.length - 1] = base + m[0] + (dirNode.children[m[0]].type === "dir" ? "/" : "");
    this.input.value = parts.join(" ");
  } else if (m.length > 1) {
    let pre = m[0];
    m.forEach(x => { while (!x.startsWith(pre)) pre = pre.slice(0, -1); });
    parts[parts.length - 1] = base + pre;
    this.input.value = parts.join(" ");
    this.print('<span class="t-dim">' + m.map(esc).join("  ") + "</span>");
  }
};
Terminal.prototype.lsHTML = function (node) {
  return Object.keys(node.children).sort().map(n => {
    const c = node.children[n];
    return c.type === "dir" ? '<span class="t-acc t-b">' + esc(n) + "/</span>" : c.type === "link" ? '<span class="t-warn">' + esc(n) + "</span>" : esc(n);
  }).join("   ");
};
Terminal.prototype.run = function (raw) {
  if (!raw) return;
  const [cmd, ...args] = raw.split(/\s+/);
  const arg = args.join(" ");
  const c = cmd.toLowerCase();
  const T = this;
  const section = (title, body) => T.print('<span class="t-acc t-b">' + title + "</span><br>" + body);

  switch (c) {
    case "help":
      T.print(Object.keys(COMMANDS).map(k => '<span class="t-ok">' + k.padEnd(10, " ").replace(/ /g, "&nbsp;") + "</span>" + COMMANDS[k]).join("<br>"));
      T.print('<span class="t-dim">Suggerimento: TAB completa comandi e percorsi · ↑/↓ cronologia · Ctrl+L pulisce</span>');
      break;
    case "whoami":
      T.print('<span class="t-b">' + PROFILE.name + "</span> — " + PROFILE.role + " @ " + PROFILE.company + "<br>" + PROFILE.location + '<br><span class="t-dim">' + PROFILE.headline + "</span>");
      break;
    case "about":
      T.text(PROFILE.bio.join("\n\n"));
      break;
    case "exp": case "carriera": case "experience":
      section("Esperienza", EXPERIENCE.map(e => '<span class="t-ok">▸</span> <b>' + e.title + "</b> @ " + e.company + ' <span class="t-dim">(' + periodLabel(e) + ")</span>").join("<br>"));
      break;
    case "certs":
      section("Certificazioni", CERTS.map(x => '<span class="t-ok">✓</span> ' + x.name + ' <span class="t-dim">— ' + x.issuer + ", " + fmtYM(x.date) + "</span>").join("<br>"));
      break;
    case "skills":
      section("Competenze", SKILLS.map(g => g.items.map(s => s.name.padEnd(42, ".").replace(/ /g, "&nbsp;") + ' <span class="t-ok">' + "█".repeat(Math.round(s.level / 10)) + '</span><span class="t-dim">' + "░".repeat(10 - Math.round(s.level / 10)) + "</span> " + s.level + "%").join("<br>")).join("<br>"));
      break;
    case "progetti": case "projects":
      section("Progetti", PROJECTS.map(p => "<b>" + p.name + '</b> <span class="t-dim">(' + p.company + ", " + periodLabel(p) + ")</span><br>" + p.summary).join("<br><br>"));
      break;
    case "contatti": case "contact":
      T.print('LinkedIn: <a href="' + PROFILE.linkedin + '" target="_blank" rel="noopener">' + PROFILE.linkedinLabel + "</a>");
      break;
    case "pwd": T.text(this.cwd); break;
    case "ls": {
      const p = resolvePath(this.cwd, arg || ".");
      const n = getNode(p);
      if (!n) T.print('<span class="t-err">ls: impossibile accedere a \'' + esc(arg) + "': file o directory inesistente</span>");
      else if (n.type !== "dir") T.text(p.split("/").pop());
      else T.print(this.lsHTML(n));
      break;
    }
    case "cd": {
      const p = resolvePath(this.cwd, arg || "~");
      const n = getNode(p);
      if (!n) T.print('<span class="t-err">cd: ' + esc(arg) + ": directory inesistente</span>");
      else if (n.type !== "dir") T.print('<span class="t-err">cd: ' + esc(arg) + ": non è una directory</span>");
      else { this.cwd = p; this.updatePS(); }
      break;
    }
    case "cat": {
      if (!arg) { T.print('<span class="t-err">cat: specificare un file</span>'); break; }
      const n = getNode(resolvePath(this.cwd, arg));
      if (!n) T.print('<span class="t-err">cat: ' + esc(arg) + ": file inesistente</span>");
      else if (n.type === "dir") T.print('<span class="t-err">cat: ' + esc(arg) + ": è una directory</span>");
      else if (n.type === "link") { T.print('<span class="t-dim">File binario — apro il visualizzatore…</span>'); OS.open(n.app); }
      else T.text(n.content);
      break;
    }
    case "tree": {
      const root = resolvePath(this.cwd, arg || ".");
      const n = getNode(root);
      if (!n || n.type !== "dir") { T.print('<span class="t-err">tree: directory non valida</span>'); break; }
      const lines = [prettyPath(root)];
      (function walk(node, pre) {
        const ks = Object.keys(node.children).sort();
        ks.forEach((k, i) => {
          const last = i === ks.length - 1, ch = node.children[k];
          lines.push(pre + (last ? "└── " : "├── ") + k + (ch.type === "dir" ? "/" : ""));
          if (ch.type === "dir") walk(ch, pre + (last ? "    " : "│   "));
        });
      })(n, "");
      T.text(lines.join("\n"));
      break;
    }
    case "open": {
      if (!arg) { T.print('<span class="t-err">open: specificare un\'app o un file</span> <span class="t-dim">(prova: apps)</span>'); break; }
      const id = arg.toLowerCase();
      if (APPS[id]) { OS.open(id); T.print('<span class="t-dim">Apertura di ' + APPS[id].title + "…</span>"); break; }
      const byTitle = Object.keys(APPS).find(k => APPS[k].title.toLowerCase().startsWith(id));
      if (byTitle) { OS.open(byTitle); T.print('<span class="t-dim">Apertura di ' + APPS[byTitle].title + "…</span>"); break; }
      if (!openFsPath(resolvePath(this.cwd, arg))) T.print('<span class="t-err">open: ' + esc(arg) + " non trovato</span>");
      break;
    }
    case "apps":
      T.print(Object.keys(APPS).filter(k => !APPS[k].hidden).map(k => '<span class="t-ok">' + k.padEnd(11, " ").replace(/ /g, "&nbsp;") + "</span>" + APPS[k].title).join("<br>"));
      break;
    case "neofetch": {
      const art = [
        "   ██████   ██████ ",
        "   ██   ██  ██  ██ ",
        "   ██   ██  ██  ██ ",
        "   ██   ██  ██  ██ ",
        "   ██████   ██  ██ "
      ];
      const info = [
        '<span class="t-ok t-b">davide@nisios</span>',
        "─────────────",
        '<span class="t-acc">OS</span>: NisiOS 3.0 (web)',
        '<span class="t-acc">Host</span>: ' + PROFILE.name,
        '<span class="t-acc">Ruolo</span>: ' + PROFILE.role + " @ " + PROFILE.company,
        '<span class="t-acc">Uptime</span>: ' + totalYears() + "+ anni nell'IT",
        '<span class="t-acc">Kernel</span>: Windows Server · AD · M365',
        '<span class="t-acc">Packages</span>: ' + CERTS.length + " certificazioni, " + STACK.length + " tool",
        '<span class="t-acc">Shell</span>: nsh 3.0',
        '<span class="t-acc">Locale</span>: ' + PROFILE.location
      ];
      const rows = Math.max(art.length, info.length);
      let html = '<div class="neo">';
      for (let i = 0; i < rows; i++) html += '<div><span class="t-acc neo-art">' + esc(art[i] || "").replace(/ /g, "&nbsp;").padEnd(1) + "</span>" + (info[i] || "") + "</div>";
      html += '<div class="neo-sw">' + ["#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899"].map(x => '<i style="background:' + x + '"></i>').join("") + "</div></div>";
      T.print(html);
      break;
    }
    case "theme":
      if (["dark", "light", "auto"].includes(arg)) { OS.setSetting("theme", arg); T.print('<span class="t-ok">Tema impostato: ' + arg + "</span>"); }
      else T.print('<span class="t-dim">uso: theme dark|light|auto</span>');
      break;
    case "history": T.text(this.hist.map((x, i) => String(i + 1).padStart(4, " ") + "  " + x).join("\n")); break;
    case "date": T.text(new Date().toLocaleString("it-IT", { dateStyle: "full", timeStyle: "medium" })); break;
    case "echo": T.text(arg); break;
    case "clear": this.out.innerHTML = ""; break;
    case "exit": OS.close("terminal"); break;
    case "sudo":
      if (/assumi|hire/i.test(arg)) {
        T.print('<span class="t-ok">[sudo] permesso concesso.</span> Ottima scelta! Apro i contatti…');
        setTimeout(() => OS.open("contact"), 600);
      } else T.print('<span class="t-err">davide non è nel file sudoers… ma puoi provare</span> <span class="t-ok">sudo assumi-davide</span>');
      break;
    case "rm":
      T.print('<span class="t-err">rm: operazione non consentita — questo CV è a prova di cancellazione 😉</span>');
      break;
    case "hello": case "ciao":
      T.print("Ciao! 👋 Sono " + PROFILE.name.split(" ")[0] + ". Prova <span class=\"t-ok\">whoami</span> o <span class=\"t-ok\">neofetch</span>.");
      break;
    default:
      T.print('<span class="t-err">nsh: comando non trovato: ' + esc(cmd) + '</span> <span class="t-dim">— digita help</span>');
  }
};
