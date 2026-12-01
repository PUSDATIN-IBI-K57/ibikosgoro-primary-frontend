# MEMORY — Helpdesk Laboratorium IBI Kosgoro 1957

> **Untuk AI di sesi baru:** baca file ini sampai habis sebelum menyentuh kode.
> Setelah itu buka `deepseek.md` dan baca 2 entri terakhir untuk tahu prompt terakhir.
> Setiap prompt user baru wajib dicatat di `deepseek.md` (append-only).
>
> Snapshot kode: **2026-11-26** · Terakhir diverifikasi: **2026-11-26**
> Sesi terakhir: **#041** (Audit penuh + export & push preview redesign lengkap 5 halaman Opsi A/B/C — 3 HTML interaktif offline + 18 PNG — ke `docs/design-preview/` di `ibi/lab-helpdesk`) · Status: **final, terverifikasi penuh, & ter-push ke `ibi/lab-helpdesk` (worktree bersih)**

---

## 1. Ringkasan proyek

Website **SIM Helpdesk Pusdatin** (Pusat Data dan Informasi) **Institut Bisnis dan Informatika (IBI) Kosgoro 1957**. Diperluas dari helpdesk khusus lab menjadi layanan umum **1 kampus** (laboratorium, ruang kelas, perpustakaan, biro, prodi, ruang dosen, dan unit kerja). Mencakup pelaporan kendala, kuota harian otomatis, pelacakan tiket, laporan 1 tiket Excel/Word, basis pengetahuan, dan dashboard Pusdatin.

- **Jenis:** prototipe front-end statis. Tanpa build step, tanpa framework, tanpa backend.
- **Bahasa UI:** Indonesia.
- **Data:** `localStorage` peramban (bukan server).
- **Sumber acuan:** `pergantian.docx` (2026-11-18) untuk revisi SIM Helpdesk Pusdatin 1 kampus, serta aturan warna/font kampus sebelumnya.
- **Folder lokal saat ini:** `d:\project\main-lab-helpdesk` (sebelumnya `D:/ITSM LAB IBIK-57`).

---

## 2. Aturan kerja memori (WAJIB)

1. **Sebelum kerja:** baca `memory.md` + entri terakhir `deepseek.md`.
2. **Setiap prompt user baru:** tambahkan entri baru di `deepseek.md` berisi:
   tanggal, prompt **verbatim**, intent, aksi, file yang diubah, verifikasi,
   keputusan/risiko, dan sisa pekerjaan.
3. **Setelah kerja:** perbarui bagian Status, Verifikasi, dan Peta file di file ini
   bila ada perubahan arsitektur/fitur.
4. **Jangan hapus** entri lama di `deepseek.md`. Log bersifat append-only.
5. Jangan menyalin rahasia/kredensial nyata ke file ini. Yang ada hanya akun demo.
6. Jika ada perubahan desain, perbarui juga bagian **Design system** di bawah.

---

## 3. Menjalankan

```bash
cd "d:\project\main-lab-helpdesk"
python -m http.server 5173 --bind 127.0.0.1
```

Buka `http://127.0.0.1:5173/`.

Panduan langkah demi langkah (termasuk reset data, ganti port, dan
menghentikan server) ada di **`CARA-JALANIN-SERVER.txt`**.

- Login dashboard demo: **`aslab` atau `pusdatin` / `1957`**
- Data demo otomatis di-seed saat pertama kali dibuka (15 tiket lintas ruangan kampus, 5 tiket hari ini → kuota awal `5 / 15`).
- Reset data: DevTools → `localStorage.clear()` lalu reload.
- Server uji sesi #031 sudah dihentikan (port 5173 kosong).

---

## 4. Peta file

| Path | Isi |
|---|---|
| `index.html` | Landing SIM Helpdesk Pusdatin: hero, papan status layanan & kuota harian (`X/15` / `Full tiket`), facts strip, 8 kategori, alur 3 tahap, panduan, 6 FAQ, CTA |
| `tiket.html` | Formulir tiket 1 kampus: banner kuota harian + kunci `Full tiket` (15/15), input teks bebas Lokasi/Ruangan, Nama perangkat, Prioritas tanpa waktu, validasi + panel sukses + unduh Excel/Word |
| `lacak.html` | Pencarian tiket (kode/email/NIM-NIP), detail, unduh laporan Excel/Word per tiket, timeline, balasan, reopen, daftar "tiket saya" |
| `pengetahuan.html` | Basis pengetahuan kampus: 8 artikel lintas layanan, pencarian, filter 8 kategori |
| `dashboard.html` | Login gate + dashboard Pusdatin: header badge kuota, 4 KPI, **statistik terpisah Tiket Masuk & Tiket Selesai (7 hari)**, kategori semua tiket, ringkasan status/prioritas, antrean + filter lokasi dinamis, drawer + laporan Excel/Word |
| `assets/css/style.css` | Design system v2 + Dashboard UI v3 + token 5 status baru, kuota meter/banner, dual-chart grid |
| `assets/js/data.js` | `IBI_DAILY_QUOTA = 15`, 8 kategori, 4 area kampus, 5 status baru, prioritas tanpa waktu, 4 staf Pusdatin, 8 artikel KB, 6 FAQ, seed 15 tiket kampus |
| `assets/js/app.js` | Store (`ibi_helpdesk_v2`), normalisasi tiket, `ibiQuotaStatus()`, `ibiCreateTicket()` (guard 15/hari), `ibiAssignTicket()`, `ibiSetStatus()`, `ibiAddComment()`, ikon, shell nav/footer, toast, motion |
| `assets/js/report.js` | Generator laporan individual per 1 tiket tanpa dependensi: arsip OOXML **Excel (`.xlsx`)** 2 sheet & **Word (`.docx`)** resmi |
| `assets/js/home.js` | Render konten landing, kuota harian live, 8 kategori, 6 FAQ |
| `assets/js/ticket.js` | Validasi input bebas Lokasi/Ruangan, Nama perangkat, kunci otomatis `Full tiket` saat 15/15, panel sukses + unduh Excel/Word |
| `assets/js/track.js` | Lookup (kode/email/NIM-NIP langsung buka bila 1 hasil), render detail, unduh Excel/Word, balasan, reopen |
| `assets/js/kb.js` | Filter/pencarian/artikel basis pengetahuan (tautan buat tiket prefill `?kategori=...`) |
| `assets/js/dashboard.js` | Auth demo (`aslab`/`pusdatin` + `1957`), 4 KPI, chart terpisah masuk & selesai 7 hari, kategori semua tiket, ringkasan status/prioritas, filter lokasi dinamis, drawer (Excel/Word, assign/status/reply), CSV |
| `assets/img/logo-ibi.png` | Logo kampus IBI Kosgoro 1957 |
| `pergantian.docx` | Daftar kebutuhan perubahan SIM Helpdesk Pusdatin (2026-11-18) |
| `CARA-JALANIN-SERVER.txt` | Panduan menjalankan server lokal (Python) |
| `README.md` | Ringkasan proyek (stack, cara jalan, fitur baru, struktur, batasan) |
| `WORKFLOW.md` | Alur kerja sistem terkini (kuota 15/hari, transisi status baru, statistik terpisah, laporan Excel/Word) |
| `docs/design-preview/` | Preview redesign anti-AI lengkap 5 halaman (`Opsi A`, `Opsi B`, `Opsi C`): `interactive/opsi-{a,b,c}.html` (3 HTML interaktif offline), `full-pages/opsi-{a,b,c}/01-beranda.png`–`06-dashboard-staf.png` (18 PNG), 3 PNG hero awal, + `README.md` perbandingan untuk diskusi tim |
| `memory.md` | File ini |
| `deepseek.md` | Log prompt & progress |

