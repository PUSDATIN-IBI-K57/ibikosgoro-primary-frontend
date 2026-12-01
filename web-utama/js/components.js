const NAVBAR_TRANSLATIONS = {
  id: {
    brandSubtitle: "Institut Bisnis & Informatika Kosgoro 1957",
    tentang: "Tentang",
    profilInstitusi: "Profil Institusi",
    pedomanDokumen: "Pedoman & Dokumen",
    kodeEtikMahasiswa: "Kode Etik Mahasiswa",
    kodeEtikDosen: "Kode Etik Dosen",
    kodeEtikKaryawan: "Kode Etik Karyawan",
    fakultas: "Fakultas",
    fasilkom: "Fasilkom",
    fisip: "FISIP",
    fe: "FE",
    biroLembaga: "Biro & Lembaga",
    baak: "BAAK",
    bauk: "BAUK",
    lpbp: "LPBP",
    lpm: "LPM",
    lpk: "LPK",
    layanan: "Layanan",
    laboran: "Laboran",
    perpustakaan: "Perpustakaan",
    pmb: "Pendaftaran Mahasiswa Baru",
    insight: "Insight",
    beritaPrestasi: "Berita & Prestasi",
    organisasiMahasiswa: "Organisasi Mahasiswa",
    daftarSekarang: "Daftar Sekarang"
  },
  en: {
    brandSubtitle: "Institut Bisnis & Informatika Kosgoro 1957",
    tentang: "About",
    profilInstitusi: "Institutional Profile",
    pedomanDokumen: "Guidelines & Documents",
    kodeEtikMahasiswa: "Student Code of Ethics",
    kodeEtikDosen: "Lecturer Code of Ethics",
    kodeEtikKaryawan: "Staff Code of Ethics",
    fakultas: "Faculties",
    fasilkom: "Fasilkom",
    fisip: "FISIP",
    fe: "FE",
    biroLembaga: "Bureaus & Institutions",
    baak: "BAAK",
    bauk: "BAUK",
    lpbp: "LPBP",
    lpm: "LPM",
    lpk: "LPK",
    layanan: "Services",
    laboran: "Laboratory",
    perpustakaan: "Library",
    pmb: "New Student Admission",
    insight: "Insight",
    beritaPrestasi: "News & Achievements",
    organisasiMahasiswa: "Student Organizations",
    daftarSekarang: "Register Now"
  }
};

function getActiveNavbarLang() {
  return localStorage.getItem('ibik_lang') === 'en' ? 'en' : 'id';
}

function applyNavbarLang(lang) {
  const dict = NAVBAR_TRANSLATIONS[lang] || NAVBAR_TRANSLATIONS.id;
  localStorage.setItem('ibik_lang', lang);
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-nav-key]').forEach(el => {
    const key = el.getAttribute('data-nav-key');
    if (dict[key]) {
      el.textContent = dict[key];
    }
  });

  const flagEl = document.getElementById('navLangFlag');
  const labelEl = document.getElementById('navLangLabel');
  if (flagEl) flagEl.textContent = lang === 'en' ? '🇬🇧' : '🇮🇩';
  if (labelEl) labelEl.textContent = lang.toUpperCase();

  document.querySelectorAll('.nav-lang-option').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
}

