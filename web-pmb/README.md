# Website Penerimaan Mahasiswa Baru (PMB) - IBI Kosgoro 1957

Aplikasi frontend sistem Penerimaan Mahasiswa Baru (PMB) Institut Bisnis dan Informatika (IBI) Kosgoro 1957 yang dibangun menggunakan **Next.js (App Router)**, **TypeScript**, dan **Tailwind CSS**.

## Struktur Direktori Utama

```text
web-pmb/
├── public/assets/         # Aset gambar statis (logo & foto kampus)
├── src/
│   ├── app/               # Halaman utama & alur pendaftaran (/daftar)
│   ├── components/        # Komponen UI reusable (Navbar, HeroCampusBackdrop)
│   ├── config/            # Konfigurasi identitas & parameter kampus (campusConfig.ts)
│   └── lib/               # Fungsi utilitas pendukung
└── .env.example           # Template variabel lingkungan
```

## Cara Menjalankan di Lokal (Development)

1. **Masuk ke direktori proyek:**
   ```bash
   cd web-pmb
   ```

2. **Instal seluruh dependencies:**
   ```bash
   npm install
   ```

3. **Siapkan file environment:**
   Salin file `.env.example` menjadi `.env.local` dan sesuaikan nilainya:
   ```bash
   cp .env.example .env.local
   ```

4. **Jalankan server development:**
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser untuk melihat hasilnya.

## Kustomisasi Konten Kampus
Seluruh pengaturan teks utama, informasi jalur pendaftaran, dan profil kampus dapat diubah secara terpusat melalui file `src/config/campusConfig.ts`.