---

## 5. Arsitektur

- HTML statis multi-halaman; setiap halaman memuat:
  `data.js` → `app.js` → (`report.js` pada `tiket.html`, `lacak.html`, `dashboard.html`) → skrip halaman.
- Navbar & footer **di-inject oleh `app.js`** ke `#site-header` / `#site-footer`.
  Halaman dashboard tidak memakai shell publik (punya sidebar sendiri).
- `ibiInitPage(fn)` di `app.js`: load & normalisasi state → render header/footer → jalankan `fn`
  → `ibiHydrateIcons()` → `ibiMotion()`.
- Ikon dinamis memakai `icon(name, cls, size = 16)` dengan `width`/`height` eksplisit; ikon statis dashboard memakai `[data-icon]`.
- Data disimpan lewat `IBI.state` + `ibiSave()`; event `ibi:changed` untuk UI, event `storage` untuk sinkron antar-tab (termasuk sinkron kuota harian `Full tiket`).
- Tidak ada dependensi npm. Google Fonts:
  **Open Sans** untuk halaman publik; **Inter + JetBrains Mono** untuk dashboard.

### localStorage keys

| Key | Isi |
|---|---|
| `ibi_helpdesk_v2` | `{ tickets: Ticket[], seq: number, seededAt: ISO }` |
| `ibi_helpdesk_mine_v2` | array kode tiket yang dibuat dari peramban ini (maks. 30) |
| `ibi_staff_session` | `"1"` saat login dashboard (`sessionStorage`, bukan `localStorage`) |

### Model tiket

```js
{
  id, code,                 // code: IBI-YYMMDD-####
  title, description,
  category,                 // jaringan | perangkat | software | sistem | akun | cetak | proyektor | layanan
  location,                 // input teks bebas lokasi/ruangan 1 kampus
  device,                   // opsional: nama/merek/kode perangkat
  priority,                 // tinggi | sedang | rendah (tanpa SLA waktu)
  status,                   // masuk | belum_ditugaskan | diproses | full | closed
  requester: { name, ident, role, email, phone },
  assignee,
  createdAt, updatedAt, solvedAt,
  timeline: [{ at, type, by, role, text, status? }]
}
```

- **Kuota harian:** `IBI_DAILY_QUOTA = 15`. Bila tiket dengan `createdAt` hari ini ≥ 15, status kuota otomatis **`Full tiket`** (`tiket.html` terkunci dan `ibiCreateTicket()` mengembalikan `{ ok: false, reason: "FULL_QUOTA" }`).
- **Transisi otomatis:** `ibiAssignTicket()` / `ibiAddComment(..., "staff")` otomatis memindahkan `masuk`/`belum_ditugaskan` → `diproses`; mengosongkan assignee dari `diproses` → `belum_ditugaskan`; `closed` mengisi `solvedAt`.
- **Seed:** 15 tiket demo lintas unit kampus (5 tiket dibuat hari ini sehingga kuota awal `5 / 15`, 7 tiket berstatus `closed` tersebar 7 hari terakhir agar statistik masuk & selesai langsung terisi).

---

## 6. Fitur per halaman

### Landing (`index.html`)
- Hero "Layanan IT siap untuk IBI Kosgoro 1957." + CTA + papan **Status layanan & kuota** (live meter `X / 15` yang otomatis berubah merah **`Full tiket`** saat mencapai 15/15 + 4 area layanan kampus).
- Facts strip ringkas 2 kolom rata kiri dengan icon tile `40px` (`ticket` untuk `Kuota tiket hari ini` live + `mapPin` untuk `Cakupan area` 1 kampus IBI-K57).
- Indeks 8 kategori → tautan `tiket.html?kategori=<id>` (prefill otomatis).
- Alur 3 tahap (`Tiket masuk` → `Ditangani petugas` → `Close ticket & laporan`), 4 panduan pilihan, **seluruh 6 FAQ**, CTA penutup full-bleed, footer.
- Reveal animation berjenjang (`data-reveal`, `data-reveal-group`) dengan fallback aman bila `IntersectionObserver` tidak tersedia.