function getLiveConfig() {
  const base = typeof CONFIG !== 'undefined' ? CONFIG : {
    INSTITUTION_NAME: "Institut Bisnis dan Informatika Kosgoro 1957",
    SHORT_NAME: "IBIK 1957",
    FOUNDATION: "Yayasan Universitas Kosgoro 1957",
    URLS: {
      PMB: "https://pmb.ibi-k57.ac.id/",
      LABORAN: "https://laboran.ibi-k57.ac.id/",
      PERPUSTAKAAN: "https://perpustakaan.ibi-k57.ac.id/",
      THIRD_SERVICE: "https://layanan3.ibi-k57.ac.id/"
    },
    CONTACT: {
      ADDRESS: "Jl. M. Kahfi II No. 33, Lenteng Agung, Jagakarsa, Jakarta Selatan 12610",
      PHONE: "(021) 7888899",
      WHATSAPP: "6281288881957",
      EMAIL: "info@ibi-k57.ac.id",
      HOURS: "Senin - Jumat: 08.00 - 16.00 WIB",
      INSTAGRAM: "https://instagram.com/ibik1957_official"
    }
  };

  if (typeof getSiteData === 'function') {
    const siteData = getSiteData();
    if (siteData && siteData.kontak) {
      base.CONTACT = { ...base.CONTACT, ...siteData.kontak };
    }
    if (siteData && Array.isArray(siteData.layanan) && siteData.layanan.length > 0) {
      base.URLS.PMB = siteData.layanan[0].url || base.URLS.PMB;
    }
  }
  return base;
}

function buildFakultasMenuItems(siteData, dict) {
  const defaultItems = [
    { key: 'fasilkom', label: dict.fasilkom, href: resolveUrl('pages/fakultas/fasilkom.html') },
    { key: 'fisip', label: dict.fisip, href: resolveUrl('pages/fakultas/fisip.html') },
    { key: 'fe', label: dict.fe, href: resolveUrl('pages/fakultas/ekonomi.html') }
  ];

  if (!siteData || !Array.isArray(siteData.fakultas) || siteData.fakultas.length === 0) {
    return defaultItems.map(item => `
      <li><a class="dropdown-item" href="${item.href}" data-nav-key="${item.key}">${item.label} <i class="bi bi-arrow-right-short"></i></a></li>
    `).join('');
  }

  return siteData.fakultas.map(f => {
    const idLower = String(f.id || '').toLowerCase();
    const shortLower = String(f.shortName || '').toLowerCase();
    let key = null;
    if (idLower.includes('fasilkom') || idLower.includes('fik') || shortLower.includes('fasilkom')) key = 'fasilkom';
    else if (idLower.includes('fisip') || shortLower.includes('fisip')) key = 'fisip';
    else if (idLower.includes('ekonomi') || idLower.includes('fe') || shortLower === 'fe') key = 'fe';

    const labelText = key && dict[key] ? dict[key] : (f.shortName || f.name);
    return `
      <li><a class="dropdown-item" href="${resolveUrl('pages/fakultas/detail.html?fak=' + f.id)}" ${key ? `data-nav-key="${key}"` : ''}>${labelText} <i class="bi bi-arrow-right-short"></i></a></li>
    `;
  }).join('');
}

function buildBiroMenuItems(siteData, dict) {
  const units = ['baak', 'bauk', 'lpbp', 'lpm', 'lpk'];
  if (!siteData || !Array.isArray(siteData.biro) || siteData.biro.length === 0) {
    return units.map(u => `
      <li><a class="dropdown-item" href="${resolveUrl('pages/biro-lembaga/index.html?unit=' + u)}" data-nav-key="${u}">${dict[u]} <i class="bi bi-arrow-right-short"></i></a></li>
    `).join('');
  }

  return siteData.biro.map(b => {
    const code = String(b.name || b.id || '').toLowerCase();
    const matchedKey = units.includes(code) ? code : null;
    const text = matchedKey ? dict[matchedKey] : (b.name || b.fullName);
    return `
      <li><a class="dropdown-item" href="${resolveUrl('pages/biro-lembaga/detail.html?id=' + b.id)}" ${matchedKey ? `data-nav-key="${matchedKey}"` : ''}>${text} <i class="bi bi-arrow-right-short"></i></a></li>
    `;
  }).join('');
}

