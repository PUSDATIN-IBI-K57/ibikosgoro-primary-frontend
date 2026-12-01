const STORAGE_KEY = 'ibik_site_config_v2';

const DEFAULT_SITE_DATA = {
  hero: {
    badge: "Penerimaan Mahasiswa Baru T.A. 2026/2027 Dibuka",
    title: "Bangun Karier Digital & Bisnis yang Siap Menghadapi Dunia Kerja",
    subtitle: "Kuliah di Institut Bisnis dan Informatika Kosgoro 1957 dengan kurikulum aplikatif, bimbingan praktisi industri, serta ekosistem kewirausahaan yang mendukung langkahmu sejak semester awal.",
    stat1Label: "Ekonomi, FISIP & Ilmu Komputer",
    stat2Label: "Terakreditasi BAN-PT",
    stat3Num: "100%",
    stat3Label: "Praktik, Riset & Inkubasi",
    heroImage: "assets/images/gedung.jpg",
    campusBadgeTitle: "Kampus Strategis Jakarta Selatan",
    campusBadgeSub: "Jl. M. Kahfi II No. 33, Lenteng Agung, Jagakarsa"
  },
  keunggulan: [
    { icon: "bi-laptop", title: "Kurikulum Aplikatif", desc: "Materi perkuliahan menggabungkan penguasaan teknologi informasi, analisis bisnis, dan studi kasus industri terkini." },
    { icon: "bi-rocket-takeoff", title: "Inkubasi Wirausaha", desc: "Pendampingan pengembangan bisnis mahasiswa sejak bangku kuliah melalui jejaring ekosistem Kosgoro 1957." },
    { icon: "bi-people", title: "Jadwal Fleksibel", desc: "Tersedia pilihan kelas reguler maupun kelas karyawan yang memudahkan mahasiswa kuliah sambil bekerja." },
    { icon: "bi-award", title: "Akses Beasiswa & Karier", desc: "Dukungan beragam jalur beasiswa prestasi serta fasilitas penyaluran magang dan karier melalui LPK kampus." }
  ],
  tentang: {
    eyebrow: "Tentang IBIK 1957",
    title: "Sinergi Bisnis, Teknologi, dan Kepemimpinan",
    desc: "Institut Bisnis dan Informatika Kosgoro 1957 mencetak talenta digital dan wirausaha muda melalui integrasi kurikulum berbasis industri, riset terapan, dan jejaring kolaborasi nasional.",
    year: "1957",
    tagline: "Warisan Nilai & Inovasi",
    aboutImage: "assets/images/gedung.jpg"
  },
  profil: {
    sejarah: "Institut Bisnis dan Informatika Kosgoro 1957 (IBIK 1957) didirikan di bawah naungan Yayasan Universitas Kosgoro 1957 sebagai wujud komitmen dalam mencerdaskan kehidupan bangsa melalui pendidikan tinggi yang berkualitas, adaptif terhadap transformasi digital, dan berdaya saing global.",
    visi: "Menjadi Institut Bisnis dan Informatika unggulan di tingkat nasional yang berjiwa kewirausahaan dan berdaya saing pada tahun 2030.",
    misi: [
      "Menyelenggarakan pendidikan tinggi unggulan di bidang bisnis, informatika, dan ilmu sosial yang relevan dengan kebutuhan industri.",
      "Melaksanakan penelitian bereputasi yang berorientasi pada inovasi dan pemecahan masalah masyarakat.",
      "Menerapkan pengabdian kepada masyarakat secara berkelanjutan berbasis penerapan ilmu pengetahuan dan teknologi.",
      "Membangun jejaring kemitraan strategis dengan dunia usaha, dunia industri, dan institusi pendidikan nasional maupun internasional."
    ],
    tujuan: [
      "Menghasilkan lulusan yang menguasai kompetensi teknis, kepemimpinan digital, dan memiliki integritas moral tinggi.",
      "Mendorong lahirnya wirausaha muda berbasis teknologi (technopreneur) sejak masa perkuliahan.",
      "Meningkatkan tata kelola perguruan tinggi yang transparan, akuntabel, dan berbasis sistem digital terpadu."
    ],
    pimpinan: [
      { name: "Dr. H. Haswan Yunaz, M.Si., M.M.", role: "Rektor IBIK 1957", photo: "https://i.pravatar.cc/300?img=60" },
      { name: "Dr. Ir. Suryo Wibowo, M.T.", role: "Wakil Rektor Bidang Akademik", photo: "https://i.pravatar.cc/300?img=52" },
      { name: "Dra. Ratna Dewi, M.M.", role: "Wakil Rektor Bidang Keuangan & SDM", photo: "https://i.pravatar.cc/300?img=47" }
    ]
  },
  fakultas: [
    {
      id: "fasilkom",
      name: "Fakultas Ilmu Komputer",
      shortName: "FASILKOM",
      tagline: "Mencetak Inovator Teknologi, AI, dan Rekayasa Perangkat Lunak",
      dekan: { name: "Filda Anggelia, S.Kom., MMSI", role: "Dekan Fakultas Ilmu Komputer", photo: "assets/images/logo.jpg" },
      kaprodi: [
        { name: "Andi Pratama, S.Kom., M.T.I.", role: "Kaprodi S1 Teknik Informatika", photo: "https://i.pravatar.cc/300?img=12" },
        { name: "Siti Rahmawati, S.Kom., M.MSI.", role: "Kaprodi S1 Sistem Informasi", photo: "https://i.pravatar.cc/300?img=5" }
      ],
      prodi: [
        {
          slug: "teknik-informatika",
          name: "S1 Teknik Informatika",
          desc: "Fokus rekayasa perangkat lunak, AI, IoT, dan keamanan jaringan.",
          fullDesc: "Mempelajari perancangan arsitektur perangkat lunak modern, pengembangan aplikasi web & mobile, kecerdasan buatan (AI), Internet of Things (IoT), serta keamanan siber berbasis kebutuhan industri.",
          career: ["Software Engineer", "Fullstack Developer", "AI & Data Specialist", "IoT & Network Engineer"]
        },
        {
          slug: "sistem-informasi",
          name: "S1 Sistem Informasi",
          desc: "Integrasi ilmu komputasi, manajemen data, dan analisis bisnis.",
          fullDesc: "Menjembatani kebutuhan bisnis perusahaan dengan solusi teknologi informasi melalui analisis sistem, tata kelola database, manajemen proyek TI, dan perencanaan arsitektur enterprise.",
          career: ["System Analyst", "IT Product Manager", "Business Intelligence", "Database Administrator"]
        }
      ],
      dosen: [
        { name: "Dr. Ir. Budi Santoso, M.Kom.", bidang: "Kecerdasan Buatan", link: "https://scholar.google.com" },
        { name: "Andi Pratama, S.Kom., M.T.I.", bidang: "Rekayasa Perangkat Lunak", link: "https://scholar.google.com" },
        { name: "Siti Rahmawati, S.Kom., M.MSI.", bidang: "Sistem Informasi Enterprise", link: "https://scholar.google.com" },
        { name: "Rizky Ramadhan, M.Kom.", bidang: "Jaringan & IoT", link: "https://scholar.google.com" },
        { name: "Dian Kusuma, M.Cs.", bidang: "Data Science", link: "https://scholar.google.com" }
      ]
    },
    {
      id: "ekonomi",
      name: "Fakultas Ekonomi",
      shortName: "FE",
      tagline: "Membentuk Pemimpin Bisnis Modern, Analis Keuangan, & Technopreneur",
      dekan: { name: "Dr. Hendra Wijaya, S.E., M.M.", role: "Dekan Fakultas Ekonomi", photo: "https://i.pravatar.cc/300?img=33" },
      kaprodi: [
        { name: "Rina Marlina, S.E., M.M.", role: "Kaprodi S1 Manajemen", photo: "https://i.pravatar.cc/300?img=9" },
        { name: "Ahmad Fauzan, S.E., M.Ak., CA.", role: "Kaprodi S1 Akuntansi", photo: "https://i.pravatar.cc/300?img=14" }
      ],
      prodi: [
        {
          slug: "manajemen",
          name: "S1 Manajemen",
          desc: "Strategi pemasaran digital, manajemen keuangan, dan kewirausahaan.",
          fullDesc: "Membekali mahasiswa dengan kemampuan pengambilan keputusan strategis di bidang pemasaran digital, manajemen operasional, sumber daya manusia, dan inkubasi bisnis rintisan.",
          career: ["Business Analyst", "Digital Marketing Strategist", "Entrepreneur", "Operations Manager"]
        },
        {
          slug: "akuntansi",
          name: "S1 Akuntansi",
          desc: "Audit keuangan, sistem informasi akuntansi, dan perpajakan.",
          fullDesc: "Fokus pada penyusunan laporan keuangan standar, pemeriksaan audit independen, perencanaan perpajakan korporasi, serta pemanfaatan software akuntansi modern.",
          career: ["Auditor Keuangan", "Financial Analyst", "Tax Consultant", "Accounting Specialist"]
        }
      ],
      dosen: [
        { name: "Dr. Hendra Wijaya, S.E., M.M.", bidang: "Manajemen Strategis", link: "https://scholar.google.com" },
        { name: "Rina Marlina, S.E., M.M.", bidang: "Pemasaran Digital", link: "https://scholar.google.com" },
        { name: "Ahmad Fauzan, S.E., M.Ak., CA.", bidang: "Audit & Perpajakan", link: "https://scholar.google.com" }
      ]
    },
    {
      id: "fisip",
      name: "Fakultas Ilmu Sosial dan Politik",
      shortName: "FISIP",
      tagline: "Pusat Pengembangan Komunikasi Kreatif & Tata Kelola Bisnis",
      dekan: { name: "Dr. Maya Anggraini, S.Sos., M.Si.", role: "Dekan FISIP", photo: "https://i.pravatar.cc/300?img=20" },
      kaprodi: [
        { name: "Dimas Saputra, S.I.Kom., M.I.Kom.", role: "Kaprodi S1 Ilmu Komunikasi", photo: "https://i.pravatar.cc/300?img=15" },
        { name: "Nadia Putri, S.A.B., M.A.B.", role: "Kaprodi S1 Administrasi Bisnis", photo: "https://i.pravatar.cc/300?img=25" }
      ],
      prodi: [
        {
          slug: "ilmu-komunikasi",
          name: "S1 Ilmu Komunikasi",
          desc: "Public relations, produksi media kreatif, dan penyiaran digital.",
          fullDesc: "Mengasah keahlian komunikasi strategis, manajemen reputasi korporat (PR), produksi konten kreatif multi-platform, serta penyiaran digital modern.",
          career: ["Public Relations", "Content Strategist", "Corporate Communication", "Media Planner"]
        },
        {
          slug: "administrasi-bisnis",
          name: "S1 Administrasi Bisnis",
          desc: "Tata kelola operasional perusahaan dan kebijakan pasar.",
          fullDesc: "Mempelajari tata kelola administrasi korporasi, pengembangan kemitraan bisnis, analisis kebijakan pasar, dan pelayanan pelanggan profesional.",
          career: ["Corporate Administrator", "Business Development", "Project Coordinator", "Market Analyst"]
        }
      ],
      dosen: [
        { name: "Dr. Maya Anggraini, S.Sos., M.Si.", bidang: "Komunikasi Organisasi", link: "https://scholar.google.com" },
        { name: "Dimas Saputra, S.I.Kom., M.I.Kom.", bidang: "Media Digital & PR", link: "https://scholar.google.com" },
        { name: "Nadia Putri, S.A.B., M.A.B.", bidang: "Kebijakan & Tata Kelola Bisnis", link: "https://scholar.google.com" }
      ]
    }
  ],
  biro: [
    {
      id: "baak",
      name: "BAAK",
      fullName: "Biro Administrasi Akademik & Kemahasiswaan",
      icon: "bi-mortarboard",
      shortDesc: "Layanan registrasi akademik, KRS, jadwal perkuliahan, wisuda, dan pembinaan kemahasiswaan.",
      desc: "Biro Administrasi Akademik dan Kemahasiswaan (BAAK) bertanggung jawab dalam penyelenggaraan administrasi pendidikan, registrasi mahasiswa baru dan lama, pengisian Kartu Rencana Studi (KRS), penerbitan transkrip nilai, serta koordinasi kegiatan kemahasiswaan dan beasiswa.",
      layanan: [
        "Registrasi & Verifikasi Mahasiswa Baru",
        "Pengelolaan Jadwal Perkuliahan & Ujian",
        "Layanan Surat Keterangan Aktif Kuliah & Transkrip",
        "Administrasi Wisuda & Beasiswa Kemahasiswaan"
      ]
    },
    {
      id: "bauk",
      name: "BAUK",
      fullName: "Biro Administrasi Umum & Keuangan",
      icon: "bi-bank",
      shortDesc: "Pengelolaan sarana prasarana kampus, aset institusi, SDM, dan administrasi keuangan.",
      desc: "Biro Administrasi Umum dan Keuangan (BAUK) mengelola seluruh aspek operasional sarana prasarana perkuliahan, pemeliharaan fasilitas laboratorium dan ruang kelas, administrasi kepegawaian, serta layanan pembayaran biaya pendidikan mahasiswa.",
      layanan: [
        "Layanan Administrasi Pembayaran & Cicilan Kuliah",
        "Pengelolaan & Peminjaman Fasilitas Kampus",
        "Administrasi Sumber Daya Manusia & Umum",
        "Pemeliharaan Infrastruktur & Keamanan Kampus"
      ]
    },
    {
      id: "lpbp",
      name: "LPBP",
      fullName: "Lembaga Penelitian & Pengabdian Masyarakat",
      icon: "bi-lightbulb",
      shortDesc: "Pusat koordinasi riset terapan dosen-mahasiswa, publikasi jurnal, dan pengabdian masyarakat.",
      desc: "Lembaga Penelitian dan Pengabdian Masyarakat (LPBP) memfasilitasi pengembangan riset inovatif bagi dosen dan mahasiswa, pengelolaan jurnal ilmiah institusi, pendaftaran Hak Kekayaan Intelektual (HKI), serta program Kuliah Kerja Nyata (KKN) dan PKM nasional maupun internasional.",
      layanan: [
        "Pendanaan & Pendampingan Hibah Penelitian",
        "Koordinasi Program PKM & KKN Mahasiswa",
        "Penerbitan Jurnal Ilmiah & Prosiding Seminar",
        "Fasilitasi Pendaftaran HKI & Paten"
      ]
    },
    {
      id: "lpm",
      name: "LPM",
      fullName: "Lembaga Penjaminan Mutu",
      icon: "bi-patch-check",
      shortDesc: "Pengawal standar mutu pendidikan tinggi, audit mutu internal, dan akreditasi BAN-PT/LAM.",
      desc: "Lembaga Penjaminan Mutu (LPM) memastikan seluruh proses pembelajaran, penelitian, dan tata kelola institusi berjalan sesuai Sistem Penjaminan Mutu Internal (SPMI) serta standar akreditasi nasional.",
      layanan: [
        "Audit Mutu Internal (AMI) Berkala",
        "Pendampingan Akreditasi Institusi & Program Studi",
        "Evaluasi Kinerja Pembelajaran & Kepuasan Mahasiswa",
        "Penyusunan Dokumen Standar Mutu Akademik"
      ]
    },
    {
      id: "lpk",
      name: "LPK",
      fullName: "Lembaga Pengembangan Karir",
      icon: "bi-briefcase",
      shortDesc: "Jembatan karier mahasiswa melalui pelatihan kesiapan kerja, magang industri, dan tracer study.",
      desc: "Lembaga Pengembangan Karir (LPK) membantu mahasiswa dan alumni mempersiapkan diri memasuki dunia profesional melalui pelatihan soft skills, bursa kerja (job fair), penempatan magang bersertifikat, dan jejaring alumni.",
      layanan: [
        "Penyaluran Magang Industri & Kampus Merdeka",
        "Career Coaching, Review CV & Simulasi Wawancara",
        "Campus Hiring & Kemitraan Perusahaan",
        "Pengelolaan Tracer Study & Jejaring Alumni"
      ]
    }
  ],
  berita: [
    {
      id: "b1",
      title: "Mahasiswa IBIK 1957 Raih Penghargaan Inovasi IoT Tingkat Nasional",
      category: "Prestasi",
      date: "12 November 2026",
      image: "assets/images/gedung.jpg",
      excerpt: "Tim mahasiswa Fakultas Ilmu Komputer berhasil mengembangkan purwarupa sistem deteksi dini kebocoran air berbasis mikrokontroler dan notifikasi real-time.",
      content: "Tim mahasiswa Fakultas Ilmu Komputer Institut Bisnis dan Informatika Kosgoro 1957 kembali menorehkan prestasi membanggakan di tingkat nasional melalui karya purwarupa sistem peringatan dini berbasis Internet of Things (IoT). Inovasi ini dirancang untuk memantau potensi kebocoran air secara otomatis serta mengirimkan peringatan langsung ke perangkat seluler pengguna."
    },
    {
      id: "b2",
      title: "Seminar Nasional Transformasi Digital & Kewirausahaan Muda 2026",
      category: "Akademik",
      date: "4 November 2026",
      image: "assets/images/gedung.jpg",
      excerpt: "Menghadirkan praktisi industri teknologi dan perbankan untuk membekali mahasiswa dengan strategi membangun startup digital berkelanjutan.",
      content: "Institut Bisnis dan Informatika Kosgoro 1957 menyelenggarakan Seminar Nasional bertema akselerasi talenta digital dan kewirausahaan muda. Kegiatan ini mempertemukan mahasiswa lintas fakultas dengan para pemimpin industri guna membahas kesiapan karier di era ekonomi digital."
    },
    {
      id: "b3",
      title: "Delegasi Pengabdian Masyarakat Internasional IBIK 1957 di Kuala Lumpur",
      category: "Kemahasiswaan",
      date: "28 Oktober 2026",
      image: "assets/images/gedung.jpg",
      excerpt: "Mahasiswa dan dosen melaksanakan program literasi teknologi serta pelestarian budaya Nusantara bersama komunitas pendidikan di Malaysia.",
      content: "Delegasi sivitas akademika IBIK 1957 telah merampungkan rangkaian kegiatan pengabdian masyarakat internasional di Kuala Lumpur dan Klang, Malaysia. Program mencakup pelatihan keterampilan digital dasar, edukasi karakter, serta pengenalan seni budaya tradisional Indonesia kepada para siswa."
    },
    {
      id: "b4",
      title: "Penandatanganan Kerja Sama Magang & Rekrutmen dengan Mitra Korporasi",
      category: "Kerjasama",
      date: "15 Oktober 2026",
      image: "assets/images/gedung.jpg",
      excerpt: "Perluasan jaringan kemitraan strategis guna membuka akses magang bersertifikat dan penyerapan lulusan di berbagai sektor industri.",
      content: "IBIK 1957 resmi memperluas kerja sama strategis dengan sejumlah mitra perusahaan teknologi, keuangan, dan media. Kolaborasi ini mencakup penyelarasan kurikulum berbasis kebutuhan industri, program magang mahasiswa, hingga rekrutmen langsung bagi lulusan."
    }
  ],
  ormawaList: [
    { name: "HIMSISKO", type: "Himpunan" },
    { name: "HIMIF", type: "Himpunan" },
    { name: "HIMMA", type: "Himpunan" },
    { name: "HIMATA", type: "Himpunan" },
    { name: "HIMAKOM", type: "Himpunan" },
    { name: "ABA", type: "Himpunan" },
    { name: "UKM Mechatronika", type: "UKM" },
    { name: "UKM Olahraga", type: "UKM" },
    { name: "Wiradaka", type: "UKM" },
    { name: "English Club", type: "UKM" },
    { name: "KSR", type: "UKM" },
    { name: "UKM Kesenian", type: "UKM" }
  ],
  ormawaActivities: [
    {
      id: "act-1",
      orgName: "UKM Mechatronika",
      orgType: "UKM",
      date: "10 November 2026",
      title: "Smart Agriculture IoT Workshop: Otomatisasi Monitoring Lahan Berbasis Mikrokontroler",
      image: "assets/images/gedung.jpg",
      excerpt: "Pelatihan perakitan sensor kelembapan tanah dan kendali mikrokontroler ESP32 bagi mahasiswa lintas program studi.",
      content: "UKM Mechatronika menyelenggarakan workshop teknis seputar implementasi Internet of Things untuk sektor pertanian cerdas. Peserta mempraktikkan langsung pembacaan data sensor dan pengiriman notifikasi secara real-time."
    },
    {
      id: "act-2",
      orgName: "UKM Olahraga",
      orgType: "UKM",
      date: "2 November 2026",
      title: "Sport Fest IBIK 1957 FunCup: Kompetisi Futsal & Badminton Antar-Pelajar Se-Jabodetabek",
      image: "assets/images/gedung.jpg",
      excerpt: "Ajang turnamen olahraga tahunan yang mempertemukan tim futsal dan bulu tangkis tingkat SMA/SMK serta mahasiswa.",
      content: "UKM Olahraga sukses menggelar turnamen Sport Fest FunCup yang diikuti puluhan tim dari berbagai sekolah dan kampus di Jabodetabek untuk mempererat sportivitas dan jejaring antar-pelajar."
    },
    {
      id: "act-3",
      orgName: "HIMIF",
      orgType: "Himpunan",
      date: "24 Oktober 2026",
      title: "Bootcamp Web & Computer Vision: Membangun Aplikasi Deteksi Citra dengan OpenCV",
      image: "assets/images/gedung.jpg",
      excerpt: "Kelas intensif pengolahan citra digital dan pengembangan aplikasi web modern untuk mahasiswa Teknik Informatika.",
      content: "Himpunan Mahasiswa Teknik Informatika (HIMIF) mengadakan sesi praktik pengolahan citra digital menggunakan pustaka OpenCV serta integrasi antarmuka web modern sebagai bekal proyek tugas akhir."
    },
    {
      id: "act-4",
      orgName: "HIMSISKO",
      orgType: "Himpunan",
      date: "18 Oktober 2026",
      title: "Product Design & System Analysis Clinic Bersama Praktisi Startup Digital",
      image: "assets/images/gedung.jpg",
      excerpt: "Bedah studi kasus perancangan arsitektur sistem informasi perusahaan dan pengalaman pengguna aplikasi.",
      content: "HIMSISKO menghadirkan praktisi analis sistem untuk membimbing mahasiswa menyusun dokumentasi kebutuhan perangkat lunak dan prototipe antarmuka aplikasi bisnis."
    },
    {
      id: "act-5",
      orgName: "HIMMA",
      orgType: "Himpunan",
      date: "11 Oktober 2026",
      title: "Business Plan Challenge & Bazar Kewirausahaan Mahasiswa Ekonomi",
      image: "assets/images/gedung.jpg",
      excerpt: "Kompetisi pitching model bisnis kreatif sekaligus pameran produk kuliner dan kriya karya mahasiswa Manajemen.",
      content: "Himpunan Mahasiswa Manajemen (HIMMA) memfasilitasi mahasiswa menguji kelayakan model bisnis secara langsung melalui gelar produk kampus dan sesi presentasi di hadapan mentor bisnis."
    },
    {
      id: "act-6",
      orgName: "English Club",
      orgType: "UKM",
      date: "14 September 2026",
      title: "English Debate & TOEFL Preparation Session untuk Mahasiswa Lintas Jurusan",
      image: "assets/images/gedung.jpg",
      excerpt: "Sesi latihan debat bahasa Inggris serta pembahasan strategi peningkatan skor TOEFL bersama mentor.",
      content: "English Club IBIK 1957 rutin mengadakan forum diskusi berbahasa Inggris dan kelas persiapan sertifikasi kemampuan bahasa untuk mendukung peluang karier internasional."
    }
  ],
  pedoman: [
    {
      id: "ped-1",
      category: "Akademik",
      title: "Buku Pedoman Akademik & Kurikulum Sarjana (S1) T.A. 2026/2027",
      desc: "Panduan lengkap sistem kredit semester (SKS), evaluasi studi, cuti akademik, dan kelulusan.",
      year: "2026",
      file: "#"
    },
    {
      id: "ped-2",
      category: "Tugas Akhir",
      title: "Pedoman Penulisan Skripsi, Proyek Akhir & Publikasi Ilmiah",
      desc: "Standar tata tulis, format sitasi, sistematika proposal, dan prosedur sidang tugas akhir mahasiswa.",
      year: "2026",
      file: "#"
    },
    {
      id: "ped-3",
      category: "Kemahasiswaan",
      title: "Pedoman Organisasi Kemahasiswaan (Ormawa) & Tata Tertib Kampus",
      desc: "Aturan penyelenggaraan kegiatan HMJ/UKM, pengajuan proposal dana kegiatan, dan etika berorganisasi.",
      year: "2026",
      file: "#"
    },
    {
      id: "ped-4",
      category: "Penelitian",
      title: "Panduan Hibah Penelitian & Pengabdian Kepada Masyarakat (LPBP)",
      desc: "Ketentuan pengusulan proposal riset internal, PKM, dan pelaporan luaran penelitian dosen maupun mahasiswa.",
      year: "2026",
      file: "#"
    }
  ],
  kodeEtik: {
    mahasiswa: {
      title: "Kode Etik Mahasiswa",
      subtitle: "Norma Moral, Integritas Akademik & Tata Krama Civitas Akademika",
      intro: "Setiap mahasiswa Institut Bisnis dan Informatika Kosgoro 1957 berkewajiban menjunjung tinggi norma integritas akademik, menghormati sesama sivitas akademika, serta menjaga nama baik almamater di dalam maupun di luar lingkungan kampus.",
      points: [
        "Menjunjung tinggi kejujuran akademik dengan menghindari plagiarisme, kecurangan ujian, dan pemalsuan dokumen.",
        "Menghormati dosen, tenaga kependidikan, serta sesama mahasiswa tanpa diskriminasi suku, agama, ras, maupun golongan.",
        "Berpakaian sopan, rapi, dan mematuhi ketentuan tata tertib selama mengikuti perkuliahan maupun kegiatan kampus.",
        "Menjaga kebersihan, ketertiban, serta merawat sarana prasarana laboratorium dan fasilitas pendidikan kampus.",
        "Menggunakan media sosial dan teknologi informasi secara bijak, etis, dan bertanggung jawab."
      ]
    },
    dosen: {
      title: "Kode Etik Dosen",
      subtitle: "Prinsip Profesionalisme Pengajaran, Penelitian & Pengabdian Masyarakat",
      intro: "Dosen IBIK 1957 berkomitmen menjalankan Tridharma Perguruan Tinggi dengan prinsip kejujuran ilmiah, objektivitas, keteladanan moral, dan dedikasi penuh terhadap kemajuan ilmu pengetahuan.",
      points: [
        "Melaksanakan proses pembelajaran secara objektif, adil, transparan, dan berorientasi pada pengembangan potensi mahasiswa.",
        "Menjunjung tinggi kebebasan akademik serta integritas ilmiah dalam setiap publikasi penelitian dan pengabdian masyarakat.",
        "Menjaga hubungan profesional yang bermartabat dengan mahasiswa serta menghindari konflik kepentingan.",
        "Terus mengembangkan kompetensi keilmuan dan metodologi pengajaran sesuai perkembangan teknologi dan industri."
      ]
    },
    karyawan: {
      title: "Kode Etik Tenaga Kependidikan & Karyawan",
      subtitle: "Pelayanan Prima, Integritas & Akuntabilitas Kerja Institusi",
      intro: "Seluruh Tenaga Kependidikan (Tendik) dan karyawan IBIK 1957 mematuhi standar integritas pelayanan publik, kerahasiaan data institusi, objektivitas, serta akuntabilitas kerja operasional.",
      points: [
        "Memberikan pelayanan administrasi yang ramah, cepat, akurat, dan transparan kepada mahasiswa, dosen, dan masyarakat.",
        "Menjaga kerahasiaan dokumen, arsip akademik, dan sistem informasi institusi sesuai kewenangan jabatan.",
        "Bekerja secara disiplin, kolaboratif, dan bertanggung jawab dalam mendukung kelancaran operasional kampus.",
        "Menolak segala bentuk gratifikasi atau tindakan yang bertentangan dengan tata kelola institusi yang baik."
      ]
    }
  },
  layanan: [
    {
      icon: "bi-person-plus-fill",
      title: "Portal Penerimaan Mahasiswa Baru (PMB)",
      desc: "Pendaftaran mahasiswa baru online, informasi jalur beasiswa, jadwal seleksi, dan status kelulusan.",
      url: "https://pmb.ibi-k57.ac.id/",
      badge: "Admisi Online"
    },
    {
      icon: "bi-pc-display",
      title: "Website Sistem Laboran",
      desc: "Akses jadwal praktikum, modul laboratorium komputer & mekatronika, serta peminjaman perangkat lab.",
      url: "https://laboran.ibi-k57.ac.id/",
      badge: "Laboratorium"
    },
    {
      icon: "bi-book-half",
      title: "Perpustakaan Digital (E-Library)",
      desc: "Katalog buku online (OPAC), akses e-journal nasional/internasional, dan repositori tugas akhir.",
      url: "https://perpustakaan.ibi-k57.ac.id/",
      badge: "Perpustakaan"
    },
    {
      icon: "bi-globe2",
      title: "Portal Akademik & Layanan Eksternal",
      desc: "Sistem informasi akademik terpadu untuk pengisian KRS, kartu hasil studi (KHS), dan presensi kuliah.",
      url: "https://layanan3.ibi-k57.ac.id/",
      badge: "SIAKAD"
    }
  ],
  kontak: {
    address: "Jl. M. Kahfi II No. 33, Lenteng Agung, Jagakarsa, Jakarta Selatan 12610",
    phone: "(021) 7888899",
    whatsapp: "6281288881957",
    email: "info@ibi-k57.ac.id",
    hours: "Senin - Jumat: 08.00 - 16.00 WIB | Sabtu: 08.00 - 14.00 WIB",
    instagram: "https://instagram.com/ibik1957_official",
    mapsEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3965.34091924614!2d106.8242!3d-6.3508!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMjEnMDIuOSJTIDEwNsKwNDknMjcuMSJF!5e0!3m2!1sid!2sid!4v1620000000000!5m2!1sid!2sid"
  }
};