### Buat tiket (`tiket.html`)
- Banner kuota harian live (`X / 15`); saat `15/15` tampil banner merah **`Full tiket`** dan seluruh fieldset + tombol submit otomatis dinonaktifkan.
- Field: nama, NIM/NIP, peran (Mahasiswa/Dosen/Staf/Unit Kerja-Biro/Lainnya), email, WhatsApp (opsional), judul, kategori (8 chip), **Lokasi / Ruangan (input teks bebas)**, **Nama perangkat (opsional, field terpisah)**, **Prioritas (`Rendah`, `Sedang`, `Tinggi` tanpa label waktu)**, deskripsi.
- Validasi per field, `aria-invalid`, fokus ke field pertama yang salah.
- Panel sukses: kode tiket + salin kode + ringkasan + catatan otomatis bila tiket adalah kuota ke-15 (`Full tiket`) + tombol unduh **Excel (`.xlsx`)** & **Word (`.docx`)** + tautan lacak.

### Lacak tiket (`lacak.html`)
- Cari berdasarkan kode, email, atau NIM/NIP (hasil tunggal langsung membuka detail; pesan error spesifik bila NIM/NIP tidak ditemukan).
- Detail: status, prioritas, kategori, lokasi/ruangan, nama perangkat, penanggung jawab, deskripsi, timeline, serta tombol unduh laporan **Excel (`.xlsx`)** & **Word (`.docx`)**.
- Balasan pelapor untuk tiket aktif; tiket `Close ticket` dapat dibuka kembali (status ke `Diproses` bila ada petugas, atau `Belum ada petugas` bila kosong).
- Daftar tiket dari peramban ini (`ibi_helpdesk_mine_v2`); deep link `?tiket=KODE`; sinkron antar-tab tanpa melompatkan posisi scroll.

### Basis pengetahuan (`pengetahuan.html`)
- 8 artikel statis lintas layanan kampus; pencarian di judul/ringkasan/isi; filter 8 kategori (1-to-1 dengan form tiket).
- Navigasi artikel memakai `history.pushState` + `popstate`/`hashchange` sehingga tombol Back browser kembali mulus ke daftar panduan; tautan buat tiket otomatis prefill `?kategori=...`.

### Dashboard (`dashboard.html`)
- Gate login demo (client-side): `pusdatin` atau `aslab` / PIN `1957`, sesi `sessionStorage`.
- Header menampilkan badge kuota live (`Kuota hari ini · X/15` atau otomatis merah **`Full tiket · 15/15`**).
- 4 KPI: `Tiket masuk hari ini (X/15)`, `Menunggu petugas`, `Sedang diproses`, `Close ticket (%)`.
- **Statistik terpisah sejajar:** *Statistik tiket masuk* (batang kuning, `createdAt`) dan *Statistik tiket selesai* (batang hijau, `solvedAt`), masing-masing dilengkapi ringkasan Hari ini, 7 hari terakhir, dan Total.
- **Status layanan kampus (`#services`):** ubah status 4 area layanan secara manual lewat dropdown preset (`Aktif` hijau, `Padat / Terbatas` kuning, `Gangguan / Maintenance` merah) + input teks status kustom (opsional, maks. 36 karakter) + tombol `Default` & `Reset semua ke Aktif`; sinkron live ke papan hero `index.html`.
- *Kategori terbanyak* (menghitung **semua tiket** dengan rincian aktif & selesai) + *Ringkasan status & prioritas*.
- Antrean: pencarian (kode/judul/pelapor/NIM/lokasi/perangkat), filter kategori, filter lokasi dinamis, tab 5 status (`Semua`, `Tiket masuk`, `Belum ada petugas`, `Diproses`, `Full tiket` — saat kuota penuh langsung menampilkan 15 tiket hari ini + banner, `Close ticket`), info jumlah tampil + tombol `Reset filter`.
- Drawer detail: tombol unduh **Laporan Excel (`.xlsx`)** & **Laporan Word (`.docx`)**, assign petugas (otomatis ke `Diproses`), ubah status manual (`Belum ada petugas` otomatis melepas assignee), balas pelapor (otomatis ke `Diproses`), timeline.
- Ekspor CSV semua tiket (`;`, BOM UTF-8, guard formula injection), tombol **Reset data demo** di sidebar, navigasi aktif `#queue`/`#stats`, dan logout di sidebar/mobile.

### Peran & akses (kondisi saat ini — penting)

- **Login dashboard: 1 level** — `pusdatin` atau `aslab` / `1957`, disimpan di `sessionStorage.ibi_staff_session`. Tidak ada pemisahan menu/hak akses.
- Form tiket punya **5 label peran pelapor** (Mahasiswa, Dosen, Staf, Unit Kerja / Biro, Lainnya) sebagai metadata tiket.
- Drawer dashboard punya **4 nama petugas Pusdatin** (`IBI_STAFF`) sebagai pilihan assignee, bukan akun login.
- Multi-role auth belum diimplementasikan; jangan klaim ada multi-role sampai fitur itu dibuat.

### Kontak resmi (footer & panel bantuan tiket)

Sumber: `https://www.ibi-k57.ac.id/` (blok footer), dicek 2026-11-16.

- **Telepon:** `(021) 7868776` → link `tel:+62217868776`.
- **Email:** `info@ibi-k57.ac.id`.
- **Alamat:** Kampus 1 — Jl. Moch. Kahfi II No. 33, Srengseng Sawah, Jagakarsa, Jakarta Selatan.
- **Website:** `https://www.ibi-k57.ac.id/`.
- Jam layanan seragam di seluruh halaman: `Senin–Jumat 08.00–20.00 · Sabtu 08.00–15.00`.

---

## 7. Design system (v2 — editorial/institusional)

### Palet