function buildLayananMenuItems(siteData, cfg, dict) {
  const laboranUrl = (siteData && Array.isArray(siteData.layanan) && siteData.layanan[1] && siteData.layanan[1].url)
    ? siteData.layanan[1].url
    : (cfg.URLS.LABORAN || resolveUrl('pages/layanan/index.html'));

  const perpusUrl = (siteData && Array.isArray(siteData.layanan) && siteData.layanan[2] && siteData.layanan[2].url)
    ? siteData.layanan[2].url
    : (cfg.URLS.PERPUSTAKAAN || resolveUrl('pages/layanan/index.html'));

  const pmbUrl = cfg.URLS.PMB || 'https://pmb.ibi-k57.ac.id/';

  return `
    <li><a class="dropdown-item" href="${laboranUrl}" target="_blank" rel="noopener" data-nav-key="laboran">${dict.laboran} <i class="bi bi-box-arrow-up-right small text-muted"></i></a></li>
    <li><a class="dropdown-item" href="${perpusUrl}" target="_blank" rel="noopener" data-nav-key="perpustakaan">${dict.perpustakaan} <i class="bi bi-box-arrow-up-right small text-muted"></i></a></li>
    <li><a class="dropdown-item" href="${pmbUrl}" target="_blank" rel="noopener" data-nav-key="pmb">${dict.pmb} <i class="bi bi-box-arrow-up-right small text-muted"></i></a></li>
  `;
}

