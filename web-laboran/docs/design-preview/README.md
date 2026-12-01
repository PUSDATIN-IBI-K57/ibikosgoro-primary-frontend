# Preview Referensi Redesign 5 Halaman — SIM Helpdesk Pusdatin IBI-K57

Kumpulan **3 arah desain lengkap (5 halaman / 6 tampilan per opsi)** untuk mengganti tampilan saat ini agar bebas dari pola *AI-slop* (hero gelap obsidian + *radial glow* + grid 96px + *dark glass* + `• LIVE` berdenyut) serta mematahkan monotoni kartu putih bershadow di seluruh halaman.

Seluruh opsi tetap mempertahankan identitas resmi **IBI Kosgoro 1957** — Charcoal `#36454F`, Soft Yellow `#FBB741`, dan nuansa kertas/alabaster hangat — tanpa warna Tailwind slate dingin (`#f8fafc`/`#e2e8f0`) dan dengan kontras teks/UI sesuai WCAG AA serta ukuran teks minimum `12px`.

> **Catatan:** Seluruh file di folder ini adalah bahan diskusi tim. Kode produksi di root repo (`index.html`, `tiket.html`, `lacak.html`, `pengetahuan.html`, `dashboard.html`, `assets/`) **belum diubah** sampai tim memilih arah desain final.

---

## Perbandingan Ringkas: Opsi A vs Opsi B vs Opsi C

| Aspek / Halaman | **Opsi A — Portal Support Cerah** *(MIT IS&T · Stripe Support)* | **Opsi B — Layanan Publik Editorial** *(GOV.UK · Oxford IT)* | **Opsi C — Service Desk Kampus** *(Jira Service Desk · Portal Akademik)* |
|---|---|---|---|
| **Karakter Utama** | 100% terang, lapang, *search-first*, tenang | Institusional, editorial, berwibawa khas universitas | Aplikasi IT *Service Desk* padat, *catalog-first*, langsung kerja |
| **Navbar & Footer** | Navbar putih + garis atas `#FBB741` 3px · Footer terang `#FAF9F6` | Masthead Charcoal `#36454F` + garis bawah `#FBB741` 3px · Footer gelap `#26333B` | Header Charcoal `#36454F` + *utility bar* kuota `#2B3840` · Footer `#26333B` |
| **Beranda (`index.html`)** | Hero pencarian panduan/kode tiket + 1 bar status 4 area menyatu, matriks kategori 4×2, *stepper* `1—2—3`, CTA inset Charcoal | Hero 2 kolom: direktori 3 pintu aksi + lacak cepat di kiri, buku status putih solid di kanan, direktori kategori 2 kolom datar | Langsung masuk matriks 8 kategori di atas lipatan layar + papan 4 area & kuota di kanan, alur tabel horizontal 3 kolom |
| **Buat Tiket (`tiket.html`)** | Formulir terpusat *single-focus* (`820px`) + strip referensi horizontal 3 kolom di bawah | Formulir putih solid 1px + *rail* panduan datar bergaris tipis di kanan | Pengalih cepat 8 kategori di atas formulir + panel ringkas 2 kolom padat |
| **Lacak Tiket (`lacak.html`)** | Pencarian proporsional + **Stepper 3 Tahap** horizontal di atas dossier + rail alabaster `#FAF9F6` | Pencarian proporsional + dossier putih solid + 1 rail metadata putih bergaris tipis | Pencarian padat + bilah ringkasan 4 kolom di atas dossier + rail riwayat |
| **Basis Pengetahuan (`pengetahuan.html`)** | HelpCenter terang dengan pita cari + pil filter horizontal + layout dokumentasi 2 kolom | Indeks daftar datar bergaris tipis di kiri + lembar baca putih bersih di kanan | *Runbook* 2 kolom dengan filter instan dan panduan ringkas siap eksekusi |
| **Login Staf (`dashboard.html`)** | Kartu putih terang minimalis bermahkota garis `#FBB741` 3px di atas `#FAF9F6` | Kartu SSO kampus bermahkota kop Charcoal `#36454F` + `#FBB741` di atas `#F8F5EE` | Kartu *split* 2 kolom (panel info Charcoal kiri + form masuk putih kanan) |
| **Dashboard Staf (`dashboard.html`)** | **Sidebar terang `#FAF9F6`** + pil aktif Charcoal · 4 metrik datar + antrean `#queue` langsung di atas lipatan + *drawer* 1 lembar | **Sidebar Charcoal `#36454F`** + kanvas hangat `#F3EFE6` · 4 metrik datar + antrean `#queue` di atas lipatan + *drawer* 1 lembar | **Konsol operator `#26333B`** + garis prioritas kiri di tiap baris antrean + `#queue` di atas lipatan + *drawer* 1 lembar |

---

## Preview Interaktif Offline (Bisa Diklik Langsung di Browser)

Tiga file berikut **100% mandiri (*offline-ready*)** tanpa CDN eksternal. Setelah *clone* atau unduh repo, buka langsung lewat browser (Chrome, Edge, Safari, Firefox):

