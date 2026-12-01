# DeepSeek — Log Prompt & Progress

> Log append-only. **Setiap prompt user baru wajib dicatat di sini** sebelum/saat
> dikerjakan, lalu dilengkapi hasil dan verifikasinya.
> Baca juga `memory.md` untuk konteks proyek, arsitektur, dan status terkini.
>
> Proyek: Helpdesk Laboratorium IBI Kosgoro 1957
> Lokasi: `D:/prjct` · Sesi: 2026-11-15

---

## Aturan pencatatan

1. Entri baru ditaruh **paling bawah**, nomor urut naik. Jangan mengubah/menghapus
   entri lama (boleh menambah koreksi di entri baru).
2. Prompt user ditulis **verbatim** di blockquote. Jangan diringkas di bagian prompt;
   ringkasan boleh di bagian intent.
3. Isi minimal: tanggal, prompt, intent, aksi, file yang diubah, verifikasi,
   keputusan/risiko, sisa pekerjaan.
4. Setelah entri selesai, perbarui `memory.md` bila arsitektur/fitur/status berubah.
5. Jangan catat token/rahasia. Kredensial demo boleh.

---

## Ringkasan cepat

| # | Tanggal | Prompt (ringkas) | Hasil |
|---|---|---|---|
| 001 | 2026-11-15 | Buat website helpdesk lab IBI Kosgoro 1957 | Eksplorasi acuan + v1 design system |
| 002 | 2026-11-15 | `continue` | v1 lengkap: semua halaman, store, seed, dashboard |
| 003 | 2026-11-15 | Rebuild premium, animasi, glass navbar | v2 editorial selesai & terverifikasi |
| 004 | 2026-11-15 | Buat `memory.md` + `deepseek.md` | Dokumentasi memori & log dibuat |
| 005 | 2026-11-15 | Berapa level user? | Audit: login hanya 1 level; peran lain metadata |
| 006 | 2026-11-16 | Baca current progress | Verifikasi dokumen vs kode; tidak ada perubahan kode |
| 007 | 2026-11-16 | Perbaiki kontak footer pakai situs kampus | Kontak resmi kampus terpasang |
| 008 | 2026-11-16 | Buat .txt cara jalanin server lokal | `CARA-JALANIN-SERVER.txt` dibuat |
| 009 | 2026-11-16 | Rapikan UI dashboard: badge, prioritas, tabel | Dashboard UI v3 + komponen bersama |
| 010 | 2026-11-16 | Fix ikon KPI raksasa | Ukuran ikon eksplisit + guard CSS |
| 011 | 2026-11-16 | Simpan semua progress untuk sesi baru | Handoff lengkap di memory + log |
| 012 | 2026-11-16 | Baca current progress + peran AI | Verifikasi kode vs dokumen; tidak ada perubahan kode |
| 013 | 2026-11-16 | Perbaiki CTA penutup landing (full-bleed) | CTA gelap full-bleed, tipografi & tombol baru |
| 014 | 2026-11-16 | Bisa diakses dari HP di jaringan lokal? | Server `--bind 0.0.0.0` + panduan LAN |
| 015 | 2026-11-16 | PC via LAN kabel, HP via Wi-Fi | Catatan subnet di panduan |
| 016 | 2026-11-16 | HP tidak bisa buka halaman LAN | Diagnosa + server uji 8090 |
| 017 | 2026-11-16 | Revert percobaan akses LAN | Server 8080/8090 stop, panduan dipulihkan |
| 018 | 2026-11-16 | Baca current progress | Verifikasi dokumen vs kode; path proyek diperbaiki |
| 019 | 2026-11-16 | Push ke GitHub org sebagai repo `main` | Repo private dibuat; branch `lab-helpdesk` di-push |
| 020 | 2026-11-16 | "Kenapa ga ada readme?" | `README.md` proyek ditulis & di-push |
| 021 | 2026-11-16 | Catat status backend/API di README | Section "Backend & API — BELUM ADA" + rincian |
| 022 | 2026-11-16 | DB nanti di website utama | Keputusan dicatat di README/memory; tanpa kode |
| 023 | 2026-11-16 | Update current progress + GitHub | `memory.md`/`deepseek.md` disinkronkan & di-push |
| 024 | 2026-11-16 | "Nanti gua minta lu yang cek semuanya" | Permintaan audit menyeluruh dicatat sebagai pending |
| 025 | 2026-11-16 | Save progress + update GitHub | Audit state, docs disinkronkan, di-push |
| 026 | 2026-11-16 | User mau hapus SSH key (judul salah) | Cek key GitHub, prosedur delete+re-add dicatat |
| 027 | 2026-11-16 | "Boleh, re-add ya (PC rumah)" | Key lama dihapus, kunci sama di-add sebagai `PC Rumah`; push normal |
| 028 | 2026-11-16 | Update current progress | Audit ulang dokumen vs kode; semua cocok, docs disinkronkan |
| 029 | 2026-11-16 | Tulis workflow + push | `WORKFLOW.md` (alur, state machine, SLA, KPI, data) dibuat & di-push |
| 030 | 2026-11-16 | "DB di website masing-masing" | Koreksi #022: DB per website, `main` bukan pusat data |
| 031 | 2026-11-25 | Deep dive & eksekusi semua revisi `pergantian.docx` + fix inkonsistensi | SIM Helpdesk Pusdatin 1 kampus: lokasi bebas, nama perangkat, prioritas tanpa waktu, 5 status baru + kuota 15/hari `Full tiket`, report `.xlsx`/`.docx`, statistik masuk & selesai terpisah |
| 032 | 2026-11-25 | Deep dive sedalam mungkin untuk finalisasi | Fix seed midnight bug, invariant `Belum ada petugas`, OOXML 0-warning (`openpyxl`/`python-docx`), UX tab `Full tiket`, KB Back history, reset demo UI, CSS `--charcoal-400`, sync total `memory.md` |
| 033 | 2026-11-25 | Sweep edge-case terakhir & push ke GitHub `PUSDATIN-IBI-K57/main` | Fix lookup NIP alfanumerik & stale detail di `track.js`, tambah cari email/petugas di `dashboard.js`, rapikan `@media print`, hubungkan remote `ibi` & push ke branch `lab-helpdesk` |
| 034 | 2026-11-25 | Ganti copy "seluruh kampus" + tambah kontrol status layanan manual (dropdown + custom text) | Copy spesifik IBI Kosgoro 1957 (`a46a105`); panel `#services` di Dashboard (dropdown `Aktif`/`Padat / Terbatas`/`Gangguan / Maintenance` + input kustom + `Default`/`Reset semua`) live ke papan `index.html` |
| 035 | 2026-11-25 | Audit UI/UX (`/better-interface`) & eksekusi perbaikan anti-flat + 7 temuan HIGH | 7 temuan HIGH WCAG/A11y/Layout dibereskan + upgrade elevasi permukaan (layered shadows, hero ambient/glass board, floating facts-bar, icon tiles, wrapped pill tabs, tactile scale, native `<dialog>`) terverifikasi desktop & mobile (`b4e5e02`) |
| 036 | 2026-11-25 | Audit & polish motion (`/better-motion`) | Fix `HIGH` reduced-motion pada 6 JS scroll (`ibiScrollBehavior()`), reveal `320ms` + stagger `80ms`, `@starting-style` dialog & menu mobile, `.icon-swap` cross-fade (`#nav-toggle` & `#copy-code`), composite-only progress/pulse/skip-link, hapus hover statis `.kpi`, press scale seragam `0.96` |
| 037 | 2026-11-25 | Review ulang (`/review-animations`) + eksekusi 12 polish & push GitHub | Kurva kustom `--ease-out` & `--ease-drawer` (0 built-in), `.skip-link` & chart dashboard instan, `.icon-swap` `scale(0.9)` + `blur(2px)` `180ms`, reveal `260ms` tanpa blur, hapus `box-shadow` transition & `faq-open` keyframe, upgrade 28 `@media (hover: hover) and (pointer: fine)`, fix hover reduced-motion, & push ke `ibi/lab-helpdesk` (`1e5f9bc`) |
| 038 | 2026-11-25 | Sederhanakan facts-bar beranda (sisakan Kuota tiket & Cakupan area) + push GitHub | `.facts-bar` diringkas dari 4 kolom jadi 2 kolom (`Kuota tiket hari ini` + `Cakupan area`), grid CSS `repeat(2, minmax(0, 1fr))` & stack 1 kolom mobile (`<= 560px`), terverifikasi browser & di-push ke `ibi/lab-helpdesk` (`251ffa4`) |
| 039 | 2026-11-25 | Diskusi align (`/better-ui`) + tambah icon tile left-align pada facts-bar & push | Tambah `.fact__icon` `40×40px` (`ticket` & `mapPin` terhidrasi via `[data-icon]`, stroke `1.5`, `--surface-tinted`, radius `10px`) selaras `.service-row__icon`, terverifikasi desktop/mobile & di-push ke `ibi/lab-helpdesk` (`fcc98de`) |
| 040 | 2026-11-25 | Referensi desain hero anti-AI + push 3 gambar preview opsi ke GitHub untuk diskusi tim | Render 3 mockup PNG `1280×760` (`Opsi A`, `Opsi B`, `Opsi C`) memakai logo resmi kampus, simpan di `docs/design-preview/` + `README.md` perbandingan, dan push ke `ibi/lab-helpdesk` |

Status akhir sesi: **final, terverifikasi penuh, & di-push ke GitHub (`PUSDATIN-IBI-K57/main`, branch `lab-helpdesk`).**

## Status handoff (2026-11-25)

- Kode terakhir: **#040** (2026-11-25) — 3 gambar preview opsi redesign hero anti-AI di-push ke `docs/design-preview/` untuk diskusi tim (`index.html` belum diubah).
- Remote: `ibi` → `git@github.com:PUSDATIN-IBI-K57/main.git` (upstream tracking `lab-helpdesk` → `ibi/lab-helpdesk`, SSH key `SHA256:BxuYH7DX5BIg4heHp67NnC5PRW83bgc5uzWp5gBHm1A`).
- Server preview: jalankan `python -m http.server 5173 --bind 127.0.0.1` dari `d:\project\main-lab-helpdesk`.
- Login demo: `pusdatin` atau `aslab` / `1957`.
- Sesi baru: baca `memory.md` lalu entri `#039` dan `#040` di file ini.
- Semua prompt **#001–#040** tercatat; riwayat tidak boleh dihapus.

---

## Entri

### #001 — 2026-11-15 — Build awal helpdesk lab

**Prompt (verbatim):**

> coba lu buatin website buat helpdesk support lab kampus gua yaitu Institut Bisnis dan Informatika (IBI) Kosgoro 1957, di dalam dir ini udah ada referensi, logo, sama aturan warna dan font. lu kerjain ya

**Intent:** membuat website helpdesk support untuk lab kampus IBI Kosgoro 1957,
memakai aset dan aturan brand yang sudah tersedia.

**Aksi:**
- Inspeksi `D:/prjct`: hanya ada `.git` dan folder `itsm lab/`.
- Baca `itsm lab/Aturan Warna dan Font.txt`:
  - Charcoal `#36454F`, Soft Yellow `#FBB741`, Butter Yellow, Orange Soft.
  - Navbar: transparan / clear glass, fixed/sticky.
  - CTA: soft yellow. Judul Open Sans Bold, body Open Sans/Roboto/Inter.
- Render `referensi.pdf` (10 halaman) untuk konteks domain: skripsi sistem
  absensi praktikum, peran Admin/Staff/Aslab/Mahasiswa. Bukan acuan visual.
- Lihat logo IBI Kosgoro 1957 (pentagon kuning, 167×156 RGBA).
- Susun rencana: HTML/CSS/JS statis, multi-halaman, data `localStorage`,
  fitur tiket + pelacakan + knowledge base + dashboard aslab.
- Mulai menulis design system v1 (`assets/css/style.css`) dan menyiapkan folder
  `assets/{css,js,img}`; salin logo ke `assets/img/logo-ibi.png`.

**File:**
- `assets/css/style.css` (v1)
- `assets/img/logo-ibi.png`

**Verifikasi:** belum ada; sesi berlanjut ke prompt #002.

**Keputusan/risiko:**
- Tanpa backend: cocok untuk prototipe yang bisa langsung dibuka.
- Data demo perlu di-seed; autentikasi hanya demo.
- Palet dari aturan brand dipakai sebagai token CSS; aksen status tetap perlu
  biru/hijau/merah muted.

**Sisa:** seluruh halaman & fitur belum dibuat.

---

### #002 — 2026-11-15 — Lanjut v1 lengkap

**Prompt (verbatim):**

> continue

**Intent:** melanjutkan pekerjaan yang terhenti setelah design system v1.

**Aksi:**
- Tulis `data.js`: kategori, lab, status, prioritas, staf, 8 artikel KB, FAQ,
  dan seed 15 tiket demo (tanggal relatif).
- Tulis `app.js`: store localStorage, helper tanggal/SLA/escape, icon set,
  shell navbar/footer, toast, clipboard, boot.
- Bangun halaman:
  - `index.html` + `home.js` (hero, panel status lab, kategori, alur, KB, FAQ).
  - `tiket.html` + `ticket.js` (form, validasi, kode tiket, panel sukses).
  - `lacak.html` + `track.js` (lookup kode/email/NIM, timeline, balasan).
  - `pengetahuan.html` + `kb.js` (search, filter, artikel).
  - `dashboard.html` + `dashboard.js` (login demo, KPI, chart, antrean, drawer,
    status, assign, balas, CSV).
- Uji awal validasi form kosong (8 field error tampil benar).
- Perbaikan lain menunggu sesi redesign; dashboard v1 belum diuji menyeluruh.

**File:** semua file inti proyek v1.

