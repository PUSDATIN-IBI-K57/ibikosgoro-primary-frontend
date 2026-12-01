const IBI_CATEGORY_BLURB = {
  jaringan: "Wi-Fi kampus, kabel LAN ruangan, access point, dan koneksi internet.",
  perangkat: "PC/laptop unit, monitor bermasalah, keyboard, mouse, dan perangkat keras.",
  software: "Aplikasi praktikum atau perkantoran error, belum terpasang, atau perlu pembaruan.",
  sistem: "SIAKAD, LMS, portal dosen/mahasiswa, dan sistem informasi kampus.",
  akun: "Akun SSO kampus, email institusi, kata sandi terkunci, dan verifikasi akses.",
  cetak: "Printer kantor atau lab macet, hasil bergaris, toner habis, dan scanner.",
  proyektor: "Proyektor ruang kelas/lab tanpa sinyal, warna rusak, audio, dan kabel HDMI.",
  layanan: "Dukungan IT acara kampus, seminar, rapat, dan pemakaian ruang di luar jadwal.",
};

ibiInitPage(function () {
  const pad = (n) => String(n).padStart(2, "0");

  function renderQuotaBoard() {
    const q = ibiQuotaStatus();
    const liveEl = document.getElementById("board-live-indicator");
    const quotaEl = document.getElementById("hero-quota");
    const factEl = document.getElementById("fact-quota");

    if (liveEl) {
      liveEl.className = q.isFull ? "live live--full" : "live";
      liveEl.innerHTML = q.isFull ? "<i></i>Full tiket" : "<i></i>Live";
    }

    if (quotaEl) {
      quotaEl.innerHTML = `
        <div class="board__quota-top">
          <span class="board__quota-label">Kuota tiket hari ini</span>
          <span class="board__quota-num${q.isFull ? " is-full" : ""}">${q.used} / ${q.max}</span>
        </div>
        <div class="board__quota-bar" role="progressbar" aria-valuenow="${q.used}" aria-valuemin="0" aria-valuemax="${q.max}" aria-label="Kuota tiket harian">
          <span class="board__quota-fill${q.isFull ? " is-full" : ""}" style="--progress:${q.percent / 100}"></span>
        </div>
        <p class="board__quota-meta">
          ${
            q.isFull
              ? "Kuota harian penuh (Full tiket). Pengiriman tiket baru dibuka kembali besok."
              : `Tersisa ${q.remaining} kuota tiket untuk hari ini.`
          }
        </p>`;
    }

    if (factEl) {
      factEl.textContent = q.isFull ? `${q.used} / ${q.max} · Full tiket` : `${q.used} / ${q.max} tiket`;
    }
  }

  function renderAreaList() {
    const areaList = document.getElementById("area-list");
    if (!areaList) return;
    areaList.innerHTML = ibiGetAreas()
      .map((area, i) => {
        const mod =
          area.state === "down"
            ? " board__state--down"
            : area.state === "busy"
            ? " board__state--busy"
            : "";
        return `<li class="board__row">
          <span class="board__num">${pad(i + 1)}</span>
          <span class="board__name">${ibiEscape(area.name)}<span>${ibiEscape(area.focus)}</span></span>
          <span class="board__state${mod}">
            ${ibiEscape(ibiAreaLabel(area))}
          </span>
        </li>`;
      })
      .join("");
  }

  renderAreaList();

  const serviceList = document.getElementById("service-list");
  if (serviceList) {
    serviceList.innerHTML = IBI_CATEGORIES.map(
      (cat, i) => `<a class="service-row" href="tiket.html?kategori=${encodeURIComponent(cat.id)}">
        <span class="service-row__icon" aria-hidden="true">${icon(cat.icon, "", 18)}</span>
        <div class="service-row__body">
          <span class="service-row__num">${pad(i + 1)}</span>
          <h3>${ibiEscape(cat.label)}</h3>
          <p>${ibiEscape(IBI_CATEGORY_BLURB[cat.id] || "")}</p>
        </div>
        ${icon("arrowRight", "service-row__arrow")}
      </a>`
    ).join("");
  }

  const articleList = document.getElementById("article-list");
  if (articleList) {
    articleList.innerHTML = IBI_KB.slice(0, 4)
      .map((a) => {
        const cat = IBI_KB_CATEGORIES.find((c) => c.id === a.category) || { label: "Panduan" };
        return `<a class="article-row" href="pengetahuan.html#${a.id}">
          <div>
            <div class="article-row__meta">
              <span>${ibiEscape(cat.label)}</span>
              <span>${a.readTime} menit baca</span>
            </div>
            <h3>${ibiEscape(a.title)}</h3>
          </div>
          ${icon("arrowRight")}
        </a>`;
      })
      .join("");
  }

  const faqList = document.getElementById("faq-list");
  if (faqList) {
    faqList.innerHTML = IBI_FAQS.map(
      (item, i) => `<details${i === 0 ? " open" : ""}>
        <summary>${ibiEscape(item.q)}${icon("plus")}</summary>
        <div class="faq__body"><p>${ibiEscape(item.a)}</p></div>
      </details>`
    ).join("");
  }

  renderQuotaBoard();

  window.addEventListener("storage", (e) => {
    if (e.key !== IBI_STORE_KEY) return;
    IBI.state = ibiLoadState();
    renderQuotaBoard();
    renderAreaList();
  });

  if (window.ibiMotion) window.ibiMotion();
});