function renderNavbar(activeMenu) {
  const cfg = getLiveConfig();
  const siteData = typeof getSiteData === 'function' ? getSiteData() : null;
  const lang = getActiveNavbarLang();
  const dict = NAVBAR_TRANSLATIONS[lang];

  const fakultasLinks = buildFakultasMenuItems(siteData, dict);
  const biroLinks = buildBiroMenuItems(siteData, dict);
  const layananLinks = buildLayananMenuItems(siteData, cfg, dict);

  const navbarHTML = `
  <nav class="navbar navbar-expand-lg navbar-ibik-ref fixed-top" id="mainNavbar">
    <div class="container">
      <!-- Kiri: Logo + Institut Bisnis dan Informatika Kosgoro (Klik -> Home) -->
      <a class="navbar-brand d-flex align-items-center gap-2 py-1" href="${resolveUrl('index.html')}" aria-label="Institut Bisnis dan Informatika Kosgoro">
        <div class="navbar-logo-box">
          <img src="${resolveAsset('assets/images/logo.jpg')}" alt="Logo IBIK 1957" class="navbar-logo-img">
        </div>
        <div class="d-flex flex-column lh-sm">
          <span class="brand-title-ref">${cfg.INSTITUTION_NAME}</span>
          <span class="brand-sub-ref" data-nav-key="brandSubtitle">${dict.brandSubtitle}</span>
        </div>
      </a>

      <button class="navbar-toggler border-0 shadow-none" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent" aria-controls="navbarContent" aria-expanded="false" aria-label="Buka navigasi">
        <i class="bi bi-list fs-2 text-ibik-navy"></i>
      </button>

      <div class="collapse navbar-collapse" id="navbarContent">
        <!-- Tengah: Menu Navigasi Utama -->
        <ul class="navbar-nav mx-auto mb-2 mb-lg-0 align-items-lg-center gap-lg-1">
          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle ${activeMenu === 'profil' || activeMenu === 'pedoman' || activeMenu === 'kode-etik' ? 'active' : ''}" href="#" id="tentangDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              <span data-nav-key="tentang">${dict.tentang}</span> <i class="bi bi-chevron-down nav-chevron"></i>
            </a>
            <ul class="dropdown-menu" aria-labelledby="tentangDropdown">
              <li><a class="dropdown-item" href="${resolveUrl('pages/profil/index.html')}" data-nav-key="profilInstitusi">${dict.profilInstitusi} <i class="bi bi-arrow-right-short"></i></a></li>
              <li><a class="dropdown-item" href="${resolveUrl('pages/pedoman/index.html')}" data-nav-key="pedomanDokumen">${dict.pedomanDokumen} <i class="bi bi-arrow-right-short"></i></a></li>
              <li><hr class="dropdown-divider"></li>
              <li><a class="dropdown-item" href="${resolveUrl('pages/kode-etik/mahasiswa.html')}" data-nav-key="kodeEtikMahasiswa">${dict.kodeEtikMahasiswa} <i class="bi bi-arrow-right-short"></i></a></li>
              <li><a class="dropdown-item" href="${resolveUrl('pages/kode-etik/dosen.html')}" data-nav-key="kodeEtikDosen">${dict.kodeEtikDosen} <i class="bi bi-arrow-right-short"></i></a></li>
              <li><a class="dropdown-item" href="${resolveUrl('pages/kode-etik/karyawan.html')}" data-nav-key="kodeEtikKaryawan">${dict.kodeEtikKaryawan} <i class="bi bi-arrow-right-short"></i></a></li>
            </ul>
          </li>

          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle ${activeMenu === 'fakultas' ? 'active' : ''}" href="#" id="fakultasDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              <span data-nav-key="fakultas">${dict.fakultas}</span> <i class="bi bi-chevron-down nav-chevron"></i>
            </a>
            <ul class="dropdown-menu" aria-labelledby="fakultasDropdown">
              ${fakultasLinks}
            </ul>
          </li>

          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle ${activeMenu === 'biro' ? 'active' : ''}" href="#" id="biroDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              <span data-nav-key="biroLembaga">${dict.biroLembaga}</span> <i class="bi bi-chevron-down nav-chevron"></i>
            </a>
            <ul class="dropdown-menu" aria-labelledby="biroDropdown">
              ${biroLinks}
            </ul>
          </li>

          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle ${activeMenu === 'layanan' ? 'active' : ''}" href="#" id="layananDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              <span data-nav-key="layanan">${dict.layanan}</span> <i class="bi bi-chevron-down nav-chevron"></i>
            </a>
            <ul class="dropdown-menu" aria-labelledby="layananDropdown">
              ${layananLinks}
            </ul>
          </li>

          <li class="nav-item dropdown">
            <a class="nav-link dropdown-toggle ${activeMenu === 'insight' ? 'active' : ''}" href="#" id="insightDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
              <span data-nav-key="insight">${dict.insight}</span> <i class="bi bi-chevron-down nav-chevron"></i>
            </a>
            <ul class="dropdown-menu" aria-labelledby="insightDropdown">
              <li><a class="dropdown-item" href="${resolveUrl('pages/insight/berita.html')}" data-nav-key="beritaPrestasi">${dict.beritaPrestasi} <i class="bi bi-arrow-right-short"></i></a></li>
              <li><a class="dropdown-item" href="${resolveUrl('pages/insight/ormawa.html')}" data-nav-key="organisasiMahasiswa">${dict.organisasiMahasiswa} <i class="bi bi-arrow-right-short"></i></a></li>
            </ul>
          </li>
        </ul>

        <!-- Kanan: Daftar Sekarang + IND / English -->
        <div class="d-flex flex-column flex-lg-row align-items-stretch align-items-lg-center gap-2 mt-2 mt-lg-0">
          <a href="${cfg.URLS.PMB}" target="_blank" rel="noopener" class="btn btn-ibik-primary" data-nav-key="daftarSekarang">${dict.daftarSekarang}</a>

          <div class="dropdown">
            <button class="btn nav-lang-switcher dropdown-toggle d-flex align-items-center justify-content-center gap-2 w-100 w-lg-auto" type="button" id="navLangToggleBtn" data-bs-toggle="dropdown" aria-expanded="false" aria-label="Pilih Bahasa">
              <span id="navLangFlag">${lang === 'en' ? '🇬🇧' : '🇮🇩'}</span>
              <span id="navLangLabel" class="fw-bold small">${lang.toUpperCase()}</span>
              <i class="bi bi-chevron-down small"></i>
            </button>
            <ul class="dropdown-menu dropdown-menu-end nav-lang-dropdown" aria-labelledby="navLangToggleBtn">
              <li>
                <button type="button" class="dropdown-item nav-lang-option ${lang === 'id' ? 'active' : ''}" data-lang="id">
                  <span>🇮🇩</span> <span>Indonesia (ID)</span>
                </button>
              </li>
              <li>
                <button type="button" class="dropdown-item nav-lang-option ${lang === 'en' ? 'active' : ''}" data-lang="en">
                  <span>🇬🇧</span> <span>English (EN)</span>
                </button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  </nav>`;

  const headerEl = document.getElementById('header-placeholder');
  if (headerEl) headerEl.innerHTML = navbarHTML;

  document.querySelectorAll('.nav-lang-option').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const selectedLang = btn.getAttribute('data-lang');
      applyNavbarLang(selectedLang);
      window.dispatchEvent(new CustomEvent('ibikLanguageChanged', { detail: { lang: selectedLang } }));
    });
  });

  applyNavbarLang(lang);
}

