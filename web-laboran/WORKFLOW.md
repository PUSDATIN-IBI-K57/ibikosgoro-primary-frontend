# Workflow — SIM Helpdesk Pusdatin IBI Kosgoro 1957

Dokumen ini menjelaskan **alur kerja sistem apa adanya** (kondisi 2026-11-25), bukan rencana. Semua langkah di bawah berjalan langsung di prototipe front-end statis ini tanpa server.

- **Pelapor:** tamu (mahasiswa, dosen, staf, unit kerja/biro, lainnya), tanpa akun. Membuat tiket dan memantau lewat kode tiket, email, atau NIM/NIP.
- **Petugas Pusdatin:** login demo `aslab` atau `pusdatin` / PIN `1957` (`sessionStorage.ibi_staff_session`).
- **Penyimpanan:** `localStorage` peramban (`ibi_helpdesk_v2`, `ibi_helpdesk_mine_v2`).
- **Belum ada:** backend, API, database, notifikasi email/WA (lihat `README.md` bagian *Backend, API & Database — BELUM ADA*).

---

## 1. Alur pelapor & kuota harian (maks. 15 tiket/hari)

```mermaid
flowchart TD
  A[Buka index.html / tiket.html] --> B{Kuota hari ini < 15?}
  B -- tidak 15/15 --> X[Status otomatis: Full tiket<br/>Formulir dikunci sampai besok]
  B -- ya --> C[tiket.html: isi formulir]
  C --> D{Validasi 9 field wajib}
  D -- gagal --> C
  D -- lolos --> E[Tiket dibuat: status Tiket masuk<br/>kode IBI-YYMMDD-####]
  E --> F[Panel sukses: salin kode / unduh Excel & Word]
  F --> G[lacak.html: cari kode / email / NIM-NIP]
  G --> H[Detail tiket + timeline + unduh laporan Excel/Word]
  H --> I{Status != Close ticket?}
  I -- ya --> J[Kirim balasan]
  I -- tidak --> K[Buka kembali tiket]
  K --> L[Komentar + status Diproses / Belum ada petugas]
```

Aturan validasi formulir (`assets/js/ticket.js`):

| Field | Tipe | Aturan |
|---|---|---|
| Nama | teks | wajib, minimal 3 karakter |
| NIM / NIP | teks | wajib, minimal 4 karakter |
| Peran | dropdown | wajib (Mahasiswa / Dosen / Staf / Unit Kerja / Biro / Lainnya) |
| Email | email | wajib, format `x@y.zz` |
| WhatsApp | tel | opsional; 8–15 digit jika diisi |
| Judul | teks | wajib, minimal 8 karakter |
| Kategori | radio chip | wajib satu dari 8 kategori |
| Lokasi / Ruangan | **input teks bebas** | wajib, minimal 3 karakter |
| Nama perangkat | teks | opsional, tersimpan terpisah di `ticket.device` |
| Prioritas | radio chip | `Rendah` / `Sedang` (default) / `Tinggi` (**tanpa label waktu**) |
| Deskripsi | textarea | wajib, minimal 20 karakter (maks. 1200) |

Penegakan kuota (`ibiQuotaStatus()` & `ibiCreateTicket()` di `assets/js/app.js`):
- `IBI_DAILY_QUOTA = 15`, dihitung dari jumlah tiket dengan `createdAt` pada tanggal lokal hari ini.
- Ketika mencapai `15/15`, banner **Full tiket** muncul otomatis (termasuk catatan khusus di panel sukses saat tiket ke-15 dikirim), seluruh fieldset & tombol submit pada `tiket.html` dinonaktifkan, dan `ibiCreateTicket()` menolak pembuatan tiket baru dengan `{ ok: false, reason: "FULL_QUOTA" }`.
- Pencarian di `lacak.html` mendukung kode tiket, email, serta NIM/NIP (termasuk format alfanumerik/tanda hubung) dan otomatis membersihkan detail tiket lama saat hasil pencarian baru berbeda.

