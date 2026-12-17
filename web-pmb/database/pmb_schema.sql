-- ============================================================================
-- DATABASE SCHEMA: SISTEM PENERIMAAN MAHASISWA BARU (PMB) - WHITE LABEL TENANT
-- Kompatibel dengan: Supabase (PostgreSQL 15+) & Layanan Database SQL lainnya
-- Cara Pakai: Copy seluruh isi file ini -> Paste di Supabase SQL Editor -> Run
-- ============================================================================

-- 1. ENUM TYPES
DO $$ BEGIN
  CREATE TYPE wave_status AS ENUM ('OPEN', 'UPCOMING', 'CLOSED');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE track_code AS ENUM ('undangan', 'umum', 'prestasi', 'asing');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

DO $$ BEGIN
  CREATE TYPE application_status AS ENUM ('PENDING', 'VERIFIED', 'ACCEPTED', 'REJECTED');
EXCEPTION
  WHEN duplicate_object THEN NULL;
END $$;

-- 2. TABEL KONFIGURASI TENANT / KAMPUS (WHITE-LABEL)
CREATE TABLE IF NOT EXISTS public.campus_tenants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_slug VARCHAR(50) UNIQUE NOT NULL,
  institution_name VARCHAR(200) NOT NULL,
  short_name VARCHAR(50) NOT NULL,
  logo_asset_path VARCHAR(255) NOT NULL DEFAULT '/assets/logo-ibik57.svg',
  academic_year VARCHAR(20) NOT NULL,
  address TEXT,
  contact_email VARCHAR(120),
  whatsapp_number VARCHAR(30),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 3. TABEL GELOMBANG PENDAFTARAN (4 GELOMBANG)
