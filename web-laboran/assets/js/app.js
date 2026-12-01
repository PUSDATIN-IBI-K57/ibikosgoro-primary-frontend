const IBI_STORE_KEY = "ibi_helpdesk_v2";
const IBI_MINE_KEY = "ibi_helpdesk_mine_v2";

const IBI_ICONS = {
  wifi: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><path d="M12 20h.01"/>',
  monitor:
    '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  globe:
    '<circle cx="12" cy="12" r="9"/><path d="M3.6 9h16.8M3.6 15h16.8"/><path d="M12 3a13.5 13.5 0 0 1 3.6 9 13.5 13.5 0 0 1-3.6 9 13.5 13.5 0 0 1-3.6-9A13.5 13.5 0 0 1 12 3z"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m10.85 12.15 7.15-7.15"/><path d="M19.5 4.5 21 6"/><path d="M16 8l2 2"/>',
  printer:
    '<path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8" rx="1.5"/>',
  projector:
    '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.2"/><path d="M7 18v3M17 18v3"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  ticket:
    '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2z"/><path d="M13 5v2M13 17v2M13 11v2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  checkCircle: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.5 2.5 4.5-5"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  arrowRight: '<path d="M5 12h14"/><path d="m13 6 6 6-6 6"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  phone:
    '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  mapPin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  users:
    '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  alert: '<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5"/><path d="M12 15V3"/>',
  filter: '<path d="M22 3H2l8 9.46V19l4 2v-8.54z"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5"/><path d="M21 12H9"/>',
  home: '<path d="m3 10 9-7 9 7v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 21v-8h6v8"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  chart: '<path d="M3 3v18h18"/><rect x="7" y="12" width="3" height="6" rx="1"/><rect x="12" y="8" width="3" height="10" rx="1"/><rect x="17" y="5" width="3" height="13" rx="1"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/>',
  external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><path d="M15 3h6v6"/><path d="M10 14 21 3"/>',
  fileText:
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8M16 17H8M10 9H8"/>',
  fileSpreadsheet:
    '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8M8 17h8M12 11v8"/>',
  calendar:
    '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9z"/>',
  inbox:
    '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><path d="M4 22v-7"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
};

