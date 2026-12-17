# Sistem Penerimaan Mahasiswa Baru (PMB) — White-Label Platform

Aplikasi web **Penerimaan Mahasiswa Baru (PMB)** berbasis **Next.js 16 (App Router)**, **React 19**, **TypeScript**, dan **Tailwind CSS** yang dirancang dengan arsitektur *white-label* (multi-tenant siap pakai). Seluruh identitas kampus—mulai dari nama institusi, logo, foto latar gedung kampus, skema warna, jadwal 4 gelombang, jalur seleksi, hingga daftar program studi—dapat dikustomisasi hanya dari satu file konfigurasi utama.

---

## Fitur Utama

### 1. Kustomisasi White-Label Terpusat (`src/config/campusConfig.ts`)
* Mengganti identitas kampus, logo, latar belakang gedung kampus, kontak WhatsApp/email, tahun akademik, gelombang, dan daftar prodi cukup di satu file tanpa perlu mengutak-atik kode tampilan.
* Dilengkapi *fallback* otomatis ke inisial kampus apabila file gambar logo belum diunggah ke folder `public/assets/`.

### 2. Beranda Modern & Efek Scroll-Driven Dissolve (`src/app/page.tsx`)
* **Header Minimalis 2 Baris (`Navbar.tsx`):** Menampilkan logo dan nama kampus dalam format 2 baris yang ringkas dan responsif.
* **Latar Belakang Gedung Kampus Dinamis (`HeroCampusBackdrop.tsx`):** Menampilkan gambar gedung kampus bertransparansi rendah (`opacity: 0.18`) di bagian Hero agar tulisan tetap kontras dan mudah dibaca. Saat pengguna melakukan *scroll* ke bagian Jadwal & Gelombang Pendaftaran, gambar gedung akan memudar (*dissolve*) secara halus ke latar gradien normal, dan kembali muncul saat di-*scroll* ke atas.
* **Hero Section:** Dilengkapi *live status badge* tahun akademik aktif, tipografi gradien modern, serta 4 kartu ringkasan cepat (Tahun Akademik, Gelombang Aktif, 4 Jalur Seleksi, dan Daya Tampung).
* **Jadwal 4 Gelombang & 4 Jalur Seleksi Interaktif:** Menggunakan *tab selector* untuk `Gelombang 1` hingga `Gelombang 4`. Setiap gelombang memuat detail **Jalur Undangan**, **Jalur Umum**, **Jalur Prestasi**, dan **Jalur Asing** beserta rincian biaya pendaftaran, *benefit*, persyaratan, dan tombol pendaftaran langsung.
* **Katalog Program Studi:** Filter jenjang (`Semua`, `S1`, `D3`) lengkap dengan info akreditasi, biaya kuliah, dan kuota.
* **Cek Status Pendaftaran Real-Time:** Calon mahasiswa dapat mengecek status kelulusan/verifikasi menggunakan Nomor Pendaftaran atau NIK.

### 3. Formulir Pendaftaran Multi-Step (`src/app/daftar/page.tsx`)
* Terintegrasi otomatis dengan pilihan gelombang dan jalur dari halaman utama melalui URL query (`?gelombang=...&jalur=...`).
* **Fitur Pindah Jalur:** Modal interaktif untuk mengubah pilihan gelombang, jalur seleksi, maupun kelas perkuliahan (Kelas Pagi / Kelas Karyawan) langsung di halaman formulir.
* **Validasi Data Lengkap:**
  * *Informasi Pribadi:* Nama Lengkap, Jenis Kelamin, No. HP, Email, Tanggal Lahir, Tempat Lahir, Kewarganegaraan, dan NIK / No. KTP.
  * *Asal Sekolah:* Pilihan Provinsi & Kabupaten/Kota dinamis, Jenis Sekolah, pencarian NPSN/Nama Sekolah (dilengkapi modal **+Tambah Sekolah** manual), Jurusan, dan Tahun Lulus.
  * *Pilihan Program Studi:* Pilihan 1 & Pilihan 2 yang tersinkronisasi dengan `campusConfig.ts`.
* **Simulasi Penyimpanan Lokal:** Data yang dikirim otomatis menghasilkan Nomor Pendaftaran unik dan tersimpan di `localStorage` browser sehingga langsung dapat diuji di fitur **Cek Status Pendaftaran**.

### 4. Skema Database Siap Produksi (`database/pmb_schema.sql`)
* Menyediakan struktur tabel relasional PostgreSQL/Supabase lengkap (`campus_tenants`, `admission_waves`, `admission_tracks`, `study_programs`, `applicants`, dan `applicant_documents`) beserta *index* dan *seed data* awal.

---

## Struktur Direktori