---

## 2. Alur petugas Pusdatin (dashboard)

```mermaid
flowchart LR
  A[Login aslab/pusdatin + 1957] --> B[4 KPI + Statistik Masuk & Selesai 7 hari]
  B --> C[Antrean: cari & filter status/kategori/lokasi]
  C --> D[Buka drawer tiket]
  D --> E[Assign petugas → otomatis Diproses]
  D --> F[Balas pelapor → otomatis Diproses]
  D --> G[Ubah status manual → Close ticket]
  D --> H[Unduh laporan 1 tiket: Excel .xlsx / Word .docx]
  C --> I[Ekspor CSV semua tiket]
```

Detail aksi di antrean, status layanan & drawer (`assets/js/dashboard.js`):

- **Status layanan kampus (live ke beranda):** petugas dapat mengubah status 4 area layanan (*Jaringan & Wi-Fi Kampus*, *SIAKAD, LMS & SSO*, *Laboratorium Komputer*, *Ruang Kelas & Unit Kerja*) melalui dropdown preset (`Aktif` hijau · `Padat / Terbatas` kuning · `Gangguan / Maintenance` merah) dan/atau mengisi teks status kustom sendiri (maks. 36 karakter), dengan tombol `Default` per baris dan `Reset semua ke Aktif`. Perubahan tersimpan di `IBI.state.areas` (`ibi_helpdesk_v2`) dan otomatis tampil real-time di papan beranda `index.html`.
- **Pencarian & filter antrean:** mencari berdasarkan kode, judul, nama pelapor, NIM/NIP, email, nama petugas, lokasi, maupun nama perangkat; dilengkapi filter kategori, filter lokasi dinamis, tab status (tab `Full tiket` saat kuota `15/15` langsung menampilkan banner & 15 tiket hari ini), info jumlah tampil, tombol **Reset filter**, dan tombol **Reset data demo** di sidebar.
- **Laporan 1 tiket:** tombol **Laporan Excel (`.xlsx`)** (2 sheet: *Laporan Tiket* + *Riwayat Penanganan*, 0 warning `openpyxl`) dan **Laporan Word (`.docx`)** (format berita acara resmi + 4 tabel + blok tanda tangan, 0 warning `python-docx`) yang dihasilkan langsung oleh `assets/js/report.js`.
- **Assign petugas:** pilih salah satu dari 4 staf Pusdatin → timeline `assigned`. Jika status sebelumnya `Tiket masuk` atau `Belum ada petugas`, status otomatis berubah ke `Diproses`. Jika penugasan dikosongkan dari `Diproses`, status otomatis berubah ke `Belum ada petugas`.
- **Balas pelapor:** minimal 3 karakter → timeline `comment` (`role: "staff"`). Jika status masih `Tiket masuk` atau `Belum ada petugas`, otomatis berubah ke `Diproses`.
- **Ubah status manual:** tombol untuk status manual selain status saat ini (`Tiket masuk`, `Belum ada petugas`, `Diproses`, `Close ticket`). Mengubah status manual ke `Belum ada petugas` otomatis melepas `assignee` bila sebelumnya terisi. Status `Full tiket` tidak diubah manual karena diatur otomatis oleh sistem kuota harian.
- **Ekspor CSV:** semua tiket, pemisah `;`, BOM UTF-8, sel yang dimulai `= + - @` diberi apostrof (anti formula injection).

---

## 3. Status & transisi

```mermaid
stateDiagram-v2
  [*] --> masuk: pelapor mengirim tiket (kuota < 15)
  masuk --> diproses: petugas di-assign atau membalas
  masuk --> belum_ditugaskan: petugas ubah status manual
  belum_ditugaskan --> diproses: petugas di-assign atau membalas
  diproses --> belum_ditugaskan: penugasan dikosongkan / manual
  masuk --> closed: petugas menandai Close ticket
  belum_ditugaskan --> closed: petugas menandai Close ticket
  diproses --> closed: petugas menandai Close ticket
  closed --> diproses: pelapor buka kembali (ada petugas) / manual
  closed --> belum_ditugaskan: pelapor buka kembali (tanpa petugas) / manual
```

