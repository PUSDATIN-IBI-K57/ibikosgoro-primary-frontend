ibiInitPage(function () {
  const searchForm = document.getElementById("search-form");
  const searchInput = document.getElementById("search-code");
  const searchError = document.getElementById("search-error");
  const results = document.getElementById("search-results");
  const detailHost = document.getElementById("track-detail");
  const mineHost = document.getElementById("my-tickets");
  const demoBtn = document.getElementById("try-demo");

  let currentCode = null;

  function clearDetail() {
    detailHost.classList.add("hide");
    detailHost.innerHTML = "";
    currentCode = null;
  }

  function syncDemoHint() {
    const code = IBI.state.tickets.length ? IBI.state.tickets[0].code : "IBI-261125-0001";
    if (demoBtn) demoBtn.textContent = code;
    if (searchInput) searchInput.placeholder = `Contoh: ${code}`;
    return code;
  }

  syncDemoHint();

  function setSearchError(msg) {
    searchError.textContent = msg || "";
    searchError.style.display = msg ? "block" : "none";
  }

  function statusCardMeta(ticket) {
    return `
      <dl class="meta-list">
        <div><dt>Status</dt><dd>${ibiStatusBadge(ticket.status)}</dd></div>
        <div><dt>Prioritas</dt><dd>${ibiPriorityLabel(ticket.priority)}</dd></div>
        <div><dt>Kategori</dt><dd>${ibiEscape(ibiCategory(ticket.category).label)}</dd></div>
        <div><dt>Lokasi / Ruangan</dt><dd>${ibiEscape(ticket.location || "—")}</dd></div>
        <div><dt>Nama perangkat</dt><dd>${ibiEscape(ticket.device || "—")}</dd></div>
        <div><dt>Penanggung jawab</dt><dd>${ibiEscape(ticket.assignee || "Belum ada petugas")}</dd></div>
        <div><dt>Dibuat</dt><dd>${ibiDateTime(ticket.createdAt)}</dd></div>
        <div><dt>Diperbarui</dt><dd>${ibiRelTime(ticket.updatedAt)}</dd></div>
        ${ticket.solvedAt ? `<div><dt>Selesai</dt><dd>${ibiDateTime(ticket.solvedAt)}</dd></div>` : ""}
      </dl>`;
  }

  function timelineHTML(ticket) {
    return ticket.timeline
      .map((ev) => {
        const who = ev.by || "Sistem";
        const tag = ev.role === "staff" ? "Tim Pusdatin" : ev.role === "user" ? "Pelapor" : "";
        const cls =
          ev.type === "status" && ev.status === "closed"
            ? ' class="is-resolved"'
            : ev.type === "created"
            ? ' class="is-system"'
            : "";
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
  }

  function renderDetail(code, options = {}) {
    const shouldScroll = options.scroll !== false;
    const ticket = ibiGetTicket(code);
    if (!ticket) {
      detailHost.classList.add("hide");
      detailHost.innerHTML = "";
      currentCode = null;
      setSearchError(`Tiket dengan kode "${code}" tidak ditemukan. Periksa kembali kode Anda.`);
      return;
    }

    currentCode = ticket.code;
    setSearchError("");
    const active = ticket.status !== "closed";

    detailHost.innerHTML = `<div class="detail-grid">
      <div>
        <article class="panel">
          <p class="mono" style="color:var(--charcoal);font-weight:700;letter-spacing:.05em">${ibiEscape(ticket.code)}</p>
          <h2 class="detail-title">${ibiEscape(ticket.title)}</h2>
          <div class="detail-meta">
            ${ibiStatusBadge(ticket.status)}
            ${ibiPriorityLabel(ticket.priority)}
            <span class="tag">${ibiEscape(ibiCategory(ticket.category).label)}</span>
            <span class="tag">${ibiEscape(ticket.location)}</span>
            ${ticket.device ? `<span class="tag">${ibiEscape(ticket.device)}</span>` : ""}
          </div>

          <h3 style="font-size:1rem;margin-bottom:8px">Deskripsi kendala</h3>
          <p class="description">${ibiEscape(ticket.description)}</p>

          <hr class="hr">

          <h3 style="font-size:1rem;margin-bottom:14px">Riwayat penanganan</h3>
          <ul class="timeline">${timelineHTML(ticket)}</ul>

          ${
            active
              ? `<form class="reply-box" id="reply-form">
                  <label class="label" for="reply-text" style="font-size:.9rem">Tambahkan balasan</label>
                  <textarea class="textarea" id="reply-text" placeholder="Tulis pertanyaan atau informasi tambahan untuk petugas Pusdatin…" maxlength="800"></textarea>
                  <div class="btn-row mt-2">
                    <button class="btn btn--primary btn--sm" type="submit">${icon("send")} Kirim balasan</button>
                    <span class="text-muted" style="font-size:.8rem;align-self:center">Dibalas pada jam layanan Pusdatin.</span>
                  </div>
                </form>`
              : `<div class="reply-box">
                  <p class="text-muted" style="font-size:.88rem">Tiket berstatus Close ticket. Jika kendala muncul kembali, buka ulang tiket agar penanganan berlanjut.</p>
                  <button class="btn btn--outline btn--sm" type="button" id="reopen-ticket">${icon("rotate")} Buka kembali tiket</button>
                </div>`
          }
        </article>
      </div>

      <aside class="aside-stack">
        <div class="panel">
          <h3 style="font-size:1rem">Status tiket</h3>
          ${statusCardMeta(ticket)}
        </div>
        <div class="panel">
          <h3 style="font-size:1rem">Unduh laporan tiket</h3>
          <p class="text-muted" style="font-size:.86rem">Cetak atau simpan laporan resmi tiket ini beserta riwayat penanganannya.</p>
          <div class="report-actions">
            <button class="btn btn--outline btn--sm btn--block" type="button" id="dl-ticket-xlsx">${icon("fileSpreadsheet")} Laporan Excel (.xlsx)</button>
            <button class="btn btn--outline btn--sm btn--block" type="button" id="dl-ticket-docx">${icon("fileText")} Laporan Word (.docx)</button>
          </div>
        </div>
        <div class="panel">
          <h3 style="font-size:1rem">Pelapor</h3>
          <dl class="meta-list">
            <div><dt>Nama</dt><dd>${ibiEscape(ticket.requester.name)}</dd></div>
            <div><dt>NIM / NIP</dt><dd>${ibiEscape(ticket.requester.ident)}</dd></div>
            <div><dt>Peran</dt><dd>${ibiEscape(ticket.requester.role)}</dd></div>
            <div><dt>Email</dt><dd style="font-weight:600">${ibiEscape(ticket.requester.email)}</dd></div>
            ${ticket.requester.phone ? `<div><dt>WhatsApp</dt><dd style="font-weight:600">${ibiEscape(ticket.requester.phone)}</dd></div>` : ""}
          </dl>
        </div>
        <div class="panel">
          <h3 style="font-size:1rem">Butuh bantuan lain?</h3>
          <p class="text-muted" style="font-size:.86rem">Panduan mandiri mungkin menyelesaikan kendala serupa tanpa menunggu.</p>
          <a class="btn btn--outline btn--sm btn--block" href="pengetahuan.html">${icon("book")} Basis pengetahuan</a>
        </div>
      </aside>
    </div>`;

    detailHost.classList.remove("hide");

    document.getElementById("dl-ticket-xlsx").addEventListener("click", () => {
      ibiDownloadTicketExcel(ticket);
    });

    document.getElementById("dl-ticket-docx").addEventListener("click", () => {
      ibiDownloadTicketWord(ticket);
    });

    const replyForm = document.getElementById("reply-form");
    if (replyForm) {
      replyForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = document.getElementById("reply-text").value.trim();
        if (text.length < 3) {
          ibiToast("Tulis balasan minimal 3 karakter.");
          return;
        }
        ibiAddComment(ticket.code, text, ticket.requester.name, "user");
        ibiToast("Balasan terkirim ke tim Pusdatin.");
        renderDetail(ticket.code, { scroll: false });
        renderMine();
      });
    }

    const reopen = document.getElementById("reopen-ticket");
    if (reopen) {
      reopen.addEventListener("click", () => {
        const nextStatus = ticket.assignee ? "diproses" : "belum_ditugaskan";
        ibiAddComment(ticket.code, "Kendala muncul kembali, mohon tiket dibuka ulang.", ticket.requester.name, "user");
        ibiSetStatus(ticket.code, nextStatus, ticket.requester.name, "user");
        ibiToast("Tiket dibuka kembali.");
        renderDetail(ticket.code, { scroll: false });
        renderMine();
      });
    }

    const params = new URLSearchParams(window.location.search);
    if (params.get("tiket") !== ticket.code) {
      history.replaceState(null, "", `lacak.html?tiket=${encodeURIComponent(ticket.code)}`);
    }

    if (shouldScroll) {
      detailHost.scrollIntoView({ behavior: ibiScrollBehavior(), block: "start" });
    }
  }

  function ticketsCardList(tickets) {
    return tickets
      .map(
        (t) => `<button type="button" class="ticket-card" data-code="${ibiEscape(t.code)}">
          <span class="ticket-card__top">
            <span class="mono ticket-card__code">${ibiEscape(t.code)}</span>
            ${ibiStatusBadge(t.status)}
          </span>
          <span class="ticket-card__title">${ibiEscape(t.title)}</span>
          <span class="ticket-card__meta">
            <span class="tag">${ibiEscape(ibiCategory(t.category).label)}</span>
            <span class="tag">${ibiEscape(t.location)}</span>
            ${t.device ? `<span class="tag">${ibiEscape(t.device)}</span>` : ""}
            <span class="ticket-card__updated">Diperbarui ${ibiRelTime(t.updatedAt)}</span>
          </span>
        </button>`
      )
      .join("");
  }

  function handleLookup(query) {
    const q = query.trim();
    results.innerHTML = "";

    if (!q) {
      clearDetail();
      setSearchError("Masukkan kode tiket, email, atau NIM/NIP terlebih dahulu.");
      searchInput.focus();
      return;
    }

    if (ibiGetTicket(q)) {
      renderDetail(q);
      return;
    }

    if (q.includes("@")) {
      const found = IBI.state.tickets.filter(
        (t) => t.requester.email.toLowerCase() === q.toLowerCase()
      );
      if (found.length === 1) {
        renderDetail(found[0].code);
      } else if (found.length > 1) {
        clearDetail();
        setSearchError("");
        results.innerHTML = `<p class="text-muted" style="font-size:.9rem">Ditemukan ${found.length} tiket untuk email tersebut.</p><div class="ticket-cards mt-2">${ticketsCardList(found)}</div>`;
      } else {
        clearDetail();
        setSearchError("Tidak ada tiket dengan email tersebut.");
      }
      return;
    }

    const byIdent = IBI.state.tickets.filter(
      (t) => t.requester.ident.toLowerCase() === q.toLowerCase()
    );
    if (byIdent.length === 1) {
      renderDetail(byIdent[0].code);
      return;
    }
    if (byIdent.length > 1) {
      clearDetail();
      setSearchError("");
      results.innerHTML = `<p class="text-muted" style="font-size:.9rem">Ditemukan ${byIdent.length} tiket untuk NIM/NIP ${ibiEscape(q)}.</p><div class="ticket-cards mt-2">${ticketsCardList(byIdent)}</div>`;
      return;
    }

    clearDetail();
    if (/^\d{4,}$/.test(q)) {
      setSearchError(`Tidak ada tiket dengan NIM/NIP "${q}".`);
    } else {
      setSearchError(`Tiket "${q}" tidak ditemukan. Periksa kode (IBI-YYMMDD-XXXX), email, atau NIM/NIP Anda.`);
    }
  }

  function renderMine() {
    const codes = ibiMine();
    const tickets = codes.map((c) => ibiGetTicket(c)).filter(Boolean);
    if (!tickets.length) {
      mineHost.innerHTML = `<div class="empty-state">
        ${icon("inbox")}
        <h3>Belum ada tiket dari peramban ini</h3>
        <p>Tiket yang Anda buat akan muncul di sini beserta status terbarunya.</p>
        <a class="btn btn--primary btn--sm" href="tiket.html">Buat tiket pertama</a>
      </div>`;
      return;
    }
    mineHost.innerHTML = ticketsCardList(tickets);
  }

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleLookup(searchInput.value);
  });

  if (demoBtn) {
    demoBtn.addEventListener("click", () => {
      searchInput.value = syncDemoHint();
      handleLookup(searchInput.value);
    });
  }

  document.addEventListener("click", (e) => {
    const card = e.target.closest(".ticket-card[data-code]");
    if (!card) return;
    renderDetail(card.dataset.code);
    renderMine();
  });

  renderMine();

  window.addEventListener("storage", (e) => {
    if (e.key !== IBI_STORE_KEY) return;
    IBI.state = ibiLoadState();
    syncDemoHint();
    renderMine();
    if (currentCode) renderDetail(currentCode, { scroll: false });
  });

  const param = new URLSearchParams(window.location.search).get("tiket");
  if (param) {
    searchInput.value = param;
    handleLookup(param);
  }
});
