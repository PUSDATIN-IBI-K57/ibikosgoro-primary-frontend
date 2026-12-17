# User Flow — Sistem Penerimaan Mahasiswa Baru (PMB) White-Label

Dokumen ini menjelaskan alur lengkap interaksi pengguna pada aplikasi web **Penerimaan Mahasiswa Baru (PMB)**, mulai dari tahap eksplorasi di halaman utama, pengisian formulir pendaftaran, konfirmasi bukti daftar, pemantauan status seleksi, hingga alur kustomisasi *white-label* bagi pengelola kampus.

## 1. Diagram Alur Utama (End-to-End User Flow)

```text
[Calon Mahasiswa Membuka Website (/)]
       │
       ├──► 1. Eksplorasi Hero Section (Background Gedung Kampus)
       │         ├── Klik "Daftar Sekarang" ──────────────────────────┐
       │         └── Scroll ke bawah (Gedung kampus dissolve halus)  │
       │                   │                                         │
       ├──► 2. Eksplorasi Jadwal & 4 Gelombang (#jadwal)             │
       │         ├── Pilih Tab: Gelombang 1 / 2 / 3 / 4              │
       │         ├── Bandingkan 4 Jalur: Undangan, Umum, Prestasi, Asing
       │         └── Klik "Daftar Jalur Ini" (?gelombang=..&jalur=..)│
       │                   │                                         │
       ├──► 3. Eksplorasi Program Studi (#prodi)                     │
       │         ├── Filter Fakultas & Klik Kartu Prodi              │
       │         └── Modal Detail Prodi ──► Klik "Pilih Prodi Ini" ──┤
       │                                                             │
       │   ┌─────────────────────────────────────────────────────────┘
       │   ▼
       ├──► 4. Halaman Formulir Pendaftaran (/daftar — Langkah 1 dari 2)
       │         ├── Cek Banner Jalur Terpilih
       │         │     └── Klik "Pindah Jalur" ──► Modal Ubah Gelombang, Jalur, & Kelas (Pagi/Karyawan)
       │         ├── Isi Informasi Pribadi (Nama, Gender, HP, Email, TTL, Kewarganegaraan, NIK/Paspor)
       │         ├── Isi Asal Sekolah (Provinsi, Kota, Jenis, NPSN/Sekolah, Jurusan, Tahun Lulus)
       │         │     └── Sekolah tidak ada? ──► Klik "+Tambah Sekolah" (Modal Input Manual)
       │         ├── Pilih Program Studi (Pilihan 1 Wajib, Pilihan 2 Opsional)
       │         └── Klik "Lanjutkan Mendaftar"
       │                   │
       │             [Validasi Data]
       │              ├── Gagal ──► Muncul pesan error merah & auto-scroll ke field yang kosong
       │              └── Lolos ──► Generate Nomor Pendaftaran (PMB-2027-XXX) & simpan ke localStorage
       │                   │
       │                   ▼
       ├──► 5. Halaman Konfirmasi Berhasil (/daftar — Langkah 2 dari 2)
       │         ├── Tampil Kartu Bukti & Nomor Pendaftaran + Tombol Salin
       │         ├── Klik "Konfirmasi via WhatsApp" ──► Terbuka WA Helpdesk dengan pesan otomatis
       │         └── Klik "Cek Status Pendaftaran" ──────────────────┐
       │                                                             │
       │   ┌─────────────────────────────────────────────────────────┘
       │   ▼
       └──► 6. Cek Status Pendaftaran (/#status)
                 ├── Input Nomor Pendaftaran atau NIK
                 └── Sistem menampilkan status terkini:
                     [Menunggu Verifikasi] / [Berkas Terverifikasi] / [Diterima] / [Tidak Lolos]
```

## 2. Rincian Alur Calon Mahasiswa (Applicant Flow)

### Tahap 1: Eksplorasi di Beranda (`/`)

1. **Landing & Hero Section (`#beranda`):**
   * Pengunjung disambut judul penerimaan mahasiswa baru dengan latar belakang gedung kampus (`HeroCampusBackdrop.tsx`).
   * Saat halaman mulai di-*scroll* ke bawah menuju bagian jadwal, gambar gedung otomatis memudar (*dissolve*) agar fokus berpindah ke konten informasi, dan kembali muncul secara halus saat halaman di-*scroll* ke atas.
   * Pengunjung dapat langsung menekan tombol **Daftar Sekarang** untuk menuju formulir pendaftaran.

2. **Pemilihan Gelombang & Jalur Seleksi (`#jadwal`):**
   * Pengunjung memilih salah satu dari **4 Gelombang** menggunakan *tab* (`Gelombang 1` sampai `Gelombang 4`).
   * Di dalam setiap gelombang tampil **4 Jalur Seleksi** (**Jalur Undangan**, **Jalur Umum**, **Jalur Prestasi**, dan **Jalur Asing**) beserta rincian biaya pendaftaran, keuntungan (*benefit*), dan persyaratan singkat.
   * Jika gelombang berstatus `OPEN` atau `UPCOMING`, tombol **Daftar Jalur Ini** aktif dan meneruskan parameter pilihan ke halaman formulir (`/daftar?gelombang=...&jalur=...`).

3. **Eksplorasi Program Studi (`#prodi`):**
   * Pengunjung dapat memfilter program studi berdasarkan fakultas dan melihat sisa kuota secara visual.
   * Mengklik kartu program studi akan membuka modal detail (akreditasi, jenjang, deskripsi, dan kuota) dengan tombol **Pilih Prodi Ini** yang otomatis mengisi Pilihan 1 di formulir pendaftaran.