CREATE TABLE IF NOT EXISTS public.admission_waves (
  id VARCHAR(40) PRIMARY KEY,
  tenant_slug VARCHAR(50) NOT NULL REFERENCES public.campus_tenants(tenant_slug) ON DELETE CASCADE,
  wave_number SMALLINT NOT NULL CHECK (wave_number BETWEEN 1 AND 10),
  short_title VARCHAR(50) NOT NULL,
  title VARCHAR(120) NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  exam_info VARCHAR(120),
  announcement_info VARCHAR(120),
  status wave_status NOT NULL DEFAULT 'UPCOMING',
  description TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. TABEL JALUR SELEKSI PER GELOMBANG (UNDANGAN, UMUM, PRESTASI, ASING)
CREATE TABLE IF NOT EXISTS public.admission_tracks (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  wave_id VARCHAR(40) NOT NULL REFERENCES public.admission_waves(id) ON DELETE CASCADE,
  track_key track_code NOT NULL,
  track_name VARCHAR(100) NOT NULL,
  badge_label VARCHAR(50),
  tagline TEXT,
  registration_fee NUMERIC(12, 2) NOT NULL DEFAULT 0,
  benefit_summary VARCHAR(200),
  UNIQUE (wave_id, track_key)
);

-- 5. TABEL PROGRAM STUDI
CREATE TABLE IF NOT EXISTS public.study_programs (
  id VARCHAR(20) PRIMARY KEY,
  tenant_slug VARCHAR(50) NOT NULL REFERENCES public.campus_tenants(tenant_slug) ON DELETE CASCADE,
  faculty VARCHAR(150) NOT NULL,
  degree VARCHAR(10) NOT NULL DEFAULT 'S1',
  name VARCHAR(120) NOT NULL,
  accreditation VARCHAR(30) NOT NULL,
  quota INTEGER NOT NULL DEFAULT 100,
  filled INTEGER NOT NULL DEFAULT 0,
  description TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

-- 6. TABEL CALON MAHASISWA / PENDAFTAR (SESUAI FORMULIR PENDAFTARAN)
CREATE TABLE IF NOT EXISTS public.applicants (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  tenant_slug VARCHAR(50) NOT NULL REFERENCES public.campus_tenants(tenant_slug) ON DELETE CASCADE,
  registration_number VARCHAR(30) UNIQUE NOT NULL,

  -- Jalur & Gelombang Terpilih
  wave_id VARCHAR(40) NOT NULL REFERENCES public.admission_waves(id),
  track_key track_code NOT NULL,
  class_shift VARCHAR(30) NOT NULL DEFAULT 'Kelas Pagi',

  -- Informasi Pribadi
  full_name VARCHAR(180) NOT NULL,
  gender VARCHAR(20) NOT NULL CHECK (gender IN ('Laki-Laki', 'Perempuan')),
  phone_number VARCHAR(25) NOT NULL,
  email VARCHAR(150) NOT NULL,
  birth_date DATE NOT NULL,
  birth_place VARCHAR(120) NOT NULL,
  nationality VARCHAR(80) NOT NULL DEFAULT 'Indonesia',
  nik_or_passport VARCHAR(32) NOT NULL,

  -- Asal Sekolah
  school_province VARCHAR(100) NOT NULL,
  school_city VARCHAR(100) NOT NULL,
  school_type VARCHAR(80) NOT NULL,
  school_npsn_name VARCHAR(200) NOT NULL,
  school_major VARCHAR(100) NOT NULL,
  graduation_year VARCHAR(10) NOT NULL,

  -- Pilihan Program Studi
  first_program_id VARCHAR(20) NOT NULL REFERENCES public.study_programs(id),
  second_program_id VARCHAR(20) REFERENCES public.study_programs(id),

  -- Status Seleksi
  status application_status NOT NULL DEFAULT 'PENDING',
  admin_notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. TABEL BERKAS DOKUMEN PENDAFTAR (UNTUK TAHAP UNGGAH BERKAS)
CREATE TABLE IF NOT EXISTS public.applicant_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  applicant_id UUID NOT NULL REFERENCES public.applicants(id) ON DELETE CASCADE,
  document_type VARCHAR(80) NOT NULL,
  file_url TEXT NOT NULL,
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  uploaded_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 8. INDEX UNTUK PENCARIAN CEPAT (CEK STATUS PENDAFTARAN)
CREATE INDEX IF NOT EXISTS idx_applicants_reg_no ON public.applicants(registration_number);
CREATE INDEX IF NOT EXISTS idx_applicants_nik ON public.applicants(nik_or_passport);
CREATE INDEX IF NOT EXISTS idx_applicants_status ON public.applicants(status);

-- ============================================================================
-- 9. SEED DATA AWAL (IBI-K57 — SIAP DIUJI DI SUPABASE SQL EDITOR)
-- ============================================================================
INSERT INTO public.campus_tenants (
  tenant_slug, institution_name, short_name, logo_asset_path, academic_year, address, contact_email, whatsapp_number
) VALUES (
  'ibik57',
  'Institut Bisnis dan Informatika Kosgoro 1957',
  'IBI-K57',
  '/assets/logo-ibik57.svg',
  '2027/2028',
  'Jl. Moch. Kahfi II No.33, Srengseng Sawah, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 13550',
  'pmbibik57@gmail.com',
  '6285283085003'
) ON CONFLICT (tenant_slug) DO NOTHING;

INSERT INTO public.admission_waves (id, tenant_slug, wave_number, short_title, title, start_date, end_date, exam_info, announcement_info, status, description)
VALUES
  ('gelombang-1', 'ibik57', 1, 'Gelombang 1', 'Gelombang 1 — Early Bird', '2027-01-05', '2027-03-31', '03 April 2027', '07 April 2027', 'CLOSED', 'Periode pembukaan awal dengan potongan biaya pendidikan terbesar.'),
  ('gelombang-2', 'ibik57', 2, 'Gelombang 2', 'Gelombang 2 — Reguler Utama', '2027-04-01', '2027-06-30', '03 Juli 2027', '07 Juli 2027', 'OPEN', 'Gelombang utama pendaftaran mahasiswa baru tahun akademik 2027/2028.'),
  ('gelombang-3', 'ibik57', 3, 'Gelombang 3', 'Gelombang 3 — Reguler Lanjutan', '2027-07-01', '2027-08-15', '18 Agustus 2027', '21 Agustus 2027', 'UPCOMING', 'Kesempatan pendaftaran lanjutan setelah seleksi nasional.'),
  ('gelombang-4', 'ibik57', 4, 'Gelombang 4', 'Gelombang 4 — Penutup & Percepatan', '2027-08-16', '2027-09-15', 'One-Day Service', 'Maksimal 2x24 Jam', 'UPCOMING', 'Gelombang terakhir dengan layanan seleksi cepat.')
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.admission_tracks (wave_id, track_key, track_name, badge_label, registration_fee, benefit_summary)
VALUES
  ('gelombang-1', 'undangan', 'Jalur Undangan', 'Tanpa Tes Tulis', 0, 'Potongan DPP 40% + Gratis Formulir'),
  ('gelombang-1', 'umum', 'Jalur Umum', 'Reguler', 150000, 'Tersedia Kelas Pagi & Kelas Karyawan'),
  ('gelombang-1', 'prestasi', 'Jalur Prestasi', 'Beasiswa', 0, 'Beasiswa Biaya Kuliah hingga 100%'),
  ('gelombang-1', 'asing', 'Jalur Asing', 'International', 350000, 'Pendampingan Visa Pelajar & Matrikulasi Bahasa'),
  ('gelombang-2', 'undangan', 'Jalur Undangan', 'Tanpa Tes Tulis', 0, 'Potongan DPP 25% + Gratis Formulir'),
  ('gelombang-2', 'umum', 'Jalur Umum', 'Reguler', 250000, 'Tersedia Kelas Pagi & Kelas Karyawan'),
  ('gelombang-2', 'prestasi', 'Jalur Prestasi', 'Beasiswa', 0, 'Beasiswa Biaya Kuliah hingga 75%'),
  ('gelombang-2', 'asing', 'Jalur Asing', 'International', 350000, 'Pendampingan Visa Pelajar & Matrikulasi Bahasa'),
  ('gelombang-3', 'undangan', 'Jalur Undangan', 'Tanpa Tes Tulis', 0, 'Potongan DPP 15% + Gratis Formulir'),
  ('gelombang-3', 'umum', 'Jalur Umum', 'Reguler', 250000, 'Tersedia Kelas Pagi & Kelas Karyawan'),
  ('gelombang-3', 'prestasi', 'Jalur Prestasi', 'Beasiswa', 0, 'Beasiswa Biaya Kuliah hingga 50%'),
  ('gelombang-3', 'asing', 'Jalur Asing', 'International', 350000, 'Pendampingan Visa Pelajar & Matrikulasi Bahasa'),
  ('gelombang-4', 'undangan', 'Jalur Undangan', 'Tanpa Tes Tulis', 0, 'Bebas Tes Tulis + Gratis Formulir'),
  ('gelombang-4', 'umum', 'Jalur Umum', 'Reguler', 300000, 'Tersedia Kelas Pagi & Kelas Karyawan'),
  ('gelombang-4', 'prestasi', 'Jalur Prestasi', 'Beasiswa', 0, 'Beasiswa Biaya Kuliah hingga 25%'),
  ('gelombang-4', 'asing', 'Jalur Asing', 'International', 350000, 'Pendampingan Visa Pelajar & Matrikulasi Bahasa')
ON CONFLICT (wave_id, track_key) DO NOTHING;

INSERT INTO public.study_programs (id, tenant_slug, faculty, degree, name, accreditation, quota, filled, description)
VALUES
  ('ti', 'ibik57', 'Fakultas Ilmu Komputer', 'S1', 'Teknik Informatika', 'A', 120, 84, 'Rekayasa perangkat lunak, AI, dan keamanan siber.'),
  ('si', 'ibik57', 'Fakultas Ilmu Komputer', 'S1', 'Sistem Informasi', 'A', 100, 61, 'Analisis sistem bisnis, data analytics, dan tata kelola TI.'),
  ('m', 'ibik57', 'Fakultas Ekonomi', 'S1', 'Manajemen', 'Unggul', 150, 102, 'Kewirausahaan modern, pemasaran digital, dan manajemen keuangan.'),
  ('a', 'ibik57', 'Fakultas Ekonomi', 'S1', 'Akuntansi', 'Unggul', 150, 102, 'Audit digital, perpajakan, dan pelaporan keuangan korporasi.'),
  ('ik', 'ibik57', 'Fakultas Ilmu Sosial dan Ilmu Politik', 'S1', 'Ilmu Komunikasi', 'B', 80, 70, 'Komunikasi strategis, penyiaran digital, dan humas.'),
  ('ab', 'ibik57', 'Fakultas Ilmu Sosial dan Ilmu Politik', 'S1', 'Administrasi Bisnis', 'B', 80, 70, 'Manajemen operasional bisnis dan kebijakan korporat.')
ON CONFLICT (id) DO NOTHING;