function icon(name, cls, size = 16) {
  const body = IBI_ICONS[name] || IBI_ICONS.info;
  const px = Number(size) > 0 ? Number(size) : 16;
  return `<svg${cls ? ` class="${cls}"` : ""} width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
}

function ibiHydrateIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((slot) => {
    const size = Number(slot.dataset.size) || 16;
    slot.innerHTML = icon(slot.dataset.icon, "", size);
    slot.setAttribute("aria-hidden", "true");
  });
}

const IBI = {
  state: null,
  storageKey: IBI_STORE_KEY,
};

function ibiNormalizeTicket(t) {
  if (!t || typeof t !== "object") return null;
  const status = IBI_STATUS[t.status] ? t.status : "masuk";
  const priority = IBI_PRIORITY[t.priority] ? t.priority : "sedang";
  return {
    id: t.id || t.code,
    code: t.code,
    title: t.title || "",
    description: t.description || "",
    category: t.category || "perangkat",
    location: t.location || t.lab || "",
    device: t.device || "",
    priority,
    status,
    requester: {
      name: (t.requester && t.requester.name) || "",
      ident: (t.requester && t.requester.ident) || "",
      role: (t.requester && t.requester.role) || "Mahasiswa",
      email: (t.requester && t.requester.email) || "",
      phone: (t.requester && t.requester.phone) || "",
    },
    assignee: t.assignee || "",
    createdAt: t.createdAt || new Date().toISOString(),
    updatedAt: t.updatedAt || t.createdAt || new Date().toISOString(),
    timeline: Array.isArray(t.timeline) ? t.timeline : [],
    solvedAt: status === "closed" ? t.solvedAt || t.updatedAt || t.createdAt : null,
  };
}

function ibiDefaultAreas() {
  return IBI_CAMPUS_AREAS.map((a) => ({
    id: a.id,
    name: a.name,
    focus: a.focus,
    state: IBI_AREA_PRESETS[a.state] ? a.state : "normal",
    customLabel: String(a.customLabel || "").trim().slice(0, 36),
    updatedAt: null,
  }));
}

function ibiNormalizeAreas(stored) {
  const byId = new Map(
    (Array.isArray(stored) ? stored : []).filter((x) => x && x.id).map((x) => [x.id, x])
  );
  return IBI_CAMPUS_AREAS.map((base) => {
    const saved = byId.get(base.id) || {};
    const state = IBI_AREA_PRESETS[saved.state] ? saved.state : base.state || "normal";
    const customLabel = String(saved.customLabel || "").trim().slice(0, 36);
    return {
      id: base.id,
      name: base.name,
      focus: base.focus,
      state,
      customLabel,
      updatedAt: saved.updatedAt || null,
    };
  });
}

function ibiGetAreas() {
  if (!IBI.state) return ibiDefaultAreas();
  if (!Array.isArray(IBI.state.areas)) IBI.state.areas = ibiDefaultAreas();
  return IBI.state.areas;
}

function ibiAreaLabel(area) {
  if (!area) return IBI_AREA_PRESETS.normal.label;
  const custom = String(area.customLabel || "").trim();
  if (custom) return custom;
  const preset = IBI_AREA_PRESETS[area.state] || IBI_AREA_PRESETS.normal;
  return preset.label;
}

function ibiUpdateAreaStatus(id, patch = {}) {
  const areas = ibiGetAreas();
  const area = areas.find((a) => a.id === id);
  if (!area) return null;
  if (patch.state && IBI_AREA_PRESETS[patch.state]) {
    area.state = patch.state;
  }
  if (patch.customLabel !== undefined) {
    area.customLabel = String(patch.customLabel || "").trim().slice(0, 36);
  }
  area.updatedAt = new Date().toISOString();
  ibiSave();
  return area;
}

function ibiResetAreas() {
  if (!IBI.state) return ibiDefaultAreas();
  IBI.state.areas = ibiDefaultAreas();
  ibiSave();
  return IBI.state.areas;
}

function ibiLoadState() {
  let raw = null;
  try {
    raw = localStorage.getItem(IBI_STORE_KEY);
  } catch (err) {
    raw = null;
  }

  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.tickets)) {
        parsed.tickets = parsed.tickets.map(ibiNormalizeTicket).filter(Boolean);
        parsed.areas = ibiNormalizeAreas(parsed.areas);
        return parsed;
      }
    } catch (err) {
      /* rebuild from seed if stored JSON is corrupted */
    }
  }

  const fresh = {
    tickets: ibiSeedTickets(),
    areas: ibiDefaultAreas(),
    seq: 15,
    seededAt: new Date().toISOString(),
  };
  ibiPersist(fresh);
  return fresh;
}

function ibiPersist(state) {
  try {
    localStorage.setItem(IBI_STORE_KEY, JSON.stringify(state));
  } catch (err) {
    /* keep state in memory when storage is blocked or full */
  }
}

function ibiSave() {
  ibiPersist(IBI.state);
  window.dispatchEvent(new CustomEvent("ibi:changed"));
}

function ibiIsSameLocalDay(iso, refDate = new Date()) {
  if (!iso) return false;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return false;
  return (
    d.getFullYear() === refDate.getFullYear() &&
    d.getMonth() === refDate.getMonth() &&
    d.getDate() === refDate.getDate()
  );
}

function ibiQuotaStatus(refDate = new Date()) {
  const max = typeof IBI_DAILY_QUOTA === "number" ? IBI_DAILY_QUOTA : 15;
  const tickets = (IBI.state && IBI.state.tickets) || [];
  const used = tickets.filter((t) => ibiIsSameLocalDay(t.createdAt, refDate)).length;
  const remaining = Math.max(0, max - used);
  const isFull = used >= max;
  const percent = Math.min(100, Math.round((used / max) * 100));
  return { used, max, remaining, isFull, percent };
}

function ibiGetTicket(code) {
  if (!code) return null;
  const key = String(code).trim().toUpperCase();
  return IBI.state.tickets.find((t) => t.code.toUpperCase() === key) || null;
}

function ibiTodayCode() {
  const d = new Date();
  const yy = String(d.getFullYear()).slice(2);
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `IBI-${yy}${mm}${dd}`;
}

function ibiNextCode() {
  const prefix = ibiTodayCode();
  const todays = IBI.state.tickets.filter((t) => t.code.startsWith(prefix));
  const maxSeq = todays.reduce((m, t) => {
    const n = parseInt(t.code.split("-").pop(), 10);
    return Number.isFinite(n) ? Math.max(m, n) : m;
  }, 0);
  const seq = Math.max(maxSeq, IBI.state.seq || 0) + 1;
  IBI.state.seq = seq;
  return `${prefix}-${String(seq).padStart(4, "0")}`;
}

function ibiCreateTicket(payload) {
  const quotaBefore = ibiQuotaStatus();
  if (quotaBefore.isFull) {
    return { ok: false, reason: "FULL_QUOTA", quota: quotaBefore };
  }

  const now = new Date().toISOString();
  const code = ibiNextCode();
  const priority = IBI_PRIORITY[payload.priority] ? payload.priority : "sedang";
  const location = String(payload.location || "").trim();
  const device = String(payload.device || "").trim();

  const ticket = {
    id: code,
    code,
    title: payload.title.trim(),
    description: payload.description.trim(),
    category: payload.category,
    location,
    device,
    priority,
    status: "masuk",
    requester: {
      name: payload.name.trim(),
      ident: payload.ident.trim(),
      role: payload.role,
      email: payload.email.trim(),
      phone: payload.phone ? payload.phone.trim() : "",
    },
    assignee: "",
    createdAt: now,
    updatedAt: now,
    timeline: [
      {
        at: now,
        type: "created",
        by: payload.name.trim(),
        role: "user",
        text: "Tiket dibuat melalui SIM Helpdesk Pusdatin.",
      },
    ],
    solvedAt: null,
  };

  IBI.state.tickets.unshift(ticket);
  ibiSave();
  ibiRememberMine(code);
  return { ok: true, ticket, quota: ibiQuotaStatus() };
}

function ibiSetStatus(code, status, by, role = "staff") {
  const ticket = ibiGetTicket(code);
  if (!ticket || !IBI_STATUS[status] || !IBI_STATUS[status].manual) return null;
  if (ticket.status === status) return ticket;
  const now = new Date().toISOString();
  const actor = by || "Tim Pusdatin";
  ticket.status = status;
  ticket.updatedAt = now;
  ticket.solvedAt = status === "closed" ? now : null;

  if (status === "belum_ditugaskan" && ticket.assignee) {
    const prev = ticket.assignee;
    ticket.assignee = "";
    ticket.timeline.push({
      at: now,
      type: "assigned",
      by: actor,
      role,
      text: `Penugasan petugas (${prev}) dilepas.`,
    });
  }

  ticket.timeline.push({
    at: now,
    type: "status",
    status,
    by: actor,
    role,
    text: `Status diubah menjadi ${IBI_STATUS[status].label}.`,
  });
  ibiSave();
  return ticket;
}

function ibiResetDemo() {
  try {
    localStorage.removeItem(IBI_STORE_KEY);
    localStorage.removeItem(IBI_MINE_KEY);
  } catch (err) {
    /* ignore */
  }
  IBI.state = {
    tickets: ibiSeedTickets(),
    areas: ibiDefaultAreas(),
    seq: 15,
    seededAt: new Date().toISOString(),
  };
  ibiSave();
  return IBI.state;
}

function ibiAssignTicket(code, assigneeName, by) {
  const ticket = ibiGetTicket(code);
  if (!ticket) return null;
  const clean = String(assigneeName || "").trim();
  const now = new Date().toISOString();
  const actor = by || "Tim Pusdatin";

  ticket.assignee = clean;
  ticket.updatedAt = now;
  ticket.timeline.push({
    at: now,
    type: "assigned",
    by: actor,
    role: "staff",
    text: clean ? `Ditugaskan kepada ${clean}.` : "Penugasan petugas dikosongkan.",
  });

  if (clean && (ticket.status === "masuk" || ticket.status === "belum_ditugaskan")) {
    ticket.status = "diproses";
    ticket.solvedAt = null;
    ticket.timeline.push({
      at: now,
      type: "status",
      status: "diproses",
      by: actor,
      role: "staff",
      text: `Status diubah otomatis menjadi ${IBI_STATUS.diproses.label}.`,
    });
  } else if (!clean && ticket.status === "diproses") {
    ticket.status = "belum_ditugaskan";
    ticket.solvedAt = null;
    ticket.timeline.push({
      at: now,
      type: "status",
      status: "belum_ditugaskan",
      by: actor,
      role: "staff",
      text: `Status diubah otomatis menjadi ${IBI_STATUS.belum_ditugaskan.label}.`,
    });
  }

  ibiSave();
  return ticket;
}

function ibiAddComment(code, text, by, role) {
  const ticket = ibiGetTicket(code);
  if (!ticket) return null;
  const clean = String(text || "").trim();
  if (!clean) return null;
  const now = new Date().toISOString();
  const actor = by || (role === "staff" ? "Tim Pusdatin" : "Pelapor");

  ticket.timeline.push({
    at: now,
    type: "comment",
    by: actor,
    role: role || "user",
    text: clean,
  });
  ticket.updatedAt = now;

  if (role === "staff" && (ticket.status === "masuk" || ticket.status === "belum_ditugaskan")) {
    ticket.status = "diproses";
    ticket.solvedAt = null;
    ticket.timeline.push({
      at: now,
      type: "status",
      status: "diproses",
      by: actor,
      role: "staff",
      text: `Status diubah otomatis menjadi ${IBI_STATUS.diproses.label}.`,
    });
  }

  ibiSave();
  return ticket;
}

function ibiMine() {
  try {
    const raw = localStorage.getItem(IBI_MINE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch (err) {
    return [];
  }
}

function ibiRememberMine(code) {
  const list = ibiMine().filter((c) => c !== code);
  list.unshift(code);
  try {
    localStorage.setItem(IBI_MINE_KEY, JSON.stringify(list.slice(0, 30)));
  } catch (err) {
    /* ignore storage quota errors */
  }
}

const IBI_DATE_FMT = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
});

const IBI_DATETIME_FMT = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

function ibiDate(iso) {
  return iso ? IBI_DATE_FMT.format(new Date(iso)) : "—";
}

function ibiDateTime(iso) {
  return iso ? IBI_DATETIME_FMT.format(new Date(iso)) : "—";
}

function ibiRelTime(iso) {
  const diff = Date.now() - new Date(iso).getTime();
  const mins = Math.round(diff / 60000);
  if (mins < 1) return "baru saja";
  if (mins < 60) return `${mins} menit lalu`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} jam lalu`;
  const days = Math.round(hours / 24);
  if (days < 30) return `${days} hari lalu`;
  return ibiDate(iso);
}