### Tahap 2: Pengisian Formulir Pendaftaran (`/daftar` — Langkah 1 dari 2)

1. **Sinkronisasi Parameter Jalur:**
   * Halaman membaca parameter URL (`?gelombang=...&jalur=...&prodi=...`).
   * Jika pengunjung membuka `/daftar` secara langsung (misalnya lewat tombol di *Navbar*), sistem otomatis menetapkan gelombang aktif (`OPEN`) dengan **Jalur Umum — Kelas Pagi**.

2. **Fitur Pindah Jalur (Opsional):**
   * Pada kotak *Kamu Memilih Jalur Pendaftaran*, pengunjung dapat mengklik **Pindah Jalur** untuk membuka modal dan mengubah **Gelombang**, **Jalur Seleksi**, maupun **Kelas Perkuliahan** (**Kelas Pagi** atau **Kelas Karyawan**) tanpa kehilangan data biodata yang sudah diketik.
   * Khusus apabila memilih **Jalur Asing**, kolom kewarganegaraan pada formulir otomatis menyesuaikan ke mode WNA / Paspor.

3. **Pengisian 3 Kelompok Data Utama:**
   * **Informasi Pribadi:** Nama Lengkap, Jenis Kelamin, No. HP, Email, Tanggal Lahir, Tempat Lahir, Kewarganegaraan, dan NIK / No. KTP.
   * **Asal Sekolah:** Provinsi, Kabupaten/Kota (otomatis menyesuaikan provinsi), Jenis Sekolah, NPSN / Nama Sekolah, Jurusan Sekolah, dan Tahun Lulus. Jika sekolah asal tidak ditemukan, pengunjung dapat mengklik **+Tambah Sekolah** untuk menambahkan data sekolah melalui modal input manual.
   * **Pilihan Program Studi:** Pilihan 1 (wajib) dan Pilihan 2 (opsional, otomatis menghindari duplikasi dengan Pilihan 1).

4. **Validasi Formulir:**
   * Saat tombol **Lanjutkan Mendaftar** diklik, sistem memvalidasi seluruh kolom wajib (`*`) serta format email, nomor HP, dan panjang digit NIK.
   * Jika terdapat kekeliruan, muncul pesan peringatan di bawah kolom terkait dan layar otomatis menggulir (*auto-scroll*) ke kolom bermasalah pertama.

### Tahap 3: Konfirmasi & Bukti Pendaftaran (`/daftar` — Langkah 2 dari 2)

1. **Penerbitan Nomor Pendaftaran:**
   * Setelah validasi berhasil, sistem menghasilkan Nomor Pendaftaran unik berformat `PMB-YYYY-XXX` dan menyimpannya ke `localStorage` (`pmb_applicants`) sebagai simulasi penyimpanan database selama tahap pengembangan.

2. **Tindak Lanjut Pendaftar:**
   * Pengunjung melihat kartu ringkasan pendaftaran beserta tombol **Salin Nomor Pendaftaran**.
   * Tersedia tombol **Konfirmasi via WhatsApp** yang mengarahkan ke nomor WhatsApp Helpdesk kampus dengan format pesan otomatis berisi nama dan nomor pendaftaran.
   * Tersedia tombol **Cek Status Pendaftaran** untuk langsung memantau status seleksi di beranda.

### Tahap 4: Pemantauan Status Seleksi (`/#status`)

1. Pengunjung memasukkan **Nomor Pendaftaran** (contoh: `PMB-2027-001` atau nomor baru hasil pendaftaran) atau **NIK** pada kolom pencarian.
2. Sistem mencocokkan data dari daftar bawaan (`initialApplicants` di `campusConfig.ts`) serta data pendaftar yang tersimpan di `localStorage`.
3. Sistem menampilkan kartu hasil pencarian berisi nama pendaftar, jalur, pilihan program studi, serta lencana status seleksi:
   * `PENDING` — **Menunggu Verifikasi**
   * `VERIFIED` — **Berkas Terverifikasi**
   * `ACCEPTED` — **Diterima**
   * `REJECTED` — **Tidak Lolos**

## 3. Alur Pengelolaan White-Label (Developer / Admin Kampus)

Untuk mengimplementasikan aplikasi ini pada kampus atau klien baru, ikuti alur 3 langkah berikut:

```text
[1. Unggah Aset Visual] ──► [2. Sesuaikan campusConfig.ts] ──► [3. Jalankan Skema SQL]
  (public/assets/)             (Identitas, Jadwal, Prodi)        (database/pmb_schema.sql)
```

1. **Siapkan Aset Visual (`public/assets/`):**
   * Unggah logo institusi (`.svg` atau `.png` transparan) dan foto gedung kampus (`.webp` atau `.jpg` *landscape*).
2. **Konfigurasi Satu Pintu (`src/config/campusConfig.ts`):**
   * Ubah data `institution` (nama kampus, singkatan, kontak, path logo, dan path foto gedung).
   * Atur jadwal 4 gelombang (`waves`), daftar program studi (`programs`), dan status simulasi awal.
3. **Database Produksi (`database/pmb_schema.sql`):**
   * Jalankan skrip SQL di SQL Editor Supabase/PostgreSQL untuk membentuk seluruh tabel relasional dan *seed data* awal saat siap beralih dari `localStorage` ke backend sungguhan.