| Token | Nilai |
|---|---|
| `--ink` | `#1a242b` |
| `--charcoal` | `#36454f` |
| `--charcoal-3` | `#141d22` |
| `--muted` | `#4f5f6a` (WCAG AA `>= 5.6:1` di `--paper`/`--paper-2`) |
| `--muted-2` | `#576772` (WCAG AA `>= 4.97:1` di `--paper`/`--paper-2`) |
| `--paper` | `#f8f5ee` |
| `--paper-2` | `#f1ece1` |
| `--dash-canvas` | `#efede6` (kanvas dashboard agar kartu putih terangkat jelas) |
| `--surface-tinted` | `#f5f3ec` (blok dalam kartu tanpa border berlapis) |
| `--border-input` | `#76848e` (WCAG 1.4.11 `>= 3.46:1` pada putih/kertas/tinted) |
| `--yellow` | `#fbb741` |
| `--butter` | `#ffd74f` |
| `--orange` | `#f2914e` |
| `--line` | `rgba(54,69,79,.14)` |

Status badge dashboard memakai token v3 (lihat subbagian **Dashboard UI v3**).
Seluruh 7 token mati legacy telah dihapus pada #035; warna bahaya/chart kini memakai token semantik (`--danger-*`, `--chart-done*`).

### Tipografi
- **Halaman publik** (landing, tiket, lacak, pengetahuan): Open Sans
  400/500/600/700/800 (termasuk bobot 500 agar tidak disintesis browser); judul 800; `body` memakai `font-size: 1rem` + `-moz-osx-font-smoothing: grayscale`; input mobile (`<= 760px`) memakai `16px` untuk mencegah auto-zoom iOS Safari.
- **Dashboard**: Inter 400–700; heading 700; JetBrains Mono hanya untuk kode
  tiket. Detail di subbagian **Dashboard UI v3**.
- H1 landing: `clamp(2.15rem, 5vw, 4rem)`; hero memakai `<br>` eksplisit.

### Layout & komponen (Elevated Craft #035)
- Container 1240px; narrow 860px; gutter 64px (mobile 40px).
- Radius konsentris & elevasi berlapis: kartu luar `14px` (`--r-card`) memakai layered transparent shadow (`--shadow-card` / `--shadow-card-hover`) + `border: 1px solid transparent`; kontainer dalam `10px` (`--r-inner`) memakai tint `--surface-tinted` tanpa border bertumpuk; kontrol input/tombol `6px` (`--r-sm`).
- Hero memakai ambient radial glow lembut, papan `.board` glass (`--shadow-board`) dengan kontras teks `>= 6.6:1`, dan `.facts-bar` melayang (`margin-top: -36px`).
- 8 kategori layanan di landing memakai kartu putih elevated + icon tile `40px`; 4 KPI dashboard dipisah jadi 4 kartu elevated dengan icon tile semantik berwarna; `.tabs` memakai segmented pill wrap (0 overflow tersembunyi).
- Tombol: primary kuning bergradien halus + bevel (`--shadow-btn-primary`), dark, danger, outline, ghost; tactile press `scale(0.96)`; seluruh `:hover` dibungkus `@media (hover: hover)`.
- Aksesibilitas #035: `:focus-visible` gelap (`--ink`, `15.78:1`) pada permukaan terang dan `--yellow` (`8.98:1`) pada kontainer gelap; `.dash-shell.inert` saat drawer terbuka; `aria-describedby` pada error form; `#ibi-toast` di-mount di awal; native `<dialog id="confirm-dialog">` untuk reset data demo; `100dvh` fallback & `overscroll-behavior: contain`.
- Navbar fixed **clear glass**: blur 16px + saturate, dua varian
  (`--dark` di atas hero, `--light` di halaman konten); menguat saat scroll.
  Mobile: panel + scrim + icon close, body scroll lock.
- Navbar tinggi 72px (`--nav-h`).
- Dashboard: sidebar charcoal 250px; mobile menjadi bar atas.

### Motion (Diperbarui #036–#037 — Standar `better-motion` + `review-animations`)
- Kurva kustom (0 built-in `ease-out`): `--ease: cubic-bezier(0.22, 0.61, 0.36, 1)` untuk warna/hover, `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)` untuk UI enter/exit, dan `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)` untuk `.drawer`.
- `html.js-motion` + `[data-reveal]`: sub-300ms `260ms var(--ease-out)`, `translateY(10px)` (tanpa `filter: blur()` berat dan tanpa `will-change` preemptif), stagger `40ms` (maks. 4 langkah = `160ms`).
- Enter/exit asimetris & `@starting-style` + `allow-discrete`: `.drawer` (`350ms` masuk / `220ms` tutup `--ease-drawer`), `.drawer-backdrop` (`240ms` / `150ms`), `.confirm-dialog` (`220ms` `scale 0.98→1` / `140ms` `scale 0.99`), mobile `.nav-links` (`transform-origin: top center`, `200ms` / `140ms`), `.toast` (`translate(-50%, 100%)`, `260ms` masuk / `160ms` keluar).
- Icon cross-fade `.icon-swap` (`scale 0.9→1`, `opacity`, `blur 2px→0`, `180ms var(--ease-out)`) pada `#nav-toggle` & `#copy-code`; `.success__icon` pop-in satu kali (`scale 0.92→1`, `240ms var(--ease-out)`).
- Aksi keyboard & dashboard operasional instan: `.skip-link` tanpa transisi, bar chart dashboard tampil instan tanpa delay tumbuh, `.faq` hanya merotasi ikon `+` → `×` (`180ms`).
- GPU-only & aksesibilitas: `.board__quota-fill` & `.quota-meter__fill` pakai `scaleX(var(--progress))` (`240ms`), `.live i::after` pakai `scale` + `opacity`, `0` transisi `box-shadow`, seluruh 28 blok hover memakai `@media (hover: hover) and (pointer: fine)`, press scale seragam `0.96` (`150ms var(--ease-out)`) dengan `:not(:disabled)`, `ibiScrollBehavior()` menjaga 6 panggilan JS scroll, dan `@media (prefers-reduced-motion: reduce)` juga membatalkan hover `translateY`.