function ibiEscape(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function ibiCategory(id) {
  return IBI_CATEGORIES.find((c) => c.id === id) || { id, label: "Lainnya", icon: "info" };
}

const IBI_CATEGORY_SHORT = {
  jaringan: "Jaringan",
  perangkat: "Perangkat",
  software: "Software",
  sistem: "SIAKAD",
  akun: "Akun SSO",
  cetak: "Printer",
  proyektor: "Proyektor",
  layanan: "Layanan",
};

function ibiCategoryShort(id) {
  return IBI_CATEGORY_SHORT[id] || ibiCategory(id).label;
}

function ibiStatusBadge(status, options = {}) {
  const meta = IBI_STATUS[status] || IBI_STATUS.masuk;
  const label = options.label || meta.label;
  const compact = options.compact ? " badge--compact" : "";
  return `<span class="badge ${meta.class}${compact}"><span class="badge__dot" aria-hidden="true"></span>${ibiEscape(label)}</span>`;
}

function ibiPriorityLabel(priority) {
  const key = IBI_PRIORITY[priority] ? priority : "sedang";
  const meta = IBI_PRIORITY[key];
  return `<span class="priority-label priority-label--${key}">${icon("flag")} ${meta.label}</span>`;
}

const IBI_NAV = [
  { page: "home", href: "index.html", label: "Beranda" },
  { page: "ticket", href: "tiket.html", label: "Buat tiket" },
  { page: "track", href: "lacak.html", label: "Lacak tiket" },
  { page: "kb", href: "pengetahuan.html", label: "Basis pengetahuan" },
];

function ibiBrandMarkup() {
  return `<a class="brand" href="index.html">
    <img class="brand__logo" src="assets/img/logo-ibi.png" alt="Logo Institut Bisnis dan Informatika Kosgoro 1957" width="34" height="32">
    <span class="brand__text">
      <span class="brand__title">SIM Helpdesk Pusdatin</span>
      <span class="brand__sub">IBI Kosgoro 1957</span>
    </span>
  </a>`;
}

function ibiRenderHeader() {
  const host = document.getElementById("site-header");
  if (!host) return;
  const active = document.body.dataset.page || "";
  const dark = document.body.dataset.header === "hero";

  const links = IBI_NAV.map(
    (item) =>
      `<li><a href="${item.href}"${item.page === active ? ' aria-current="page"' : ""}>${item.label}</a></li>`
  ).join("");

  host.innerHTML = `<nav class="site-nav ${dark ? "site-nav--dark" : "site-nav--light"}" aria-label="Navigasi utama">
    <div class="nav-inner">
      ${ibiBrandMarkup()}
      <ul class="nav-links" id="nav-links">${links}
        <li class="nav-mobile nav-mobile--cta"><a class="nav-mobile__cta" href="tiket.html">Buat tiket baru</a></li>
        <li class="nav-mobile"><a href="dashboard.html">Dashboard Pusdatin</a></li>
      </ul>
      <div class="nav-actions">
        <a class="nav-dash" href="dashboard.html">Dashboard Pusdatin</a>
        <a class="btn btn--primary btn--sm" href="tiket.html">Buat tiket</a>
      </div>
      <button class="nav-toggle" type="button" id="nav-toggle" aria-expanded="false" aria-controls="nav-links" aria-label="Buka menu">
        <span class="icon-swap" aria-hidden="true">
          <span class="icon-swap__a">${icon("menu", "", 19)}</span>
          <span class="icon-swap__b">${icon("close", "", 19)}</span>
        </span>
      </button>
    </div>
  </nav>`;

  const nav = host.querySelector(".site-nav");
  const toggle = host.querySelector("#nav-toggle");
  const list = host.querySelector("#nav-links");

  let scrim = document.getElementById("nav-scrim");
  if (!scrim) {
    scrim = document.createElement("div");
    scrim.id = "nav-scrim";
    scrim.className = "nav-scrim";
    scrim.setAttribute("aria-hidden", "true");
    document.body.appendChild(scrim);
  }

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setOpen = (open) => {
    list.classList.toggle("is-open", open);
    scrim.classList.toggle("is-open", open);
    toggle.classList.toggle("is-swapped", open);
    document.body.classList.toggle("no-scroll", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  };

  toggle.addEventListener("click", () => setOpen(!list.classList.contains("is-open")));
  scrim.addEventListener("click", () => setOpen(false));

  list.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });

  document.addEventListener("click", (e) => {
    if (!list.classList.contains("is-open")) return;
    if (e.target.closest("#site-header")) return;
    setOpen(false);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && list.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980 && list.classList.contains("is-open")) setOpen(false);
  });
}

