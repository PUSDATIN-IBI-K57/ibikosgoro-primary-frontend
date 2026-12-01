# SIM Helpdesk Pusdatin — IBI Kosgoro 1957

Prototipe front-end **SIM Helpdesk Pusdatin** (Pusat Data dan Informasi) **Institut Bisnis dan Informatika (IBI) Kosgoro 1957**. Layanan pelaporan kendala IT satu pintu di lingkungan **IBI Kosgoro 1957** — laboratorium komputer, ruang kelas, perpustakaan, biro, prodi, ruang dosen, dan unit kerja.

- **Stack:** HTML + CSS + JavaScript murni. Tanpa framework, tanpa build step, tanpa backend.
- **Data:** `localStorage` peramban. Tidak ada server database.
- **Alur kerja sistem:** lihat [`WORKFLOW.md`](WORKFLOW.md) (alur pelapor, petugas Pusdatin, transisi status, kuota harian, statistik, laporan Excel/Word).
- **Bahasa UI:** Indonesia.

---

## Menjalankan

Butuh Python 3 (tanpa instalasi dependensi lain).

```bash
cd "d:\project\main-lab-helpdesk"
python -m http.server 5173 --bind 127.0.0.1
```

Buka <http://127.0.0.1:5173/>.

Panduan lengkap (ganti port, reset data, menghentikan server): [`CARA-JALANIN-SERVER.txt`](CARA-JALANIN-SERVER.txt).

> Jangan buka lewat double-click `index.html` — query string dan `localStorage` perlu origin `http://`.

---

## Halaman & Fitur Utama

| Halaman | Isi |
|---|---|
| `index.html` | Landing SIM Helpdesk Pusdatin: hero, papan status layanan & kuota harian live (maks. 15 tiket/hari + 4 area layanan dinamis dari dashboard), 8 kategori kendala, alur 3 tahap, panduan pilihan, 6 FAQ |
| `tiket.html` | Formulir tiket umum 1 kampus: input teks bebas **Lokasi / Ruangan**, **Nama perangkat**, **Prioritas** (`Rendah`, `Sedang`, `Tinggi` tanpa label waktu), pemblokiran otomatis **`Full tiket`** saat kuota 15/15 penuh, panel sukses + unduh Excel/Word |
| `lacak.html` | Cari tiket lewat kode, email, atau NIM/NIP (termasuk format alfanumerik), detail, timeline, balasan, reopen, serta unduh laporan 1 tiket dalam format **Excel (`.xlsx`)** dan **Word (`.docx`)** |
| `pengetahuan.html` | Basis pengetahuan kampus: 8 artikel lintas layanan, pencarian, filter 8 kategori, navigasi tombol Back browser |
| `dashboard.html` | Login Pusdatin: 4 KPI, **statistik terpisah Tiket Masuk & Tiket Selesai (7 hari)**, panel **Status layanan kampus** (dropdown preset `Aktif` / `Padat / Terbatas` / `Gangguan / Maintenance` + input teks status kustom live ke beranda), distribusi kategori semua tiket, ringkasan status & prioritas, antrean + pencarian (termasuk email/petugas) + filter lokasi dinamis + tab `Full tiket` + `Reset filter` + `Reset data demo`, drawer (assign, ubah status, balas, unduh laporan `.xlsx`/`.docx`), ekspor CSV semua tiket |

**Login dashboard demo:** `pusdatin` atau `aslab` / PIN `1957` (sisi klien, `sessionStorage`).

---

## Status Tiket & Kuota Harian

- **Kuota harian:** maksimal **15 tiket per hari** (`IBI_DAILY_QUOTA = 15`).
- **Status tiket:**
  - `Tiket masuk` — status awal otomatis saat pelapor mengirim tiket.
  - `Belum ada petugas` — tiket belum memiliki penanggung jawab (manual atau otomatis saat penugasan dilepas).
  - `Diproses` — sedang ditangani (otomatis saat petugas ditugaskan atau membalas tiket).
  - `Full tiket` — aktif otomatis oleh sistem saat jumlah tiket hari itu mencapai 15/15 (formulir pengiriman tiket baru terkunci hingga besok).
  - `Close ticket` — tiket selesai dan ditutup (`solvedAt` tercatat untuk statistik selesai).

---

## Data Demo

Semua data di-seed otomatis saat pertama kali dibuka:

- **15 tiket** contoh lintas ruangan/unit kampus (5 tiket masuk hari ini sehingga kuota awal `5 / 15`), kode berformat `IBI-YYMMDD-####`
- **8 artikel** basis pengetahuan, **8 kategori** kendala, **6 FAQ**, **4 petugas Pusdatin**

Reset: DevTools → Console → `localStorage.clear()` → reload.

Key penyimpanan:

| Key | Isi |
|---|---|
| `ibi_helpdesk_v2` | `{ tickets, seq, seededAt }` |
| `ibi_helpdesk_mine_v2` | Kode tiket yang dibuat dari peramban ini (maks. 30) |
| `ibi_staff_session` | Sesi dashboard (`sessionStorage`) |

---

## Struktur

```
index.html  tiket.html  lacak.html  pengetahuan.html  dashboard.html
assets/
  css/style.css        design system (editorial v2 + dashboard UI v3)
  js/data.js           kuota, kategori, area kampus, status, prioritas, staf, KB, FAQ, seed
  js/app.js            store, kuota harian, helper, ikon, shell nav/footer, toast, motion
  js/report.js         generator laporan per 1 tiket: Excel (.xlsx) & Word (.docx) murni JS
  js/home.js  ticket.js  track.js  kb.js  dashboard.js
  img/logo-ibi.png
CARA-JALANIN-SERVER.txt   panduan server lokal
WORKFLOW.md               alur kerja sistem (diagram + aturan transisi + kuota + laporan)
memory.md                 status proyek & keputusan desain
deepseek.md               log prompt & progress
pergantian.docx           daftar perubahan SIM Helpdesk Pusdatin
```

Navbar dan footer di-inject `app.js` ke `#site-header`/`#site-footer`; dashboard punya sidebar sendiri.

---

## Backend, API & Database — BELUM ADA

Project ini **front-end statis saja**. Belum ada backend, API, database, maupun autentikasi server, jadi **website lain tidak bisa memanggil data tiket**.

> **Keputusan (2026-11-16, #030 — mengganti catatan #022):** database dimiliki **masing-masing website**, bukan satu database terpusat di `main`. Website kampus punya DB-nya sendiri, web perpus punya DB sendiri, helpdesk ini pun nanti punya DB sendiri. Repo `PUSDATIN-IBI-K57/main` hanya wadah branch, **bukan** pusat data. Konsekuensinya: backend/DB helpdesk dibuat di repo ini saat sudah dimulai, dan komunikasi ke website lain dilakukan lewat API masing-masing (bukan membaca tabel orang lain langsung).

| Lapisan | Status |
|---|---|
| Backend / server aplikasi | tidak ada — hanya `python -m http.server` (file statis) |
| API JSON/REST | tidak ada — nol pemanggilan `fetch`/`XHR`/`/api/` di seluruh kode |
| Database | tidak ada — satu-satunya penyimpanan `localStorage` peramban |
| Auth | demo sisi klien (`sessionStorage.ibi_staff_session`) |
| CORS / API key | tidak ada |

Checklist saat backend & DB mulai dibuat:

- [ ] API + database helpdesk disiapkan **di repo/branch ini** (DB sendiri, terpisah dari DB website kampus & web perpus)
- [ ] kontrak endpoint tiket disepakati untuk konsumen lain (`GET /tickets`, `GET /tickets/:code`, `POST /tickets`, `PATCH /tickets/:id/status`, `POST /tickets/:id/comments`)
- [ ] auth per-konsumen (API key / OAuth) + CORS allowlist per domain
- [ ] penegakan batas kuota 15 tiket/hari di sisi server (atomic check)
- [ ] dashboard & formulir diganti dari `localStorage` ke API tersebut
- [ ] data lama (`localStorage`) dibuang setelah cutover, tidak dimigrasi otomatis

---

## Batasan

- Auth dashboard hanya demo sisi klien — bisa dilewati dari DevTools.
- Data & kuota harian berjalan per-peramban: belum ada sinkronisasi antar-perangkat, lampiran file, notifikasi email/WA, atau audit log server.
- Tiket seed adalah data fiktif, bukan data nyata.
- Satu level login; peran pelapor hanya metadata, bukan hak akses (multi-role belum ada).

---

## Repo

Repo wadah multi-proyek kampus: `PUSDATIN-IBI-K57/main`, **satu branch per proyek**:

| Branch | Proyek |
|---|---|
| `lab-helpdesk` | Project ini (SIM Helpdesk Pusdatin) |
