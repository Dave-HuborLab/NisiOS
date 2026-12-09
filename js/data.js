/* NisiOS 3 — dati del curriculum di Davide Nisi
   Fonte: profilo LinkedIn pubblico. Modifica qui per aggiornare tutto il sistema. */

const PROFILE = {
  name: "Davide Nisi",
  initials: "DN",
  role: "IT Manager",
  company: "Caracol AM",
  location: "Ornago, Lombardia, Italia",
  linkedin: "https://www.linkedin.com/in/davide-nisi-8a7324137",
  linkedinLabel: "linkedin.com/in/davide-nisi-8a7324137",
  headline: "IT Manager · System Administrator · Infrastrutture, Cloud & Endpoint",
  bio: [
    "Nel corso degli anni ho maturato passione e manualità nell'installazione, configurazione e manutenzione di apparecchiature informatiche: notebook, desktop, tablet e smartphone. Conosco a fondo le componenti interne dei computer, le architetture, i tipi di memoria, le schede grafiche e audio.",
    "Il mio obiettivo è sempre stato crescere, ampliare il mio bagaglio culturale e assorbire ogni novità che il mondo informatico offre giorno dopo giorno.",
    "Dal supporto hardware sono passato all'ambito sistemistico — Incident e Service Request su Active Directory, Exchange, console antispam e monitoraggio — fino alla gestione completa dell'IT aziendale come IT Manager."
  ],
  education: {
    school: "IIS Don Milani",
    field: "Informatica",
    period: "2011 – 2016",
    grade: "67/100"
  },
  focus: ["Windows Server & AD", "Microsoft 365", "Networking", "Backup & DR", "MDM", "IT Management"]
};

/* start/end in formato YYYY-MM; end null = in corso */
const EXPERIENCE = [
  {
    id: "caracol",
    title: "IT Manager",
    company: "Caracol AM",
    start: "2024-04", end: null,
    location: "Barlassina (MB) · In sede",
    summary: "Responsabile dell'IT in una scale-up europea leader nel Large Format Additive Manufacturing, che unisce robotica e stampa 3D industriale.",
    bullets: [
      "Gestione end-to-end dell'infrastruttura IT aziendale",
      "Supporto a un contesto industriale e ad alta crescita (robotica + stampa 3D)",
      "Coordinamento di fornitori, sistemi e utenti"
    ],
    tags: ["IT Management", "Infrastruttura", "Scale-up", "Manufacturing"]
  },
  {
    id: "areamediaweb",
    title: "IT Manager",
    company: "Area MediaWeb Srl",
    start: "2023-06", end: "2024-01",
    location: "Veduggio (MB) · In sede",
    summary: "Gestione delle reti e dei sistemi IT aziendali.",
    bullets: [
      "Installazione e gestione di Windows Server 2003 R2, 2019 e 2022",
      "Active Directory, DNS, DHCP, File Server e NAS",
      "Gestione reti IT e governance dei sistemi"
    ],
    tags: ["Windows Server", "Active Directory", "Networking", "NAS"]
  },
  {
    id: "tecma",
    title: "IT Manager & System Administrator",
    company: "TECMA Solutions S.p.A.",
    start: "2020-01", end: "2023-06",
    location: "Milano",
    summary: "Amministrazione completa di infrastruttura, cloud, sicurezza ed endpoint.",
    bullets: [
      "Windows Server 2019, Active Directory, DNS, DHCP, File Server, NAS",
      "Microsoft 365: Exchange Online, SharePoint Online",
      "Networking: firewall, switch, router, access point, TCP/IP",
      "Ambienti virtuali on-premise e cloud",
      "Backup ad alta affidabilità e iperconvergenza: Veeam, Iperius, Keepit",
      "MDM con Workspace ONE · security con Sophos Central",
      "Troubleshooting hardware Windows/Mac, PC e multifunzione",
      "Operation & Maintenance di server e network device · domini web (Aruba)"
    ],
    tags: ["M365", "Veeam", "Sophos", "Workspace ONE", "Virtualizzazione"]
  },
  {
    id: "elmec-sa",
    title: "IT System Administrator",
    company: "Elmec Informatica",
    start: "2019-06", end: "2020-01",
    location: "Biassono (MB)",
    summary: "Amministrazione di sistemi e infrastrutture IT per i clienti.",
    bullets: [
      "Gestione di infrastrutture IT e hardware",
      "Incident e Service Request su Active Directory ed Exchange",
      "Console antispam, monitoraggio e relazione con i vendor"
    ],
    tags: ["Active Directory", "Exchange", "Monitoring"]
  },
  {
    id: "elmec-hw",
    title: "Senior Hardware Technician",
    company: "Elmec Informatica",
    start: "2017-01", end: "2019-05",
    location: "Biassono (MB)",
    summary: "Competenze hardware avanzate su server, storage e networking.",
    bullets: [
      "Diagnosi, troubleshooting e ottimizzazione hardware",
      "Certificazioni Apple ACMT / ACIT per assistenza Mac e iOS",
      "Client management, documentazione e reporting",
      "Progetto Emmelibri PDL Rollout (deploy e installazioni on-site)"
    ],
    tags: ["Hardware", "Apple", "Server & Storage"]
  }
];

