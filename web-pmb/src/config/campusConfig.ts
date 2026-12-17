// ============================================================================
// SINGLE SOURCE OF TRUTH (WHITE-LABEL TENANT CONFIGURATION)
// Ubah file ini saja untuk menyesuaikan branding, logo, jadwal, & prodi kampus.
// ============================================================================

export type WaveStatus = "OPEN" | "UPCOMING" | "CLOSED";
export type TrackKey = "undangan" | "umum" | "prestasi" | "asing";
export type AppStatus = "PENDING" | "VERIFIED" | "ACCEPTED" | "REJECTED";

export interface AdmissionTrack {
  key: TrackKey;
  name: string;
  badge: string;
  tagline: string;
  registrationFee: number;
  benefit: string;
  requirements: string[];
}

export interface AdmissionWave {
  id: string;
  waveNumber: number;
  shortTitle: string;
  title: string;
  periodLabel: string;
  startDate: string;
  endDate: string;
  examDate: string;
  announcementDate: string;
  status: WaveStatus;
  description: string;
  tracks: AdmissionTrack[];
}

export interface StudyProgram {
  id: string;
  faculty: string;
  name: string;
  degree: string;
  quota: number;
  filled: number;
  accreditation: string;
  description: string;
}

export interface ApplicantRecord {
  regNo: string;
  name: string;
  nik: string;
  programId: string;
  waveTitle?: string;
  trackName?: string;
  status: AppStatus;
}

const createStandardTracks = (
  umumFee: number,
  prestasiBenefit: string,
  undanganBenefit: string
): AdmissionTrack[] => [
  {
    key: "undangan",
    name: "Jalur Undangan",
    badge: "Tanpa Tes Tulis",
    tagline: "Seleksi khusus berbasis nilai rapor & rekomendasi sekolah mitra.",
    registrationFee: 0,
    benefit: undanganBenefit,
    requirements: [
      "Nilai rata-rata rapor semester 1–5 minimal 78",
      "Surat rekomendasi kepala sekolah / guru BK",
      "Bebas tes potensi akademik",
    ],
  },
  {
    key: "umum",
    name: "Jalur Umum",
    badge: "Reguler",
    tagline: "Pendaftaran reguler terbuka bagi seluruh lulusan SMA/SMK/MA.",
    registrationFee: umumFee,
    benefit: "Tersedia Kelas Pagi & Kelas Karyawan",
    requirements: [
      "Lulusan SMA / SMK / MA / Paket C sederajat",
      "Mengikuti Tes Potensi Akademik (TPA) Online",
      "Wawancara minat program studi",
    ],
  },
  {
    key: "prestasi",
    name: "Jalur Prestasi",
    badge: "Beasiswa",
    tagline: "Apresiasi prestasi akademik, olahraga, seni, dan keagamaan.",
    registrationFee: 0,
    benefit: prestasiBenefit,
    requirements: [
      "Sertifikat juara minimal tingkat Kota/Kabupaten",
      "Atau peringkat 1–5 besar paralel di sekolah",
      "Wawancara verifikasi portofolio prestasi",
    ],
  },
  {
    key: "asing",
    name: "Jalur Asing",
    badge: "International",
    tagline: "Penerimaan khusus Warga Negara Asing (WNA) & lulusan luar negeri.",
    registrationFee: 350000,
    benefit: "Pendampingan Visa Pelajar & Matrikulasi Bahasa",
    requirements: [
      "Paspor aktif & dokumen penyetaraan ijazah",
      "Sertifikat kemahiran Bahasa Indonesia / Inggris",
      "Wawancara daring bersama Kantor Urusan Internasional",
    ],
  },
];