### Breakpoint utama
- 1080px: hero jadi satu kolom.
- 980px: navbar mobile.
- 900px: sidebar dashboard jadi bar atas; detail grid satu kolom.
- 760px: tabel jadi kartu; tabs wrap.
- 560px: container 40px; brand sub nav disembunyikan.

### Dashboard UI v3 (2026-11-16)

Dashboard "Antrean tiket" punya aturan terpisah dari halaman publik:

- Font: **Inter** 400/500/600/700 untuk seluruh UI; **JetBrains Mono** 400/500
  hanya untuk kode tiket, 12px, `font-variant-numeric: tabular-nums`, tanpa uppercase.
- Heading 700. Minimum teks: tabel 13px, badge 12px, keterangan kecil 12px.
- Tanpa uppercase / letter-spacing lebar pada label, badge, header tabel, caption.
- Token status (background / text):
  Tiket masuk `#e0eaff` / `#1e40af`; Belum ada petugas `#fef3c7` / `#92400e`;
  Diproses `#ede9fe` / `#5b21b6`; Full tiket `#fee2e2` / `#991b1b`;
  Close ticket `#dcfce7` / `#166534`.
- Prioritas: ikon flag 16px + teks 13px tanpa background (tanpa waktu SLA). Tinggi `#b91c1c`
  weight 600; sedang `#b45309` weight 500; rendah `#64748b` weight 500.
- Kategori: chip netral, background `#f4f4f5`, teks `#475569`, 13px, tanpa border.
- Komponen di `assets/js/app.js`:
  `ibiStatusBadge(status, { compact, label })` — pill 24px, 12px/600, dot 6px;
  `ibiPriorityLabel(priority)` — flag + teks. Dipakai di tabel, filter
  (`compact`), drawer, dan halaman lacak.
- Tabel: fixed layout, `min-width: 1000px`, tinggi baris 84px, judul maksimal
  2 baris; kolom 22/13/15/10/9/17/14% (`Tiket`, `Pelapor`, `Lokasi & perangkat`, `Kategori`, `Prioritas`, `Status`, `Petugas`); horizontal scroll di bawah ~1350px.
- Ikon: satu set inline 24×24, stroke 1.5. `icon(name, cls, size = 16)` di
  `app.js` selalu menulis `width`/`height` eksplisit; placeholder statis
  `[data-icon]` dihidrasi lewat fungsi yang sama.
  Ukuran: **KPI 20px**, **sidebar 18px**, **tombol/tabel/filter/toast/close
  16px**, flag prioritas 16px. Empty state 30px adalah ilustrasi yang disengaja.
- KPI: ikon 20px abu `#64748b`, label satu baris (flex), angka di bawah;
  tinggi kartu mengikuti isi. Guard CSS `.kpi__label svg` mencegah ikon raksasa
  walau markup lama ter-cache.
- Tanpa emoji. SVG global: `flex-shrink: 0; max-width: 100%`.
- Fokus: outline `currentColor`; input memakai ring netral (bukan kuning).
- Auth: background solid charcoal, tanpa pola grid; kartu putih.

### CTA penutup landing (2026-11-16)

Blok "Kendala menghambat praktikum?…" di akhir `index.html` (bukan bagian
Dashboard UI v3, tapi punya aturan sendiri):