function mergeWithDefaults(saved, defaults) {
  if (Array.isArray(defaults)) {
    return Array.isArray(saved) ? saved : JSON.parse(JSON.stringify(defaults));
  }
  if (defaults && typeof defaults === 'object') {
    const result = {};
    const keys = new Set([...Object.keys(defaults), ...(saved && typeof saved === 'object' ? Object.keys(saved) : [])]);
    keys.forEach(key => {
      if (saved && saved[key] !== undefined && saved[key] !== null) {
        result[key] = mergeWithDefaults(saved[key], defaults[key]);
      } else {
        result[key] = JSON.parse(JSON.stringify(defaults[key]));
      }
    });
    return result;
  }
  return saved !== undefined ? saved : defaults;
}

function getSiteData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return mergeWithDefaults(parsed, DEFAULT_SITE_DATA);
    }
  } catch (e) {
    console.warn('Gagal membaca localStorage, menggunakan data default:', e);
  }
  const clone = JSON.parse(JSON.stringify(DEFAULT_SITE_DATA));
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clone));
  } catch (e) {}
  return clone;
}

function saveSiteData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function resetSiteData() {
  localStorage.removeItem(STORAGE_KEY);
  return getSiteData();
}

function getInsightData() {
  const data = getSiteData();
  const beritaItems = (data.berita || []).map(b => ({
    id: b.id,
    category: 'berita',
    badgeLabel: b.category || 'Berita',
    title: b.title,
    date: b.date,
    image: b.image,
    summary: b.excerpt,
    content: b.content
  }));
  const ormawaItems = (data.ormawaActivities || []).map(o => ({
    id: o.id,
    category: 'ormawa',
    badgeLabel: o.orgName || 'Ormawa',
    title: o.title,
    date: o.date,
    image: o.image,
    summary: o.excerpt,
    content: o.content
  }));
  return [...beritaItems, ...ormawaItems];
}
