# Website Utama Institut Bisnis dan Informatika Kosgoro 1957 (IBIK 1957)

Website company profile kampus modern,realistis, preisi  untk company profile  responsif (Mobile, Tablet, Desktop), ringan, serta dilengkapi **No-Code CMS Admin Studio** tersembunyi sehingga administrator dapat mengubah seluruh teks, berita, kegiatan Ormawa, fakultas, biro/lembaga, dokumen pedoman, dan kontak tanpa menyentuh kode program.

## Struktur Folder Proyek

```text
ibik1957_website_utama/
├── index.html                        # Halaman Utama (Beranda)
├── admin/
│   └── index.html                    # Shortcut URL tersembunyi ke Portal Login Admin
├── assets/
│   └── images/
│       ├── gedung.jpg                # Foto Gedung Kampus IBIK 1957
│       └── logo.jpg                  # Logo Resmi IBIK 1957
├── css/
│   └── style.css                     # Unified Design System (Blue, white, orange)
├── js/
│   ├── config.js                     # Konfigurasi Institusi & Smart Base-URL Path Resolver
│   ├── data.js                       # Centralized CMS Data Store & LocalStorage Sync Engine
│   └── components.js                 # Modular Navbar, Footer, Animations & Secret Admin Trigger
├── pages/
│   ├── admin/
│   │   ├── login.html                # Halaman Login Admin Tersembunyi
│   │   └── dashboard.html            # IBIK 1957 Web Studio (No-Code CMS Lengkap)
│   ├── biro-lembaga/
│   │   ├── index.html                # Daftar Biro & Lembaga (BAAK, BAUK, LPBP, LPM, LPK)
│   │   └── detail.html               # Detail Tugas & Layanan Unit
│   ├── fakultas/
│   │   ├── detail.html               # Halaman Fakultas Dinamis (Prodi, Pimpinan, Carousel Dosen)
│   │   ├── ekonomi.html              # Redirect kompatibel ke detail.html?fak=ekonomi
│   │   ├── fasilkom.html             # Redirect kompatibel ke detail.html?fak=fasilkom
│   │   └── fisip.html                # Redirect kompatibel ke detail.html?fak=fisip
│   ├── insight/
│   │   ├── index.html                # Portal Insight Gabungan (Berita & Ormawa)
│   │   ├── berita.html               # Blog Berita & Prestasi Kampus
│   │   ├── ormawa.html               # Dokumentasi Kegiatan Himpunan & UKM
│   │   └── detail.html               # Halaman Detail Publikasi
│   ├── kode-etik/
│   │   ├── mahasiswa.html            # Kode Etik Mahasiswa
│   │   ├── dosen.html                # Kode Etik Dosen
│   │   └── karyawan.html             # Kode Etik Karyawan / Tendik
│   ├── kontak/
│   │   └── index.html                # Kontak, Form Konsultasi Admisi & Peta Lokasi
│   ├── layanan/
│   │   └── index.html                # Portal Layanan Digital (PMB, Laboran, E-Library, SIAKAD)
│   ├── pedoman/
│   │   └── index.html                # Pusat Pedoman & Dokumen Resmi
│   └── profil/
│       └── index.html                # Profil Institusi (Sejarah, Visi & Misi, Tujuan, Rektorat)
└── README.md
```

## Cara Akses Halaman Admin Tersembunyi (No-Code CMS)

Halaman admin tidak ditampilkan pada menu navigasi maupun footer publik. Admin dapat masuk melalui salah satu cara berikut:
1. **Akses URL Langsung:** Buka `/admin/` atau `/pages/admin/login.html`
2. **Pintasan Keyboard:** Tekan **`Ctrl + Shift + A`** pada halaman mana saja.
3. **Pintasan Rahasia Footer:** Klik **3 kali berturut-turut** pada tulisan *"Institut Bisnis dan Informatika Kosgoro 1957"* di bagian hak cipta (copyright) paling bawah halaman.

### Kredensial Login Default
- **Email:** `admin@ibik.ac.id`
- **Password:** `admin123`
*(Dapat diubah kapan saja melalui tab **Publish & Backup** di dalam Dashboard Admin).*
