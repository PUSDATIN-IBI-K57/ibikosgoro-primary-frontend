const IBI_SESSION_KEY = "ibi_staff_session";
const IBI_DEMO_USERS = ["aslab", "pusdatin"];
const IBI_DEMO_PIN = "1957";
const IBI_STAFF_NAME = "Tim Pusdatin";

const IBI_STATUS_ACTIONS = {
  masuk: "Tiket masuk",
  belum_ditugaskan: "Belum ada petugas",
  diproses: "Diproses",
  closed: "Close ticket",
};

ibiInitPage(function () {
  const authView = document.getElementById("auth-view");
  const dashView = document.getElementById("dash-view");
  const loginForm = document.getElementById("login-form");

  let statusFilter = "semua";
  let categoryFilter = "";
  let locationFilter = "";
  let searchQuery = "";
  let drawerCode = null;
  let lastFocused = null;
  let bound = false;

  function hasSession() {
    try {
      return sessionStorage.getItem(IBI_SESSION_KEY) === "1";
    } catch (err) {
      return false;
    }
  }

  function showApp() {
    authView.classList.add("hide");
    dashView.classList.remove("hide");
    document.body.classList.add("is-authed");
    initFilters();
    renderAll();
    bindAppEvents();
  }

  function showAuth() {
    dashView.classList.add("hide");
    authView.classList.remove("hide");
    document.body.classList.remove("is-authed");
    document.getElementById("username").focus();
  }

  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const user = document.getElementById("username").value.trim();
    const pin = document.getElementById("password").value.trim();
    const error = document.getElementById("login-error");
    error.style.display = "none";

    document.querySelectorAll("#login-form .field").forEach((f) => f.classList.remove("has-error"));

    if (!user || !pin) {
      error.textContent = "Nama pengguna dan PIN wajib diisi.";
      error.style.display = "block";
      return;
    }

    if (!IBI_DEMO_USERS.includes(user.toLowerCase()) || pin !== IBI_DEMO_PIN) {
      error.textContent = "Nama pengguna atau PIN salah. Gunakan akun demo yang tertera di bawah.";
      error.style.display = "block";
      document.getElementById("password").select();
      return;
    }

    try {
      sessionStorage.setItem(IBI_SESSION_KEY, "1");
    } catch (err) {
      /* session stays in memory */
    }
    showApp();
    ibiToast("Selamat datang di dashboard SIM Helpdesk Pusdatin.");
  });

  const doLogout = () => {
    try {
      sessionStorage.removeItem(IBI_SESSION_KEY);
    } catch (err) {
      /* ignore */
    }
    window.location.reload();
  };

  document.getElementById("logout-btn").addEventListener("click", doLogout);
  const topLogout = document.getElementById("logout-top");
  if (topLogout) topLogout.addEventListener("click", doLogout);

  function initFilters() {
    const catSelect = document.getElementById("filter-category");
    if (catSelect.options.length === 1) {
      catSelect.insertAdjacentHTML(
        "beforeend",
        IBI_CATEGORIES.map((c) => `<option value="${c.id}">${ibiEscape(c.label)}</option>`).join("")
      );
    }

    document.getElementById("dash-date").textContent = `Ringkasan per ${new Intl.DateTimeFormat("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(new Date())}`;
  }

  function syncLocationFilterOptions() {
    const locSelect = document.getElementById("filter-location");
    if (!locSelect) return;
    const locations = Array.from(
      new Set(IBI.state.tickets.map((t) => (t.location || "").trim()).filter(Boolean))
    ).sort((a, b) => a.localeCompare(b, "id"));

    locSelect.innerHTML =
      `<option value="">Semua lokasi</option>` +
      locations.map((loc) => `<option value="${ibiEscape(loc)}">${ibiEscape(loc)}</option>`).join("");

    if (locationFilter && locations.includes(locationFilter)) {
      locSelect.value = locationFilter;
    } else {
      locationFilter = "";
      locSelect.value = "";
    }
  }

  function last7Days() {
    const days = [];
    const now = new Date();
    for (let i = 6; i >= 0; i -= 1) {
      days.push(new Date(now.getFullYear(), now.getMonth(), now.getDate() - i));
    }
    return days;
  }

  function renderHeaderQuota() {
    const q = ibiQuotaStatus();
    const host = document.getElementById("dash-quota-badge");
    if (!host) return;
    host.innerHTML = q.isFull
      ? ibiStatusBadge("full", { label: `Full tiket · ${q.used}/${q.max}` })
      : ibiStatusBadge("masuk", { label: `Kuota hari ini · ${q.used}/${q.max}` });
  }

  function renderKpis() {
    const tickets = IBI.state.tickets;
    const q = ibiQuotaStatus();
    const incoming = tickets.filter((t) => t.status === "masuk");
    const unassigned = tickets.filter((t) => t.status === "belum_ditugaskan");
    const inProgress = tickets.filter((t) => t.status === "diproses");
    const highActive = tickets.filter((t) => t.status !== "closed" && t.priority === "tinggi").length;
    const closed = tickets.filter((t) => t.status === "closed");
    const closedToday = closed.filter((t) => ibiIsSameLocalDay(t.solvedAt)).length;
    const pctDone = tickets.length ? Math.round((closed.length / tickets.length) * 100) : 0;

    document.getElementById("kpi-grid").innerHTML = `
      <article class="kpi">
        <div class="kpi__label">
          <span class="kpi__icon-tile kpi__icon-tile--masuk" aria-hidden="true">${icon("inbox", "kpi__icon", 18)}</span>
          <span>Tiket masuk hari ini</span>
        </div>
        <div class="kpi__value">${q.used} <small>/ ${q.max}</small></div>
        <div class="kpi__foot">${
          q.isFull
            ? "Status Full tiket · kuota harian tercapai"
            : `Tersisa ${q.remaining} kuota · total ${tickets.length} tiket`
        }</div>
      </article>
      <article class="kpi">
        <div class="kpi__label">
          <span class="kpi__icon-tile kpi__icon-tile--wait" aria-hidden="true">${icon("alert", "kpi__icon", 18)}</span>
          <span>Menunggu petugas</span>
        </div>
        <div class="kpi__value">${incoming.length + unassigned.length}</div>
        <div class="kpi__foot">${incoming.length} tiket masuk · ${unassigned.length} belum ada petugas</div>
      </article>
      <article class="kpi">
        <div class="kpi__label">
          <span class="kpi__icon-tile kpi__icon-tile--proses" aria-hidden="true">${icon("activity", "kpi__icon", 18)}</span>
          <span>Sedang diproses</span>
        </div>
        <div class="kpi__value">${inProgress.length}</div>
        <div class="kpi__foot">${highActive} tiket aktif berprioritas tinggi</div>
      </article>
      <article class="kpi">
        <div class="kpi__label">
          <span class="kpi__icon-tile kpi__icon-tile--closed" aria-hidden="true">${icon("checkCircle", "kpi__icon", 18)}</span>
          <span>Close ticket</span>
        </div>
        <div class="kpi__value">${closed.length} <small>(${pctDone}%)</small></div>
        <div class="kpi__foot">${closedToday} selesai hari ini · dari ${tickets.length} tiket</div>
      </article>`;
  }

  function renderBarChart(containerId, days, counts) {
    const max = Math.max(1, ...counts);
    const fmt = new Intl.DateTimeFormat("id-ID", { weekday: "short" });
    const host = document.getElementById(containerId);
    host.innerHTML = days
      .map((d, i) => {
        const height = counts[i] === 0 ? 4 : Math.round((counts[i] / max) * 100);
        const label = fmt.format(d);
        return `<div class="chart__col" title="${label}, ${counts[i]} tiket">
          <div class="chart__bar" style="height:${height}%">
            ${counts[i] ? `<span>${counts[i]}</span>` : ""}
          </div>
          <span class="chart__label">${label}</span>
        </div>`;
      })
      .join("");
  }

  function renderStatsCharts() {
    const tickets = IBI.state.tickets;
    const days = last7Days();
    const q = ibiQuotaStatus();

    const inCounts = days.map(
      (d) => tickets.filter((t) => ibiIsSameLocalDay(t.createdAt, d)).length
    );
    const inTotal7 = inCounts.reduce((a, b) => a + b, 0);

    document.getElementById("chart-in-total").textContent = `${inTotal7} tiket (7 hari)`;
    document.getElementById("in-stats-summary").innerHTML = `
      <div class="stat-chip">
        <span class="stat-chip__label">Hari ini</span>
        <strong class="stat-chip__val">${q.used}/${q.max}</strong>
      </div>
      <div class="stat-chip">
        <span class="stat-chip__label">7 hari terakhir</span>
        <strong class="stat-chip__val">${inTotal7}</strong>
      </div>
      <div class="stat-chip">
        <span class="stat-chip__label">Total masuk</span>
        <strong class="stat-chip__val">${tickets.length}</strong>
      </div>`;
    renderBarChart("chart-in", days, inCounts);

    const closedTickets = tickets.filter((t) => t.status === "closed" && t.solvedAt);
    const doneCounts = days.map(
      (d) => closedTickets.filter((t) => ibiIsSameLocalDay(t.solvedAt, d)).length
    );
    const doneTotal7 = doneCounts.reduce((a, b) => a + b, 0);
    const doneToday = doneCounts[doneCounts.length - 1] || 0;
    const pctDone = tickets.length ? Math.round((closedTickets.length / tickets.length) * 100) : 0;

    document.getElementById("chart-done-total").textContent = `${doneTotal7} selesai (7 hari)`;
    document.getElementById("done-stats-summary").innerHTML = `
      <div class="stat-chip">
        <span class="stat-chip__label">Selesai hari ini</span>
        <strong class="stat-chip__val">${doneToday}</strong>
      </div>
      <div class="stat-chip">
        <span class="stat-chip__label">7 hari terakhir</span>
        <strong class="stat-chip__val">${doneTotal7}</strong>
      </div>
      <div class="stat-chip">
        <span class="stat-chip__label">Total Close ticket</span>
        <strong class="stat-chip__val">${closedTickets.length} (${pctDone}%)</strong>
      </div>`;
    renderBarChart("chart-done", days, doneCounts);
  }

  function renderCategories() {
    const tickets = IBI.state.tickets;
    const counts = IBI_CATEGORIES.map((c) => {
      const group = tickets.filter((t) => t.category === c.id);
      const closed = group.filter((t) => t.status === "closed").length;
      return {
        ...c,
        count: group.length,
        active: group.length - closed,
        closed,
      };
    })
      .filter((c) => c.count > 0)
      .sort((a, b) => b.count - a.count);

    const host = document.getElementById("cat-bars");
    if (!counts.length) {
      host.innerHTML = `<p class="text-muted" style="font-size:.88rem;margin:0">Belum ada data tiket.</p>`;
      return;
    }

    const max = counts[0].count;
    host.innerHTML = counts
      .map(
        (c) => `<div class="cat-bar">
          <span class="cat-bar__label">${ibiEscape(c.label)}</span>
          <span class="cat-bar__value">${c.count} (${c.active} aktif · ${c.closed} selesai)</span>
          <span class="cat-bar__track"><span class="cat-bar__fill" style="width:${Math.round((c.count / max) * 100)}%"></span></span>
        </div>`
      )
      .join("");
  }

  function renderStatusSummary() {
    const tickets = IBI.state.tickets;
    const q = ibiQuotaStatus();
    const statusOrder = ["masuk", "belum_ditugaskan", "diproses", "closed"];

    const statusRows = statusOrder
      .map((key) => {
        const count = tickets.filter((t) => t.status === key).length;
        return `<div class="summary-row">
          <span>${ibiStatusBadge(key)}</span>
          <strong>${count} tiket</strong>
        </div>`;
      })
      .join("");

    const fullRow = `<div class="summary-row">
      <span>${ibiStatusBadge("full")}</span>
      <strong>${q.isFull ? `Aktif (${q.used}/${q.max})` : `Otomatis saat ${q.max}/hari`}</strong>
    </div>`;

    const prioRows = ["tinggi", "sedang", "rendah"]
      .map((key) => {
        const count = tickets.filter((t) => t.priority === key).length;
        return `<div class="summary-row">
          <span>${ibiPriorityLabel(key)}</span>
          <strong>${count} tiket</strong>
        </div>`;
      })
      .join("");

    document.getElementById("status-summary").innerHTML = `
      <div class="summary-list">
        ${statusRows}
        ${fullRow}
      </div>
      <hr class="hr" style="margin:14px 0">
      <div class="summary-list">
        ${prioRows}
      </div>`;
  }

  function statusTabsMarkup() {
    const q = ibiQuotaStatus();
    const tabs = [{ id: "semua", label: "Semua" }].concat(
      Object.keys(IBI_STATUS).map((id) => ({
        id,
        label: IBI_STATUS[id].label,
      }))
    );

    return tabs
      .map((tab) => {
        let suffix = "";
        if (tab.id === "semua") {
          suffix = ` · ${IBI.state.tickets.length}`;
        } else if (tab.id === "full") {
          const fullCount = IBI.state.tickets.filter((t) => t.status === "full").length;
          suffix = q.isFull ? ` · ${q.used}/${q.max}` : ` · ${fullCount}`;
        } else {
          const count = IBI.state.tickets.filter((t) => t.status === tab.id).length;
          suffix = ` · ${count}`;
        }
        return `<button type="button" data-status="${tab.id}" aria-pressed="${tab.id === statusFilter}">
          ${tab.id === "semua" ? ibiEscape(tab.label) : ibiStatusBadge(tab.id, { compact: true, label: tab.label })}${suffix}
        </button>`;
      })
      .join("");
  }

  function filteredTickets() {
    const q = searchQuery.trim().toLowerCase();
    const quota = ibiQuotaStatus();
    return IBI.state.tickets
      .filter((t) => {
        if (statusFilter === "semua") return true;
        if (statusFilter === "full") {
          return quota.isFull ? ibiIsSameLocalDay(t.createdAt) : t.status === "full";
        }
        return t.status === statusFilter;
      })
      .filter((t) => (categoryFilter ? t.category === categoryFilter : true))
      .filter((t) => (locationFilter ? t.location === locationFilter : true))
      .filter((t) => {
        if (!q) return true;
        return (
          t.code.toLowerCase().includes(q) ||
          t.title.toLowerCase().includes(q) ||
          t.requester.name.toLowerCase().includes(q) ||
          t.requester.ident.toLowerCase().includes(q) ||
          (t.requester.email || "").toLowerCase().includes(q) ||
          (t.assignee || "").toLowerCase().includes(q) ||
          (t.location || "").toLowerCase().includes(q) ||
          (t.device || "").toLowerCase().includes(q)
        );
      })
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  function hasActiveFilters() {
    return statusFilter !== "semua" || Boolean(categoryFilter) || Boolean(locationFilter) || Boolean(searchQuery.trim());
  }

  function resetAllFilters() {
    statusFilter = "semua";
    categoryFilter = "";
    locationFilter = "";
    searchQuery = "";
    document.getElementById("queue-search").value = "";
    document.getElementById("filter-category").value = "";
    document.getElementById("filter-location").value = "";
    renderQueue();
  }

  function renderQueue() {
    document.getElementById("status-tabs").innerHTML = statusTabsMarkup();
    const quota = ibiQuotaStatus();
    const rows = filteredTickets();
    const total = IBI.state.tickets.length;
    const body = document.getElementById("queue-body");
    const fullNote = document.getElementById("queue-full-note");
    const countEl = document.getElementById("queue-count");
    const resetInlineBtn = document.getElementById("reset-filters");
    const emptyResetBtn = document.getElementById("queue-empty-reset");

    if (fullNote) {
      if (statusFilter === "full" && quota.isFull) {
        fullNote.innerHTML = `${ibiStatusBadge("full")} <span>Kuota harian mencapai <strong>${quota.used}/${quota.max}</strong> — formulir tiket baru terkunci otomatis. Daftar di bawah adalah tiket hari ini yang mengisi kuota.</span>`;
        fullNote.classList.remove("hide");
      } else {
        fullNote.innerHTML = "";
        fullNote.classList.add("hide");
      }
    }

    if (countEl) {
      countEl.textContent = `Menampilkan ${rows.length} dari ${total} tiket`;
    }
    const filtered = hasActiveFilters();
    if (resetInlineBtn) resetInlineBtn.classList.toggle("hide", !filtered);

    body.innerHTML = rows
      .map(
        (t) => `<tr tabindex="0" data-code="${ibiEscape(t.code)}">
          <td>
            <span class="cell-title" title="${ibiEscape(t.title)}">${ibiEscape(t.title)}</span>
            <span class="cell-sub"><span class="ticket-code">${ibiEscape(t.code)}</span> · ${ibiRelTime(t.createdAt).replace(" lalu", "")}</span>
          </td>
          <td>
            <span class="cell-title" title="${ibiEscape(`${t.requester.name} · ${t.requester.role} · ${t.requester.ident}`)}">${ibiEscape(t.requester.name)}</span>
            <span class="cell-sub">${ibiEscape(t.requester.role)}</span>
          </td>
          <td>
            <span class="cell-loc" title="${ibiEscape(t.location)}">${ibiEscape(t.location || "—")}</span>
            <span class="cell-sub" title="${ibiEscape(t.device || "Tanpa nama perangkat")}">${ibiEscape(t.device || "—")}</span>
          </td>
          <td><span class="tag" title="${ibiEscape(ibiCategory(t.category).label)}">${ibiEscape(ibiCategoryShort(t.category))}</span></td>
          <td>${ibiPriorityLabel(t.priority)}</td>
          <td>${ibiStatusBadge(t.status)}</td>
          <td><span class="cell-assignee" title="${ibiEscape(t.assignee || "Belum ada petugas")}">${ibiEscape(t.assignee || "Belum ada petugas")}</span></td>
        </tr>`
      )
      .join("");

    const emptyEl = document.getElementById("queue-empty");
    if (statusFilter === "full" && rows.length === 0) {
      emptyEl.querySelector("h3").textContent = quota.isFull
        ? "Tidak ada tiket kuota yang cocok filter"
        : "Kuota harian belum penuh";
      emptyEl.querySelector("p").textContent = quota.isFull
        ? `Hari ini tercatat ${quota.used}/${quota.max} tiket, namun tidak ada yang cocok dengan kata kunci atau filter lain.`
        : `Saat ini ${quota.used}/${quota.max} tiket masuk hari ini. Status Full tiket aktif otomatis saat mencapai ${quota.max} tiket/hari.`;
    } else {
      emptyEl.querySelector("h3").textContent = "Tidak ada tiket yang cocok";
      emptyEl.querySelector("p").textContent = "Ubah kata kunci atau filter status untuk melihat tiket lain.";
    }
    if (emptyResetBtn) emptyResetBtn.classList.toggle("hide", !filtered);
    emptyEl.classList.toggle("hide", rows.length > 0);
  }

  function renderServiceControls() {
    const host = document.getElementById("service-controls");
    if (!host) return;
    const areas = ibiGetAreas();
    const presetKeys = Object.keys(IBI_AREA_PRESETS);

    host.innerHTML = areas
      .map((area) => {
        const options = presetKeys
          .map(
            (key) =>
              `<option value="${key}"${area.state === key ? " selected" : ""}>${ibiEscape(IBI_AREA_PRESETS[key].label)}</option>`
          )
          .join("");
        const previewLabel = ibiAreaLabel(area);
        return `<div class="service-ctrl-row" data-area-row="${area.id}">
          <div class="service-ctrl__info">
            <div class="service-ctrl__head">
              <strong>${ibiEscape(area.name)}</strong>
              <span class="badge area-pill area-pill--${area.state}"><span class="badge__dot" aria-hidden="true"></span>${ibiEscape(previewLabel)}</span>
            </div>
            <span class="service-ctrl__sub">${ibiEscape(area.focus)}</span>
          </div>
          <select class="select service-ctrl__select" data-area-state="${area.id}" aria-label="Status ${ibiEscape(area.name)}">
            ${options}
          </select>
          <form class="service-ctrl__custom" data-area-form="${area.id}">
            <input class="input" type="text" maxlength="36" value="${ibiEscape(area.customLabel)}" placeholder="Status kustom (opsional)…" aria-label="Status kustom ${ibiEscape(area.name)}">
            <button class="btn btn--outline btn--sm" type="submit">Simpan</button>
            ${
              area.customLabel
                ? `<button class="btn btn--outline btn--sm" type="button" data-area-clear="${area.id}" title="Kembali ke label dropdown">Default</button>`
                : ""
            }
          </form>
        </div>`;
      })
      .join("");
  }

  function renderAll() {
    renderHeaderQuota();
    syncLocationFilterOptions();
    renderKpis();
    renderStatsCharts();
    renderCategories();
    renderStatusSummary();
    renderServiceControls();
    renderQueue();
    if (drawerCode) renderDrawer(drawerCode);
  }

  function openDrawer(code) {
    const ticket = ibiGetTicket(code);
    if (!ticket) return;
    drawerCode = ticket.code;
    lastFocused = document.activeElement;
    renderDrawer(code);
    const shell = document.querySelector(".dash-shell");
    if (shell) shell.inert = true;
    document.getElementById("drawer").classList.add("is-open");
    document.getElementById("drawer").setAttribute("aria-hidden", "false");
    document.getElementById("drawer-backdrop").classList.add("is-open");
    document.body.classList.add("no-scroll");
    setTimeout(() => document.getElementById("drawer-close").focus(), 60);
  }

  function closeDrawer() {
    const shell = document.querySelector(".dash-shell");
    if (shell) shell.inert = false;
    document.getElementById("drawer").classList.remove("is-open");
    document.getElementById("drawer").setAttribute("aria-hidden", "true");
    document.getElementById("drawer-backdrop").classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    drawerCode = null;
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function renderDrawer(code) {
    const ticket = ibiGetTicket(code);
    if (!ticket) {
      closeDrawer();
      return;
    }

    document.getElementById("drawer-code").textContent = ticket.code;
    document.getElementById("drawer-title").textContent = ticket.title;
    document.getElementById("drawer-badges").innerHTML = `${ibiStatusBadge(ticket.status)} ${ibiPriorityLabel(ticket.priority)}`;

    const manualStatuses = Object.keys(IBI_STATUS).filter(
      (s) => IBI_STATUS[s].manual && s !== ticket.status
    );

    const statusButtons = manualStatuses
      .map(
        (s) => `<button class="btn btn--outline btn--sm" type="button" data-set-status="${s}">
          ${ibiEscape(IBI_STATUS_ACTIONS[s] || IBI_STATUS[s].label)}
        </button>`
      )
      .join("");

    const assigneeOptions = [`<option value="">Belum ada petugas</option>`]
      .concat(
        IBI_STAFF.map(
          (s) =>
            `<option value="${ibiEscape(s.name)}"${ticket.assignee === s.name ? " selected" : ""}>${ibiEscape(s.name)} — ${ibiEscape(s.role)}</option>`
        )
      )
      .join("");

    const timeline = ticket.timeline
      .map((ev) => {
        const who = ev.by || "Sistem";
        const tag = ev.role === "staff" ? "Tim Pusdatin" : ev.role === "user" ? "Pelapor" : "";
        const cls = ev.type === "status" && ev.status === "closed" ? ' class="is-resolved"' : "";
        return `<li${cls}>
          <div class="timeline__head">
            <span class="timeline__who">${ibiEscape(who)}</span>
            ${tag ? `<span class="timeline__tag">${tag}</span>` : ""}
            <span class="timeline__time">${ibiDateTime(ev.at)}</span>
          </div>
          <div class="timeline__body">${ibiEscape(ev.text)}</div>
        </li>`;
      })
      .join("");

    document.getElementById("drawer-body").innerHTML = `
      <div class="panel">
        <h3>Buat laporan tiket ini</h3>
        <div class="btn-row">
          <button class="btn btn--outline btn--sm" type="button" id="drawer-dl-xlsx">${icon("fileSpreadsheet")} Laporan Excel (.xlsx)</button>
          <button class="btn btn--outline btn--sm" type="button" id="drawer-dl-docx">${icon("fileText")} Laporan Word (.docx)</button>
        </div>
        <p class="drawer-note mt-1" style="margin-bottom:0">Mengunduh laporan lengkap 1 tiket beserta detail pelapor dan riwayat penanganannya.</p>
      </div>

      <div class="panel">
        <h3>Deskripsi kendala</h3>
        <p class="description">${ibiEscape(ticket.description)}</p>
      </div>

      <div class="panel">
        <h3>Informasi tiket</h3>
        <dl class="meta-list">
          <div><dt>Pelapor</dt><dd>${ibiEscape(ticket.requester.name)}</dd></div>
          <div><dt>NIM / NIP</dt><dd>${ibiEscape(ticket.requester.ident)}</dd></div>
          <div><dt>Peran</dt><dd>${ibiEscape(ticket.requester.role)}</dd></div>
          <div><dt>Email</dt><dd>${ibiEscape(ticket.requester.email)}</dd></div>
          ${ticket.requester.phone ? `<div><dt>WhatsApp</dt><dd>${ibiEscape(ticket.requester.phone)}</dd></div>` : ""}
          <div><dt>Kategori</dt><dd>${ibiEscape(ibiCategory(ticket.category).label)}</dd></div>
          <div><dt>Lokasi / Ruangan</dt><dd>${ibiEscape(ticket.location || "—")}</dd></div>
          <div><dt>Nama perangkat</dt><dd>${ibiEscape(ticket.device || "—")}</dd></div>
          <div><dt>Dibuat</dt><dd>${ibiDateTime(ticket.createdAt)}</dd></div>
          <div><dt>Diperbarui</dt><dd>${ibiRelTime(ticket.updatedAt)}</dd></div>
          ${ticket.solvedAt ? `<div><dt>Close ticket</dt><dd>${ibiDateTime(ticket.solvedAt)}</dd></div>` : ""}
        </dl>
      </div>

      <div class="panel">
        <label class="label" for="assignee-select">Penanggung jawab</label>
        <select class="select" id="assignee-select">${assigneeOptions}</select>
        <p class="field__hint">Menugaskan petugas otomatis mengubah status Tiket masuk / Belum ada petugas menjadi Diproses.</p>
      </div>

      <div class="panel">
        <h3>Ubah status</h3>
        <div class="status-actions">${statusButtons}</div>
        <p class="drawer-note mt-1" style="margin-bottom:0">Status Full tiket diatur otomatis oleh sistem saat kuota harian mencapai ${IBI_DAILY_QUOTA} tiket.</p>
      </div>

      <div class="panel">
        <h3>Balas pelapor</h3>
        <form id="staff-reply-form">
          <textarea class="textarea" id="staff-reply-text" placeholder="Tulis pembaruan atau instruksi untuk pelapor…" maxlength="800"></textarea>
          <div class="btn-row mt-2">
            <button class="btn btn--primary btn--sm" type="submit">${icon("send")} Kirim balasan</button>
            <span class="drawer-note">Balasan terlihat oleh pelapor di halaman lacak tiket.</span>
          </div>
        </form>
      </div>

      <div class="panel">
        <h3>Riwayat penanganan</h3>
        <ul class="timeline">${timeline}</ul>
      </div>

      ${ticket.status === "closed" ? `<p class="drawer-note">Tiket berstatus Close ticket. Ubah status di atas bila kendala perlu ditangani kembali.</p>` : ""}
    `;

    document.getElementById("drawer-dl-xlsx").addEventListener("click", () => {
      ibiDownloadTicketExcel(ticket);
    });

    document.getElementById("drawer-dl-docx").addEventListener("click", () => {
      ibiDownloadTicketWord(ticket);
    });

    document.getElementById("assignee-select").addEventListener("change", (e) => {
      const name = e.target.value;
      ibiAssignTicket(ticket.code, name, IBI_STAFF_NAME);
      ibiToast(name ? `Tiket ditugaskan ke ${name}.` : "Penugasan petugas dihapus.");
      renderAll();
    });

    document.querySelectorAll("[data-set-status]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const next = btn.dataset.setStatus;
        ibiSetStatus(ticket.code, next, IBI_STAFF_NAME);
        ibiToast(`Status diubah menjadi ${IBI_STATUS[next].label}.`);
        renderAll();
      });
    });

    document.getElementById("staff-reply-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const text = document.getElementById("staff-reply-text").value.trim();
      if (text.length < 3) {
        ibiToast("Tulis balasan minimal 3 karakter.");
        return;
      }
      ibiAddComment(ticket.code, text, IBI_STAFF_NAME, "staff");
      ibiToast("Balasan terkirim ke pelapor.");
      renderAll();
    });
  }

  function csvCell(value) {
    let text = String(value == null ? "" : value);
    if (/^[=+\-@\t\r]/.test(text)) text = `'${text}`;
    return `"${text.replace(/"/g, '""')}"`;
  }

  function exportCsv() {
    const header = [
      "Kode",
      "Judul",
      "Kategori",
      "Lokasi / Ruangan",
      "Nama Perangkat",
      "Prioritas",
      "Status",
      "Pelapor",
      "NIM/NIP",
      "Peran",
      "Email",
      "WhatsApp",
      "Petugas",
      "Dibuat",
      "Diperbarui",
      "Close Ticket",
    ];

    const lines = IBI.state.tickets.map((t) =>
      [
        t.code,
        t.title,
        ibiCategory(t.category).label,
        t.location,
        t.device,
        IBI_PRIORITY[t.priority].label,
        IBI_STATUS[t.status].label,
        t.requester.name,
        t.requester.ident,
        t.requester.role,
        t.requester.email,
        t.requester.phone,
        t.assignee,
        t.createdAt,
        t.updatedAt,
        t.solvedAt || "",
      ]
        .map(csvCell)
        .join(";")
    );

    const csv = `\uFEFF${header.map(csvCell).join(";")}\r\n${lines.join("\r\n")}\r\n`;
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    const stamp = new Date().toISOString().slice(0, 10).replace(/-/g, "");
    a.href = url;
    a.download = `tiket-helpdesk-pusdatin-ibi-${stamp}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    ibiToast(`Ekspor ${IBI.state.tickets.length} tiket ke CSV.`);
  }

  function bindAppEvents() {
    if (bound) return;
    bound = true;

    document.getElementById("status-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-status]");
      if (!btn) return;
      statusFilter = btn.dataset.status;
      renderQueue();
    });

    document.getElementById("queue-search").addEventListener("input", (e) => {
      searchQuery = e.target.value;
      renderQueue();
    });

    document.getElementById("filter-category").addEventListener("change", (e) => {
      categoryFilter = e.target.value;
      renderQueue();
    });

    document.getElementById("filter-location").addEventListener("change", (e) => {
      locationFilter = e.target.value;
      renderQueue();
    });

    document.getElementById("queue-body").addEventListener("click", (e) => {
      const row = e.target.closest("tr[data-code]");
      if (row) openDrawer(row.dataset.code);
    });

    document.getElementById("queue-body").addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const row = e.target.closest("tr[data-code]");
      if (!row) return;
      e.preventDefault();
      openDrawer(row.dataset.code);
    });

    document.getElementById("drawer-close").addEventListener("click", closeDrawer);
    document.getElementById("drawer-backdrop").addEventListener("click", closeDrawer);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawerCode) closeDrawer();
    });

    document.getElementById("export-csv").addEventListener("click", exportCsv);
    document.getElementById("reset-filters").addEventListener("click", resetAllFilters);
    document.getElementById("queue-empty-reset").addEventListener("click", resetAllFilters);

    const serviceControls = document.getElementById("service-controls");
    if (serviceControls) {
      serviceControls.addEventListener("change", (e) => {
        const sel = e.target.closest("select[data-area-state]");
        if (!sel) return;
        const row = sel.closest("[data-area-row]");
        const input = row ? row.querySelector("input") : null;
        const updated = ibiUpdateAreaStatus(sel.dataset.areaState, {
          state: sel.value,
          customLabel: input ? input.value : undefined,
        });
        if (updated) {
          renderServiceControls();
          ibiToast(`Status ${updated.name}: ${ibiAreaLabel(updated)}.`);
        }
      });

      serviceControls.addEventListener("submit", (e) => {
        const formEl = e.target.closest("form[data-area-form]");
        if (!formEl) return;
        e.preventDefault();
        const id = formEl.dataset.areaForm;
        const row = formEl.closest("[data-area-row]");
        const sel = row ? row.querySelector("select[data-area-state]") : null;
        const input = formEl.querySelector("input");
        const updated = ibiUpdateAreaStatus(id, {
          state: sel ? sel.value : undefined,
          customLabel: input ? input.value : "",
        });
        if (updated) {
          renderServiceControls();
          ibiToast(`Status ${updated.name}: ${ibiAreaLabel(updated)}.`);
        }
      });

      serviceControls.addEventListener("click", (e) => {
        const clearBtn = e.target.closest("button[data-area-clear]");
        if (!clearBtn) return;
        const updated = ibiUpdateAreaStatus(clearBtn.dataset.areaClear, { customLabel: "" });
        if (updated) {
          renderServiceControls();
          ibiToast(`Status ${updated.name} kembali ke "${ibiAreaLabel(updated)}".`);
        }
      });
    }

    const resetAreasBtn = document.getElementById("reset-areas-btn");
    if (resetAreasBtn) {
      resetAreasBtn.addEventListener("click", () => {
        ibiResetAreas();
        renderServiceControls();
        ibiToast("Semua status layanan kampus direset ke Aktif.");
      });
    }

    const resetDemoBtn = document.getElementById("reset-demo-btn");
    const confirmDialog = document.getElementById("confirm-dialog");
    const confirmCancel = document.getElementById("confirm-cancel");
    const confirmOk = document.getElementById("confirm-ok");

    const executeDemoReset = () => {
      closeDrawer();
      ibiResetDemo();
      resetAllFilters();
      renderAll();
      ibiToast("Data demo direset ke kondisi awal.");
    };

    if (resetDemoBtn) {
      resetDemoBtn.addEventListener("click", () => {
        if (confirmDialog && typeof confirmDialog.showModal === "function") {
          confirmDialog.showModal();
          if (confirmCancel) confirmCancel.focus();
        } else if (window.confirm("Reset seluruh data demo ke kondisi awal (15 tiket, kuota hari ini 5/15)?")) {
          executeDemoReset();
        }
      });
    }

    if (confirmDialog) {
      if (confirmCancel) {
        confirmCancel.addEventListener("click", () => confirmDialog.close());
      }
      if (confirmOk) {
        confirmOk.addEventListener("click", () => {
          confirmDialog.close();
          executeDemoReset();
        });
      }
      confirmDialog.addEventListener("click", (e) => {
        if (e.target === confirmDialog) confirmDialog.close();
      });
    }

    const sectionNavLinks = Array.from(document.querySelectorAll('.dash-nav a[href^="#"]'));
    sectionNavLinks.forEach((link) => {
      link.addEventListener("click", () => {
        sectionNavLinks.forEach((el) => el.classList.toggle("is-active", el === link));
      });
    });

    window.addEventListener("storage", (e) => {
      if (e.key !== IBI_STORE_KEY) return;
      IBI.state = ibiLoadState();
      renderAll();
    });
  }

  if (hasSession()) showApp();
  else showAuth();
});