function ibiRenderFooter() {
  const host = document.getElementById("site-footer");
  if (!host) return;
  const year = new Date().getFullYear();
  host.innerHTML = `<footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a class="brand" href="index.html">
            <img class="brand__logo" src="assets/img/logo-ibi.png" alt="" width="34" height="32">
            <span class="brand__text">
              <span class="brand__title">SIM Helpdesk Pusdatin</span>
              <span class="brand__sub">IBI Kosgoro 1957</span>
            </span>
          </a>
          <p>Sistem Informasi Manajemen Helpdesk Pusat Data dan Informasi (Pusdatin) Institut Bisnis dan Informatika Kosgoro 1957. Layanan dukungan teknis satu pintu untuk seluruh ruangan, unit kerja, dosen, staf, dan mahasiswa.</p>
        </div>
        <div>
          <p class="footer-title">Layanan</p>
          <ul class="footer-links">
            <li><a href="tiket.html">Buat tiket baru</a></li>
            <li><a href="lacak.html">Lacak tiket</a></li>
            <li><a href="pengetahuan.html">Basis pengetahuan</a></li>
            <li><a href="dashboard.html">Dashboard Pusdatin</a></li>
          </ul>
        </div>
        <div>
          <p class="footer-title">Bantuan</p>
          <ul class="footer-links">
            <li><a href="index.html#alur">Alur penanganan</a></li>
            <li><a href="index.html#faq">Pertanyaan umum</a></li>
            <li><a href="index.html#layanan">Status layanan &amp; kuota</a></li>
            <li><a href="index.html#kontak">Kontak Pusdatin</a></li>
          </ul>
        </div>
        <div id="kontak">
          <p class="footer-title">Kontak</p>
          <ul class="footer-contact">
            <li>${icon("mail")}<span><a href="mailto:info@ibi-k57.ac.id">info@ibi-k57.ac.id</a></span></li>
            <li>${icon("phone")}<span><a href="tel:+62217868776">(021) 7868776</a></span></li>
            <li>${icon("mapPin")}<span>Kampus 1 · Jl. Moch. Kahfi II No. 33, Srengseng Sawah, Jagakarsa, Jakarta Selatan</span></li>
            <li>${icon("external")}<span><a href="https://www.ibi-k57.ac.id/" target="_blank" rel="noopener">ibi-k57.ac.id</a></span></li>
            <li>${icon("clock")}<span>Senin–Jumat 08.00–20.00 · Sabtu 08.00–15.00</span></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; ${year} Pusdatin — Institut Bisnis dan Informatika Kosgoro 1957.</span>
        <span>Prototipe SIM Helpdesk — data tersimpan lokal di peramban Anda.</span>
      </div>
    </div>
  </footer>`;
}