| Dari | Ke | Pemicu |
|---|---|---|
| — | `masuk` (`Tiket masuk`) | `ibiCreateTicket()` saat valid & kuota hari ini < 15 |
| kuota = 15/15 | `full` (`Full tiket`) | otomatis pada indikator portal, formulir (terkunci), dan dashboard |
| `masuk` / `belum_ditugaskan` | `diproses` (`Diproses`) | petugas di-assign (`ibiAssignTicket`) atau mengirim balasan (`ibiAddComment`) |
| `diproses` | `belum_ditugaskan` (`Belum ada petugas`) | penugasan dikosongkan atau diubah manual |
| status aktif | `closed` (`Close ticket`) | petugas menekan **Close ticket** (`solvedAt` diisi) |
| `closed` | `diproses` / `belum_ditugaskan` | pelapor menekan **Buka kembali tiket** (`solvedAt` di-reset `null`) |

---

## 4. Statistik & KPI dashboard

Statistik **Tiket Masuk** dan **Tiket Selesai** dipisah dalam dua panel grafik & ringkasan tersendiri:

| Bagian | Rumus |
|---|---|
| KPI Tiket masuk hari ini | jumlah tiket dengan `createdAt` hari ini dibanding kuota `15` (`X / 15`) |
| KPI Menunggu petugas | jumlah tiket berstatus `masuk` + `belum_ditugaskan` |
| KPI Sedang diproses | jumlah tiket berstatus `diproses` (+ hitungan prioritas tinggi aktif) |
| KPI Close ticket | jumlah tiket berstatus `closed` + persentase dari total tiket + selesai hari ini |
| **Statistik tiket masuk** | bar chart 7 hari terakhir (kuning) berdasarkan `createdAt` + ringkasan Hari ini, 7 hari, Total masuk |
| **Statistik tiket selesai** | bar chart 7 hari terakhir (hijau) berdasarkan `solvedAt` (status `closed`) + ringkasan Selesai hari ini, 7 hari, Total Close ticket (%) |
| Kategori terbanyak | distribusi dari **semua tiket** (total beserta rincian aktif & selesai per kategori) |
| Ringkasan status & prioritas | hitungan tiket per status (termasuk status otomatis `Full tiket`) dan per prioritas |

---

## 5. Alur data

```mermaid
flowchart LR
  A[ibiLoadState] --> B{localStorage valid?}
  B -- tidak --> C[Seed 15 tiket kampus]
  B -- ya --> D[normalisasi & muat state]
  C --> D
  D --> E[Render halaman + hitung kuota]
  E --> F[Aksi pengguna]
  F --> G[ibiCreateTicket / ibiAssignTicket / ibiSetStatus / ibiAddComment]
  G --> H[localStorage.setItem ibi_helpdesk_v2]
  G --> I[event ibi:changed]
  I --> E
  H --> J[event storage — sinkron antar-tab]
```

---

## 6. Workflow target (belum berjalan)

Sesuai keputusan arsitektur: database milik **masing-masing website** — SIM Helpdesk Pusdatin punya DB sendiri, terpisah dari website kampus dan web perpus. Rencana alurnya:

1. Pelapor/petugas memanggil API helpdesk (bukan `localStorage`), termasuk validasi kuota 15 tiket/hari di sisi server.
2. Tiket tersimpan di DB helpdesk; semua peramban melihat data & kuota harian yang sama.
3. Auth petugas divalidasi server; API key per-konsumen + CORS allowlist.
4. Website lain memanggil API helpdesk bila membutuhkan data tiket (bukan query langsung ke DB).
5. Data lokal `localStorage` dibuang setelah cutover.