const CERTS = [
  { name: "Claude 101", issuer: "Anthropic", date: "2026-05", kind: "ai" },
  { name: "Learning System Center Configuration Manager (2016)", issuer: "LinkedIn Learning", date: "2020-03", kind: "ms" },
  { name: "Zero-touch enrollment", issuer: "Android Enterprise", date: "2019-11", kind: "android" },
  { name: "Android Enterprise Associate", issuer: "Android Enterprise", date: "2019-10", kind: "android" },
  { name: "ACIT 2018 — Apple iOS Service Certification", issuer: "Apple", date: "2019-05", kind: "apple" },
  { name: "ACMT 2018 — Apple Mac Service Certification", issuer: "Apple", date: "2018-11", kind: "apple" },
  { name: "SVC-18A Apple Service Fundamentals", issuer: "Apple", date: "2018-07", kind: "apple" },
  { name: "Mac Integration Basics 10.13", issuer: "Apple", date: "2018-02", kind: "apple" }
];

const COURSES = [
  "Basic Exchange", "D.Lgs. 231/2001", "Elmec College XXI", "Elmec Major Incident Management",
  "Lansweeper e Altiris", "Start Program: Excel", "Start Program: PowerPoint",
  "Start Program: Word e Posta", "Start Program: Social Media", "Start Program: Sicurezza Rischio Basso"
];

const PROJECTS = [
  {
    id: "emmelibri",
    name: "Emmelibri PDL Rollout",
    company: "Elmec Informatica",
    start: "2019-03", end: "2019-06",
    summary: "Upgrade tecnologico delle postazioni di lavoro del cliente su tutte le sedi e i punti vendita.",
    phases: [
      { t: "Laboratorio", d: "Creazione e deploy di immagini master ad hoc con gestionali, configurazioni e driver aggiornati." },
      { t: "On-site", d: "Intervento presso sedi e punti vendita per installare la nuova postazione: monitor business, tastiera, mouse e laptop." },
      { t: "Go-live", d: "Configurazione software e troubleshooting sul posto in caso di necessità." }
    ],
    tags: ["Imaging", "Deploy", "Rollout", "On-site"]
  }
];

const SKILLS = [
  { group: "Infrastruttura", items: [
    { name: "Windows Server · Active Directory", level: 92 },
    { name: "DNS · DHCP · File Server · NAS", level: 90 },
    { name: "Virtualizzazione on-prem & cloud", level: 80 }
  ]},
  { group: "Cloud & Collaboration", items: [
    { name: "Microsoft 365 · Exchange Online", level: 88 },
    { name: "SharePoint Online", level: 80 }
  ]},
  { group: "Rete & Sicurezza", items: [
    { name: "Firewall · Switch · Router · AP", level: 85 },
    { name: "Endpoint security (Sophos Central)", level: 80 }
  ]},
  { group: "Backup & Continuità", items: [
    { name: "Veeam · Iperius · Keepit", level: 82 }
  ]},
  { group: "Endpoint & Device", items: [
    { name: "Hardware Windows / Mac", level: 92 },
    { name: "MDM (Workspace ONE, Android Enterprise)", level: 78 },
    { name: "SCCM · Lansweeper · Altiris", level: 72 }
  ]},
  { group: "Management", items: [
    { name: "IT Management & coordinamento team", level: 88 },
    { name: "Vendor management · documentazione", level: 85 }
  ]}
];

const STACK = [
  "Windows Server", "Active Directory", "Exchange", "Microsoft 365", "SharePoint", "Veeam", "Iperius",
  "Keepit", "Sophos Central", "Workspace ONE", "Android Enterprise", "SCCM", "Lansweeper", "macOS",
  "iOS", "TCP/IP", "Virtualizzazione", "Aruba", "Claude / AI"
];

const RECOMMENDATIONS = [
  {
    author: "Vincenzo Ruggieri",
    relation: "Collega nella stessa azienda",
    text: "Ho avuto il piacere di lavorare con Davide Nisi per la stessa azienda. Professionista preparato, affidabile e motivato. Grazie al suo know-how ha gestito egregiamente tutto il team, approfondendo minuziosamente ogni aspetto tecnico e di management. Spero un giorno di incrociare nuovamente i nostri percorsi lavorativi."
  },
  {
    author: "Matteo Cherobin",
    relation: "Collega di un altro reparto",
    text: "Ho avuto il piacere di lavorare con Davide presso la stessa azienda. Nonostante fossimo in due reparti diversi ho avuto la possibilità di collaborare con lui ed apprezzarne il valore tecnico e umano. Grande lavoratore e ottima persona!"
  }
];

/* ---------- utilità date ---------- */
const MONTHS_IT = ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"];

function parseYM(s) {
  if (!s) { const n = new Date(); return { y: n.getFullYear(), m: n.getMonth() + 1 }; }
  const [y, m] = s.split("-").map(Number);
  return { y, m };
}
function fmtYM(s) {
  if (!s) return "oggi";
  const { y, m } = parseYM(s);
  return MONTHS_IT[m - 1] + " " + y;
}
function monthsBetween(start, end) {
  const a = parseYM(start), b = parseYM(end);
  return (b.y - a.y) * 12 + (b.m - a.m) + 1;
}
function fmtDuration(months) {
  const y = Math.floor(months / 12), m = months % 12;
  const parts = [];
  if (y) parts.push(y + (y === 1 ? " anno" : " anni"));
  if (m) parts.push(m + (m === 1 ? " mese" : " mesi"));
  return parts.join(" ") || "1 mese";
}
function periodLabel(item) {
  return fmtYM(item.start) + " – " + (item.end ? fmtYM(item.end) : "presente");
}
function totalYears() {
  const first = EXPERIENCE.reduce((min, e) => (e.start < min ? e.start : min), EXPERIENCE[0].start);
  return Math.floor(monthsBetween(first, null) / 12);
}
function companyCount() {
  return new Set(EXPERIENCE.map(e => e.company)).size;
}