let ibiToastTimer = null;

function ibiEnsureToast() {
  let el = document.getElementById("ibi-toast");
  if (!el) {
    el = document.createElement("div");
    el.id = "ibi-toast";
    el.className = "toast";
    el.setAttribute("role", "status");
    el.setAttribute("aria-live", "polite");
    el.setAttribute("aria-atomic", "true");
    document.body.appendChild(el);
  }
  return el;
}

function ibiToast(message) {
  const el = ibiEnsureToast();
  el.textContent = "";
  requestAnimationFrame(() => {
    el.innerHTML = `${icon("checkCircle")}<span>${ibiEscape(message)}</span>`;
    el.classList.add("is-visible");
  });
  clearTimeout(ibiToastTimer);
  ibiToastTimer = setTimeout(() => el.classList.remove("is-visible"), 3200);
}

async function ibiCopy(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    const area = document.createElement("textarea");
    area.value = text;
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  }
}

let ibiRevealObserver = null;

function ibiPrefersReducedMotion() {
  return Boolean(
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function ibiScrollBehavior() {
  return ibiPrefersReducedMotion() ? "auto" : "smooth";
}

function ibiMotion() {
  if (ibiPrefersReducedMotion() || typeof IntersectionObserver !== "function") {
    document.querySelectorAll("[data-reveal]").forEach((el) => el.classList.add("is-in"));
    return;
  }

  document.documentElement.classList.add("js-motion");

  document.querySelectorAll("[data-reveal-group]").forEach((group) => {
    Array.from(group.children).forEach((child, i) => {
      if (!child.hasAttribute("data-reveal")) child.setAttribute("data-reveal", "");
      if (!child.style.getPropertyValue("--i")) {
        child.style.setProperty("--i", String(Math.min(i, 4)));
      }
    });
  });

  if (!ibiRevealObserver) {
    ibiRevealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          ibiRevealObserver.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -5% 0px" }
    );
  }

  document.querySelectorAll("[data-reveal]:not([data-motion-bound])").forEach((el) => {
    el.setAttribute("data-motion-bound", "1");
    ibiRevealObserver.observe(el);
  });
}

window.ibiMotion = ibiMotion;

function ibiInitPage(fn) {
  const run = () => {
    IBI.state = ibiLoadState();
    ibiEnsureToast();
    ibiRenderHeader();
    ibiRenderFooter();
    if (typeof fn === "function") fn();
    ibiHydrateIcons();
    ibiMotion();
    const yearEl = document.getElementById("year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run, { once: true });
  } else {
    run();
  }
}