```text
├── database/
│   └── pmb_schema.sql                # Skema database SQL (PostgreSQL / Supabase)
├── public/
│   └── assets/
│       ├── campus-hero.svg           # Gambar latar belakang gedung kampus (Hero)
│       ├── logo-ibik57.svg           # Lokasi penyimpanan logo kampus
│       └── README.md                 # Panduan format aset gambar
├── src/
│   ├── app/
│   │   ├── daftar/
│   │   │   └── page.tsx              # Halaman formulir pendaftaran mahasiswa baru
│   │   ├── globals.css               # Konfigurasi gaya global & Tailwind CSS
│   │   ├── layout.tsx                # Root layout & metadata SEO dinamis
│   │   └── page.tsx                  # Halaman utama (Beranda)
│   ├── components/
│   │   ├── HeroCampusBackdrop.tsx    # Komponen animasi scroll-dissolve gedung kampus
│   │   └── Navbar.tsx                # Komponen navigasi atas (Header 2 baris)
│   ├── config/
│   │   └── campusConfig.ts           # Pusat konfigurasi white-label kampus
│   └── lib/
│       └── utils.ts                  # Fungsi utilitas (format mata uang, class merger, dll.)
├── next.config.js                    # Konfigurasi Next.js (termasuk allowedDevOrigins)
├── package.json                      # Daftar dependencies (Next.js 16, React 19, Framer Motion)
├── postcss.config.js                 # Konfigurasi PostCSS
├── tailwind.config.ts                # Konfigurasi tema & warna Tailwind CSS
├── tsconfig.json                     # Konfigurasi TypeScript
└── README.md                         # Dokumentasi proyek
```

---

## Panduan Menjalankan Proyek (Local Development)

### Prasyarat
Pastikan perangkat Anda sudah terpasang:
* **Node.js** versi `20.9` atau lebih baru
* **npm**, **yarn**, **pnpm**, atau **bun**

### Langkah Instalasi

1. **Ekstrak dan masuk ke folder proyek:**
   ```bash
   cd nama-folder-proyek-pmb
   ```

2. **Install seluruh *dependencies*:**
   ```bash
   npm install
   ```
   *(File `package.json` sudah mencakup `next`, `react`, `framer-motion`, `lucide-react`, `clsx`, `tailwind-merge`, serta `tailwindcss`).*

3. **Jalankan server *development*:**
   ```bash
   npm run dev
   ```

4. **Buka di browser:**
   Akses **[http://localhost:3000](http://localhost:3000)** melalui browser Anda.
   > **Catatan Jaringan Lokal:** Jika Anda mengakses aplikasi melalui alamat IP lokal (misalnya `192.168.x.x`), pastikan alamat IP tersebut sudah didaftarkan pada properti `allowedDevOrigins` di dalam file `next.config.js` agar fitur *Hot Module Replacement* (HMR) tidak diblokir.

---

## Panduan Kustomisasi Kampus (White-Label)

Untuk menyesuaikan aplikasi ini bagi kampus/klien baru:

1. **Unggah Aset Visual Kampus (`public/assets/`):**
   * **Logo Kampus:** Simpan file logo (disarankan `.svg` atau `.png` transparan), misalnya `public/assets/logo-kampus-baru.png`.
   * **Foto Gedung Kampus:** Simpan foto gedung kampus berorientasi *landscape* (disarankan `.webp` atau `.jpg`), misalnya `public/assets/gedung-kampus-baru.jpg`.

2. **Ubah Konfigurasi Utama (`src/config/campusConfig.ts`):**
   Sesuaikan objek konfigurasi:
   * `institution`: Ubah `name`, `shortName`, `tagline`, `logo.src` (`/assets/logo-kampus-baru.png`), serta kontak resmi.
   * `institution.heroBackground`: Arahkan `src` ke `/assets/gedung-kampus-baru.jpg` dan atur tingkat transparansi `opacity` (kisaran `0.12` – `0.25`) agar kontras teks tetap terjaga.
   * `academicYear`: Ubah tahun akademik aktif.
   * `waves`: Sesuaikan tanggal buka/tutup tiap gelombang, biaya pendaftaran, dan detail masing-masing jalur seleksi.
   * `programs`: Tambah, ubah, atau hapus daftar program studi beserta kuota dan biayanya.

3. **Sesuaikan Warna Tema (Opsional):**
   Buka `tailwind.config.ts` apabila ingin mengubah palet warna utama kampus (`primary`, `accent`, dll.).

---

## Panduan Setup Database (Saat Siap ke Tahap Backend)

Saat ini web berjalan menggunakan data konfigurasi statis dan `localStorage` untuk simulasi pendaftaran. Ketika Anda sudah siap menghubungkannya ke database:

1. Buka dashboard layanan database Anda (seperti **Supabase**, **Neon**, atau **PostgreSQL** lokal).
2. Masuk ke menu **SQL Editor**.
3. Salin seluruh isi file `database/pmb_schema.sql`, lalu jalankan (*Run*).
4. Struktur tabel beserta data awal kampus, gelombang, jalur, dan program studi akan otomatis terbentuk dan siap dihubungkan ke API Next.js (`Route Handlers` atau `Server Actions`).