export const campusConfig = {
  institution: {
    name: "Institut Bisnis dan Informatika Kosgoro 1957",
    shortName: "IBI-K57",
    headerSubtitle: "Institut Bisnis & Informatika Kosgoro 1957",
    logoInitials: "IBI-K57",
    // Simpan file logo kampus di folder: public/assets/
    // Gunakan nama file unik per kampus agar tidak tertukar antar tenant.
    logo: {
      src: "/assets/LOGO IBIK.png",
      alt: "Logo Institut Bisnis dan Informatika Kosgoro 1957",
    },
    // Foto/ilustrasi bangunan kampus untuk background Hero (otomatis dissolve saat di-scroll)
    // Ganti dengan foto gedung kampus asli Anda di folder public/assets/ (misal: "/assets/gedung-ibik57.jpg")
    heroBackground: {
      src: "/assets/graha kosgoro.jpeg",
      alt: "Gedung Kampus Institut Bisnis dan Informatika Kosgoro 1957",
      opacity: 0.28,
    },
    heroBadge: "Portal Resmi Admisi Mahasiswa Baru",
    heroHeadlineTop: "Wujudkan Masa Depan Cemerlang",
    heroHeadlineHighlight: "Bersama IBI-K57",
    tagline:
      "Bergabunglah di lingkungan akademik modern yang adaptif terhadap industri digital, bisnis kreatif, dan kewirausahaan.",
    academicYear: "2027/2028",
    address:
      "Jl. Moch. Kahfi II No.33, RT.1/RW.5, Srengseng Sawah, Kec. Jagakarsa, Kota Jakarta Selatan, DKI Jakarta 13550",
    email: "pmbibik57@gmail.com",
    whatsapp: "6285283085003",
  },

  // 4 Gelombang Pendaftaran — Masing-masing memiliki 4 Jalur (Undangan, Umum, Prestasi, Asing)
  waves: [
    {
      id: "gelombang-1",
      waveNumber: 1,
      shortTitle: "Gelombang 1",
      title: "Gelombang 1 — Early Bird",
      periodLabel: "05 Jan – 31 Mar 2027",
      startDate: "2027-01-05",
      endDate: "2027-03-31",
      examDate: "03 April 2027",
      announcementDate: "07 April 2027",
      status: "CLOSED" as WaveStatus,
      description:
        "Periode pembukaan awal dengan potongan biaya pengembangan pendidikan terbesar dan kuota beasiswa penuh.",
      tracks: createStandardTracks(
        150000,
        "Beasiswa Biaya Kuliah hingga 100%",
        "Potongan DPP 40% + Gratis Formulir"
      ),
    },
    {
      id: "gelombang-2",
      waveNumber: 2,
      shortTitle: "Gelombang 2",
      title: "Gelombang 2 — Reguler Utama",
      periodLabel: "01 Apr – 30 Jun 2027",
      startDate: "2027-04-01",
      endDate: "2027-06-30",
      examDate: "03 Juli 2027",
      announcementDate: "07 Juli 2027",
      status: "OPEN" as WaveStatus,
      description:
        "Gelombang utama pendaftaran mahasiswa baru tahun akademik 2027/2028 untuk seluruh program studi.",
      tracks: createStandardTracks(
        250000,
        "Beasiswa Biaya Kuliah hingga 75%",
        "Potongan DPP 25% + Gratis Formulir"
      ),
    },
    {
      id: "gelombang-3",
      waveNumber: 3,
      shortTitle: "Gelombang 3",
      title: "Gelombang 3 — Reguler Lanjutan",
      periodLabel: "01 Jul – 15 Agu 2027",
      startDate: "2027-07-01",
      endDate: "2027-08-15",
      examDate: "18 Agustus 2027",
      announcementDate: "21 Agustus 2027",
      status: "UPCOMING" as WaveStatus,
      description:
        "Kesempatan pendaftaran lanjutan bagi lulusan baru setelah pengumuman seleksi nasional.",
      tracks: createStandardTracks(
        250000,
        "Beasiswa Biaya Kuliah hingga 50%",
        "Potongan DPP 15% + Gratis Formulir"
      ),
    },
    {
      id: "gelombang-4",
      waveNumber: 4,
      shortTitle: "Gelombang 4",
      title: "Gelombang 4 — Penutup & Percepatan",
      periodLabel: "16 Agu – 15 Sep 2027",
      startDate: "2027-08-16",
      endDate: "2027-09-15",
      examDate: "One-Day Service (Tes Langsung)",
      announcementDate: "Maksimal 2x24 Jam",
      status: "UPCOMING" as WaveStatus,
      description:
        "Gelombang terakhir menjelang awal perkuliahan dengan sistem layanan seleksi cepat (One-Day Service).",
      tracks: createStandardTracks(
        300000,
        "Beasiswa Biaya Kuliah hingga 25%",
        "Bebas Tes Tulis + Gratis Formulir"
      ),
    },
  ] satisfies AdmissionWave[],

  programs: [
    {
      id: "ti",
      faculty: "Fakultas Ilmu Komputer",
      name: "Teknik Informatika",
      degree: "S1",
      quota: 120,
      filled: 84,
      accreditation: "A",
      description: "Rekayasa perangkat lunak, kecerdasan buatan (AI), dan keamanan siber.",
    },
    {
      id: "si",
      faculty: "Fakultas Ilmu Komputer",
      name: "Sistem Informasi",
      degree: "S1",
      quota: 100,
      filled: 61,
      accreditation: "A",
      description: "Analisis sistem bisnis, data analytics, dan tata kelola TI perusahaan.",
    },
    {
      id: "m",
      faculty: "Fakultas Ekonomi",
      name: "Manajemen",
      degree: "S1",
      quota: 150,
      filled: 102,
      accreditation: "Unggul",
      description: "Kewirausahaan modern, pemasaran digital, dan manajemen keuangan.",
    },
    {
      id: "a",
      faculty: "Fakultas Ekonomi",
      name: "Akuntansi",
      degree: "S1",
      quota: 150,
      filled: 102,
      accreditation: "Unggul",
      description: "Audit digital, perpajakan, dan pelaporan keuangan korporasi.",
    },
    {
      id: "ik",
      faculty: "Fakultas Ilmu Sosial dan Ilmu Politik",
      name: "Ilmu Komunikasi",
      degree: "S1",
      quota: 80,
      filled: 70,
      accreditation: "B",
      description: "Komunikasi strategis, penyiaran digital, dan hubungan masyarakat.",
    },
    {
      id: "ab",
      faculty: "Fakultas Ilmu Sosial dan Ilmu Politik",
      name: "Administrasi Bisnis",
      degree: "S1",
      quota: 80,
      filled: 70,
      accreditation: "B",
      description: "Manajemen operasional bisnis, ekspor-impor, dan kebijakan korporat.",
    },
  ] satisfies StudyProgram[],

  requirements: [
    "Pas Foto Formal 3x4 (Latar Merah/Biru)",
    "Scan Ijazah Terakhir / Surat Keterangan Lulus (SKL)",
    "Scan Nilai Rapor Semester 1–5",
    "Scan KTP / Kartu Keluarga (KK)",
  ],

  initialApplicants: [
    {
      regNo: "PMB-2027-001",
      name: "Aisyah Putri",
      nik: "3174010101050001",
      programId: "ti",
      waveTitle: "Gelombang 2",
      trackName: "Jalur Undangan",
      status: "VERIFIED",
    },
    {
      regNo: "PMB-2027-002",
      name: "Budi Santoso",
      nik: "3174010202050002",
      programId: "si",
      waveTitle: "Gelombang 2",
      trackName: "Jalur Umum",
      status: "PENDING",
    },
    {
      regNo: "PMB-2027-003",
      name: "Citra Lestari",
      nik: "3174010303050003",
      programId: "ik",
      waveTitle: "Gelombang 1",
      trackName: "Jalur Prestasi",
      status: "ACCEPTED",
    },
    {
      regNo: "PMB-2027-004",
      name: "Dimas Pratama",
      nik: "3174010404050004",
      programId: "m",
      waveTitle: "Gelombang 1",
      trackName: "Jalur Umum",
      status: "REJECTED",
    },
    {
      regNo: "PMB-2027-005",
      name: "Eka Wulandari",
      nik: "3174010505050005",
      programId: "a",
      waveTitle: "Gelombang 2",
      trackName: "Jalur Umum",
      status: "PENDING",
    },
  ] satisfies ApplicantRecord[],
};

export function rupiah(amount: number): string {
  if (amount === 0) return "Gratis";
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}