- **Full-bleed:** `<section class="cta-band">` selebar viewport,
  `background: #1a242b` (sama dengan hero), `border-radius: 0`, tanpa garis
  amber di pojok. Pemisah atas `border-top: 1px solid rgba(255,255,255,.08)`;
  langsung menempel footer (`--charcoal-3` #141d22) tanpa jarak.
- **Container:** isi di dalam `.container` (1240px / `100% - 64px`, mobile
  `100% - 40px`, `margin-inline: auto`) → gutter simetris dan identik dengan
  seksi lain. Padding vertikal `64px` desktop, `48px` ≤640px.
- **Label:** `.kicker` di-override jadi sans Open Sans, 13px/600, `#fbbf24`,
  sentence case, `letter-spacing: 0`; jarak ke judul 12px.
- **Judul:** 36px/700, `line-height: 1.2`, `letter-spacing: -0.01em`,
  `max-width: 22em`, putih; 28px di ≤640px.
- **Deskripsi:** 16px, `line-height: 1.6`, `#cbd5e1`, `max-width: 46ch`;
  jarak dari judul 12px. Tidak ada monospace.
- **Tombol:** tinggi 44px, padding `0 20px`, 15px/600, radius 8px.
  Primary amber `#fbbf24` + teks `#141d22`; ghost teks putih dengan
  `box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.6)` (bukan border, karena
  `border-width: 1.5px` dipangkas Chromium jadi 1px di DPR 1).
  Gap antar tombol 12px; `:focus-visible` outline 2px putih offset 3px.
- **Layout:** `.cta-band__inner` flex, `align-items: center`,
  `justify-content: space-between`, `gap: 48px`, `flex-wrap: wrap`.
  ≤640px jadi kolom penuh, tombol full width. `.cta-band__text` memakai
  `flex: 1 1 420px` (desktop) dan `flex: 0 1 auto` (≤640px) agar tidak ada
  ruang kosong setinggi basis flex saat vertikal.

---

## 8. Keputusan penting

1. **Statis + localStorage** dipilih agar bisa langsung dibuka tanpa setup/backend.
2. **V2 redesign** mengganti v1 yang terlalu generik: tanpa kartu pastel bertumpuk,
   tanpa gradient blob, tanpa emoji; fokus tipografi, grid, garis rambut, dan
   board status teknis.
3. **Navbar glass** sesuai aturan brand; varian gelap/terang agar kontras tetap aman.
4. **Kategori dari landing** di-prefill lewat query string.
5. **KB & kartu tiket** memakai elemen phrasing di dalam `<button>` agar HTML valid
   (bukan `h3`/`p` di dalam button).
6. **Filter** memakai `aria-pressed`, bukan `role=tab` tanpa tabpanel.
7. **CSV** memakai pemisah `;` + BOM agar rapi di Excel Indonesia; sel yang diawali
   `= + - @` diberi apostrof.
8. Aksesibilitas: label form, fokus terlihat, Escape menutup drawer/menu,
   fokus dikembalikan, `aria-live` untuk toast.
9. **Aturan dashboard:** tanpa emoji; Inter untuk UI; mono hanya kode tiket;
   sentence case; pakai `ibiStatusBadge` / `ibiPriorityLabel` dan token status;
   ikon inline stroke 1.5. Jangan hardcode warna/font baru saat menambah fitur.

---

## 9. Verifikasi terakhir

- Semua halaman publik diuji pada **1440, 1280, 1024, 390px**: tidak ada overflow
  horizontal, tidak ada error konsol.
- Flow teruji end-to-end: buat tiket → lacak → balas → dashboard ubah status →
  assign → balas → ekspor CSV (15 baris, header benar).
- Mobile: menu + scrim, tabs wrap, tabel kartu, drawer full-width.
- Seed baru memakai kode `IBI-261115-…`; form membuat `IBI-261115-0016` dst.
- Kontak footer & panel bantuan tiket: link `mailto:`, `tel:`, dan website valid;
  diuji desktop 1440 & mobile 390 tanpa overflow.
- Dashboard UI v3: tabel fit di 1440 (1078px) dan 1366 (1004px) tanpa scroll;
  kolom Petugas penuh, tinggi baris 84px, badge 24px, filter compact memakai dot
  status. Di 390px tabel jadi kartu, tanpa overflow.
- Kontras token UI: minimum **4.76:1** (prioritas rendah), status 6.37–7.57:1;
  audit emoji HTML/JS/CSS = **0**; console error = 0.
- Icon fix: KPI 20×20, sidebar 18×18, tombol/table/priority/toast/close 16×16;
  max SVG dashboard = 20px; public pages max 23px (index), 16px (tiket),
  30px empty state (lacak, disengaja), 16px (pengetahuan).
- `node --check` semua JS lolos; brace CSS seimbang.
- CTA penutup (#013): 1440/1024/390 → `scrollWidth` == viewport (tanpa scroll
  horizontal); isi 100→1340 / 32→992 / 20→370 = container seksi lain;
  heading 2 baris di desktop; CTA→footer gap 0; background CTA == hero
  `rgb(26,36,43)`. Kontras deskripsi 10.63:1, label 9.45:1, teks tombol 10.24:1.
- #018 (baca progress): semua halaman + CSS/JS → HTTP 200 dari server lokal;
  `node --check` 7 file JS lolos; hitungan data via `vm` = 15 seed / 8 KB /
  6 kategori / 4 lab / 6 FAQ (5 dirender); path `D:/prjct` sudah tidak ada.
- #019–#023 (GitHub): `git ls-remote ibi` → `HEAD` == `refs/heads/lab-helpdesk`
  == `git rev-parse HEAD` lokal; halaman `/branches` menampilkan `lab-helpdesk`; root repo memuat
  `README.md`, 5 halaman, `assets/`, `.gitignore`, panduan — `itsm lab/` tidak
  ikut; README ter-render (heading, 4 tabel, 5 checkbox); `git status` bersih.
- #025 (save progress): `git status` kosong, 19 file tracked, saat itu 8 commit,
  remote `ibi` == HEAD; `itsm lab/referensi.pdf` terbukti di-ignore
  (`.gitignore:2`); 5 halaman → HTTP 200 dari server lokal.
- #028 (update progress): 19 file tracked, **11 commit**, remote == HEAD;
  5 halaman + 4 aset → HTTP 200; data via `vm` = 15 seed / 8 KB / 6 kategori /
  4 lab / 4 staf / 6 FAQ (7 tab KB); SLA 4/24/72; login `aslab`/`1957`;
  key `ibi_helpdesk_v1`, `ibi_helpdesk_mine_v1`, `ibi_staff_session` — semua
  cocok dengan `README.md` dan `memory.md` (tidak ada drift).
- #031 (2026-11-25, revisi penuh `pergantian.docx` + fix inkonsistensi):
  - `node --check` 8 file JS (`data.js`, `app.js`, `report.js`, `home.js`, `ticket.js`, `track.js`, `kb.js`, `dashboard.js`) lolos; CSS braces seimbang (609); 0 emoji di 14 file kode.
  - Unit test Node VM lolos: 15 seed (5 hari ini), 8 kategori, 8 KB, 6 FAQ, prioritas tanpa SLA waktu, transisi otomatis `masuk`→`diproses`→`belum_ditugaskan`→`diproses`→`closed`, dan blokir deterministik `FULL_QUOTA` pada tiket ke-16 hari yang sama.
  - Validasi arsip OOXML via Python `zipfile.testzip()` + `xml.etree.ElementTree` pada output `report.js`: `.xlsx` (7 part XML, 2 sheet, formula-injection guard) & `.docx` (5 part XML, berita acara + tabel + tanda tangan) 100% valid dengan CRC32 lolos.
  - Browser QA end-to-end (desktop 1440px & mobile 390px, 0 console error, 0 overflow): landing 8 kategori + 6 FAQ + live quota, form input bebas Lokasi & Nama perangkat & Prioritas tanpa waktu, pemblokiran `Full tiket` pada 15/15 di landing/tiket/dashboard, unduh Excel & Word nyata dari browser, NIM lookup langsung buka detail, dashboard 2 grafik terpisah (*Statistik tiket masuk* & *Statistik tiket selesai*) sejajar presisi (`y = 265.92px`), drawer assign→`Diproses`→`Close ticket` menaikkan statistik selesai secara real-time.
- #037 (2026-11-25, review ulang `/review-animations` + polish Emil `STANDARDS.md` & push):
  - Audit otomatis lolos 100%: `node --check` 8/8 JS OK; `712` blok CSS seimbang; `71` token aktif (`0` unused); `0` built-in `ease-out`/`ease-in`; `0` `@media (hover: hover)` tanpa `(pointer: fine)`; `0` transisi `box-shadow` / `transition: all` / `will-change`; `0` hardcoded JS `behavior: "smooth"`; seluruh UI non-drawer/pulse `< 300ms`.
  - Browser QA live (`1440×900` & `360×780`, `0` console error): hero/board/8 kartu layanan reveal bersih tanpa blur, mobile `#nav-toggle` `.is-swapped` & `#nav-links` mulus, chart dashboard tampil instan tanpa `.is-entering`, drawer + `.dash-shell.inert` bersih, `<dialog id="confirm-dialog">` & `#ibi-toast` (`translate(-50%, 100%)`) berfungsi presisi.
- #036 (2026-11-25, audit & polish `/better-motion`):
  - `node --check` 8/8 JS lolos; CSS seimbang (`731` blok); `71` token aktif (`0` unused); `0` hardcoded `behavior: "smooth"` di JS; `0` `transition: all` / preemptive `will-change` / layout `width`/`top` transitions; `0` bare `:hover`; seluruh tombol/chip/tab/icon-btn seragam `scale(0.96)` dengan guard `:not(:disabled)`.
  - Browser QA live (`1440×900` & `360×780`, `0` console error): hero & `.board` reveal bersih, `.board__quota-fill` & `.quota-meter__fill` composite `scaleX(0.33)` akurat, FAQ disclosure halus, mobile `#nav-toggle` `.is-swapped` & `#nav-links` `@starting-style` buka-tutup mulus, `#copy-code` cross-fade `copy` → `✓ Tersalin` dan balik ke `Salin kode`, mid-flight drawer reversal bersih tanpa stuck backdrop/inert, serta `<dialog id="confirm-dialog">` halus.
- #035 (2026-11-25, audit lintas 7 domain & upgrade anti-flat):
  - Kontras WCAG 2.2 lolos semua pasangan terukur (`:focus-visible` `15.78:1`/`8.98:1`, `--border-input` `3.46–3.85:1`, `--muted`/`--muted-2` `4.97–6.07:1`, teks `.board` `6.62–7.54:1`, `.hero__facts` `8.56:1`, `.footer-brand p` `7.99:1`).
  - `node --check` 8/8 JS lolos; CSS seimbang (`683` blok); `0` token `:root` mati (`70` aktif); `0` aturan `:hover` di luar `@media (hover: hover)`; `0` SVG non-1.5 `stroke-width`.
  - Live browser QA (1440×900 & 360×780, 0 console error, 0 overflow): hero glass board + floating `.facts-bar` + 8 kartu kategori ber-ikon + 3 kartu alur; form `aria-invalid` & `aria-describedby` aktif + pesan email actionable; KB 9 tab pill wrap rapi tanpa klip; dashboard 4 KPI ber-icon tile, drawer `inert` toggle `true`/`false`, chart `.is-entering` hanya saat mount awal, native `<dialog id="confirm-dialog">` berfungsi bersih; mobile `360px` tanpa scroll horizontal & input `16px`.
- Handoff #011: audit ulang kode vs dokumen (5 halaman, 15 seed, 8 KB, 4 KPI
  icon 20px, tabel 84px, auth `aslab/1957`, kontak resmi) cocok; **tidak ada
  perubahan kode**; semua prompt #001–#011 tercatat. Server yang dijalankan
  untuk sesi ini sudah dihentikan; port 5173 mungkin masih dipakai proses
  manual dari terminal lain.