function normalizeButtons() {
  document.querySelectorAll('.btn-warning, .btn-pmb').forEach(btn => {
    btn.classList.remove('btn-warning', 'btn-pmb', 'text-dark');
    btn.classList.add('btn-ibik-primary');
  });
}

function renderFooter() {
  const cfg = getLiveConfig();
  let fakultasFooterLinks = '';
  if (typeof getSiteData === 'function') {
    const siteData = getSiteData();
    if (siteData && Array.isArray(siteData.fakultas)) {
      fakultasFooterLinks = siteData.fakultas.map(f => `
        <li><a href="${resolveUrl('pages/fakultas/detail.html?fak=' + f.id)}">${f.name}</a></li>
      `).join('');
    }
  }

  const footerHTML = `
  <footer>
    <div class="container">
      <div class="row g-5">
        <div class="col-lg-4 col-md-6">
          <div class="d-flex align-items-center gap-3 mb-3">
            <div class="navbar-logo-box">
              <img src="${resolveAsset('assets/images/logo.jpg')}" alt="Logo IBIK 1957" class="navbar-logo-img">
            </div>
            <div>
              <h5 class="fw-bold mb-0 text-white">${cfg.SHORT_NAME}</h5>
              <span class="brand-subtitle">${cfg.FOUNDATION}</span>
            </div>
          </div>
          <p class="small text-light-secondary mb-4">${cfg.INSTITUTION_NAME} — Perguruan tinggi berbasis bisnis, teknologi informasi, dan komunikasi di Jakarta Selatan yang menyiapkan lulusan siap kerja dan berjiwa wirausaha.</p>
          <div class="d-flex gap-2">
            <a href="${cfg.CONTACT.INSTAGRAM}" target="_blank" rel="noopener" aria-label="Instagram IBIK 1957" class="footer-social-btn"><i class="bi bi-instagram"></i></a>
            <a href="${resolveUrl('pages/kontak/index.html')}" aria-label="Lokasi Kampus" class="footer-social-btn"><i class="bi bi-geo-alt"></i></a>
            <a href="mailto:${cfg.CONTACT.EMAIL}" aria-label="Email IBIK 1957" class="footer-social-btn"><i class="bi bi-envelope"></i></a>
            <a href="${cfg.URLS.PMB}" target="_blank" rel="noopener" aria-label="Portal PMB" class="footer-social-btn"><i class="bi bi-mortarboard"></i></a>
          </div>
        </div>
        <div class="col-lg-2 col-md-6">
          <h6 class="footer-heading">Eksplorasi</h6>
          <ul class="list-unstyled small d-flex flex-column gap-2">
            <li><a href="${resolveUrl('index.html')}">Beranda</a></li>
            <li><a href="${resolveUrl('pages/profil/index.html')}">Tentang Institusi</a></li>
            <li><a href="${resolveUrl('pages/insight/berita.html')}">Blog Berita Kampus</a></li>
            <li><a href="${resolveUrl('pages/insight/ormawa.html')}">Kegiatan Ormawa</a></li>
            <li><a href="${resolveUrl('pages/kontak/index.html')}">Kontak & Lokasi</a></li>
          </ul>
        </div>
        <div class="col-lg-3 col-md-6">
          <h6 class="footer-heading">Fakultas & Tata Kelola</h6>
          <ul class="list-unstyled small d-flex flex-column gap-2">
            ${fakultasFooterLinks}
            <li><a href="${resolveUrl('pages/biro-lembaga/index.html')}">Biro & Lembaga</a></li>
            <li><a href="${resolveUrl('pages/pedoman/index.html')}">Pedoman & Dokumen Resmi</a></li>
          </ul>
        </div>
        <div class="col-lg-3 col-md-6">
          <h6 class="footer-heading">Kampus Utama</h6>
          <ul class="list-unstyled small text-light-secondary d-flex flex-column gap-3">
            <li class="d-flex align-items-start"><i class="bi bi-geo-alt-fill footer-icon me-2 mt-1"></i><span>${cfg.CONTACT.ADDRESS}</span></li>
            <li class="d-flex align-items-center"><i class="bi bi-telephone-fill footer-icon me-2"></i><span>${cfg.CONTACT.PHONE}</span></li>
            <li class="d-flex align-items-center"><i class="bi bi-envelope-fill footer-icon me-2"></i><span>${cfg.CONTACT.EMAIL}</span></li>
          </ul>
        </div>
      </div>
      <hr class="my-4 border-secondary opacity-25">
      <div class="row align-items-center">
        <div class="col-md-6 text-center text-md-start small text-light-secondary">
          &copy; 2026 <span id="secret-admin-trigger" style="cursor: default; user-select: none;">${cfg.INSTITUTION_NAME}</span>. All Rights Reserved.
        </div>
        <div class="col-md-6 text-center text-md-end small text-light-secondary">
          Lenteng Agung, Jakarta Selatan
        </div>
      </div>
    </div>
  </footer>
  <button type="button" class="btn btn-ibik-primary rounded-circle shadow" aria-label="Kembali ke atas" id="btn-back-to-top">
    <i class="bi bi-arrow-up"></i>
  </button>`;

  const footerEl = document.getElementById('footer-placeholder');
  if (footerEl) footerEl.innerHTML = footerHTML;

  normalizeButtons();

  const backToTop = document.getElementById("btn-back-to-top");
  window.addEventListener("scroll", () => {
    if (backToTop) {
      backToTop.style.display = window.scrollY > 300 ? "flex" : "none";
    }
    const navbar = document.getElementById("mainNavbar");
    if (navbar) {
      navbar.classList.toggle("scrolled", window.scrollY > 40);
    }
  });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Hidden Admin Access: Triple-click institution name in footer OR press Ctrl+Shift+A
  const trigger = document.getElementById('secret-admin-trigger');
  if (trigger) {
    let clicks = 0;
    let timer = null;
    trigger.addEventListener('click', () => {
      clicks++;
      clearTimeout(timer);
      if (clicks >= 3) {
        clicks = 0;
        window.location.href = resolveUrl('pages/admin/login.html');
      } else {
        timer = setTimeout(() => { clicks = 0; }, 700);
      }
    });
  }
}

document.addEventListener('keydown', function (e) {
  if (e.ctrlKey && e.shiftKey && (e.key === 'A' || e.key === 'a')) {
    e.preventDefault();
    window.location.href = resolveUrl('pages/admin/login.html');
  }
});

function initRevealAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal-up').forEach(el => observer.observe(el));
}

function initTiltCards() {
  if (window.matchMedia('(pointer: coarse)').matches) return;
  document.querySelectorAll('.tilt-3d-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(950px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });
}