**Verifikasi:**
- `node --check` semua JS lolos.
- Validasi form kosong menampilkan 8 field error yang benar.
- Submit sukses & dashboard baru diverifikasi menyeluruh setelah rebuild (#003).

**Keputusan/risiko:**
- v1 visual masih generik (banyak kartu, rounded, shadow, eyebrow).
- Belum mobile-perfect; tabel dashboard meluber di beberapa lebar.

**Sisa:** redesign visual, animasi, dan perbaikan responsif.

---

### #003 — 2026-11-15 — Rebuild premium (v2)

**Prompt (verbatim):**

> rebuild it, make it thousand billiion dollar website, add animation, clear glass navbar. and a clean design, no ai slop

**Intent:** rebuild total tampilan menjadi premium/bersih, animasi, navbar kaca,
tanpa pola template AI generik.

**Aksi:**
- **Rewrite total `style.css`** ke sistem editorial:
  charcoal/paper/yellow, garis rambut, indeks bernomor, tipografi besar,
  sudut 6–10px, shadow minimal.
- **Navbar glass** fixed: `backdrop-filter: blur(16px) saturate(150%)`,
  varian gelap di hero & terang di halaman konten, menguat saat scroll,
  panel mobile + scrim + body lock + ikon close.
- **Landing baru**: hero headline dua baris + live board 4 lab, facts strip,
  indeks layanan (bukan kartu pastel), alur 3 kolom, daftar panduan,
  FAQ minimal, CTA charcoal.
- **Motion controller** di `app.js`: `js-motion`, `[data-reveal]`,
  `[data-reveal-group]` (stagger `--i`), IntersectionObserver,
  dukungan `prefers-reduced-motion`.
- **Halaman lain disesuaikan**: form, pelacakan, KB, dashboard, drawer, login,
  tabel, chart, toast, panel sukses.
- **Perbaikan bug yang ditemukan saat uji:**
  - Seed `solvedAt` tidak ikut tersimpan → KPI selesai & rata-rata salah.
  - Bar kategori tidak terlihat (`span` inline) → `display:block`.
  - Tabel dashboard terpotong → `overflow-x`, `table-layout`, padding,
    label SLA compact, badge compact.
  - Tabel mobile sempit karena lebar nth-child tetap → override + layout kartu.
  - Menu mobile langsung tertutup: ikon diganti saat event masih bubbling
    (target terlepas dari header) → ganti ikon via `requestAnimationFrame`.
  - Hero orphan "praktikum." → headline "Lab siap / sebelum praktikum."
    dengan font fluid.
  - Logo chip putih → logo transparan langsung di navbar.
  - Tab filter terpotong di mobile → wrap (bukan scroll tersembunyi).
  - HTML tidak valid: `h3`/`p` di dalam `<button>` → span phrasing.
  - Filter `role=tab` tanpa tabpanel → `role=group` + `aria-pressed`.
  - Sukses submit scroll ke atas → fokus ke panel sukses, page-head disembunyikan.
  - Light navbar terlalu flat → tint putih + inset highlight (glass cue).
- Uji ulang semua flow dengan cache browser dimatikan (menghindari aset stale).

**File:** seluruh `assets/css/style.css`, `index.html`, `assets/js/app.js`,
`home.js`, `ticket.js`, `track.js`, `kb.js`, `dashboard.js`, `dashboard.html`,
`data.js` (seed/fix), `tiket.html`, `lacak.html`, `pengetahuan.html`.

**Verifikasi:**
- 1440/1280/1024/390px: tidak ada overflow horizontal; console bersih.
- E2E: buat tiket → lacak → balas → dashboard → ubah status → assign → balas.
- CSV: BOM + pemisah `;`, 15 baris, header benar.
- Mobile: menu/scrim, tabs wrap, tabel kartu, drawer full width.
- `node --check` semua JS lolos; brace CSS seimbang.
- Server preview dimatikan.

**Keputusan/risiko:**
- Navigasi/footer di-inject JS (konsisten, tapi butuh JS).
- Auth demo client-side.
- Kontak footer masih placeholder.
- Data hanya lokal per peramban.

**Sisa:** tidak ada untuk scope saat ini.

---

### #004 — 2026-11-15 — Buat memory & log progress

**Prompt (verbatim):**

> buatin memory.md sama deepseek.md ya, biar lu bisa nyatet progress dari awal sampai akhir. dan biar nanti pas gua buat session baru lu ga lupa progress kita, setiap gua jalanin prompt catet juga di progress nya

**Intent:** menyediakan memori proyek & log prompt agar sesi baru punya konteks,
dan mewajibkan pencatatan setiap prompt berikutnya.

**Aksi:**
- Tulis `memory.md`: ringkasan, aturan kerja memori, cara menjalankan, peta file,
  arsitektur, model data, fitur, design system, keputusan, verifikasi,
  placeholder/limitasi, catatan repo, next steps.
- Tulis `deepseek.md`: aturan pencatatan, ringkasan prompt, entri #001–#004,
  template entri baru.
- Catat kondisi repo: file Django dkk. berstatus deleted **sebelum** pekerjaan;
  tidak disentuh; belum ada commit.

**File:**
- `memory.md`
- `deepseek.md`

**Verifikasi:** kedua file ada di root proyek; isi merujuk path & nilai yang
benar (store keys, kredensial demo, struktur file, seed 15 tiket).

**Keputusan/risiko:**
- File memori hanya berguna bila dibaca di sesi baru. Instruksi baca ada di
  bagian atas kedua file.
- Log harus terus di-append; jangan menghapus riwayat.

**Sisa:** tidak ada.

---

### #005 — 2026-11-15 — Klarifikasi level user

**Prompt (verbatim):**

> lu tadi buat berapa level user?

**Intent:** memastikan berapa level/role pengguna yang benar-benar
diimplementasikan, bukan sekadar label di form.

**Aksi:**
- Audit auth dashboard, opsi peran pada form, dan daftar petugas/assignee.
- Tidak ada perubahan kode; temuan didokumentasikan juga di `memory.md`.

**Temuan:**
- Login dashboard: **1 level** — `aslab` / `1957`, disimpan di
  `sessionStorage` key `ibi_staff_session`. Semua yang login melihat dashboard sama.
- Form pelapor punya **4 label peran** (Mahasiswa, Dosen, Staf, Lainnya) — hanya
  metadata pada tiket, bukan akun/hak akses.
- Drawer punya **4 nama petugas** dari `IBI_STAFF` — hanya pilihan assignee,
  bukan akun login.
- Peran Admin/Staff/Aslab/Mahasiswa dari `referensi.pdf` **tidak**
  diimplementasikan sebagai multi-role auth.

**File:**
- `memory.md` (klarifikasi peran & akses)
- `deepseek.md` (entri ini)

**Verifikasi:**
- `grep` konstanta `IBI_DEMO_USER`, `IBI_DEMO_PIN`, `IBI_SESSION_KEY`,
  opsi `<select name="role">`, dan `IBI_STAFF`.
- Tidak ada route/menu/guard terpisah per peran.

**Keputusan/risiko:**
- Multi-role belum ada. Kalau diminta, perlu auth + menu + guard + data
  kepemilikan tiket per peran; jangan klaim sudah ada sebelum dibuat.

**Sisa:** menunggu keputusan user apakah mau dipecah jadi multi-role.

---

### #006 — 2026-11-16 — Baca & verifikasi current progress

**Prompt (verbatim):**

> coba lu bacacoba lu baca curent progress nya

**Intent:** membaca ulang status proyek dari file memori/log dan memastikan isinya
masih sesuai kondisi kode saat ini.

**Aksi:**
- Baca `memory.md` (294 baris) dan `deepseek.md` (289 baris).
- Spot-check kode terhadap klaim dokumen:
  - 5 halaman: `index`, `tiket`, `lacak`, `pengetahuan`, `dashboard`.
  - `data.js`: 6 kategori, 4 lab, 5 status, 3 prioritas (4/24/72 jam),
    4 petugas, 8 artikel KB, 6 FAQ, **15 tiket seed**.
  - Auth: `aslab` / `1957`, key `ibi_staff_session`.
  - `node --check` semua JS lolos.
- Perbaiki referensi basi di `memory.md`: "Entri terakhir #004" → `#006`,
  tambah tanggal verifikasi ulang + blok "Status ringkas untuk resume".

**File:**
- `memory.md` (metadata snapshot, section 13)
- `deepseek.md` (entri ini + tabel ringkasan)

**Verifikasi:**
- Semua angka/peran/path di dokumen cocok dengan kode; tidak ada drift.
- Tidak ada file kode yang diubah pada entri ini.

**Keputusan/risiko:**
- Tidak ada perubahan perilaku; hanya dokumentasi.
- Repo masih belum di-commit dan file Django ber-status deleted (kondisi awal,
  bukan akibat pekerjaan ini).

**Sisa:** tidak ada; menunggu instruksi berikutnya.

---

### #007 — 2026-11-16 — Perbaiki kontak footer dengan data resmi kampus

**Prompt (verbatim):**

> lu benerin yang kontak footer nya aja ya, btw kalo lu butuh kontak asli kampus gua, ini website nya ya (https://www.ibi-k57.ac.id/)

**Intent:** mengganti kontak placeholder di footer dengan kontak resmi kampus
dari situs IBI-K57.

**Sumber & data:**
- `https://www.ibi-k57.ac.id/` — blok footer:
  - telepon `021-7868776`
  - email `info@www.ibi-k57.ac.id`
  - Kampus 1: Jl. Moch. Kahfi II No. 33, Srengseng Sawah, Jagakarsa, Jakarta Selatan
  - Kampus 2: Jl. Al Amanah No. 1, Wijaya Kusuma, Grogol Petamburan, Jakarta Barat
- `https://www.ibi-k57.ac.id/contact-us/` — hanya form demo, tanpa data kontak.
- Cek DNS: `www.ibi-k57.ac.id` CNAME → `ibi-k57.ac.id`; MX di `ibi-k57.ac.id`.
- Konfirmasi silang nomor: situs LPK IBI juga mencantumkan `+62 21 7868776`.

**Aksi:**
- `app.js` footer: email, telepon, alamat Kampus 1, link website kampus;
  email/phone jadi link `mailto:`/`tel:`, website `target="_blank" rel="noopener"`.
- `tiket.html` panel bantuan: samakan kontak (sebelumnya masih placeholder yang sama).
- `style.css`: styling link di `.footer-contact` (inherit + underline kuning saat hover).
- Email dinormalisasi ke `info@ibi-k57.ac.id` (situs menulis `info@www.…`;
  `www` adalah CNAME ke domain utama).
- Kode pos tidak dicantumkan karena situs menampilkan 12640 (footer) dan 13550 (body).
- Tidak mengarang nomor WhatsApp; nomor yang dipakai adalah telepon kampus.

**File:**
- `assets/js/app.js`
- `tiket.html`
- `assets/css/style.css`
- `memory.md`
- `deepseek.md`

**Verifikasi:**
- DOM check: 5 baris kontak, href `mailto:info@ibi-k57.ac.id`,
  `tel:+62217868776`, `https://www.ibi-k57.ac.id/`.
- Desktop 1440 & mobile 390: tidak ada overflow; footer dan panel tiket tampil rapi.
- Cache browser dimatikan saat verifikasi.

**Keputusan/risiko:**
- Kontak ini kontak umum kampus, bukan nomor khusus helpdesk lab.
- Alamat memakai Kampus 1; Kampus 2 belum dimasukkan.
- Jam layanan tetap kebijakan lab, bukan data dari situs kampus.

**Sisa:** tidak ada.

---

### #008 — 2026-11-16 — Panduan menjalankan server lokal

**Prompt (verbatim):**

> bikin .txt cara jalanin servernya dong di local

**Intent:** menyediakan petunjuk praktis menjalankan website di localhost,
tanpa perlu menjelaskan ulang dari chat.

**Aksi:**
- Buat `CARA-JALANIN-SERVER.txt` (teks polos, Windows-friendly):
  - prasyarat & cek `python` / `py`
  - `cd D:\prjct`
  - `python -m http.server 5173 --bind 127.0.0.1`
  - URL landing + URL tiap halaman
  - kredensial demo `aslab` / `1957`
  - cara menghentikan server (`Ctrl+C`)
  - reset data (`localStorage.clear()` / Application → Local Storage)
  - ganti port bila 5173 dipakai
  - catatan: statis, tanpa backend, jangan double-click `index.html`,
    alternatif Live Server VS Code.
- Perbarui `memory.md` (section 3, peta file, status log) dan `deepseek.md`.

**File:**
- `CARA-JALANIN-SERVER.txt`
- `memory.md`
- `deepseek.md`

**Verifikasi:**
- File ada di root proyek; isi mencakup perintah, URL, login, stop, reset,
  troubleshooting port, dan catatan.
- Tidak ada perubahan kode website.

**Keputusan/risiko:**
- Python dipilih karena sudah tersedia di mesin ini dan tidak butuh install.
- Petunjuk memakai port 5173 (port yang dipakai saat pengujian).

**Sisa:** tidak ada.

---

### #009 — 2026-11-16 — Dashboard UI v3 (badge, prioritas, tabel, tipografi)

**Prompt (verbatim):**

> PERAN
> Kamu adalah front-end engineer sekaligus UI designer. Perbaiki tampilan dashboard
> "Helpdesk Lab" (halaman Antrean tiket) agar lebih bersih, terbaca, dan konsisten.
>
> BATASAN
> - Jangan ubah layout besar, struktur data, atau logika aplikasi. Hanya styling,
>   tipografi, dan komponen tampilan.
> - Jangan tambah fitur baru.
> - Pertahankan semua teks berbahasa Indonesia.
>
> MASALAH SAAT INI
> - Badge status/prioritas terlalu kecil (~10px), uppercase, memakai monospace,
>   dan punya background + border + dot sekaligus, jadi terlihat ramai.
> - Kontras teks badge rendah (cokelat di kuning pucat, merah di pink pucat).
> - Status, prioritas, dan kategori semuanya berbentuk pill yang sama sehingga
>   tidak ada hierarki visual.
> - Warna "Diproses" (amber) bentrok dengan warna brand/tombol utama.
> - Ada tiga karakter font yang bertabrakan (display tebal, sans geometris,
>   monospace lebar). Monospace dipakai di tempat yang salah.
> - Heading terlalu berat dibanding teks di bawahnya.
> - Tabel terpotong di kanan; kolom "Petugas" tidak terlihat penuh.
> - Ada emoji dan dekorasi yang tidak berguna.
>
> TIPOGRAFI
> - Satu font sans untuk semua UI (Inter atau Plus Jakarta Sans), termasuk badge.
> - Monospace (Geist Mono / JetBrains Mono) hanya untuk kode tiket
>   (contoh: IBI-251115-0002), ukuran 12px, font-variant-numeric: tabular-nums,
>   tidak uppercase.
> - Hapus text-transform: uppercase dan letter-spacing lebar dari semua badge,
>   label, dan keterangan kecil (termasuk "RINGKASAN PER MINGGU", "TIKET AKTIF",
>   header kolom tabel). Pakai sentence case bahasa Indonesia.
> - Heading halaman weight 700 (bukan 800/900).
> - Ukuran minimum: teks tabel 13px, badge 12px, keterangan kecil 12px.
>
> BADGE STATUS (pill lembut)
> - Tinggi 24px, padding 2px 10px, border-radius 999px, tanpa border,
>   font-size 12px, font-weight 600. Dot 6px di kiri dengan warna sama
>   seperti teks (opsional).
> - Warna (background / teks), semua harus lolos kontras WCAG AA:
>   - Baru:               #E0EAFF / #1E40AF
>   - Diproses:           #EDE9FE / #5B21B6  (ungu, agar tidak bentrok dengan amber brand)
>   - Menunggu pengguna:  #FEF3C7 / #92400E
>   - Selesai:            #DCFCE7 / #166534
>   - Ditutup:            #F1F5F9 / #475569
> - Definisikan sebagai CSS variables / design tokens, jangan hardcode per komponen.
>
> PRIORITAS
> - Jangan pakai pill. Tampilkan ikon bendera atau panah 14px + teks 13px,
>   tanpa background.
> - Tinggi: ikon dan teks merah #B91C1C, weight 600.
> - Sedang: #B45309.
> - Rendah/Normal: abu #64748B, weight 500.
> - Hanya prioritas tinggi yang diberi warna kuat agar mata tertarik ke tiket penting.
>
> KATEGORI
> - Ganti kotak outline monospace menjadi teks abu #475569 13px biasa,
>   atau chip netral tanpa border dengan background #F4F4F5.
>
> TABEL
> - Buat tabel bisa scroll horizontal (overflow-x: auto) atau perkecil kolom
>   sehingga kolom "Petugas" terlihat penuh.
> - Tinggi baris konsisten, jarak antar kolom lega.
> - Header kolom sentence case, warna abu, weight 600.
>
> EMOJI DAN DEKORASI
> - Hapus semua emoji dari UI: label, tombol, heading, badge, toast, empty state,
>   placeholder, dan teks dummy. Jangan pakai emoji sebagai pengganti ikon.
> - Kalau butuh simbol visual, pakai satu set ikon konsisten (Lucide atau Phosphor),
>   ukuran 14-16px, stroke 1.5px, warna currentColor. Jangan campur set ikon.
> - Ikon hanya dipakai kalau menambah makna (status, aksi, navigasi). Jangan taruh
>   ikon di setiap judul, kartu, atau label hanya untuk hiasan.
> - Toast dan notifikasi cukup teks, maksimal satu ikon status kecil.
>   Contoh: "Selamat datang di dashboard aslab." tanpa emoji atau tanda seru berlebihan.
> - Hilangkan dekorasi yang tidak berfungsi: gradient berlebihan, bayangan berlapis,
>   ornamen tanpa informasi.
> - Aturan umum: kalau sebuah elemen dihapus dan informasinya tidak berkurang,
>   hapus elemen itu.
> - Periksa juga data dummy, seed data, dan string di kode. Bersihkan emoji di sana,
>   bukan hanya di komponen UI.
>
> AKSESIBILITAS
> - Status tidak boleh dibedakan hanya lewat warna: sertakan teks (dan ikon bila ada).
> - Fokus keyboard terlihat jelas pada baris tabel, filter, dan tombol.
> - Semua kombinasi warna teks/background minimal kontras 4.5:1.
>
> HASIL YANG DIHARAPKAN
> - Satu komponen <StatusBadge /> dan satu <PriorityLabel /> yang dipakai ulang
>   di semua tempat (tabel, filter, detail tiket).
> - Daftar token warna dan font yang diubah (sebelum dan sesudah).
> - Daftar semua emoji/ikon dekoratif yang dihapus, dan ikon apa yang dipertahankan
>   beserta alasannya.
> - Ringkasan file yang diubah. Jangan ubah file di luar kebutuhan styling.
>
> ATURAN UNTUK TASK SELANJUTNYA
> Gaya UI: tanpa emoji, ikon Lucide seperlunya, teks sentence case, tampilan minimal.
> Gunakan komponen dan token yang sudah dibuat, jangan hardcode warna atau font baru.

**Intent:** merapikan dashboard Antrean tiket: hierarki status/prioritas/kategori,
tipografi, tabel, kontras, fokus, dan menghapus dekorasi; tanpa mengubah alur/data.

**Aksi:**
- Tambah token status/prioritas/kategori + font UI di `:root`; font dashboard
  di-override ke Inter + JetBrains Mono.
- Ganti `.badge` jadi pill 24px (12px/600, tanpa border, dot 6px) dengan token
  persis sesuai brief; hapus varian pill prioritas.
- Tambah `.priority-label` (flag 14px + teks 13px, tanpa background; high 600,
  medium/low 500) dan ganti semua pemakaian `ibiPriorityBadge`.
- Ganti `.tag` jadi chip netral 13px `#f4f4f5` / `#475569`; kategori tabel
  memakai label pendek + tooltip label penuh.
- Tabel: fixed layout, min-width 1000px, baris 84px, judul 2 baris,
  kolom 21/14/11.5/10/19/10/14.5%, SLA dipendekkan (`Lewat 3 jam`),
  Petugas penuh; scroll horizontal di layar sempit.
- Filter status memakai varian `compact` dari `ibiStatusBadge` (dot + teks)
  agar komponen sama dipakai di tabel/filter/drawer/lacak.
- Hapus uppercase/mono dari label, header tabel, KPI, chart, meta, timeline,
  drawer; heading 700; minimum size 12/13.
- Auth: hapus grid dekoratif, solid charcoal; hapus ikon shield di tombol login;
  fokus input pakai ring netral.
- Hapus ikon hiasan KPI; pertahankan ikon navigasi/aksi/status; set stroke 1.5.
- Audit emoji di HTML/JS/CSS: **0 emoji**; tidak ada yang perlu dihapus.
- Perbarui `memory.md` + entri log ini.

**File:**
- `assets/css/style.css`
- `assets/js/app.js`
- `assets/js/dashboard.js`
- `assets/js/track.js`
- `assets/js/data.js`
- `dashboard.html`
- `tiket.html`
- `memory.md`
- `deepseek.md`

**Verifikasi:**
- 1440: tabel 1078px = wrapper, Petugas penuh (124px), semua baris 84px,
  badge 24px, tidak ada overlap SLA.
- 1366: tabel 1004px = wrapper, Petugas penuh.
- 390: tabel jadi kartu, tanpa overflow; baris 175–193px; tabs 84px (2 baris).
- Filter "Diproses" → 5 baris; drawer menampilkan badge + priority + kode mono.
- Kontras token: status 6.37–7.57:1; prioritas 4.76–6.47:1; kategori 6.89:1;
  header 7.24:1; semua ≥ 4.5:1.
- Audit `text-transform` dashboard = kosong; mono hanya `.ticket-code`
  (dan drawer code kode tiket).
- `node --check` JS lolos; CSS brace seimbang; console error 0.

**Keputusan/risiko:**
- Font Inter hanya di dashboard; halaman publik tetap Open Sans agar tidak
  mengubah layout di luar scope.
- Prioritas di header drawer memakai varian terang (#fca5a5/#fcd34d) agar tetap
  terbaca di surface gelap; warna dasar sesuai brief di surface terang.
- NIM di tabel dihapus dari baris pelapor (masih ada di tooltip dan drawer)
  agar kolom terbaca dan Petugas kebagian ruang.
- Kategori tabel memakai label pendek; label penuh di tooltip/drawer.
- Tabel scroll horizontal di bawah ~1350px; di 1440/1366 sudah fit.

**Sisa:** tidak ada.

---

### #010 — 2026-11-16 — Fix ikon KPI raksasa

**Prompt (verbatim):**

> BUG: Ikon SVG di kartu KPI dashboard "Helpdesk Lab" (halaman Antrean tiket)
> tampil raksasa (~250px) dan mendorong angka ke bawah. Perbaiki tanpa mengubah
> desain, data, atau logika.
>
> GEJALA
> - Ikon di empat kartu KPI (Tiket aktif, Perlu respons, Selesai 30 hari,
>   Rata-rata selesai) membesar jauh melebihi ukuran normal (sebelumnya ~16px).
>
> LANGKAH
> 1. Cari semua penggunaan ikon SVG (komponen <Icon />, inline <svg>, atau
>    Lucide/Phosphor) di seluruh proyek, bukan hanya KPI. Periksa juga sidebar,
>    tombol, tabel, filter, dan toast.
> 2. Buat satu komponen <Icon /> yang dipakai di semua tempat, dengan width dan
>    height eksplisit lewat prop size (default 16), bukan hanya mengandalkan
>    CSS atau viewBox.
>    Contoh: <svg width={size} height={size} viewBox="0 0 24 24" ...>
> 3. Tambahkan aturan CSS pengaman global:
>    svg { flex-shrink: 0; max-width: 100%; }
> 4. Ukuran standar: 16px untuk tombol dan tabel, 18px untuk sidebar,
>    20px untuk ikon di kartu KPI. Tidak ada ikon di atas 24px kecuali
>    ilustrasi empty state yang memang disengaja.
> 5. Kartu KPI: ikon (20px, abu #64748B, stroke 1.5px) dan label dalam satu
>    baris di atas, angka besar di bawahnya. Tinggi kartu ditentukan oleh isi,
>    bukan oleh ikon.
>
> VERIFIKASI
> - Cek di lebar 1440px, 1024px, dan 390px.
> - Semua ikon di halaman Antrean tiket, Statistik, Basis pengetahuan, dan
>   Portal publik berukuran wajar.
> - Laporkan file yang diubah dan akar penyebabnya.

**Intent:** memperbaiki ikon KPI yang membesar dan memastikan semua ikon punya
ukuran eksplisit/terkontrol, tanpa mengubah data atau logika.

**Akar penyebab:**
- `icon()` mengeluarkan `<svg>` **tanpa `width`/`height`**; ukuran hanya
  bergantung pada CSS kontekstual.
- Aturan `.kpi__label svg` (ukuran KPI) tidak ada lagi, sehingga SVG jatuh ke
  ukuran default replaced element (±300×150) — tampil ~250px dan mendorong angka.
- Markup KPI lama yang ter-cache + CSS baru bisa memicu gejala yang sama.

**Aksi:**
- `icon(name, cls, size = 16)` sekarang menulis `width`/`height` eksplisit.
- Tambah `ibiHydrateIcons()`; 10 ikon statis dashboard diubah jadi
  `[data-icon]` dan dirender lewat komponen yang sama (nav 18, tombol 16).
- Tambah guard global `svg { flex-shrink: 0; max-width: 100%; }` dan guard
  `.kpi__label svg` 20px (mengamankan markup lama yang ter-cache).
- KPI: ikon 20px abu `#64748B`, label flex satu baris, angka di bawah,
  tinggi kartu mengikuti isi.
- Sidebar 18px; tombol/tabel/priority/search/close/toast 16px; flag prioritas 16.
- Audit semua halaman: tidak ada ikon raksasa; empty state 30px disengaja.

**File:**
- `assets/js/app.js`
- `assets/js/dashboard.js`
- `assets/css/style.css`
- `dashboard.html`
- `memory.md`
- `deepseek.md`

**Verifikasi:**
- 1440/1024/390: KPI icon 20×20, label row 20px, angka di bawah; max SVG
  dashboard = 20px; tidak ada overflow.
- Sidebar 18×18; tombol/search/close/toast/priority 16×16.
- Public pages: index max 23px, tiket 16px, lacak 30px (empty state disengaja),
  pengetahuan 16px.
- Console error 0; `node --check` lolos; CSS seimbang.

**Keputusan/risiko:**
- Ikon KPI dikembalikan pada 20px sesuai layout yang diminta; sebelumnya source
  tidak merender ikon, tetapi gejala berasal dari markup/asset lama + CSS baru.
- Guard `.kpi__label svg` tetap menyelamatkan ikon dari cache lama.
- Ikon statis halaman publik tetap inline, tetapi sudah punya ukuran CSS
  eksplisit dan diaudit; komponen `icon()` dipakai untuk seluruh ikon dinamis
  dan chrome dashboard.

**Sisa:** tidak ada.

---

### #011 — 2026-11-16 — Simpan semua progress untuk sesi baru

**Prompt (verbatim):**

> sekarang lu simpen semua progress nya, jangan sampai ada yang kelewat. soalnya gua mau buat session baru, di session ini context windows nya udah mau habis

**Intent:** memastikan seluruh konteks proyek tersimpan di `memory.md` dan
`deepseek.md`, sehingga sesi baru bisa lanjut tanpa kehilangan detail.

**Aksi:**
- Audit ulang filesystem, kode, dan dokumen:
  - 5 halaman; 15 seed tiket; 8 artikel KB; 6 kategori; 4 lab; 4 KPI.
  - Login `aslab/1957`; store keys; tabel 84px; KPI icon 20px; sidebar 18px;
    tombol/tabel 16px; `dashboard.html` tanpa inline `<svg>`.
  - Kontras, emoji=0, console=0, `node --check`, CSS balance.
- `memory.md`:
  - snapshot tanggal/status, arsitektur `ibiHydrateIcons`, font publik vs dashboard;
  - fitur dashboard terbaru (KPI 20px, tabel, filter compact, ikon);
  - tipografi dipisah publik vs dashboard; token legacy status dijelaskan;
  - verifikasi handoff; limitasi; next step opsional;
  - **section 14 Handoff sesi baru** (cara mulai, kondisi, larangan).
- `deepseek.md`: tambah ringkasan #011, entry ini, dan status handoff di atas.
- Tidak ada perubahan kode pada entri ini.

**File:**
- `memory.md`
- `deepseek.md`

**Verifikasi:**
- Isi dokumen dicocokkan dengan kode; tidak ada drift.
- Semua prompt #001–#011 ada; log tetap append-only.
- Server yang dijalankan untuk sesi ini sudah dihentikan. Saat audit, port 5173
  masih dipakai proses manual `python -m http.server ... --directory D:\prjct`
  dari terminal lain; proses itu **tidak** dimatikan.
- Tidak ada commit dibuat.

**Keputusan/risiko:**
- Dokumen ini menjadi sumber kebenaran untuk sesi baru. Sesi baru **wajib**
  membaca `memory.md` + entri terakhir `deepseek.md`; tanpa itu konteks tidak
  otomatis masuk ke context window.
- Ikon statis halaman publik masih inline (sudah berukuran eksplisit); refactor
  penuh ke `[data-icon]` hanya opsional, bukan bug.
- Jangan memulihkan file Django yang deleted atau commit tanpa izin.

**Sisa:** tidak ada.

---

### #012 — 2026-11-16 — Baca current progress + peran AI

**Prompt (verbatim):**

> baca current progress dong, dan lu lagi berperan sebagai apa?

**Intent:** sesi baru (context window lama habis) meminta AI membaca status
proyek terkini dan mengonfirmasi perannya sebelum lanjut kerja.

**Aksi:**
- Baca `memory.md` penuh (436 baris) dan `deepseek.md` (header, ringkasan,
  status handoff, #010–#011, template, backlog).
- Cek ulang kode vs dokumen: 15 seed tiket (`IBI-261115-0001` … `-0015`),
  8 artikel KB (`IBI_KB` baris 44–223), 6 kategori, 4 lab, `IBI_STAFF` dan
  `IBI_FAQS` utuh, login demo `aslab`/`1957` di `dashboard.js`,
  5 halaman + `assets/css/style.css` (69 KB) ada.
- `node --check` untuk semua `assets/js/*.js` → lolos.
- Cek port 5173: server manual dari terminal lain masih hidup (`HTTP 200`).
  Tidak dijalankan/dimatikan server baru.
- Tidak ada perubahan kode.

**File:**
- `deepseek.md` (tabel ringkasan + entri ini)
- `memory.md` (baris status sesi terakhir)

**Verifikasi:**
- Jumlah seed = 15, artikel KB = 8, sintaks JS bersih, server 5173 responsif.
- Dokumen cocok dengan kode; tidak ditemukan drift.

**Keputusan/risiko:**
- Peran AI: agen pemelihara/implementer prototipe statis ini, terikat aturan
  `memory.md`/`deepseek.md` (log append-only, tanpa commit/restore tanpa izin).
- Karena ini sesi baru, kontinuitas bersifat dokumen-based, bukan memori sesi.

**Sisa:** menunggu instruksi berikutnya (multi-role/backend belum dikerjakan).

---

### #013 — 2026-11-16 — CTA penutup landing full-bleed

**Prompt (verbatim):**

> Perbaiki blok CTA penutup di Portal publik ("Kendala menghambat praktikum?
> Jangan tunggu sesi berikutnya."). Hanya styling dan struktur wadah. Jangan
> ubah teks, tautan, atau logika. Jangan tambah ornamen atau ilustrasi baru.
>
> BENTUK BLOK (full-bleed)
> - Background gelap selebar viewport, tanpa border-radius, warna sama dengan
>   hero supaya halaman dibuka dan ditutup dengan warna yang sama.
> - Isi dibatasi container yang sama dengan seksi lain di halaman
>   (max-width dan padding horizontal identik, margin: 0 auto).
>   Margin kiri dan kanan isi harus simetris.
> - Padding vertikal 64px desktop / 48px mobile.
> - border-top: 1px solid rgba(255,255,255,0.08) untuk memisahkan dari seksi
>   di atasnya. Transisi ke footer langsung, dengan warna footer senada.
> - Garis amber yang terpotong di pojok kiri atas: hapus. Kalau ingin aksen,
>   pakai border-top 3px amber selebar penuh blok, bukan potongan di pojok.
>
> TIPOGRAFI
> - Label "HELPDESK LABORATORIUM": ganti ke sans sentence case
>   ("Helpdesk laboratorium"), 13px, weight 600, warna amber #FBBF24,
>   tanpa uppercase dan letter-spacing lebar. Jarak ke judul 12px.
> - Judul: weight 700, 36px desktop / 28px mobile, line-height 1.2,
>   letter-spacing 0 sampai -0.01em. Lebar maksimum 22em agar tidak pecah
>   jadi 3 baris di desktop. Warna putih.
> - Deskripsi: 16px, line-height 1.6, warna #CBD5E1 (kontras minimal 4.5:1
>   di atas background gelap). Jarak dari judul 12px.
> - Tidak ada monospace di blok ini.
>
> TOMBOL
> - Tinggi 44px, padding 0 20px, font 15px weight 600, border-radius 8px.
> - "Laporkan kendala": background amber, teks gelap (tombol utama).
> - "Lacak tiket": outline 1.5px putih 60%, teks putih, background transparan.
> - Jarak antar tombol 12px. Fokus keyboard terlihat jelas pada kedua tombol.
>
> LAYOUT ISI
> - Teks dan tombol dalam satu grup flex, align-items: center,
>   justify-content: space-between, gap maksimal 48px, flex-wrap: wrap.
> - Desktop: teks di kiri, tombol di kanan, sejajar vertikal dengan judul.
> - Di bawah 640px: susun vertikal, tombol full width dengan jarak 12px.
>
> VERIFIKASI
> - Cek di lebar 1440px, 1024px, dan 390px.
> - Tidak ada scroll horizontal pada body.
> - Margin kiri-kanan isi sama dengan seksi lain di halaman.
> - Laporkan file yang diubah dan nilai CSS yang berubah.

**Intent:** merapikan CTA penutup landing jadi blok full-bleed gelap senada hero,
tipografi sans sentence case, tombol 44px, dan container simetris — tanpa
mengubah teks, tautan, atau logika.

**Aksi:**
- `index.html`: `<section class="section"><div class="container"><div class="cta-band">`
  diganti `<section class="cta-band"><div class="container cta-band__inner">`
  (full-bleed). Ditambah pembungkus `.cta-band__text` dan kelas
  `.cta-band__desc` pada paragraf deskripsi. Teks, `href`, dan urutan tombol
  tidak berubah.
- `assets/css/style.css`: blok `.cta-band*` lama (grid 1.35fr, padding 56px,
  `--charcoal-3`, `::before` garis amber 64×2px, media 860px) diganti:
  - `.cta-band`: `padding: 64px 0`; `background: #1a242b` (= hero);
    `border-top: 1px solid rgba(255,255,255,.08)`; `color: #cbd5e1`;
    `--cta-amber: #fbbf24`; tanpa radius, tanpa `overflow: hidden`, tanpa `::before`.
  - `.cta-band__inner`: flex, `align-items: center`, `justify-content: space-between`,
    `gap: 48px`, `flex-wrap: wrap`; memakai `.container` (1240px / 100% - 64px,
    `margin-inline: auto`) sehingga gutter identik seksi lain.
  - `.cta-band__text`: `flex: 1 1 420px; min-width: 0`.
  - `.cta-band .kicker`: `font-family: var(--font)` (Open Sans), `font-size: 13px`,
    `font-weight: 600`, `letter-spacing: 0`, `text-transform: none`,
    `color: #fbbf24`, `margin: 0 0 12px`.
  - `.cta-band h2`: `font-size: 36px`, `font-weight: 700`, `line-height: 1.2`,
    `letter-spacing: -0.01em`, `max-width: 22em`, `color: #fff`,
    `margin: 0 0 12px`.
  - `.cta-band__desc`: `font-size: 16px`, `line-height: 1.6`,
    `color: #cbd5e1`, `max-width: 46ch`, `margin: 0`.
  - `.cta-band .btn`: `height: 44px`, `padding: 0 20px`, `font-size: 15px`,
    `font-weight: 600`, `border-radius: 8px`, `line-height: 1`.
  - `.cta-band .btn--primary`: bg `#fbbf24`, teks `#141d22`, border transparan,
    `box-shadow: none`.
  - `.cta-band .btn--ghost`: border transparan +
    `box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.6)` (border 1.5px di-snap
    Chromium jadi 1px pada DPR 1, jadi dipakai inset shadow), teks `#fff`.
  - `.cta-band .btn-row`: `gap: 12px`; `:focus-visible` outline 2px putih,
    offset 3px.
  - Media ≤640px: padding blok `48px 0`, kolom vertikal, `.cta-band__text`
    `flex: 0 1 auto`, h2 `28px`, `.btn-row` kolom `gap: 12px`, tombol full width.

**File:**
- `index.html`
- `assets/css/style.css`
- `deepseek.md`
- `memory.md`

**Verifikasi (Chromium headless, via `browser`):**
- 1440: viewport 1440 = scrollWidth 1440; CTA 0→1440; isi 100→1340 (1240),
  sama dengan container seksi lain; heading 2 baris; jarak CTA→footer 0.
- 1024: scrollWidth 1024; isi 32→992 (960), sama dengan container lain;
  heading 2 baris.
- 390: scrollWidth 390 = bodyScrollWidth; padding blok 48px; isi 20→370;
  susunan vertikal, tombol full width, jarak antar tombol 12px, tinggi 44px.
- Background CTA `rgb(26,36,43)` = `.hero` `rgb(26,36,43)`; footer
  `rgb(20,29,34)` menempel langsung (gap 0).
- Kontras: deskripsi #CBD5E1 / #1A242B = **10.63:1**; label #FBBF24 / #1A242B =
  **9.45:1**; teks #141D22 / #FBBF24 = **10.24:1**; putih / #1A242B = **15.78:1**.
- Fokus keyboard: kedua tombol `:focus-visible` outline 2px putih offset 3px.
- Ghost border terukur `inset 0 0 0 1.5px rgba(255,255,255,.6)`.

**Keputusan/risiko:**
- Spesifikasi meminta `align-items: center` sekaligus "tombol sejajar vertikal
  dengan judul"; dipakai `align-items: center` (instruksi eksplisit) sehingga
  grup tombol terpusat terhadap blok teks, bukan terhadap baris judul saja.
- Amber blok memakai satu nilai `#fbbf24` (label + tombol utama) agar konsisten
  di dalam blok; token global `--yellow` (#fbb741) tidak diubah.
- Ghost "outline 1.5px" diimplementasikan sebagai inset box-shadow karena
  `border-width: 1.5px` dipangkas Chromium menjadi 1px di DPR 1.
- Tidak ada commit.

**Sisa:** tidak ada.

---

### #014 — 2026-11-16 — Akses website dari HP via jaringan lokal

**Prompt (verbatim):**

> ini website bisa dijalanin di jaringan lokal gua ga? jadi ttp bisa gua akses dari hp web nya

**Intent:** memastikan website bisa diakses dari HP di jaringan lokal, bukan
hanya `127.0.0.1`.

**Aksi:**
- Cek listener: PID 11080 (`python -m http.server`) hanya di
  `127.0.0.1:5173` → tidak bisa diakses dari HP. Proses itu milik terminal
  lain; tidak dimatikan.
- IP lokal: `192.168.0.148` (adapter Ethernet).
- Jalankan server baru `python -m http.server 8080 --bind 0.0.0.0`
  (service `helpdesk-lan`, pid 16336 / proses python 2748).
- Verifikasi Firewall: profil aktif **Public**; ada rule inbound
  `Python` untuk `python3.13.exe` (path proses server) profile Public,
  TCP/UDP, LocalPort Any, Action Allow, Enabled.
- `CARA-JALANIN-SERVER.txt`: tambah **bagian 9 — Buka dari HP**, dan
  koreksi catatan bagian 8 (`--bind 127.0.0.1` = lokal saja, lihat bagian 9).

**File:**
- `CARA-JALANIN-SERVER.txt`
- `deepseek.md`
- `memory.md`

**Verifikasi:**
- `netstat`: `0.0.0.0:8080 LISTENING`.
- `curl http://192.168.0.148:8080/` → HTTP 200, `<title>Helpdesk Laboratorium
  — IBI Kosgoro 1957</title>`; `assets/css/style.css` → HTTP 200.
- Akses dari HP belum diuji (tidak ada perangkat lain); yang terbukti baru
  binding non-loopback + rule firewall inbound.

**Keputusan/risiko:**
- Data tetap per-peramban (`localStorage`): tiket dibuat di HP tidak muncul di
  dashboard komputer. Dijelaskan di panduan.
- Port 8080 dipilih karena 5173 sudah dipakai server lokal-only.
- Server tanpa autentikasi selain login demo sisi klien; jangan di-port-forward
  ke internet.
- IP `192.168.0.148` dari DHCP bisa berubah.

**Sisa:** user menguji dari HP; kalau gagal, cek AP isolation/firewall.

---

### #015 — 2026-11-16 — PC via LAN kabel, HP via Wi-Fi

**Prompt (verbatim):**

> btw pc gua pake lan(kabel)  sedangkan hp gua pakai wifi

**Intent:** memastikan konfigurasi PC (Ethernet) + HP (Wi-Fi) tetap bisa
mengakses website.

**Aksi:**
- Cek adapter aktif: hanya `Ethernet`, IP `192.168.0.148/24`, gateway
  `192.168.0.1`, DNS `192.168.0.1` → subnet `192.168.0.0/24`.
- `arp -a`: ada tiga host lain di subnet yang sama selain gateway
  (.130, .205, .231) → L2 yang sama, bukan jaringan terisolasi dari sisi PC.
- Tambah catatan di `CARA-JALANIN-SERVER.txt` bagian 9: kabel LAN di komputer
  + Wi-Fi di HP boleh berbeda asal subnet sama; cara cek IP HP.
- Tidak ada perubahan kode.

**File:**
- `CARA-JALANIN-SERVER.txt`
- `deepseek.md`

**Verifikasi:**
- Hanya dari sisi PC: adapter, gateway, dan ARP tetangga. IP HP tidak dapat
  dibaca dari sini; akses nyata dari HP belum diuji.

**Keputusan/risiko:**
- Kalau Wi-Fi HP berasal dari router lain (mis. 192.168.1.x / 10.x) atau
  jaringan guest terisolasi, HP tidak bisa mencapai PC walau port terbuka.

**Sisa:** user mengetes dari HP.

---

### #016 — 2026-11-16 — HP tidak bisa membuka halaman LAN

**Prompt (verbatim):**

> canttp gabisa

**Intent:** HP (192.168.0.238) tidak bisa membuka website dari PC
(192.168.0.148:8080) walau ping balas.

**Aksi/diagnosa:**
- Log server `helpdesk-lan` (port 8080): **tidak ada** request dari
  192.168.0.238; hanya dari 192.168.0.148 (uji lokal). Artinya paket HP belum
  sampai ke aplikasi.
- Ada **dua** listener di 8080 (2748 milik sesi ini, 17144 milik cmd user,
  mulai 11:38:19). Keduanya menyajikan `D:/prjct` (uji `/CARA-...` = 200,
  path acak = 404), jadi bukan salah folder — tapi ambigu siapa yang menerima
  koneksi eksternal.
- Jalankan server bersih kedua di **port 8090** (`--bind 0.0.0.0`) sebagai
  pembanding; `netstat` LISTENING, `curl` via IP LAN = 200.
- Firewall: profil Ethernet **Public**; `BlockInbound,AllowOutbound`;
  rule inbound `Python` (python3.13.exe) Public Allow TCP/UDP Any port;
  tidak ada rule Block untuk python; tidak ada firewall pihak ketiga
  terdaftar; logging drop/allow mati (tidak bisa lihat paket ditolak).
- Shell tidak punya hak admin (`net session` → error 5), jadi tidak bisa
  menambah rule firewall atau mengaktifkan log drop.

**File:**
- `deepseek.md`

**Verifikasi:**
- `ping 192.168.0.238` 2/2 balas, ARP entry ada → L3/L2 dua arah OK.
- Akses dari HP masih belum terbukti; menunggu uji ke port 8090.

**Keputusan/risiko:**
- Kalau 8090 juga tidak menerima request, penyebab ada sebelum aplikasi:
  firewall Windows, isolasi router, atau VPN di HP.
- Bila perlu rule firewall eksplisit, harus lewat UAC/admin (butuh persetujuan
  user karena mengubah pengaturan sistem).

**Sisa:** user mengetes `http://192.168.0.148:8090/` dari HP dan melaporkan
error persisnya.

---

### #017 — 2026-11-16 — Revert percobaan akses LAN

**Prompt (verbatim):**

> revert aja lah mulai dari powershell sampai nyoba start di local wifi biar bisa akses di hp. masih gabisa soalnya

**Intent:** membatalkan seluruh percobaan akses dari HP/jaringan lokal (server
`0.0.0.0`, uji port, catatan panduan), kembali ke kondisi lokal-only.

**Aksi (revert):**
- Hentikan service buatan sesi ini: `helpdesk-lan` (port 8080) dan
  `helpdesk-lan-8090` (port 8090).
- Hentikan server user di 8080 (PID 17144, `python -m http.server 8080 --bind
  0.0.0.0`, parent cmd.exe) — bagian dari percobaan LAN.
- `CARA-JALANIN-SERVER.txt`: hapus bagian 9 (Buka dari HP) dan kembalikan
  catatan bagian 8 ke `- Server hanya bisa diakses dari komputer ini (127.0.0.1).`
  File kembali **3.778 byte**, sama dengan ukuran sebelum #014; tidak ada sisa
  kata `0.0.0.0`/`bagian 9`.
- `memory.md`: hapus catatan akses LAN di bagian 3; status sesi → #017;
  pointer entri → #017; rujukan konteks kembali ke #009–#013.
- Tidak menyentuh kode website (CTA #013 tetap).
- Jalankan lagi server lokal-only untuk memastikan situs tetap hidup:
  `python -m http.server 5173 --bind 127.0.0.1` (service
  `helpdesk-local-check`).

**File:**
- `CARA-JALANIN-SERVER.txt` (revert)
- `memory.md` (revert catatan LAN)
- `deepseek.md` (entri ini)

**Verifikasi:**
- `netstat`: tidak ada listener di 8080/8090; hanya `127.0.0.1:5173`.
- `curl http://127.0.0.1:5173/` → **200**; `curl http://192.168.0.148:5173/`
  → gagal koneksi (benar, lokal-only).
- Ukuran `CARA-JALANIN-SERVER.txt` = 3.778 byte (sama dengan sebelum perubahan).

**Keputusan/risiko:**
- Rule firewall **`Helpdesk LAN 8080`** (Inbound Allow, Any profile) yang dibuat
  manual saat troubleshooting **masih ada**; menghapusnya butuh admin dan
  `Remove-NetFirewallRule` gagal dengan "Access is denied". Perintah untuk user
  (PowerShell as Administrator):
  `Remove-NetFirewallRule -DisplayName "Helpdesk LAN 8080"`
- Server lokal 5173 dari terminal lain yang ada saat sesi dimulai sudah tidak
  berjalan; penggantinya dijalankan oleh sesi ini (berhenti saat sesi selesai).
- Entry #014–#016 tidak dihapus (log append-only); isinya kini berstatus
  "dibatalkan oleh #017".

**Sisa:** user menghapus rule firewall dengan hak admin bila mau bersih total.

---

### #018 — 2026-11-16 — Baca current progress

**Prompt (verbatim):**

> baca current progress nya

**Intent:** sesi baru meminta status proyek terkini sebelum lanjut kerja.

**Aksi:**
- Baca `memory.md` penuh (473 baris saat dibaca; 475 setelah editan path) + header/ringkasan/handoff `deepseek.md`
  + entri #012, #016, #017, template, dan backlog.
- Verifikasi data via `vm.runInContext` pada `assets/js/data.js`:
  seed **15** tiket (`IBI-261115-0001` … `IBI-261113-0015`), status seed
  mencakup kelima status, **8** artikel KB, **6** kategori tiket
  (+1 kategori KB `layanan` → 7 tab + "Semua"), **4** lab, **4** staf,
  **6** FAQ definisi (5 dirender di landing via `slice(0,5)`), SLA 4/24/72 jam.
- `node --check` semua `assets/js/*.js` → lolos; `dashboard.html` tidak punya
  inline `<svg>` (klaim memory benar).
- Server: port 5173 kosong saat sesi mulai → jalankan
  `python -m http.server 5173 --bind 127.0.0.1` dari folder proyek;
  landing, tiket, lacak, pengetahuan, dashboard, `style.css`, `app.js` → semua
  **HTTP 200** (landing 8.283 byte).
- **Menemukan drift path:** `D:/prjct` sudah tidak ada; repo sekarang
  `D:/ITSM LAB IBIK-57`. Perbaiki referensi path di panduan + memory.
- Tidak menyentuh kode situs (`index.html`, `assets/**` tidak berubah).

**File:**
- `CARA-JALANIN-SERVER.txt` (path `D:\prjct` → `"D:\ITSM LAB IBIK-57"`, + kutip
  karena nama folder mengandung spasi)
- `memory.md` (repo path, perintah menjalankan, catatan port, status/pointer #018)
- `deepseek.md` (tabel ringkasan, status handoff, entri ini)

**Verifikasi:**
- Semua halaman + CSS/JS → HTTP 200 dari server lokal.
- `node --check` 7 file JS → lolos; tidak ada error sintaks.
- Hitungan data cocok dengan `memory.md` (15/8/6/4, SLA 4/24/72).
- `grep` path lama pada `memory.md`/`CARA-JALANIN-SERVER.txt` → tidak ada
  perintah `cd`/`--directory` yang memakai `D:\prjct`; dua penyebutan sisa di
  memory sengaja historis ("sebelumnya `D:/prjct`").

**Keputusan/risiko:**
- Dokumentasi diselaraskan ke path nyata agar perintah `cd`/`--directory` di
  panduan tidak gagal.
- Riwayat `deepseek.md` lama tetap menyebut `D:/prjct` (append-only, bukan bug).
- Rule firewall `Helpdesk LAN 8080` masih ada; butuh admin untuk dihapus.

**Sisa:** menunggu instruksi berikutnya. Pertanyaan terbuka: pecah jadi
multi-role (Admin/Staff/Aslab/Mahasiswa)?

---

### #019 — 2026-11-16 — Push ke GitHub org sebagai repo `main`

**Prompt (verbatim):**

> sekarang gua mau lu push ke github gua (https://github.com/PUSDATIN-IBI-K57) tapi buat repo baru dulu namanya main, nanti disitu isinya ada main website buat kampus gua, web perpus, sama project yang lagi gua buat ini. nah di dalem main itu baru ada branch branch nya, salah satu isi branch nya adalah project gua yang ini. berikut ssh gua ya SHA256:BxuYH7DX5BIg4heHp67NnC5PRW83bgc5uzWp5gBHm1A

**Intent:** membuat repo kosong `main` di organisasi `PUSDATIN-IBI-K57`
(wadah multi-proyek: website kampus, web perpus, helpdesk lab) lalu push project
helpdesk sebagai salah satu branch.

**Aksi:**
- **Klarifikasi "SSH":** nilai yang dikirim adalah *fingerprint* kunci, bukan
  kunci privat. `ssh-keygen -lf ~/.ssh/id_ed25519.pub` → persis
  `SHA256:BxuYH7DX5BIg4heHp67NnC5PRW83bgc5uzWp5gBHm1A chhrss (ED25519)`;
  `ssh -T git@github.com` → `Hi chhrss!`. Push memakai kunci itu.
- `gh` tidak terpasang dan tidak ada `GH_TOKEN`; relay Chrome awalnya timeout,
  setelah user menyalakan relay → repo dibuat lewat sesi browser user:
  owner `PUSDATIN-IBI-K57`, nama `main`, **Private**, tanpa README/.gitignore/license.
  Hasil: `https://github.com/PUSDATIN-IBI-K57/main`.
- Git lokal: `git switch --orphan lab-helpdesk` (riwayat Django
  `census/`/`wildlife/` tidak ikut), index dikosongkan, lalu staging manual.
- `.gitignore` baru: `itsm lab/` (berisi `referensi.pdf` 819 KB milik orang lain),
  `Thumbs.db`, `Desktop.ini`, `.DS_Store`, `*.swp`, `*.log`, `__pycache__/`.
- Staging 18 file: 5 halaman HTML, `assets/` (css/js/img), `CARA-JALANIN-SERVER.txt`,
  `memory.md`, `deepseek.md`, `.gitignore`.
- Commit `87a1386` — "feat: prototipe front-end helpdesk Laboratorium IBI Kosgoro 1957"
  (9.171 baris, 18 file).
- Remote baru `ibi` → `git@github.com:PUSDATIN-IBI-K57/main.git`; **`origin`
  (`chhrss/veterinary-dashboard`) tidak diubah**.
- `git push -u ibi lab-helpdesk` → branch baru ter-push, tracking dipasang.

**File:**
- `.gitignore` (baru)
- `memory.md` (section 1/11/13/14: remote, branch, status push)
- `deepseek.md` (tabel ringkasan, status handoff, entri ini)

**Verifikasi:**
- `git ls-remote ibi` → `87a1386… refs/heads/lab-helpdesk` dan `HEAD` sama.
- Halaman GitHub `/PUSDATIN-IBI-K57/main/branches` menampilkan branch
  `lab-helpdesk`; root repo menampilkan `assets/`, 5 halaman, 2 file md,
  `.gitignore`, `CARA-JALANIN-SERVER.txt` — `itsm lab/` **tidak** ikut.
- `git remote -v` → `ibi` + `origin` (lama utuh).

**Keputusan/risiko:**
- Repo private (pilihan user); akses org diatur terpisah lewat People/teams.
- Default branch repo = `lab-helpdesk` karena branch pertama. Kalau nanti branch
  website kampus dibuat dan ingin jadi default, ubah di Settings → Branches
  (atau `git push -u ibi <branch>` lalu set default).
- Belum ada README/index di root: repo kosong multi-branch, isi per branch.
- Push memakai kunci SSH pribadi `chhrss`; belum ada deploy key khusus org.

**Sisa:** branch website kampus & web perpus belum ada (belum diminta).

---

### #020 — 2026-11-16 — README untuk repo `main`

**Prompt (verbatim):**

> kenapa ga ada readme?

**Intent:** user menanyakan tidak adanya `README.md` di repo yang baru di-push,
dan secara implisit meminta dibuatkan.

**Aksi:**
- Jawaban: repo dibuat kosong (tanpa README bawaan GitHub) dan commit #019
  hanya berisi kode; belum ada README yang ditulis.
- Tulis `README.md` (3.245 byte) di root branch `lab-helpdesk`: ringkasan stack,
  perintah menjalankan server, tabel 5 halaman, login demo `aslab`/`1957`,
  data demo (15 tiket, 8 artikel, SLA 4/24/72), tabel key `localStorage`,
  struktur folder, batasan (auth demo, data per-peramban, single-role),
  dan konvensi branch-per-proyek.
- `memory.md`: tambah `README.md` di peta file + status commit.

**File:**
- `README.md` (baru)
- `memory.md`, `deepseek.md`

**Verifikasi:**
- Commit + push ke `ibi lab-helpdesk`; halaman repo GitHub merender README
  (judul, tabel halaman, blok perintah `python -m http.server`).

**Keputusan/risiko:**
- README diletakkan di branch proyek, bukan branch `main` terpisah, karena
  default branch repo saat ini `lab-helpdesk` dan itulah yang tampil di
  halaman depan repo.
- Saat branch lain (website kampus/perpus) dibuat, README branch masing-masing
  menjadi halaman depan repo bila branch itu dijadikan default.

**Sisa:** belum ada indeks repo lintas-branch; bisa dibuat kalau user mau.

---

### #021 — 2026-11-16 — Catat status backend/API di README

**Prompt (verbatim):**

> yaudah ini lu tambahin ke readme juga biar gua ga lupa

**Intent:** mendokumentasikan di `README.md` bahwa backend & API belum ada
(konteks: pertanyaan apakah website lain bisa memanggil data project ini).

**Aksi:**
- Audit kode: `grep` `fetch(`, `XMLHttpRequest`, `/api/`, `axios`, `WebSocket`,
  `EventSource` di semua JS/HTML → **0 hasil**; tidak ada `package.json`,
  `requirements.txt`, `server.js`, `app.py`, `Dockerfile`.
- Tambah section baru **"Backend & API — BELUM ADA"** di `README.md` sebelum
  *Batasan*: tabel status per lapisan (backend, API, DB, auth, CORS/API key),
  konsekuensi (data per-peramban, tidak ada sumber kebenaran bersama), dan
  checklist kebutuhan bila website lain mau memanggil tiket (endpoint tiket,
  auth per-konsumen, migrasi dari `localStorage`).
- `memory.md` §10: catatan eksplisit backend/API belum ada + rujukan ke README.

**File:**
- `README.md`
- `memory.md`, `deepseek.md`

**Verifikasi:**
- Push ke `ibi lab-helpdesk`; halaman repo menampilkan section tersebut
  (heading + tabel 5 baris + checklist).

**Keputusan/risiko:**
- Endpoint di README ditulis sebagai usulan (checkbox belum dicentang), bukan
  spesifikasi final — stack belum dipilih user.
- Tidak ada perubahan kode aplikasi.

**Sisa:** menunggu keputusan stack backend (Node/SQLite vs Laravel/MySQL).

---

### #022 — 2026-11-16 — Database milik website utama, bukan branch ini

**Prompt (verbatim):**

> database nya nanti ada di website utama, jadi jangan di setup dulu

**Intent:** menetapkan bahwa database & API berada di website utama (situs
kampus), dan **tidak** menyiapkan backend/DB di project helpdesk ini sekarang.

**Aksi:**
- Tidak membuat `server/`, skema DB, migrasi, maupun dependensi apa pun.
- `README.md`: section status backend di-rename menjadi **"Backend, API &
  Database — BELUM ADA"**, ditambah blok keputusan: DB/API ada di website
  utama, branch ini hanya mengonsumsi API-nya. Checklist diubah dari
  "buat API server + DB" menjadi "API + DB disiapkan di website utama" +
  "kontrak endpoint disepakati dari sana" + cutover `localStorage` → API.
- `memory.md` §10 + §12: keputusan yang sama dicatat agar sesi berikutnya tidak
  membuat backend di branch ini.

**File:**
- `README.md`, `memory.md`, `deepseek.md`

**Verifikasi:**
- Push ke `ibi lab-helpdesk`; halaman repo menampilkan heading baru dan blok
  keputusan di atas tabel status.
- Tidak ada file kode baru (`git show --stat`: hanya dokumentasi).

**Keputusan/risiko:**
- Batas tanggung jawab jelas: helpdesk tidak punya DB sendiri → tidak ada
  risiko dua sumber kebenaran atau migrasi ganda.
- Selama website utama belum punya API, helpdesk tetap demo `localStorage` dan
  datanya tidak bisa dipanggil dari luar (batasan yang sudah terdokumentasi).
- Kontrak endpoint final menunggu tim website utama.

**Sisa:** tidak ada pekerjaan backend yang boleh dimulai di branch ini sampai
API website utama tersedia.

---

### #023 — 2026-11-16 — Update current progress + sinkron ke GitHub

**Prompt (verbatim):**

> sekarang lu update current progress nya ya, jangan lupa update yang di github nya

**Intent:** menyegarkan dokumen progress (`memory.md`, `deepseek.md`) sesuai
kondisi terakhir, lalu memastikan versi di GitHub sama.

**Aksi:**
- Audit state: `git status` bersih; `git ls-remote ibi` → `HEAD` ==
  `refs/heads/lab-helpdesk` == `dfb7850`; riwayat 5 commit
  (`87a1386` feat + 4 commit dokumentasi).
- `memory.md`:
  - header: sesi terakhir **#022**, commit `dfb7850`;
  - §9 Verifikasi: tambah hasil #018 (HTTP 200 semua halaman, `node --check`,
    hitungan data 15/8/6/4/6) dan #019–#022 (remote HEAD = branch, README
    ter-render 4 tabel + 5 checkbox, `itsm lab/` tidak ikut, worktree bersih);
  - §13 Log: pointer **#022**, riwayat commit `87a1386 → dfb7850`, keputusan
    DB/API di website utama, ringkasan isi README;
  - §14 Handoff: commit terakhir, sesi #017–#022, entri yang harus dibaca
    (#021–#022), catatan push `git push ibi lab-helpdesk`, status backend/DB;
  - penutup handoff: instruksi commit + push setelah mengubah dokumen.
- `deepseek.md`: status handoff (commit `dfb7850`, rentang sesi), tabel
  ringkasan baris #023, entri ini.
- Commit `docs: sinkronkan current progress (#019–#023)` + `git push ibi lab-helpdesk`.

**File:**
- `memory.md`, `deepseek.md`

**Verifikasi:**
- `git status --short` → kosong setelah commit.
- `git ls-remote ibi` → `HEAD` dan `refs/heads/lab-helpdesk` sama dengan
  `git rev-parse HEAD` lokal (commit dokumentasi terbaru).
- Halaman repo tetap menampilkan README (tidak ada perubahan kode situs).

**Keputusan/risiko:**
- Dokumen progress ikut di repo (bukan hanya lokal) supaya sesi berikutnya di
  mesin lain tetap punya konteks.
- Tidak ada perubahan kode; hanya dokumentasi.

**Sisa:** menunggu instruksi berikutnya (backend/DB menunggu API website utama).

---

### #024 — 2026-11-16 — Menunggu permintaan audit menyeluruh

**Prompt (verbatim):**

> yaudah nanti gua minta lu yang cek semuanya ya

**Intent:** user akan meminta audit menyeluruh project ini (kode, dokumentasi,
integrasi ke website utama) setelah website utama siap; bukan permintaan kerja
sekarang.

**Aksi:**
- Catat sebagai permintaan tertunda di `memory.md` §12 (subbagian
  *Menunggu user*), termasuk batasan: belum ada nama repo/branch website utama,
  belum ada kredensial, akses lewat akun `chhrss` dengan kunci SSH yang sudah ada.
- Update pointer sesi/entri terakhir ke #024 dan daftar entri yang harus dibaca.
- Tidak ada perubahan kode.

**File:**
- `memory.md`, `deepseek.md`

**Verifikasi:**
- Commit dokumentasi + `git push ibi lab-helpdesk`; `git status` bersih,
  remote == HEAD.

**Keputusan/risiko:**
- Audit **tidak** dimulai sekarang; menunggu pemicu eksplisit dari user supaya
  tidak mengubah kode/produksi website utama tanpa izin.

**Sisa:** user memberi tahu saat website utama siap + cara aksesnya (repo,
branch, URL API/DB).

---

### #025 — 2026-11-16 — Save progress & sinkron GitHub

**Prompt (verbatim):**

> oke sekarang save progress dan jangan lupa update progress nya di github

**Intent:** menyimpan kondisi terakhir ke dokumen progress lalu memastikan
GitHub memuat versi yang sama.

**Aksi:**
- Audit state sebelum menulis: `git status --short` kosong; `HEAD` =
  `77878b6`; `git ls-remote ibi` → `HEAD` == `refs/heads/lab-helpdesk` ==
  `77878b6` (sudah sinkron); 19 file tracked; 8 commit; server lokal
  `127.0.0.1:5173` masih hidup (landing HTTP 200).
- Cek `.gitignore`: `git check-ignore -v "itsm lab/referensi.pdf"` →
  `.gitignore:2:itsm lab/` (materi acuan benar-benar tidak ikut repo).
- `memory.md`: header sesi → **#025** + status tersimpan/ter-push; §9 Verifikasi
  tambah baris #025 (state git, jumlah file/commit, ignore check, HTTP 200);
  pointer entri terakhir #025; entri wajib baca #024–#025.
- `deepseek.md`: tabel ringkasan baris #025, status handoff, entri ini.
- Commit dokumentasi + `git push ibi lab-helpdesk`.

**File:**
- `memory.md`, `deepseek.md`

**Verifikasi:**
- Setelah commit: `git status --short` kosong; `git rev-parse HEAD` ==
  `git ls-remote ibi` (HEAD dan `refs/heads/lab-helpdesk`).
- Tidak ada perubahan kode situs (diff commit hanya dua file `.md`).

**Keputusan/risiko:**
- Repo menjadi satu-satunya tempat progress tersimpan (bukan cuma disk lokal),
  sehingga sesi di mesin lain bisa lanjut dari branch `lab-helpdesk`.
- Dokumen progress ikut publikasi internal repo; tidak ada kredensial/rahasia
  di dalamnya (hanya akun demo `aslab`/`1957`).

**Sisa:** menunggu website utama siap, lalu audit menyeluruh (#024).

---

### #026 — 2026-11-16 — Ganti judul SSH key GitHub

**Prompt (verbatim):**

> yaudah gua mau delete ssh key gua yang di github. salah nama soalnya wkwk

**Intent:** user ingin menghapus SSH key di GitHub karena judulnya salah, lalu
menambahkannya kembali dengan judul yang benar.

**Aksi:**
- Cek `https://github.com/settings/keys` lewat relay: hanya **satu**
  authentication key, judul **`SSH project`**, fingerprint
  `SHA256:BxuYH7DX5BIg4heHp67NnC5PRW83bgc5uzWp5gBHm1A`, status Read/write,
  last used < 1 minggu.
- Konfirmasi kunci lokal: `~/.ssh/id_ed25519.pub` fingerprint-nya identik →
  re-add cukup paste kunci yang sama, tidak perlu keypair baru.
- Sampaikan prosedur: UI GitHub tidak bisa rename judul (hanya Delete), jadi
  delete → New SSH key → judul baru → paste pubkey; atau rename via API
  `PATCH /user/keys/{id}` dengan PAT.
- Catat risiko jendela delete→re-add: push SSH gagal
  `Permission denied (publickey)`; worktree bersih dan tidak ada commit
  tertunda sehingga aman.
- Tidak menghapus key apa pun; menunggu keputusan user (dikerjakan sendiri atau
  lewat relay).

**File:**
- `memory.md` (bagian *Menunggu user*), `deepseek.md`

**Verifikasi:**
- Halaman settings menampilkan 1 key berjudul `SSH project`; fingerprint sama
  dengan `ssh-keygen -lf ~/.ssh/id_ed25519.pub`.
- Commit dokumentasi di-push **sebelum** key dihapus (masih memakai kunci lama).

**Keputusan/risiko:**
- Fingerprint tidak berubah saat re-add kunci yang sama → dokumentasi lama
  (`SHA256:BxuYH7…`) tetap valid.
- Komentar `chhrss` di dalam pubkey bersifat kosmetik dan hanya berubah kalau
  membuat keypair baru — tidak diperlukan untuk mengganti judul.
- Repo remote `ibi` memakai SSH; kalau user memilih bikin keypair baru, kunci
  baru harus di-add ke GitHub sebelum push berikutnya.

**Sisa:** user menghapus & menambahkan ulang key; lalu verifikasi
`ssh -T git@github.com` + `git ls-remote ibi`.

---

### #027 — 2026-11-16 — Hapus & add ulang SSH key sebagai `PC Rumah`

**Prompt (verbatim):**

> yaudah boleh, re add ya, ini btw pc gua yang di rumah. bukan laptop gua

**Intent:** user menyetujui AI mengurus penghapusan key lama (judul salah) dan
menambahkan ulang kunci yang sama dengan judul yang benar, sekaligus memberi
tahu mesin ini adalah **PC rumah**, bukan laptop.

**Aksi (lewat relay Chrome, sesi user):**
- `Settings → SSH and GPG keys`: klik Delete pada key `SSH project` → dialog
  konfirmasi "I understand, delete this SSH key" → key terhapus.
- Bukti penghapusan: `ssh -T git@github.com` → `Permission denied (publickey)`.
- `New SSH key` (`/settings/ssh/new`): Title **`PC Rumah`**, tipe Authentication
  key (default), key = isi `~/.ssh/id_ed25519.pub` apa adanya
  (`ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIC1GeuIgKA31ZXuS3ezF+FtLm4i9S9+Dct8GfaaP6GGM chhrss`)
  → Add SSH key.
- Tidak membuat keypair baru; komentar `chhrss` di pubkey dibiarkan (kosmetik).

**File:**
- `memory.md` (bagian *Menunggu user* → status selesai + catatan PC rumah)
- `deepseek.md`

**Verifikasi:**
- Halaman settings: satu key, judul **`PC Rumah`**, fingerprint
  `SHA256:BxuYH7DX5BIg4heHp67NnC5PRW83bgc5uzWp5gBHm1A`, Read/write.
- `ssh -T git@github.com` → `Hi chhrss! You've successfully authenticated`.
- `git ls-remote ibi` → `9b867c5 refs/heads/lab-helpdesk`; `git push --dry-run ibi lab-helpdesk`
  → `Everything up-to-date` (hak tulis pulih).

**Keputusan/risiko:**
- Fingerprint identik → dokumentasi lama tetap valid; remote `ibi` tidak diubah.
- Jendela tanpa key hanya beberapa detik; tidak ada commit tertunda saat itu
  (dokumen #026 sudah di-push lebih dulu).
- Judul `PC Rumah` dipilih dari info user; kalau nanti mesin lain dipakai,
  tambah key terpisah agar bisa dicabut per mesin.

**Sisa:** tidak ada; menunggu website utama siap untuk audit menyeluruh (#024).

---

### #028 — 2026-11-16 — Update current progress

**Prompt (verbatim):**

> update current progress ya

**Intent:** menyegarkan dokumen progress setelah seri perubahan SSH key dan
memastikan tidak ada drift antara dokumentasi dan kode.

**Aksi:**
- Audit state repo: `git status` kosong, 19 file tracked, **11 commit**,
  `HEAD` == `git ls-remote ibi` == `c617e85`.
- Audit runtime: 5 halaman → HTTP 200 dari server lokal (`127.0.0.1:5173`).
- Audit data (`vm.runInContext` di `assets/js/data.js`): 15 seed tiket,
  8 artikel KB, 6 kategori tiket, 7 tab KB, 4 lab, 4 staf, 6 FAQ (5 dirender),
  SLA `tinggi 4 / sedang 24 / rendah 72` jam.
- Audit kode vs dokumen: `IBI_DEMO_USER = "aslab"`, `IBI_DEMO_PIN = "1957"`,
  key `ibi_helpdesk_v1` (`app.js:5`), `ibi_helpdesk_mine_v1` (`app.js:6`),
  `ibi_staff_session` (`dashboard.js:3`) — semuanya cocok dengan `README.md`
  dan `memory.md`. Tidak ada drift.
- `memory.md`: header sesi → #028; §9 Verifikasi + baris audit #028 (sekaligus
  menandai angka "8 commit" di #025 sebagai kondisi saat itu); pointer entri
  terakhir #028; daftar wajib baca #027–#028.
- `deepseek.md`: tabel ringkasan baris #028, status handoff, entri ini.
- Commit dokumentasi + `git push ibi lab-helpdesk`.

**File:**
- `memory.md`, `deepseek.md`

**Verifikasi:**
- `git status --short` kosong; `git rev-parse HEAD` == `git ls-remote ibi`
  (HEAD dan `refs/heads/lab-helpdesk`).
- Semua klaim `README.md` (jumlah tiket/artikel/kategori/SLA/login) terbukti
  di kode.
- Diff commit hanya dua file `.md`.

**Keputusan/risiko:**
- Tidak ada perubahan kode; risiko nol untuk situs.
- Angka commit bertambah setiap update dokumentasi; dokumen memakai kondisi
  saat audit, bukan angka yang di-hardcode sebagai "selamanya".

**Sisa:** menunggu website utama siap → audit menyeluruh (#024).

---

### #029 — 2026-11-16 — Dokumen workflow sistem

**Prompt (verbatim):**

> coba tolong lu tulisin workflownya juga dong, dan jangan lupa di githubnya juga ya. selesai ngerjain yang gua bilang, update progress

**Intent:** meminta dokumen workflow sistem (alur kerja) ditulis, diunggah ke
GitHub, lalu progress diperbarui.

**Aksi:**
- Baca ulang logika nyata di kode sebelum menulis: `ticket.js` (9 validator +
  aturan min panjang), `app.js` (`ibiCreateTicket`, `ibiSetStatus`,
  `ibiAddComment`, `ibiSla`, `ibiRememberMine`), `track.js` (balasan hanya saat
  status aktif; reopen saat `selesai`/`ditutup`), `dashboard.js` (drawer:
  assign/balas/ubah status, rumus 4 KPI, ekspor CSV), `data.js` (status,
  prioritas/SLA).
- Tulis **`WORKFLOW.md`** (6.854 byte): alur pelapor, alur aslab, state machine
  status (mermaid `stateDiagram-v2`), tabel transisi + efek `solvedAt`, aturan
  SLA (`ibiSla`), rumus KPI, alur data (seed/`ibiSave`/event), alur kerja repo,
  dan workflow target API website utama (belum berjalan).
- `README.md`: tambah rujukan `WORKFLOW.md` di ringkasan + struktur folder.
- `memory.md`: peta file + pointer sesi/entri.
- Commit + `git push ibi lab-helpdesk`; cek halaman GitHub merender dokumen dan
  diagram mermaid.

**File:**
- `WORKFLOW.md` (baru)
- `README.md`, `memory.md`, `deepseek.md`

**Verifikasi:**
- Isi dokumen dicocokkan ke kode: validator (nama ≥3, NIM ≥4, email regex,
  WA 8–15 digit, judul ≥8, deskripsi ≥20), prioritas default `sedang`,
  `dueAt` 4/24/72 jam, `solvedAt` diisi/direset, balasan <3 karakter ditolak,
  assign dari 4 staf, CSV `;`+BOM+guard formula, daftar "tiket saya" maks 30,
  ambang SLA `late`/`warn` (<2 jam).
- GitHub: `WORKFLOW.md` tampil di tree branch `lab-helpdesk`; heading, tabel,
  dan blok mermaid ter-render.
- `git ls-remote ibi` == `HEAD` lokal; `git status` bersih.

**Keputusan/risiko:**
- Workflow ditulis sebagai **kondisi saat ini**, bukan target; bagian target
  (API website utama) diberi label "belum berjalan" agar tidak disalahartikan.
- Diagram memakai mermaid supaya tetap teks di repo dan ter-render di GitHub.
- Tidak ada perubahan kode aplikasi.

**Sisa:** menunggu website utama siap → audit menyeluruh (#024).

---

### #030 — 2026-11-16 — Koreksi: database di tiap website, bukan di `main`

**Prompt (verbatim):**

> btw tolong catet juga ya, rencana database tuh di website masing masing, ga di main website semua

**Intent:** mengoreksi keputusan #022; database dimiliki **masing-masing
website** (kampus, perpus, helpdesk), bukan satu database terpusat di repo/situs
`main`.

**Aksi:**
- `README.md` bagian *Backend, API & Database — BELUM ADA*: blok keputusan
  diganti — DB per website, `PUSDATIN-IBI-K57/main` hanya wadah branch, bukan
  pusat data; backend/DB helpdesk dibuat di repo ini saat dimulai; integrasi
  lintas situs lewat API masing-masing. Checklist diubah dari "API + DB di
  website utama" → "API + DB helpdesk di repo/branch ini".
- `memory.md`: §10 (limitasi/keputusan), §12 langkah berikutnya, §13 status
  ringkas, §14 handoff, dan catatan *Menunggu user* diselaraskan; #022 ditandai
  **dibatalkan/diganti #030** (entri lama tidak dihapus).
- `deepseek.md`: tabel ringkasan + entri ini.

- `WORKFLOW.md` §8 juga diperbaiki: workflow target memakai API/DB helpdesk
  sendiri + poin bahwa website lain memanggil API helpdesk (bukan query DB).

**File:**
- `README.md`, `WORKFLOW.md`, `memory.md`, `deepseek.md`

**Verifikasi:**
- Tidak ada lagi kalimat aktif yang menyebut DB terpusat di website utama;
  penyebutan sisa hanya sebagai riwayat "mengganti #022".
- Halaman GitHub `README.md` memuat blok keputusan baru (#030).
- Commit dokumentasi di-push; `git status` bersih, remote == HEAD.

**Keputusan/risiko:**
- Rencana backend helpdesk berubah arah: nanti ada `server/` + DB di branch ini
  (atau repo helpdesk tersendiri), bukan menunggu API website utama.
- Risiko duplikasi data antar-situs lebih besar (tiap situs punya DB sendiri),
  jadi identitas pelapor harus disepakati lewat API/NIM, bukan join tabel.
- Belum ada kode backend; tidak ada perubahan perangkat lunak.

**Sisa:** menunggu keputusan kapan backend/DB helpdesk mulai dikerjakan.

---

### #031 — 2026-11-25 — Eksekusi penuh revisi `pergantian.docx` (SIM Helpdesk Pusdatin 1 kampus) + fix inkonsistensi

**Prompt (verbatim):**

> halo sekarang coba lu liat codebase ini, dan kasih tau gua website ini untuk apa. jangan lupa untuk deepdive ya biar lu sepenuhnya ngerti
> yaudah sekarang lu kerjain semua nya ya

*(Klarifikasi user: fokus revisi penuh `pergantian.docx` + fix ketidaksinkronan di frontend statis/localStorage dulu; saat kuota 15/15 blokir submit dengan status `Full tiket`; tiket baru otomatis `Tiket masuk`, bisa diubah ke `Belum ada petugas`, otomatis `Diproses` saat ditugaskan/dibalas petugas.)*

**Intent:** Mengubah Helpdesk khusus Lab menjadi **SIM Helpdesk Pusdatin** umum untuk seluruh kampus IBI Kosgoro 1957 sesuai seluruh poin `pergantian.docx` sekaligus memperbaiki seluruh ketidaksinkronan kode & dokumen.

**Aksi:**
- Rebranding & perluasan cakupan ke **SIM Helpdesk Pusdatin (1 kampus)** di seluruh 5 halaman HTML, navbar/footer (`app.js`), 8 kategori kendala (termasuk `sistem` SIAKAD & `layanan` dukungan ruang), 8 artikel KB, 6 FAQ (seluruhnya dirender di `index.html`), 4 staf Pusdatin, dan 15 tiket seed lintas ruangan kampus (5 masuk hari ini, 7 berstatus `Close ticket`).
- Form tiket (`tiket.html`, `ticket.js`): ubah dropdown Laboratorium menjadi input teks bebas **Lokasi / Ruangan** (`location`), ubah Nomor PC menjadi field **Nama perangkat** (`device`, tersimpan terpisah), hapus seluruh label waktu SLA dari pilihan **Prioritas** (`Rendah`, `Sedang`, `Tinggi`) maupun sidebar/tabel.
- Status tiket & kuota harian (`data.js`, `app.js`, `ticket.js`, `home.js`, `dashboard.js`): terapkan 5 status baru (`Tiket masuk`, `Belum ada petugas`, `Diproses`, `Full tiket` otomatis saat kuota mencapai `15/15`, `Close ticket`). Saat kuota hari ini mencapai `15/15`, `tiket.html` menampilkan banner merah `Full tiket` & mengunci formulir, `ibiCreateTicket()` menolak dengan `FULL_QUOTA`, serta indikator `index.html` & `dashboard.html` otomatis menampilkan status `Full tiket`. Transisi otomatis: assign/balas staf memindahkan `Tiket masuk`/`Belum ada petugas` → `Diproses`; lepas penugasan memindahkan `Diproses` → `Belum ada petugas`.
- Generator laporan per 1 tiket (`assets/js/report.js`, baru): membangun arsip OOXML **Excel (`.xlsx`)** 2 sheet (*Laporan Tiket* + *Riwayat Penanganan* dengan anti formula-injection) dan **Word (`.docx`)** (format laporan resmi + tabel + blok tanda tangan) murni JS tanpa dependensi; tersedia di panel sukses `tiket.html`, detail `lacak.html`, dan drawer `dashboard.html`.
- Dashboard statistik terpisah (`dashboard.html`, `dashboard.js`, `style.css`): 4 KPI baru + dua panel grafik terpisah sejajar **Statistik tiket masuk (7 hari)** (kuning) dan **Statistik tiket selesai / Close ticket (7 hari)** (hijau), panel *Kategori terbanyak* jujur menghitung **Semua tiket** (dengan rincian aktif & selesai), panel *Ringkasan status & prioritas*, filter lokasi dinamis dari seluruh nilai lokasi unik, serta kolom tabel baru *Lokasi & perangkat* (tanpa *Target SLA*).
- Perbaikan inkonsistensi lain: jam layanan seragam `Senin–Jumat 08.00–20.00 · Sabtu 08.00–15.00`, lookup NIM/NIP 1 hasil di `lacak.html` langsung membuka detail & pesan tidak ditemukan spesifik, tombol demo `lacak.html` dinamis mengikuti kode seed aktif, polish CSS (`.dash-grid > .panel + .panel`, `scroll-margin-top` panel sukses, `-webkit-appearance: none` select, 1-line facts bar).
- Sinkronisasi dokumentasi: `README.md`, `WORKFLOW.md`, `CARA-JALANIN-SERVER.txt`, `memory.md`, `deepseek.md`.

**File:**
- `index.html`, `tiket.html`, `lacak.html`, `pengetahuan.html`, `dashboard.html`
- `assets/css/style.css`
- `assets/js/data.js`, `assets/js/app.js`, `assets/js/report.js` (baru), `assets/js/home.js`, `assets/js/ticket.js`, `assets/js/track.js`, `assets/js/kb.js`, `assets/js/dashboard.js`
- `README.md`, `WORKFLOW.md`, `CARA-JALANIN-SERVER.txt`, `memory.md`, `deepseek.md`

**Verifikasi:**
- `node --check` seluruh 8 file JS lolos; CSS braces seimbang (609); 0 emoji di 14 file kode.
- Automated Node VM assertions lolos: seed 15 tiket (5 hari ini), 8 kategori/KB, 6 FAQ, tanpa SLA waktu, transisi otomatis status, serta penolakan deterministik tiket ke-16 (`FULL_QUOTA`).
- Validasi arsip OOXML via Python `zipfile.testzip()` + `xml.etree.ElementTree` pada `.xlsx` (17.445 byte, 7 part XML) & `.docx` (43.415 byte, 5 part XML) lolos penuh tanpa error CRC/XML.
- Live browser QA (desktop 1440px & mobile 390px, 0 console error, 0 overflow): seluruh 5 halaman, unduh nyata `.xlsx`/`.docx` dari browser, blokir penuh `Full tiket` di 15/15 pada landing/tiket/dashboard, sejajarnya dua panel statistik masuk & selesai (`y = 265.92px`), serta workflow drawer assign → `Diproses` → `Close ticket`.

**Keputusan/risiko:**
- Store `localStorage` dinaikkan ke `ibi_helpdesk_v2` / `ibi_helpdesk_mine_v2` agar skema lama (`lab`, status lama, `dueAt`) tidak bentrok; normalizer tetap menjaga ketahanan parsing.
- Workspace lokal `d:\project\main-lab-helpdesk` belum terhubung `.git`; commit/push ke `PUSDATIN-IBI-K57/main` perlu dilakukan dari repo git jika ingin disinkronkan ke GitHub.

**Sisa:** Backend + database helpdesk tersendiri (#030) apabila nanti masuk tahap produksi.

---

### #032 — 2026-11-25 — Deep dive final & hardening menyeluruh

**Prompt (verbatim):**

> coba lu deepdive lagi, masih ada yang kurang ga?
> lu dive sedalem mungkin, sampe lu mentok gabisa nemuin apa apa lagi. biar cepet final project nya. soalnya kalau ini kelar gua harus buat aplikasi nya

**Intent:** Melakukan audit produksi terdalam atas setiap edge case, invariant state, kompatibilitas file Excel/Word, navigasi browser, visual/CSS, dan sinkronisasi dokumentasi hingga prototipe siap final.

**Aksi:**
- **Seed clock bug fix (`assets/js/data.js`):** mengganti `todayBase = Math.min(08:00, now - 4h)` yang sebelumnya bisa menggeser 4 tiket "hari ini" ke hari kemarin bila dibuka jam 00:00–04:00 pagi, menjadi `todayFrac()` terclamp di dalam `[midnightToday, now]`, sekaligus menyeragamkan domain email mahasiswa ke `@student.ibi-k57.ac.id` dan portal Wi-Fi ke `login.ibi-k57.ac.id`.
- **Invariant status (`assets/js/app.js`):** `ibiSetStatus()` menolak status non-manual (`full`), otomatis melepas `ticket.assignee` bila status diubah manual ke `belum_ditugaskan`, menambahkan `ibiResetDemo()`, dan fallback `ibiMotion()` bila `IntersectionObserver` tidak tersedia.
- **OOXML zero-warning (`assets/js/report.js`):** menambah `<cellStyles>` (Normal), `<dimension>`, `<sheetViews>`, guard timeline kosong pada `.xlsx` (menghilangkan warning `openpyxl` *no default style*), menambah `<w:tblLayout w:type="fixed"/>` & atribut border lengkap pada `.docx`, serta sanitasi nama file unduhan.
- **UX & aksesibilitas (`tiket.html`, `ticket.js`, `track.js`, `kb.js`, `dashboard.html`, `dashboard.js`, `style.css`):**
  - Fix undefined CSS variable `var(--charcoal-400)` → `var(--muted-2)` di `tiket.html`; tambah catatan `Full tiket` pada panel sukses saat tiket ke-15 terkirim + fokus aksesibel.
  - `track.js`: opsi `{ scroll: false }` agar re-render balasan/reopen/event `storage` antar-tab tidak melompatkan posisi scroll.
  - `kb.js`: ganti `replaceState` ke `pushState` + `popstate`/`hashchange` agar tombol Back browser kembali ke daftar KB.
  - `dashboard.html`/`dashboard.js`: tab `Full tiket · 15/15` saat kuota penuh kini menampilkan banner + seluruh 15 tiket hari ini; tambah info jumlah hasil & tombol `Reset filter`; sinkronkan `.is-active` sidebar `#queue`/`#stats`; ubah placeholder login ke `pusdatin`; tambah tombol **Reset data demo** di sidebar; tambah padding atas `.chart` (`26px`).
- **Sinkronisasi penuh `memory.md`:** memperbarui bagian §6, §7, §13, dan §14 yang sebelumnya masih menyimpan catatan lama.

**File:**
- `tiket.html`, `dashboard.html`, `assets/css/style.css`
- `assets/js/data.js`, `assets/js/app.js`, `assets/js/report.js`, `assets/js/ticket.js`, `assets/js/track.js`, `assets/js/kb.js`, `assets/js/dashboard.js`
- `memory.md`, `deepseek.md`

**Verifikasi:**
- `node --check` 8 file JS lolos; CSS braces seimbang (`616`); 0 undefined CSS vars; 0 duplicate HTML IDs; 0 broken labels/links; 0 emoji.
- 24-hour clock stress test (`00:00:10`, `00:15:00`, `03:30:00`, `12:00:00`, `23:59:30`): 100% selalu 5 tiket hari ini, 1 selesai hari ini, dan seluruh timeline kronologis.
- `openpyxl` (`strict-report.xlsx`, `empty-tl.xlsx`) → **0 warnings**; `python-docx` (`strict-report.docx`, `empty-tl.docx`) → **0 warnings**.
- Browser QA pass akhir pada `http://127.0.0.1:5173/` memverifikasi tab `Full tiket` menampilkan 15 tiket, `Reset filter`, sidebar active state, invariant `Belum ada petugas` melepas assignee, `Reset data demo` memulihkan `5/15`, serta tombol Back browser di `pengetahuan.html`.

**Keputusan/risiko:**
- Prototipe front-end sudah bersih, stabil, dan siap dijadikan spesifikasi/fondasi pembangunan aplikasi/backend berikutnya.

**Sisa:** Pembangunan aplikasi / backend & database nyata saat user memulai fase berikutnya.

---

### #033 — 2026-11-25 — Sweep edge case akhir & push ke GitHub (`PUSDATIN-IBI-K57/main`)

**Prompt (verbatim):**

> oke sekarang lu benerin semuanya, kalau lu nemu bug lagi atau ada yang  kurang langsung benerin juga ya
> udah lu benerin?
> oke sekarang gua mau lu push ke github ya (https://github.com/PUSDATIN-IBI-K57/main) ini ssh key gua SHA256:BxuYH7DX5BIg4heHp67NnC5PRW83bgc5uzWp5gBHm1A

**Intent:** Membereskan sisa edge case kecil (`track.js`, `dashboard.js`, `@media print`), menghubungkan workspace lokal ke repo `PUSDATIN-IBI-K57/main` branch `lab-helpdesk` memakai SSH key user, lalu commit & push seluruh pekerjaan final.

**Aksi:**
- `assets/js/track.js`: dukung pencarian `ident` (NIM/NIP) alfanumerik/bertanda hubung, bersihkan `#track-detail` lama saat pencarian menghasilkan multi-hasil atau error (`clearDetail()`), dan sinkronkan `#try-demo` saat event `storage`.
- `assets/js/dashboard.js`: perluas pencarian antrean agar juga mencocokkan email pelapor dan nama petugas.
- `assets/css/style.css`: lengkapi `@media print` agar menyembunyikan elemen UI non-cetak (`.nav-scrim`, `.drawer-backdrop`, `.dash-top .btn-row`, `.queue-meta`, `.report-actions`, `#search-form`).
- Inisialisasi `.git` di `d:\project\main-lab-helpdesk`, pasang remote `ibi` → `git@github.com:PUSDATIN-IBI-K57/main.git`, fetch & sambungkan riwayat ke `ibi/lab-helpdesk` (`f8754b8`), commit seluruh perubahan, dan `git push ibi lab-helpdesk`.

**File:**
- `assets/js/track.js`, `assets/js/dashboard.js`, `assets/css/style.css`
- `memory.md`, `deepseek.md` (serta commit gabungan perubahan #031–#033)

**Verifikasi:**
- `ssh-keygen -lf ~/.ssh/id_ed25519.pub` cocok persis `SHA256:BxuYH7DX5BIg4heHp67NnC5PRW83bgc5uzWp5gBHm1A`.
- `node --check` 8/8 JS lolos, CSS seimbang (`614`), 0 undefined CSS vars, 0 emoji, 15/15 URL HTTP 200 di `http://127.0.0.1:5173/`.
- `git push ibi lab-helpdesk` fast-forward bersih; `git rev-parse HEAD` == `git ls-remote ibi refs/heads/lab-helpdesk`; `git status` bersih.

**Keputusan/risiko:**
- Commit di-push sebagai fast-forward di atas `f8754b8` tanpa force-push sehingga riwayat repo utuh.

**Sisa:** Siap lanjut ke pembuatan aplikasi / backend pada sesi berikutnya.

---

### #034 — 2026-11-25 — Copy spesifik IBI Kosgoro 1957 + status layanan kampus manual (dropdown & kustom)

**Prompt (verbatim):**

> ini jangan seluruh kampus  ya tulisannya. soalnya kan buat kampus gua doang
> ini statusnya bisa kita ganti manual ga?
> Boleh yang lu sebut, tolong tambahin juga buat isi manual ya, jadi status nya bisa di customize namun tetap ada dropdown dari yang lu sebutkan

**Intent:** Menghilangkan frasa ambigu "seluruh kampus" menjadi spesifik IBI Kosgoro 1957, dan menyediakan kontrol manual di Dashboard Pusdatin untuk mengubah 4 status layanan kampus lewat dropdown preset (`Aktif`, `Padat / Terbatas`, `Gangguan / Maintenance`) maupun teks kustom sendiri yang langsung sinkron live ke papan beranda.

**Aksi:**
- Copy fix (`a46a105`): ganti seluruh frasa "seluruh kampus" di `index.html`, `tiket.html`, `dashboard.html`, `README.md`, `memory.md` menjadi spesifik IBI Kosgoro 1957.
- `assets/js/data.js` & `assets/js/app.js`: tambah `IBI_AREA_PRESETS` (`normal`: Aktif, `busy`: Padat / Terbatas, `down`: Gangguan / Maintenance), normalisasi & persistensi `IBI.state.areas` (backward-compatible dengan state `ibi_helpdesk_v2` yang sudah ada), helper `ibiGetAreas()`, `ibiAreaLabel()`, `ibiUpdateAreaStatus()`, `ibiResetAreas()`.
- `assets/js/home.js` & `assets/css/style.css`: papan `#area-list` di `index.html` render dinamis dari `ibiGetAreas()` (warna indikator hijau/kuning/merah + teks preset atau kustom + sinkron live antar-tab lewat event `storage`).
- `dashboard.html` & `assets/js/dashboard.js`: tambah menu sidebar `Status layanan` (`#services`) dan panel **Status layanan kampus** berisi dropdown preset, input teks kustom (maks. 36 karakter) + tombol `Simpan` + tombol `Default` per baris + tombol `Reset semua ke Aktif`.
- Update `README.md`, `WORKFLOW.md`, `memory.md`, `deepseek.md` dan push ke `ibi lab-helpdesk`.

**File:**
- `assets/js/data.js`, `assets/js/app.js`, `assets/js/home.js`, `assets/js/dashboard.js`
- `dashboard.html`, `assets/css/style.css`
- `README.md`, `WORKFLOW.md`, `memory.md`, `deepseek.md`

**Verifikasi:**
- `node --check` seluruh 8 file JS lolos; CSS seimbang (`628`).
- Unit test Node VM lolos: upgrade mulus dari `localStorage` tanpa key `areas`, update dropdown preset, update teks kustom + warna tone, persistensi reload, revert ke default, dan reset semua ke `Aktif`.
- Live browser QA di `http://127.0.0.1:5173/` memverifikasi panel `#services` di dashboard, tampilan live di papan hero `index.html` (hijau/kuning/merah + teks kustom), responsif mobile 390px, dan `Reset semua ke Aktif`.

**Keputusan/risiko:**
- Warna indikator (hijau/kuning/merah) tetap terkendali lewat dropdown preset walau teks status diisi kustom, sehingga konsistensi visual dan kontras warna di papan gelap tetap terjaga.

**Sisa:** Siap lanjut ke pembuatan aplikasi / backend.

---

### #035 — 2026-11-25 — Audit interface 7 domain + perbaikan 7 temuan HIGH & upgrade visual anti-flat

**Prompt (verbatim):**

> /better-interface /better-ui /better-colors /better-layout  menurut lu gimana dengan interface keseluruhan website gua? apakah ada yang perlu ditambahin? soalnya gua liat terlalu flat gitu
> setuju gua
> boleh, jangan lupa update progress ya

**Intent:** Menjalankan audit menyeluruh lintas 7 domain (Accessibility, Layout, Writing, Typography, Colors, UI Polish, Motion), mengeksekusi seluruh perbaikan 7 temuan `HIGH` (WCAG kontras, modal focus trap `inert`, `aria-describedby`, live region toast, wrapped tabs tanpa hidden scroll) sekaligus mengatasi kesan datar lewat elevasi permukaan berlapis & visual anchors, lalu commit & push ke GitHub (`ibi/lab-helpdesk`).

**Aksi:**
- **Aksesibilitas & WCAG (`HIGH`):**
  - `:focus-visible` diubah ke `--ink` (`15.78:1`) di permukaan terang dan `--yellow` (`8.98:1`) khusus kontainer gelap; `.chip` fokus pakai `--ink`.
  - Tambah `--border-input: #76848e` (`3.46–3.85:1`, lulus WCAG 1.4.11) untuk semua `.input`, `.select`, `.textarea`, dan `.chip`.
  - Naikkan kontras teks `--muted` (`#4f5f6a`), `--muted-2` (`#576772`), `--text-secondary` (`#526273`), teks papan hero `.board` (`6.62–7.54:1`), `.hero__facts` (`8.56:1`), dan footer (`7.99:1`).
  - `assets/js/dashboard.js`: `openDrawer()`/`closeDrawer()` menyetel `.dash-shell.inert = true/false` agar fokus keyboard terperangkap aman di drawer.
  - `assets/js/ticket.js`: `setError()` menghubungkan input invalid ke `#err-<field>` lewat `aria-describedby` + pesan email actionable (`"Gunakan format email seperti nama@ibi-k57.ac.id."`).
  - `assets/js/app.js`: pre-mount live region `#ibi-toast` (`role="status" aria-live="polite" aria-atomic="true"`) saat `ibiInitPage()`.
  - `.tabs` diubah jadi segmented pill container dengan `flex-wrap: wrap` (0 overflow tersembunyi di dashboard & basis pengetahuan).
- **Upgrade visual anti-flat, tipografi, mobile & motion:**
  - Tambah sistem elevasi layered shadow (`--shadow-card`, `--shadow-card-hover`, `--shadow-board`, `--shadow-btn-primary`, `--shadow-drawer`), radius konsentris (`14px` kartu → `10px` blok dalam → `6px` kontrol), dan hapus 7 token `:root` mati (`--line-light-2`, `--ok-bg`, `--info`, `--info-bg`, `--warn`, `--warn-bg`, `--danger-bg`, `--shadow-1`).
  - Hero mendapat ambient radial lighting lembut, `.board` glass rounded dengan top highlight, dan `.facts-bar` melayang menjembatani hero ke konten.
  - Landing: 8 kategori layanan jadi kartu putih elevated dengan `.service-row__icon` tile `40px`; 3 tahap alur, daftar artikel, dan FAQ memakai kontainer kartu elevated.
  - Basis pengetahuan: `.kb-card` elevated dengan pill ikon kategori `.kb-card__cat`.
  - Dashboard: kanvas `--dash-canvas` (`#efede6`), 4 kartu `.kpi` terpisah dengan icon tile semantik berwarna, `.stat-chip` & `.service-ctrl-row` borderless bertint `--surface-tinted`, animasi bar chart hanya saat mount awal (`.is-entering`), durasi tutup drawer asimetris (`0.2s` vs `0.3s`), dan native `<dialog id="confirm-dialog">` menggantikan `window.confirm`.
  - Tipografi & mobile: muat `Open Sans` bobot `500` di 4 HTML publik, seragamkan semua `stroke-width` SVG ke `1.5`, `body` `font-size: 1rem` + `-moz-osx-font-smoothing: grayscale`, input mobile `16px` (`<= 760px`), fallback `100dvh`, `overscroll-behavior: contain`, `-webkit-tap-highlight-color: transparent`, tactile press `scale(0.96)`, dan seluruh `:hover` dibungkus `@media (hover: hover)`.

**File:**
- `assets/css/style.css`
- `index.html`, `tiket.html`, `lacak.html`, `pengetahuan.html`, `dashboard.html`
- `assets/js/app.js`, `assets/js/data.js`, `assets/js/home.js`, `assets/js/ticket.js`, `assets/js/kb.js`, `assets/js/report.js`, `assets/js/dashboard.js`
- `memory.md`, `deepseek.md`

**Verifikasi:**
- Skrip audit WCAG & CSS: 18/18 pasangan kontras PASS, `683` blok brace seimbang, `70` token aktif (`0` mati), `0` bare `:hover`, `0` SVG stroke non-1.5, 4/4 halaman publik memuat `Open Sans` 400–800.
- `node --check` 8/8 file JS lolos.
- Browser QA live (`http://127.0.0.1:5173/`, desktop 1440×900 & mobile 360×780, 0 console error, 0 horizontal overflow): seluruh 5 halaman diinspeksi visual + pengujian interaktif `aria-describedby`, `#ibi-toast` pre-mounted, `.dash-shell.inert`, `.chart.is-entering` satu kali, `<dialog id="confirm-dialog">`, dan mobile `360px` input `16px`.

**Keputusan/risiko:**
- Tetap memakai `border: 1px solid transparent` bersama `box-shadow` pada kartu elevated agar batas kartu tetap terlihat di Windows High Contrast / Forced Colors mode.
- Di-commit dan di-push fast-forward ke `ibi/lab-helpdesk` sesuai persetujuan user.

**Sisa:** Siap lanjut ke pengembangan backend/API atau iterasi berikutnya.

---

### #036 — 2026-11-25 — Audit & polish motion menyeluruh (`/better-motion`)

**Prompt (verbatim):**

> /better-motion sekarang coba lu cek motionnya, apakah ada yang kurang atau berlebihan?
> oke gas, kalo menurut lu ada yang kurang langsung tambahin aja ye

**Intent:** Mengaudit seluruh transisi, animasi, dan perilaku reduced-motion menggunakan standar `better-motion`, lalu memangkas animasi yang lamban/berlebihan serta menambahkan transisi yang sebelumnya masih snap/kasar.

**Aksi:**
- **Fix `HIGH` Reduced-Motion:** tambah `ibiPrefersReducedMotion()` & `ibiScrollBehavior()` di `assets/js/app.js` dan mengganti seluruh 6 pemanggilan `{ behavior: "smooth" }` di `ticket.js`, `track.js`, dan `kb.js`; perhalus `@media (prefers-reduced-motion: reduce)` agar travel/blur/keyframe berhenti sambil menjaga opacity cross-fade singkat & press scale `0.96`.
- **Pangkas yang berlebihan:** percepat `[data-reveal]` dari `0.7s`/`0.9s` ke `320ms ease-out` + stagger `80ms` (hapus `will-change` preemptif & `0.9s` hero drag), hapus false-affordance hover lift di kartu statis `.kpi`, percepat bar chart `.is-entering` ke `380ms var(--ease-spring)` (stagger `35ms`), dan hapus deklarasi transisi mati di `.btn svg`, `.article-row`, dan `.site-nav`.
- **Tambah yang kurang:** `@starting-style` + `allow-discrete` enter/exit pada mobile `.nav-links` (`250ms`/`150ms`) & `<dialog id="confirm-dialog">` (`250ms` `scale 0.98→1` / `150ms` `scale 0.99`), icon cross-fade `.icon-swap` (`scale 0.25→1`, `opacity`, `blur 4px→0`, `300ms`) pada `#nav-toggle` dan `#copy-code` (`Salin kode` → `✓ Tersalin`), fade lembut `.faq details[open] .faq__body`, one-shot pop-in `.success__icon`, dan durasi asimetris `.drawer` (`350ms`/`200ms`), `.drawer-backdrop` (`250ms`/`150ms`), serta `.toast` (`200ms`/`150ms`).
- **Composite-only & presisi:** `.skip-link` pakai `translateY`, `.board__quota-fill` & `.quota-meter__fill` pakai `scaleX(var(--progress))`, `.live i::after` pakai `scale` + `opacity` (tanpa repaint `box-shadow`), dan seluruh tombol/chip/tab/icon-btn seragam `scale(0.96)` (`150ms ease-out`) dengan guard `:not(:disabled)`.

**File:**
- `assets/css/style.css`
- `assets/js/app.js`, `assets/js/home.js`, `assets/js/ticket.js`, `assets/js/track.js`, `assets/js/kb.js`
- `tiket.html`
- `memory.md`, `deepseek.md`

**Verifikasi:**
- `node --check` 8/8 JS lolos; CSS seimbang (`731` blok); `71` token aktif (`0` mati); `0` hardcoded `behavior: "smooth"`; `0` `transition: all` / `will-change` / `width`/`top` transition; `0` bare `:hover`; seluruh tombol/chip/tab/icon-btn seragam `0.96`.
- Live browser QA (`http://127.0.0.1:5173/`, `1440×900` & `360×780`, `0` console error): reveal hero & board bersih, progress bar composite `scaleX(0.33)` akurat, FAQ disclosure halus, mobile `#nav-toggle` `.is-swapped` & `#nav-links` smooth, submit tiket + `#copy-code` cross-fade `✓ Tersalin` & revert otomatis, mid-flight drawer reversal bersih, dan `<dialog id="confirm-dialog">` mulus + reset demo sukses.

**Keputusan/risiko:**
- Tetap membiarkan perpindahan konten tab & hover baris tabel instan/minimal (`<= 140ms`) sesuai prinsip frekuensi tinggi `better-motion`.
- Perubahan belum di-commit/push; siap push ke `ibi/lab-helpdesk` begitu user meminta.

**Sisa:** Dilanjutkan pada `#037` (review ulang `/review-animations` + commit & push).

---

### #037 — 2026-11-25 — Review ulang `/review-animations` + penyempurnaan & push GitHub

**Prompt (verbatim):**

> /review-animations sekarang lu review ulang
> boleh, nanti langsung commit dan push aja ya, dan update progress

**Intent:** Menjalankan review kritis kedua menggunakan standar craft Emil Kowalski (`review-animations` / `STANDARDS.md`), membereskan seluruh 12 temuan yang tersisa agar lolos **Approve**, lalu memperbarui dokumentasi progress dan commit/push gabungan `#036–#037` ke `ibi/lab-helpdesk`.

**Aksi:**
- **Kurva kustom & durasi sub-300ms:** perbarui `--ease-out` ke `cubic-bezier(0.23, 1, 0.32, 1)`, tambah `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`, hilangkan seluruh 13 built-in `ease-out` di UI, dan turunkan durasi `.board__quota-fill`, `.quota-meter__fill`, `.success__icon` (`240ms`), serta `[data-reveal]` (`260ms`, stagger `40ms` maks. 4 langkah di `app.js`).
- **Aksi keyboard & dashboard tajam:** hapus transisi `.skip-link` (aksi `Tab` instan), hapus animasi bar tumbuh dashboard (`@keyframes bar-grow` / `bar-grow-x` serta state `chartsAnimated`/`is-entering` di `dashboard.js`), dan hapus keyframe non-interruptible `faq-open`.
- **Fisika, origin & GPU-only:** ubah `.icon-swap` dari `scale(0.25)` + `blur(4px)` ke `scale(0.9)` + `blur(2px)` (`180ms`), `.success__icon` ke `scale(0.92)`, `.nav-links` mobile memakai `transform-origin: top center` + `transform: translateY(-8px)`, `.toast` menghapus `@starting-style` mati dan memakai `translate(-50%, 100%)` (`260ms`/`160ms`), serta menghapus transisi `box-shadow` dan `filter: blur(4px)` pada scroll reveal.
- **Aksesibilitas hover & reduced-motion:** upgrade seluruh 28 blok `@media (hover: hover)` menjadi `@media (hover: hover) and (pointer: fine)` dan tambahkan override `transform: none` untuk hover kartu/tombol di dalam `@media (prefers-reduced-motion: reduce)`.
- Update `memory.md` & `deepseek.md`, lalu commit & push fast-forward ke `ibi lab-helpdesk`.

**File:**
- `assets/css/style.css`, `assets/js/app.js`, `assets/js/dashboard.js` (beserta perubahan `#036` di `home.js`, `ticket.js`, `track.js`, `kb.js`, `tiket.html`)
- `memory.md`, `deepseek.md`

**Verifikasi:**
- Audit otomatis `STANDARDS.md`: `node --check` 8/8 JS OK; `712` blok CSS seimbang; `71` token aktif (`0` mati); `0` built-in easing; `0` hover MQ tanpa `pointer: fine`; `0` transisi `box-shadow` / `transition: all` / `will-change`; `0` hardcoded JS smooth scroll; seluruh UI non-drawer/pulse `< 300ms`.
- Live browser QA (`http://127.0.0.1:5173/`, `1440×900` & `360×780`, `0` console error): hero/board/8 kartu layanan reveal bersih, mobile `#nav-toggle` & `#nav-links` mulus, dashboard charts instan, drawer + `inert` bersih, `<dialog id="confirm-dialog">` & `#ibi-toast` terverifikasi visual.
- `git push ibi lab-helpdesk` fast-forward bersih; `HEAD` == `ibi/lab-helpdesk`; `git status` bersih.

**Keputusan/risiko:**
- Satu-satunya `scaleX(0)` yang dipertahankan adalah garis bawah 2px `.nav-links a::after` (`transform-origin: left`), yang memang wipe 1D dan bukan popup 2D.

**Sisa:** Siap lanjut ke pengembangan backend/API atau iterasi fitur berikutnya.

---

### #038 — 2026-11-25 — Sederhanakan facts-bar beranda menjadi 2 kolom + push GitHub

**Prompt (verbatim):**

> yang ini terlalu rame, sisain kuota tiket sama cakupan area aja, seperti biasa kalau udah selesai di update progress dan push

**Intent:** Menyederhanakan strip `.facts-bar` di beranda (`index.html`) agar tidak terlalu ramai dengan menyisakan hanya 2 informasi kunci (`Kuota tiket hari ini` dan `Cakupan area`), menyesuaikan grid responsif di CSS, memperbarui progress, dan push ke GitHub.

**Aksi:**
- `index.html`: menghapus item `Jam layanan` dan `Laporan & pelacakan` dari `.facts-bar`, menyisakan `Kuota tiket hari ini` (`#fact-quota`) dan `Cakupan area`.
- `assets/css/style.css`: mengubah `.facts-bar` menjadi `grid-template-columns: repeat(2, minmax(0, 1fr))`, menghapus aturan sisa 4-kolom di `@media (max-width: 820px)`, dan menyusun stack 1 kolom rapi dengan pemisah atas pada `@media (max-width: 560px)`.
- Update `memory.md` & `deepseek.md`, lalu commit & push fast-forward ke `ibi lab-helpdesk`.

**File:**
- `index.html`, `assets/css/style.css`
- `memory.md`, `deepseek.md`

**Verifikasi:**
- CSS braces seimbang; live browser QA desktop (`1440×900`) & mobile (`360×780`) dengan `0` console error dan `0` horizontal overflow.
- `git push ibi lab-helpdesk` fast-forward bersih; `HEAD == ibi/lab-helpdesk`; `git status` bersih.

**Keputusan/risiko:**
- Jam layanan tetap tercantum di footer & panel bantuan `tiket.html`, sedangkan ekspor Excel/Word tetap dijelaskan di tahap 03 alur penanganan & halaman lacak/dashboard, jadi tidak ada informasi penting yang hilang.

**Sisa:** Siap lanjut ke pengembangan backend/API atau iterasi berikutnya.

---

### #039 — 2026-11-25 — Tambah icon tile left-align pada facts-bar beranda (`better-ui`) + push GitHub

**Prompt (verbatim):**

> menurut lu tulisannya mending center apa ke left align gitu?
> /better-ui menurut lu mending mana?
> oke boleh

**Intent:** Menyelaraskan tampilan 2 kolom `.facts-bar` di beranda (`index.html`) dengan bahasa visual `better-ui` di seluruh halaman memakai tata letak rata kiri (`left-align`) + *soft tinted icon tile* `40×40px` seperti `.service-row__icon`, lalu verifikasi browser, update progress, dan push ke GitHub.

**Aksi:**
- `index.html`: menambahkan slot `<span class="fact__icon" data-icon="ticket|mapPin" data-size="18" aria-hidden="true"></span>` (dihidrasi otomatis lewat `ibiHydrateIcons()` di `app.js` dengan `stroke-width="1.5"` & `currentColor`) serta wrapper `.fact__body`.
- `assets/css/style.css`: mengubah `.fact` menjadi flex horizontal (`align-items: center; gap: 14px`), menambahkan `.fact__icon` (`40×40px`, `--r-inner` `10px`, `--surface-tinted`, border halus `rgba(54, 69, 79, 0.08)`), dan merapikan gap mobile (`12px`).
- Update `memory.md` & `deepseek.md`, lalu commit & push fast-forward ke `ibi lab-helpdesk`.

**File:**
- `index.html`, `assets/css/style.css`
- `memory.md`, `deepseek.md`

**Verifikasi:**
- CSS braces seimbang (`711` blok); live browser QA desktop (`1440×900`) & mobile (`360×780`) memverifikasi hidrasi SVG `18×18` dalam tile `40×40`, `0` console error, `0` overflow.
- `git push ibi lab-helpdesk` fast-forward bersih; `HEAD == ibi/lab-helpdesk`; `git status` bersih.

**Keputusan/risiko:**
- Memakai `[data-icon]` daripada SVG inline baru agar ikon tetap dari satu sumber (`IBI_ICONS` di `app.js`) dan konsisten stroke `1.5`.

**Sisa:** Siap lanjut ke pengembangan backend/API atau iterasi berikutnya.

---

### #040 — 2026-11-25 — Push 3 gambar preview opsi redesign hero anti-AI ke GitHub

**Prompt (verbatim):**

> menurut gua ini terlalu ai gitu deh, lu ada referensi desain atau gimana ga? terlalu kayak ai soalnya. kalau ada referensi desain lu kasih tau gua dulu ya gimana preview nya
> hmm sekarang gua mau lu push gambar ketiga opsi itu ke github, biar gua bisa diskusiin sama team gua dulu

**Intent:** Memberikan 3 referensi arah desain hero non-AI yang sesuai karakter portal kampus nyata (Opsi A Portal Support Cerah, Opsi B Layanan Publik Editorial, Opsi C Service Desk Kampus), merender ketiganya jadi PNG resolusi tinggi memakai logo resmi IBI Kosgoro 1957, lalu push ke GitHub agar mudah didiskusikan bersama tim.

**Aksi:**
- Merender 3 mockup desktop (`1280×760`) dengan logo resmi `assets/img/logo-ibi.png` & Google Fonts `Inter`/`Open Sans` dan menyimpannya di `docs/design-preview/`:
  - `opsi-a-portal-support-cerah.png` (MIT IS&T / Stripe Support)
  - `opsi-b-layanan-publik-editorial.png` (GOV.UK / Oxford IT)
  - `opsi-c-service-desk-kampus.png` (Jira Service Desk / Portal Akademik)
- Membuat `docs/design-preview/README.md` yang menyematkan ketiga gambar beserta ringkasan karakter & kelebihannya agar tim bisa langsung membandingkan di satu halaman GitHub.
- Menghapus file render sementara `_tmp_render_previews.html`, memperbarui `memory.md` & `deepseek.md`, dan push fast-forward ke `ibi lab-helpdesk`.

**File:**
- `docs/design-preview/README.md`
- `docs/design-preview/opsi-a-portal-support-cerah.png`
- `docs/design-preview/opsi-b-layanan-publik-editorial.png`
- `docs/design-preview/opsi-c-service-desk-kampus.png`
- `memory.md`, `deepseek.md`

**Verifikasi:**
- Ketiga PNG diinspeksi visual satu per satu (`1280×760`, logo IBI tampil tajam, tipografi bersih, `0` console error).
- `git push ibi lab-helpdesk` fast-forward bersih; `HEAD == ibi/lab-helpdesk`; `git status` bersih.

**Keputusan/risiko:**
- Kode halaman produksi (`index.html`, `style.css`) sengaja tidak diubah agar tim dapat memilih opsi yang disepakati terlebih dahulu.

**Sisa:** Menunggu keputusan tim mengenai opsi desain hero (A, B, C, atau kombinasi) sebelum diterapkan ke `index.html`.

---

### #041 — 2026-11-26 — Audit menyeluruh & push preview redesign lengkap 5 halaman (Opsi A, B, C) ke GitHub

**Prompt (verbatim):**

> (Sesi audit penuh Frontend, Security/Backend-readiness non-DB, dan Anti-AI UI/Design → permintaan preview redesign lengkap 5 halaman Opsi A, B, dan C → push ketiga preview lengkap ke GitHub `docs/design-preview/` untuk bahan diskusi tim sebelum implementasi kode utama)

**Intent:** Menyediakan paket preview redesign anti-AI dan anti-monoton yang utuh untuk seluruh 5 halaman (6 tampilan: Beranda, Buat Tiket, Lacak Tiket, Basis Pengetahuan, Login Staf, dan Dashboard Staf) pada ketiga arah desain (**Opsi A**, **Opsi B**, **Opsi C**) dalam bentuk 3 file HTML interaktif 100% offline dan 18 gambar PNG penuh, lalu mendorongnya ke branch `ibi/lab-helpdesk` tanpa mengubah kode produksi.

**Aksi:**
- Mengekspor 3 preview HTML interaktif 100% offline (tanpa CDN eksternal, tanpa host CSS vars tak terdefinisi, mendukung `?tab=home|ticket|track|kb|auth|dashboard` & `&shot=1`) ke `docs/design-preview/interactive/`:
  - `opsi-a.html` — Portal Support Cerah (MIT IS&T / Stripe Support)
  - `opsi-b.html` — Layanan Publik Editorial (GOV.UK / Oxford IT)
  - `opsi-c.html` — Service Desk Kampus (Jira Service Desk / Portal Akademik)
- Merender 18 PNG full-page (`1280px` width) untuk seluruh 6 tampilan × 3 opsi di `docs/design-preview/full-pages/opsi-{a,b,c}/01-beranda.png` hingga `06-dashboard-staf.png`.
- Memperbarui `docs/design-preview/README.md` dengan tabel perbandingan eksekutif Opsi A vs B vs C lintas 5 halaman, panduan membuka HTML interaktif lokal, seluruh 18 PNG tertanam, serta arsip 3 mockup hero `#040` dalam blok `<details>`.
- Memperbarui `memory.md` & `deepseek.md`, lalu commit & push fast-forward ke `ibi lab-helpdesk`.

**File:**
- `docs/design-preview/README.md`
- `docs/design-preview/interactive/opsi-a.html`, `opsi-b.html`, `opsi-c.html`
- `docs/design-preview/full-pages/opsi-a/01-beranda.png` .. `06-dashboard-staf.png` (6 file)
- `docs/design-preview/full-pages/opsi-b/01-beranda.png` .. `06-dashboard-staf.png` (6 file)
- `docs/design-preview/full-pages/opsi-c/01-beranda.png` .. `06-dashboard-staf.png` (6 file)
- `memory.md`, `deepseek.md`

**Verifikasi:**
- Verifikasi independen lolos seluruh 4 gerbang: scope bersih (0 perubahan di `*.html` root maupun `assets/*`), `node --check` & VM `?tab=dashboard&shot=1` lolos pada ke-3 HTML offline (0 URL eksternal, 0 undefined CSS vars, 0 CRLF), seluruh 18/18 PNG valid (`1280px` lebar, 26.8–210.4 KB, spot-check visual tajam & berbeda struktur antar A/B/C), dan 27/27 tautan relatif di `docs/design-preview/README.md` valid.
- `git push ibi lab-helpdesk` fast-forward bersih; `HEAD == ibi/lab-helpdesk`; `git status` bersih.

**Keputusan/risiko:**
- Kode aplikasi produksi (`index.html`, `tiket.html`, `lacak.html`, `pengetahuan.html`, `dashboard.html`, `assets/*`) sengaja belum diubah sampai tim memilih opsi desain final (A, B, C, atau kombinasi).

**Sisa:** Menunggu keputusan tim memilih Opsi A, B, atau C sebelum implementasi Track 1 (perbaikan frontend & hygiene) dan Track 2 (redesign penuh 5 halaman).

---

## Template entri baru

```md
### #00N — YYYY-MM-DD — <judul singkat>

**Prompt (verbatim):**

> <tempel prompt user persis>

**Intent:** <tujuan>

**Aksi:**
- ...

**File:**
- ...

**Verifikasi:**
- ...

**Keputusan/risiko:**
- ...

**Sisa:** ...
```

---

## Backlog (belum dikerjakan, dari `memory.md`)

- Backend/database + auth nyata.
- Lampiran file pada tiket.
- Notifikasi email/WhatsApp & SLA reminder.
- Test otomatis (validasi form, status flow, CSV).