---

## 10. Placeholder & limitasi (jangan dianggap final)

- **Backend/API belum ada** (dokumentasi eksplisit di `README.md` bagian
  *Backend, API & Database — BELUM ADA*, #021): tanpa server, tanpa DB, tanpa
  CORS/API key, jadi website lain tidak bisa memanggil data tiket.
- **Keputusan #030 (mengganti #022):** database milik **masing-masing website**
  — website kampus, web perpus, dan helpdesk ini punya DB sendiri-sendiri.
  Repo `main` hanya wadah branch, **bukan** pusat data/DB. Backend + DB helpdesk
  nanti dibuat di repo ini (belum dimulai), dan integrasi lintas situs lewat API.
- Auth dashboard hanya demo sisi klien; bisa dilewati dari DevTools.
- Data per-peramban; tidak ada sinkronisasi/server, lampiran file, email/WA
  notification, atau audit log.
- Seed 15 tiket adalah data demo, bukan data nyata.
- Kontak yang dipakai adalah kontak umum kampus (bukan nomor khusus helpdesk lab);
  lihat subbagian **Kontak resmi** di atas.
- Dashboard memakai Inter; halaman publik tetap Open Sans. Jangan mencampur
  tanpa keputusan desain baru.
- Tabel antrean scroll horizontal di bawah ~1350px; di 1366/1440 Petugas penuh.
- NIM tidak ditampilkan di baris pelapor tabel (ada di tooltip + drawer);
  kategori tabel memakai label pendek dengan label penuh di tooltip/drawer.
- Ikon statis halaman publik masih inline tetapi sudah punya ukuran CSS
  eksplisit; komponen `icon()` menangani ikon dinamis + seluruh chrome dashboard.
- Empty state 30px adalah pengecualian ukuran ikon yang disengaja.
- Belum ada test otomatis; verifikasi dilakukan lewat browser.

---

## 11. Catatan repo

- **Remote baru (2026-11-16, #019):** `ibi` → `git@github.com:PUSDATIN-IBI-K57/main.git`,
  remote **`origin` tetap** `chhrss/veterinary-dashboard`. Branch proyek:
  **`lab-helpdesk`** (orphan, tanpa riwayat Django) dan sekaligus default branch
  repo karena branch pertama.
- Repo `PUSDATIN-IBI-K57/main` = wadah: satu branch per proyek (website kampus,
  web perpus, helpdesk lab). Jangan campur proyek di satu branch.
- `itsm lab/` di-ignore lewat `.gitignore` (berisi `referensi.pdf` milik orang lain).
- Riwayat Django lama (`census/`, `wildlife/`, …) **tidak** ikut ke repo baru:
  branch `lab-helpdesk` dibuat orphan. Di worktree file itu berstatus **deleted**
  — kondisi lama, jangan dipulihkan/di-commit tanpa izin user.
- Jangan commit/push perubahan lain tanpa diminta; kalau push, push ke `ibi`,
  bukan `origin`.

---

## 12. Kemungkinan langkah berikutnya (belum dikerjakan)

1. Sambungkan tiket ke backend/database + autentikasi nyata — **DB helpdesk
   sendiri, dibuat di repo ini** (#030; mengganti rencana "satu DB di website
   utama" dari #022).
2. Lampiran gambar/file pada tiket.
3. Notifikasi email/WhatsApp dan SLA reminder.
4. Test otomatis untuk validasi form, status flow, dan CSV.
5. Pisahkan peran (multi-role) bila diinginkan.
6. Refactor ikon statis halaman publik ke `[data-icon]`/`icon()` bila ingin satu
   komponen penuh (sekarang sudah ukuran eksplisit, jadi bukan bug).

### Menunggu user (permintaan tertunda, #024 / #026)

- **SSH key GitHub (selesai #027):** key lama `SSH project` dihapus, kunci yang
  sama di-add ulang dengan judul **`PC Rumah`** (Read/write). Fingerprint tetap
  `SHA256:BxuYH7DX5BIg4heHp67NnC5PRW83bgc5uzWp5gBHm1A`. Mesin ini **PC rumah**,
  bukan laptop — kalau nanti ada mesin lain, tambah key terpisah dengan judul
  berbeda (`Laptop …`) supaya bisa dicabut sendiri-sendiri.

- **Audit menyeluruh project ini** begitu backend/DB helpdesk atau integrasi
  antar-website mulai dikerjakan: dicek semua
  (kode, dokumentasi, integrasi API/DB, akses repo). User akan memanggil
  eksplisit ("cek semuanya"); jangan mulai sendiri sebelum diminta.
- Belum ada nama repo/branch backend helpdesk maupun kredensial; akses
  diharapkan lewat akun `chhrss` yang sudah punya kunci SSH terpasang.
- Siapa pun yang mulai backend helpdesk **tidak** boleh menumpang DB website
  kampus/perpus (#030).

---

## 13. Log

Riwayat lengkap prompt & pekerjaan: **`deepseek.md`**.
Entri terakhir: **#041** (export & push preview redesign lengkap 5 halaman Opsi A/B/C — 3 HTML interaktif offline + 18 PNG — ke `docs/design-preview/` untuk diskusi tim, 2026-11-26).

### Status ringkas untuk resume

- Kode terakhir: **2026-11-26 (#031–#041)** — SIM Helpdesk Pusdatin 1 kampus (`#031–#039`) + preview redesign anti-AI lengkap 5 halaman Opsi A/B/C di `docs/design-preview/` (`#040–#041`: 3 HTML interaktif offline + 18 PNG full-page + `README.md`; kode produksi 5 halaman belum diubah, menunggu keputusan diskusi tim).
- **Keputusan #030 tetap berlaku:** database milik **masing-masing website** (helpdesk punya DB sendiri); backend helpdesk belum dimulai.
- **Repo GitHub:** terhubung di `d:\project\main-lab-helpdesk` lewat remote **`ibi`** (`git@github.com:PUSDATIN-IBI-K57/main.git`), branch **`lab-helpdesk`** (upstream tracking aktif, SSH key `SHA256:BxuYH7DX5BIg4heHp67NnC5PRW83bgc5uzWp5gBHm1A`).

---

## 14. Handoff sesi baru (2026-11-26)

**Status:** prototipe front-end SIM Helpdesk Pusdatin **final & terverifikasi penuh** (menunggu keputusan tim atas preview redesign 5 halaman Opsi A/B/C sebelum penerapan Track 1/2/3).

**Langkah mulai sesi baru:**
1. Baca `memory.md` ini sampai habis.
2. Baca 2 entri terakhir `deepseek.md` (#040 dan #041).
3. Jalankan server lokal dari `d:\project\main-lab-helpdesk`:
   `python -m http.server 5173 --bind 127.0.0.1`
4. Buka `http://127.0.0.1:5173/`.
5. Login dashboard: `pusdatin` atau `aslab` / PIN `1957`.

**Kondisi saat ini:**
- 5 halaman: landing, buat tiket, lacak tiket, basis pengetahuan, dashboard Pusdatin.
- 15 seed tiket lintas ruangan kampus (5 hari ini → kuota awal `5 / 15`), 8 artikel KB, 8 kategori, 6 FAQ, 4 petugas Pusdatin.
- Kuota harian maks. `15` tiket/hari (`Full tiket` otomatis mengunci form & menampilkan daftar tiket kuota di dashboard).
- Report per 1 tiket asli `.xlsx` (2 sheet, 0 warning `openpyxl`) dan `.docx` (4 tabel + pengesahan, 0 warning `python-docx`).
- Statistik *Tiket masuk* dan *Tiket selesai* terpisah (7 hari terakhir + Hari ini + Total).
- Satu level login demo (`pusdatin`/`aslab` + `1957`); multi-role & backend/DB belum ada (#030).
- 0 emoji, 0 undefined CSS vars, 0 console error, responsif desktop 1440px & mobile 390px.