- **Opsi A (Portal Support Cerah):** [`interactive/opsi-a.html`](interactive/opsi-a.html)
- **Opsi B (Layanan Publik Editorial):** [`interactive/opsi-b.html`](interactive/opsi-b.html)
- **Opsi C (Service Desk Kampus):** [`interactive/opsi-c.html`](interactive/opsi-c.html)

**Tips penggunaan lokal:**
- Klik 6 tab di bagian atas untuk berpindah antar halaman (`Beranda`, `Buat Tiket`, `Lacak Tiket`, `Basis Pengetahuan`, `Login Staf`, `Dashboard Staf`).
- Di dalam kanvas browser, tautan navigasi, simulasi kuota `Full tiket (15/15)`, filter KB/antrean, dan *Slide-Over Detail Drawer* dapat diklik secara interaktif.
- Untuk langsung membuka tab tertentu, tambahkan parameter `?tab=home|ticket|track|kb|auth|dashboard` (contoh: `opsi-b.html?tab=dashboard`).

---

## Opsi A — Portal Support Cerah *(MIT IS&T · Stripe Support)*

File interaktif: [`interactive/opsi-a.html`](interactive/opsi-a.html)

### 1. Beranda (`index.html`)
![Opsi A — Beranda](full-pages/opsi-a/01-beranda.png)

### 2. Buat Tiket (`tiket.html`)
![Opsi A — Buat Tiket](full-pages/opsi-a/02-buat-tiket.png)

### 3. Lacak Tiket (`lacak.html`)
![Opsi A — Lacak Tiket](full-pages/opsi-a/03-lacak-tiket.png)

### 4. Basis Pengetahuan (`pengetahuan.html`)
![Opsi A — Basis Pengetahuan](full-pages/opsi-a/04-basis-pengetahuan.png)

### 5. Login Staf (`dashboard.html` — `#auth-view`)
![Opsi A — Login Staf](full-pages/opsi-a/05-login-staf.png)

### 6. Dashboard Staf (`dashboard.html` — `#dash-view`)
![Opsi A — Dashboard Staf](full-pages/opsi-a/06-dashboard-staf.png)

---

## Opsi B — Layanan Publik Editorial *(GOV.UK · Oxford IT Services)*

File interaktif: [`interactive/opsi-b.html`](interactive/opsi-b.html)

### 1. Beranda (`index.html`)
![Opsi B — Beranda](full-pages/opsi-b/01-beranda.png)

### 2. Buat Tiket (`tiket.html`)
![Opsi B — Buat Tiket](full-pages/opsi-b/02-buat-tiket.png)

### 3. Lacak Tiket (`lacak.html`)
![Opsi B — Lacak Tiket](full-pages/opsi-b/03-lacak-tiket.png)

### 4. Basis Pengetahuan (`pengetahuan.html`)
![Opsi B — Basis Pengetahuan](full-pages/opsi-b/04-basis-pengetahuan.png)

### 5. Login Staf (`dashboard.html` — `#auth-view`)
![Opsi B — Login Staf](full-pages/opsi-b/05-login-staf.png)

### 6. Dashboard Staf (`dashboard.html` — `#dash-view`)
![Opsi B — Dashboard Staf](full-pages/opsi-b/06-dashboard-staf.png)

---

## Opsi C — Service Desk Kampus *(Jira Service Desk · Portal Akademik)*

File interaktif: [`interactive/opsi-c.html`](interactive/opsi-c.html)

### 1. Beranda Katalog (`index.html`)
![Opsi C — Beranda Katalog](full-pages/opsi-c/01-beranda.png)

### 2. Buat Tiket (`tiket.html`)
![Opsi C — Buat Tiket](full-pages/opsi-c/02-buat-tiket.png)

### 3. Lacak Tiket (`lacak.html`)
![Opsi C — Lacak Tiket](full-pages/opsi-c/03-lacak-tiket.png)

### 4. Basis Pengetahuan (`pengetahuan.html`)
![Opsi C — Basis Pengetahuan](full-pages/opsi-c/04-basis-pengetahuan.png)

### 5. Login Staf (`dashboard.html` — `#auth-view`)
![Opsi C — Login Staf](full-pages/opsi-c/05-login-staf.png)

### 6. Dashboard Staf (`dashboard.html` — `#dash-view`)
![Opsi C — Dashboard Staf](full-pages/opsi-c/06-dashboard-staf.png)

---

<details>
<summary>Arsip Referensi Awal — 3 Mockup Hero Saja (Sesi #040)</summary>

Mockup awal di bawah hanya mencakup bagian *hero* beranda sebelum diperluas menjadi preview lengkap 5 halaman di atas:

- [Opsi A — Hero Portal Support Cerah](opsi-a-portal-support-cerah.png)
- [Opsi B — Hero Layanan Publik Editorial](opsi-b-layanan-publik-editorial.png)
- [Opsi C — Hero Service Desk Kampus](opsi-c-service-desk-kampus.png)

</details>
