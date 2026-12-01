const IBI_DAILY_QUOTA = 15;

const IBI_CATEGORIES = [
  { id: "jaringan", label: "Jaringan & Internet", icon: "wifi" },
  { id: "perangkat", label: "Komputer & Perangkat", icon: "monitor" },
  { id: "software", label: "Aplikasi & Software", icon: "grid" },
  { id: "sistem", label: "SIAKAD & Portal Kampus", icon: "globe" },
  { id: "akun", label: "Akun & Login SSO", icon: "key" },
  { id: "cetak", label: "Printer & Scanner", icon: "printer" },
  { id: "proyektor", label: "Proyektor & Audio", icon: "projector" },
  { id: "layanan", label: "Layanan & Dukungan Ruang", icon: "book" },
];

const IBI_KB_CATEGORIES = [...IBI_CATEGORIES];

const IBI_AREA_PRESETS = {
  normal: { label: "Aktif", tone: "normal" },
  busy: { label: "Padat / Terbatas", tone: "busy" },
  down: { label: "Gangguan / Maintenance", tone: "down" },
};

const IBI_CAMPUS_AREAS = [
  { id: "jaringan-kampus", name: "Jaringan & Wi-Fi Kampus", focus: "Gedung A, B, Perpus & Lab", state: "normal", customLabel: "" },
  { id: "sistem-akademik", name: "SIAKAD, LMS & SSO", focus: "Layanan Akademik & Portal", state: "normal", customLabel: "" },
  { id: "lab-komputer", name: "Laboratorium Komputer", focus: "Lab 1 – Lab 4 Praktikum", state: "normal", customLabel: "" },
  { id: "ruang-unit", name: "Ruang Kelas & Unit Kerja", focus: "Biro, Prodi, Dosen & Aula", state: "normal", customLabel: "" },
];

const IBI_STATUS = {
  masuk: { label: "Tiket masuk", class: "badge--masuk", step: 0, manual: true },
  belum_ditugaskan: { label: "Belum ada petugas", class: "badge--belum", step: 1, manual: true },
  diproses: { label: "Diproses", class: "badge--diproses", step: 2, manual: true },
  full: { label: "Full tiket", class: "badge--full", step: 3, manual: false },
  closed: { label: "Close ticket", class: "badge--closed", step: 4, manual: true },
};

const IBI_PRIORITY = {
  tinggi: { label: "Tinggi" },
  sedang: { label: "Sedang" },
  rendah: { label: "Rendah" },
};

const IBI_STAFF = [
  { name: "Rizky Pratama", role: "Koordinator Pusdatin" },
  { name: "Nadia Salsabila", role: "Admin Sistem & Layanan" },
  { name: "Bagas Wirawan", role: "Teknisi Perangkat & Lab" },
  { name: "Siti Rahma", role: "Teknisi Jaringan & Infrastruktur" },
];

const IBI_KB = [
  {
    id: "wifi-kampus",
    title: "Tidak bisa terhubung ke Wi-Fi IBI-KOSGORO",
    category: "jaringan",
    excerpt:
      "Langkah cepat saat laptop atau ponsel gagal terhubung ke jaringan kampus, termasuk verifikasi akun SSO.",
    updated: "2026-11-18",
    readTime: 4,
    body: `
      <p>Jaringan Wi-Fi kampus menggunakan autentikasi akun SSO. Sebagian besar kegagalan koneksi berasal dari kata sandi yang sudah kedaluwarsa atau perangkat yang masih menyimpan profil jaringan lama.</p>
      <h3>Langkah pemeriksaan</h3>
      <ol>
        <li>Pastikan memilih SSID <strong>IBI-KOSGORO</strong>, bukan <em>IBI-GUEST</em> (jaringan tamu tanpa akses sistem akademik).</li>
        <li>Buka halaman <code>login.ibi-k57.ac.id</code> secara manual di peramban untuk memicu halaman autentikasi.</li>
        <li>Masuk memakai akun SSO kampus, bukan akun pribadi atau email pribadi.</li>
        <li>Jika gagal terus, lupakan jaringan (forget network) lalu sambungkan ulang dari awal.</li>
        <li>Pada Windows, jalankan <code>ipconfig /release</code> dan <code>ipconfig /renew</code> dari Command Prompt, lalu sambungkan ulang.</li>
      </ol>
      <div class="callout"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/></svg><p>Petugas Pusdatin tidak dapat melihat kata sandi SSO Anda. Untuk reset kata sandi, ajukan tiket kategori <strong>Akun &amp; Login SSO</strong>.</p></div>
      <h3>Jika masih gagal</h3>
      <p>Catat nama perangkat, lokasi ruangan, dan waktu kejadian, lalu buat tiket. Sertakan pesan galat yang muncul agar penanganan lebih cepat.</p>
    `,
  },
  {
    id: "pc-tidak-menyala",
    title: "Komputer ruangan atau lab tidak menyala / layar hitam",
    category: "perangkat",
    excerpt:
      "Urutan pemeriksaan kabel daya, tombol PSU, dan monitor sebelum mengajukan pengecekan perangkat.",
    updated: "2026-11-18",
    readTime: 3,
    body: `
      <p>Sebelum mengajukan tiket, lakukan pemeriksaan dasar berikut. Banyak laporan unit mati berasal dari kabel daya atau stopkontak yang longgar.</p>
      <h3>Pemeriksaan cepat</h3>
      <ul>
        <li>Pastikan kabel daya CPU dan monitor terpasang kuat di kedua ujung.</li>
        <li>Periksa apakah stopkontak meja menyala — coba colok perangkat lain.</li>
        <li>Tekan tombol power pada CPU selama 3 detik. Jika ada lampu indikator tetapi layar tetap gelap, tekan tombol sumber input pada monitor (HDMI/VGA).</li>
        <li>Dengarkan suara kipas. Bila tidak ada suara sama sekali, kemungkinan PSU bermasalah.</li>
      </ul>
      <h3>Laporkan dengan data lengkap</h3>
      <p>Sebutkan lokasi ruangan, nama atau nomor perangkat, dan gejala yang muncul agar teknisi Pusdatin dapat menyiapkan perbaikan atau unit pengganti.</p>
      <div class="callout"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/></svg><p>Jangan membuka casing CPU sendiri. Perangkat kampus adalah aset institusi dan penanganan internal hanya dilakukan teknisi Pusdatin.</p></div>
    `,
  },
  {
    id: "akun-sso-kampus",
    title: "Akun SSO atau praktikum gagal login / terkunci",
    category: "akun",
    excerpt:
      "Penyebab umum akun SSO kampus ditolak sistem, dan cara mengajukan pemulihan ke Pusdatin.",
    updated: "2026-11-18",
    readTime: 3,
    body: `
      <p>Akun SSO kampus dipakai bersama untuk SIAKAD, LMS, Wi-Fi kampus, dan komputer laboratorium. Kegagalan login umumnya terjadi karena salah ketik NIM/NIP atau akun terkunci sementara setelah beberapa kali gagal.</p>
      <h3>Periksa hal berikut</h3>
      <ol>
        <li>Gunakan NIM/NIP lengkap tanpa spasi pada kolom nama pengguna.</li>
        <li>Pastikan Caps Lock tidak aktif — kata sandi bersifat peka huruf besar/kecil.</li>
        <li>Jika muncul pesan "akun terkunci", tunggu 10 menit sebelum mencoba lagi (sistem membatasi 5 percobaan).</li>
        <li>Pastikan status registrasi aktif pada semester berjalan.</li>
      </ol>
      <h3>Ajukan pemulihan</h3>
      <p>Buat tiket kategori <strong>Akun &amp; Login SSO</strong> dengan menyertakan NIM/NIP dan pesan galat yang tampil. Verifikasi identitas dilakukan oleh tim Pusdatin sebelum reset akun dikirim ke email kampus.</p>
    `,
  },
  {
    id: "siakad-portal-error",
    title: "SIAKAD, LMS, atau portal kampus tidak dapat diakses",
    category: "sistem",
    excerpt:
      "Pemeriksaan cepat saat halaman SIAKAD, pengisian KRS, atau portal dosen lambat atau menampilkan galat.",
    updated: "2026-11-18",
    readTime: 3,
    body: `
      <p>Gangguan akses sistem informasi kampus bisa berasal dari cache peramban, sesi login yang kedaluwarsa, atau beban akses tinggi saat masa pengisian KRS dan nilai.</p>
      <h3>Langkah pemeriksaan</h3>
      <ol>
        <li>Coba buka portal memakai jendela <em>Incognito / Private</em> untuk memastikan bukan masalah cache atau cookie.</li>
        <li>Pastikan alamat yang diakses benar (domain resmi <code>ibi-k57.ac.id</code>).</li>
        <li>Coba ganti jaringan (misalnya dari Wi-Fi ke koneksi seluler) untuk membedakan kendala jaringan vs server.</li>
        <li>Catat kode galat HTTP (misal <code>500</code>, <code>502</code>, atau <code>403</code>) serta menu yang sedang dibuka.</li>
      </ol>
      <p>Jika galat berlanjut, kirim tiket kategori <strong>SIAKAD &amp; Portal Kampus</strong> dan cantumkan waktu kejadian serta pesan galat lengkapnya.</p>
    `,
  },
  {
    id: "printer-scanner-unit",
    title: "Printer kantor atau lab tidak mencetak / macet kertas",
    category: "cetak",
    excerpt:
      "Cek antrean cetak, kertas, tinta, dan koneksi sharing printer sebelum melapor ke Pusdatin.",
    updated: "2026-11-18",
    readTime: 4,
    body: `
      <h3>Sebelum melapor</h3>
      <ul>
        <li>Periksa antrean cetak di komputer: <em>Settings → Printers &amp; Scanners → Open queue</em>. Hapus pekerjaan yang menggantung.</li>
        <li>Pastikan kertas terisi dan tidak terlipat. Tarik kertas macet perlahan dari arah keluar, jangan dipaksa dari dalam.</li>
        <li>Periksa kabel USB atau status jaringan printer bila memakai printer bersama di biro/prodi.</li>
        <li>Cetak halaman uji dari komputer lain di ruangan yang sama untuk memastikan sumber kendala.</li>
      </ul>
      <div class="callout"><svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/></svg><p>Bila printer mengeluarkan bunyi kasar, lampu error berkedip berulang, atau toner habis, hentikan penggunaan dan laporkan dengan menyebut lokasi serta nama perangkat printer.</p></div>
    `,
  },
  {
    id: "proyektor-kelas-lab",
    title: "Proyektor ruang kelas atau lab tidak menampilkan gambar",
    category: "proyektor",
    excerpt:
      "Atur sumber input, mode tampilan, dan resolusi agar proyektor mendeteksi laptop dengan benar.",
    updated: "2026-11-18",
    readTime: 3,
    body: `
      <h3>Cek sumber sinyal</h3>
      <ol>
        <li>Pastikan kabel HDMI/VGA terpasang pada port yang sama dengan pilihan sumber di proyektor (HDMI 1 / HDMI 2 / VGA).</li>
        <li>Pada Windows tekan <code>Win + P</code>, pilih <strong>Duplicate</strong>.</li>
        <li>Pada macOS buka <em>System Settings → Displays</em>, pilih <strong>Mirror for built-in display</strong>.</li>
        <li>Jika gambar muncul tetapi berkedip, turunkan resolusi ke 1280×720 sebagai uji sementara.</li>
      </ol>
      <h3>Adaptor &amp; audio</h3>
      <p>Untuk laptop tanpa port HDMI, pastikan adaptor USB-C terpasang rapat. Jika suara belum keluar ke speaker ruangan, ganti perangkat output audio di sistem operasi ke perangkat HDMI/Audio Ruangan.</p>
    `,
  },
  {
    id: "aplikasi-software",
    title: "Aplikasi praktikum atau perkantoran belum terpasang / error",
    category: "software",
    excerpt:
      "Daftar aplikasi standar laboratorium dan prosedur permintaan instalasi software unit kerja.",
    updated: "2026-11-18",
    readTime: 4,
    body: `
      <p>Komputer laboratorium dan unit kerja dikelola dengan hak administrator Pusdatin agar keamanan dan kestabilan sistem terjaga. Permintaan instalasi tambahan diajukan melalui tiket resmi.</p>
      <h3>Aplikasi standar laboratorium</h3>
      <ul>
        <li><strong>Lab 1 (Pemrograman):</strong> Visual Studio Code, Python, JDK, Node.js, XAMPP.</li>
        <li><strong>Lab 2 (Jaringan &amp; Server):</strong> Cisco Packet Tracer, PuTTY, Wireshark, VirtualBox.</li>
        <li><strong>Lab 3 (Multimedia &amp; Desain):</strong> Figma Desktop, GIMP, Blender, paket desain.</li>
        <li><strong>Lab 4 (Bisnis &amp; Akuntansi):</strong> Microsoft Office, SPSS, MySQL Workbench, Accurate.</li>
      </ul>
      <h3>Prosedur permintaan</h3>
      <ol>
        <li>Buat tiket kategori <strong>Aplikasi &amp; Software</strong>.</li>
        <li>Sebutkan lokasi ruangan, nama perangkat, nama aplikasi beserta versi yang dibutuhkan, serta keperluan (mata kuliah/unit kerja).</li>
      </ol>
    `,
  },
  {
    id: "permintaan-dukungan-ruang",
    title: "Cara mengajukan dukungan IT untuk kegiatan & penggunaan ruang",
    category: "layanan",
    excerpt:
      "Prosedur permintaan dukungan teknis Pusdatin untuk seminar, rapat, pelatihan, atau pemakaian lab di luar jadwal.",
    updated: "2026-11-18",
    readTime: 3,
    body: `
      <p>Penggunaan laboratorium di luar jadwal reguler maupun permintaan dukungan teknis acara kampus (proyektor, jaringan khusus, audio, live streaming) perlu diajukan minimal tiga hari kerja sebelum kegiatan.</p>
      <h3>Informasi yang perlu disiapkan</h3>
      <ul>
        <li>Nama kegiatan dan penanggung jawab dari prodi/unit/organisasi.</li>
        <li>Lokasi ruangan yang digunakan dan perkiraan jumlah peserta.</li>
        <li>Tanggal, jam mulai, dan jam selesai kegiatan.</li>
        <li>Daftar perangkat atau perangkat lunak khusus yang dibutuhkan.</li>
      </ul>
      <h3>Alur pengajuan</h3>
      <ol>
        <li>Buat tiket kategori <strong>Layanan &amp; Dukungan Ruang</strong> dengan menuliskan lokasi ruangan dan nama perangkat yang diperlukan.</li>
        <li>Tim Pusdatin memeriksa ketersediaan petugas dan jadwal ruangan.</li>
        <li>Konfirmasi dan status penanganan dapat dipantau langsung di halaman Lacak Tiket.</li>
      </ol>
    `,
  },
];

const IBI_FAQS = [
  {
    q: "Siapa saja yang bisa menggunakan SIM Helpdesk Pusdatin ini?",
    a: "Seluruh sivitas akademika dan unit kerja di lingkungan IBI Kosgoro 1957 — mulai dari mahasiswa, dosen, staf biro/prodi, perpustakaan, hingga pengelola laboratorium dan ruang kelas.",
  },
  {
    q: "Apakah saya harus punya akun untuk membuat tiket?",
    a: "Tidak. Anda dapat melapor langsung sebagai tamu dengan mengisi identitas (nama, NIM/NIP, peran, email), lokasi ruangan, nama perangkat, dan deskripsi kendala. Kode tiket terbit otomatis setelah dikirim.",
  },
  {
    q: "Mengapa ada batas maksimal 15 tiket per hari?",
    a: "Batas maksimal 15 tiket per hari diterapkan agar tim Pusdatin dapat menangani setiap laporan secara tuntas dan terukur. Saat jumlah tiket hari itu mencapai 15, sistem otomatis menampilkan status Full tiket dan pendaftaran dibuka kembali keesokan harinya.",
  },
  {
    q: "Bagaimana cara memantau tiket dan mengunduh laporan tiket?",
    a: "Buka halaman Lacak Tiket lalu masukkan kode tiket (format IBI-YYMMDD-XXXX), email, atau NIM/NIP. Di halaman detail tiket Anda juga dapat melihat riwayat penanganan, membalas petugas, serta mengunduh laporan tiket dalam format Excel (.xlsx) atau Word (.docx).",
  },
  {
    q: "Kapan tiket berubah status hingga Close ticket?",
    a: "Tiket yang baru dikirim berstatus Tiket masuk. Setelah petugas Pusdatin ditugaskan atau membalas, status otomatis menjadi Diproses. Setelah kendala selesai ditangani dan diverifikasi, petugas menandainya sebagai Close ticket.",
  },
  {
    q: "Apakah data tiket di prototipe ini tersimpan di server kampus?",
    a: "Versi prototipe front-end ini menyimpan data secara lokal di peramban Anda (localStorage) sehingga dapat langsung diuji tanpa server. Pada tahap produksi, penyimpanan akan dihubungkan ke server dan basis data Pusdatin.",
  },
];

function ibiSeedTickets() {
  const now = Date.now();
  const min = 60 * 1000;
  const hr = 60 * min;
  const day = 24 * hr;

  const midnight = new Date(now);
  midnight.setHours(0, 0, 0, 0);
  const midnightMs = midnight.getTime();
  const safeNow = Math.max(now - 1000, midnightMs + 5000);
  const windowStart = Math.max(midnightMs + 1000, safeNow - 4 * hr);
  const span = Math.max(4000, safeNow - windowStart);
  const todayFrac = (f) =>
    new Date(Math.min(safeNow, Math.max(midnightMs + 1000, Math.round(windowStart + span * f)))).toISOString();
  const ago = (ms) => new Date(now - ms).toISOString();

  const codeFor = (iso, seq) => {
    const d = new Date(iso);
    const yy = String(d.getFullYear()).slice(2);
    const mm = String(d.getMonth() + 1).padStart(2, "0");
    const dd = String(d.getDate()).padStart(2, "0");
    return `IBI-${yy}${mm}${dd}-${String(seq).padStart(4, "0")}`;
  };

  const mk = (o) => {
    const code = codeFor(o.createdAt, o.seq);
    return {
      id: code,
      code,
      title: o.title,
      description: o.description,
      category: o.category,
      location: o.location,
      device: o.device || "",
      priority: o.priority,
      status: o.status,
      requester: o.requester,
      assignee: o.assignee || "",
      createdAt: o.createdAt,
      updatedAt: o.updatedAt || o.createdAt,
      timeline: o.timeline,
      solvedAt: o.solvedAt || null,
    };
  };

  const t1Created = todayFrac(0.08);
  const t1Assigned = todayFrac(0.32);
  const t1Status = todayFrac(0.34);
  const t1Reply = todayFrac(0.82);

  const t2Created = todayFrac(0.24);

  const t3Created = todayFrac(0.40);
  const t3Status = todayFrac(0.72);

  const t4Created = todayFrac(0.55);
  const t4Assigned = todayFrac(0.74);
  const t4Status = todayFrac(0.76);
  const t4Reply = todayFrac(0.92);

  const t5Created = todayFrac(0.86);
  const t6ClosedToday = todayFrac(0.62);

  return [
    mk({
      seq: 1,
      title: "PC 14 Lab Komputer 2 tidak bisa booting",
      description:
        "Komputer menampilkan layar hitam setelah tombol power ditekan. Lampu indikator CPU menyala dan kipas berputar, tetapi tidak ada tampilan di monitor. Dibutuhkan pengecekan sebelum sesi praktikum berikutnya.",
      category: "perangkat",
      location: "Lab Komputer 2",
      device: "PC Desktop #14 (Lenovo ThinkCentre)",
      priority: "tinggi",
      status: "diproses",
      requester: {
        name: "Andi Saputra",
        ident: "20231012",
        role: "Mahasiswa",
        email: "andi.saputra@student.ibi-k57.ac.id",
        phone: "0812-8890-4412",
      },
      assignee: "Bagas Wirawan",
      createdAt: t1Created,
      updatedAt: t1Reply,
      timeline: [
        { at: t1Created, type: "created", by: "Andi Saputra", role: "user", text: "Tiket dibuat melalui SIM Helpdesk Pusdatin." },
        { at: t1Assigned, type: "assigned", by: "Tim Pusdatin", role: "staff", text: "Ditugaskan kepada Bagas Wirawan." },
        { at: t1Status, type: "status", status: "diproses", by: "Tim Pusdatin", role: "staff", text: "Status diubah menjadi Diproses." },
        {
          at: t1Reply,
          type: "comment",
          by: "Bagas Wirawan",
          role: "staff",
          text: "Unit sudah dicek, terindikasi gagal POST pada modul RAM. Sementara mahasiswa dialihkan ke PC #16 sambil menunggu penggantian komponen.",
        },
      ],
      solvedAt: null,
    }),
    mk({
      seq: 2,
      title: "Proyektor Ruang Kelas 304 tidak mendeteksi sinyal HDMI",
      description:
        "Saat laptop dosen dihubungkan ke kabel HDMI di meja dosen, proyektor hanya menampilkan layar biru 'No Signal'. Sudah dicoba ganti laptop namun hasilnya sama.",
      category: "proyektor",
      location: "Ruang Kelas 304",
      device: "Proyektor Epson EB-X500",
      priority: "tinggi",
      status: "masuk",
      requester: {
        name: "Dr. Hendra Wijaya",
        ident: "19870512",
        role: "Dosen",
        email: "hendra.wijaya@ibi-k57.ac.id",
        phone: "0811-2003-1957",
      },
      createdAt: t2Created,
      timeline: [
        { at: t2Created, type: "created", by: "Dr. Hendra Wijaya", role: "user", text: "Tiket dibuat melalui SIM Helpdesk Pusdatin." },
      ],
      solvedAt: null,
    }),
    mk({
      seq: 3,
      title: "Wi-Fi IBI-KOSGORO terputus di area Perpustakaan Lt. 2",
      description:
        "Sinyal Wi-Fi di ruang baca lantai 2 sering hilang muncul sejak pagi. Beberapa mahasiswa tidak dapat membuka jurnal daring dan portal kampus.",
      category: "jaringan",
      location: "Perpustakaan Lt. 2",
      device: "Access Point UniFi AP-2B",
      priority: "sedang",
      status: "belum_ditugaskan",
      requester: {
        name: "Maria Kusuma",
        ident: "20232045",
        role: "Mahasiswa",
        email: "maria.kusuma@student.ibi-k57.ac.id",
        phone: "0857-1120-9034",
      },
      createdAt: t3Created,
      updatedAt: t3Status,
      timeline: [
        { at: t3Created, type: "created", by: "Maria Kusuma", role: "user", text: "Tiket dibuat melalui SIM Helpdesk Pusdatin." },
        { at: t3Status, type: "status", status: "belum_ditugaskan", by: "Tim Pusdatin", role: "staff", text: "Status diubah menjadi Belum ada petugas." },
      ],
      solvedAt: null,
    }),
    mk({
      seq: 4,
      title: "Printer Biro Akademik hasil cetak bergaris dan kertas macet",
      description:
        "Printer utama loket pelayanan Biro Akademik menarik kertas miring dan sering macet saat mencetak transkrip nilai sementara.",
      category: "cetak",
      location: "Biro Akademik (Gedung A Lt. 1)",
      device: "Printer Epson EcoTank L3210",
      priority: "sedang",
      status: "diproses",
      requester: {
        name: "Rina Kartika",
        ident: "19910415",
        role: "Staf",
        email: "rina.kartika@ibi-k57.ac.id",
        phone: "0813-5566-2019",
      },
      assignee: "Bagas Wirawan",
      createdAt: t4Created,
      updatedAt: t4Reply,
      timeline: [
        { at: t4Created, type: "created", by: "Rina Kartika", role: "user", text: "Tiket dibuat melalui SIM Helpdesk Pusdatin." },
        { at: t4Assigned, type: "assigned", by: "Tim Pusdatin", role: "staff", text: "Ditugaskan kepada Bagas Wirawan." },
        { at: t4Status, type: "status", status: "diproses", by: "Tim Pusdatin", role: "staff", text: "Status diubah menjadi Diproses." },
        { at: t4Reply, type: "comment", by: "Bagas Wirawan", role: "staff", text: "Roller penarik kertas sedang dibersihkan dan dilakukan head cleaning." },
      ],
      solvedAt: null,
    }),
    mk({
      seq: 5,
      title: "Halaman input nilai SIAKAD menampilkan galat 500",
      description:
        "Saat menyimpan nilai UTS kelas Reguler B di SIAKAD Dosen, muncul pesan galat server 500 dan data tidak tersimpan.",
      category: "sistem",
      location: "Ruang Dosen Lt. 3",
      device: "Portal SIAKAD Dosen (Browser Chrome)",
      priority: "tinggi",
      status: "masuk",
      requester: {
        name: "Dr. Ratna Sari",
        ident: "19890321",
        role: "Dosen",
        email: "ratna.sari@ibi-k57.ac.id",
        phone: "0812-7788-3321",
      },
      createdAt: t5Created,
      timeline: [
        { at: t5Created, type: "created", by: "Dr. Ratna Sari", role: "user", text: "Tiket dibuat melalui SIM Helpdesk Pusdatin." },
      ],
      solvedAt: null,
    }),
    mk({
      seq: 6,
      title: "Akun SSO mahasiswa baru gagal login ke LMS",
      description:
        "Mahasiswa angkatan baru mengalami penolakan 'invalid credentials' saat login LMS meski akun bisa membuka portal akademik.",
      category: "akun",
      location: "Ruang Prodi Informatika",
      device: "Akun SSO / LMS Kampus",
      priority: "sedang",
      status: "closed",
      requester: {
        name: "Dian Permata",
        ident: "20229901",
        role: "Mahasiswa",
        email: "dian.permata@student.ibi-k57.ac.id",
        phone: "0821-9987-1102",
      },
      assignee: "Nadia Salsabila",
      createdAt: ago(1 * day + 4 * hr),
      updatedAt: t6ClosedToday,
      timeline: [
        { at: ago(1 * day + 4 * hr), type: "created", by: "Dian Permata", role: "user", text: "Tiket dibuat melalui SIM Helpdesk Pusdatin." },
        { at: ago(1 * day + 2 * hr), type: "assigned", by: "Tim Pusdatin", role: "staff", text: "Ditugaskan kepada Nadia Salsabila." },
        { at: ago(1 * day + 1 * hr), type: "comment", by: "Nadia Salsabila", role: "staff", text: "Sinkronisasi direktori SSO ke LMS sudah dijalankan ulang dan login berhasil diuji." },
        { at: t6ClosedToday, type: "status", status: "closed", by: "Nadia Salsabila", role: "staff", text: "Status diubah menjadi Close ticket." },
      ],
      solvedAt: t6ClosedToday,
    }),
    mk({
      seq: 7,
      title: "Permintaan instalasi SPSS di Lab Komputer 4",
      description:
        "Untuk praktikum Statistika Bisnis minggu depan dibutuhkan aplikasi SPSS versi terbaru pada seluruh unit Lab Komputer 4.",
      category: "software",
      location: "Lab Komputer 4",
      device: "25 Unit PC Lab Komputer 4",
      priority: "sedang",
      status: "belum_ditugaskan",
      requester: {
        name: "Budi Santoso, M.Kom",
        ident: "19861108",
        role: "Dosen",
        email: "budi.santoso@ibi-k57.ac.id",
        phone: "0812-4401-9920",
      },
      createdAt: ago(1 * day + 6 * hr),
      updatedAt: ago(1 * day + 3 * hr),
      timeline: [
        { at: ago(1 * day + 6 * hr), type: "created", by: "Budi Santoso, M.Kom", role: "user", text: "Tiket dibuat melalui SIM Helpdesk Pusdatin." },
        { at: ago(1 * day + 3 * hr), type: "status", status: "belum_ditugaskan", by: "Tim Pusdatin", role: "staff", text: "Status diubah menjadi Belum ada petugas." },
      ],
      solvedAt: null,
    }),
    mk({
      seq: 8,
      title: "Dukungan jaringan & proyektor untuk Seminar Nasional di Aula",
      description:
        "Membutuhkan pengecekan jaringan LAN khusus live streaming, koneksi proyektor utama, serta mikrofon nirkabel untuk acara seminar prodi.",
      category: "layanan",
      location: "Aula Kampus 1",
      device: "Proyektor Utama & Sound System Aula",
      priority: "sedang",
      status: "diproses",
      requester: {
        name: "Fajar Nugroho",
        ident: "20231188",
        role: "Mahasiswa",
        email: "fajar.nugroho@student.ibi-k57.ac.id",
        phone: "0878-2211-4409",
      },
      assignee: "Rizky Pratama",
      createdAt: ago(2 * day + 3 * hr),
      updatedAt: ago(1 * day + 2 * hr),
      timeline: [
        { at: ago(2 * day + 3 * hr), type: "created", by: "Fajar Nugroho", role: "user", text: "Tiket dibuat melalui SIM Helpdesk Pusdatin." },
        { at: ago(2 * day + 1 * hr), type: "assigned", by: "Tim Pusdatin", role: "staff", text: "Ditugaskan kepada Rizky Pratama." },
        { at: ago(2 * day + 1 * hr), type: "status", status: "diproses", by: "Tim Pusdatin", role: "staff", text: "Status diubah menjadi Diproses." },
        { at: ago(1 * day + 2 * hr), type: "comment", by: "Rizky Pratama", role: "staff", text: "Jadwal teknis sudah dicatat. Pengujian kabel LAN dan proyektor dilakukan H-1 pukul 14.00." },
      ],
      solvedAt: null,
    }),
    mk({
      seq: 9,
      title: "Kabel LAN meja staf Biro Keuangan sering putus koneksi",
      description:
        "Komputer loket pembayaran sering kehilangan koneksi ke server keuangan saat kabel LAN di bawah meja tersentuh.",
      category: "jaringan",
      location: "Biro Keuangan (Gedung A Lt. 1)",
      device: "PC Administrasi Keuangan #02",
      priority: "tinggi",
      status: "closed",
      requester: {
        name: "Dewi Lestari",
        ident: "19900214",
        role: "Staf",
        email: "dewi.lestari@ibi-k57.ac.id",
        phone: "0819-5566-7712",
      },
      assignee: "Siti Rahma",
      createdAt: ago(2 * day + 5 * hr),
      updatedAt: ago(1 * day + 4 * hr),
      timeline: [
        { at: ago(2 * day + 5 * hr), type: "created", by: "Dewi Lestari", role: "user", text: "Tiket dibuat melalui SIM Helpdesk Pusdatin." },
        { at: ago(2 * day + 4 * hr), type: "assigned", by: "Tim Pusdatin", role: "staff", text: "Ditugaskan kepada Siti Rahma." },
        { at: ago(1 * day + 5 * hr), type: "comment", by: "Siti Rahma", role: "staff", text: "Konektor RJ45 sudah di-crimping ulang dan port switch diuji stabil." },
        { at: ago(1 * day + 4 * hr), type: "status", status: "closed", by: "Siti Rahma", role: "staff", text: "Status diubah menjadi Close ticket." },
      ],
      solvedAt: ago(1 * day + 4 * hr),
    }),
    mk({
      seq: 10,
      title: "Monitor PC 08 Lab Komputer 3 berkedip saat desain grafis",
      description:
        "Layar berkedip setiap membuka aplikasi grafis di Lab 3. Kabel display sudah dilepas pasang tetapi kendala berlanjut.",
      category: "perangkat",
      location: "Lab Komputer 3",
      device: "Monitor LG 24 inch (PC 08)",
      priority: "sedang",
      status: "closed",
      requester: {
        name: "Yoga Prakoso",
        ident: "20233078",
        role: "Mahasiswa",
        email: "yoga.prakoso@student.ibi-k57.ac.id",
        phone: "0856-3344-1250",
      },
      assignee: "Bagas Wirawan",
      createdAt: ago(3 * day + 4 * hr),
      updatedAt: ago(2 * day + 2 * hr),
      timeline: [
        { at: ago(3 * day + 4 * hr), type: "created", by: "Yoga Prakoso", role: "user", text: "Tiket dibuat melalui SIM Helpdesk Pusdatin." },
        { at: ago(3 * day + 2 * hr), type: "assigned", by: "Tim Pusdatin", role: "staff", text: "Ditugaskan kepada Bagas Wirawan." },
        { at: ago(2 * day + 3 * hr), type: "comment", by: "Bagas Wirawan", role: "staff", text: "Kabel HDMI diganti baru dan driver grafis diperbarui. Tampilan kembali normal." },
        { at: ago(2 * day + 2 * hr), type: "status", status: "closed", by: "Bagas Wirawan", role: "staff", text: "Status diubah menjadi Close ticket." },
      ],
      solvedAt: ago(2 * day + 2 * hr),
    }),
    mk({
      seq: 11,
      title: "Reset kata sandi akun email kampus & SSO",
      description:
        "Tidak bisa login email kampus karena lupa kata sandi setelah ganti perangkat. Mohon bantuan verifikasi dan reset akun.",
      category: "akun",
      location: "Ruang Kelas 201",
      device: "Akun Email & SSO Mahasiswa",
      priority: "rendah",
      status: "closed",
      requester: {
        name: "Siti Nurhaliza",
        ident: "20224519",
        role: "Mahasiswa",
        email: "siti.nurhaliza@student.ibi-k57.ac.id",
        phone: "0822-6611-8804",
      },
      assignee: "Nadia Salsabila",
      createdAt: ago(4 * day + 3 * hr),
      updatedAt: ago(3 * day + 5 * hr),
      timeline: [
        { at: ago(4 * day + 3 * hr), type: "created", by: "Siti Nurhaliza", role: "user", text: "Tiket dibuat melalui SIM Helpdesk Pusdatin." },
        { at: ago(4 * day + 1 * hr), type: "assigned", by: "Tim Pusdatin", role: "staff", text: "Ditugaskan kepada Nadia Salsabila." },
        { at: ago(3 * day + 6 * hr), type: "comment", by: "Nadia Salsabila", role: "staff", text: "Identitas terverifikasi, kata sandi sementara sudah dikirim dan berhasil diganti." },
        { at: ago(3 * day + 5 * hr), type: "status", status: "closed", by: "Nadia Salsabila", role: "staff", text: "Status diubah menjadi Close ticket." },
      ],
      solvedAt: ago(3 * day + 5 * hr),
    }),
    mk({
      seq: 12,
      title: "Proyektor Ruang Kelas 205 tampilan dominan kemerahan",
      description:
        "Gambar proyektor di Ruang 205 berwarna kemerahan sehingga slide presentasi sulit dibaca oleh mahasiswa di barisan belakang.",
      category: "proyektor",
      location: "Ruang Kelas 205",
      device: "Proyektor BenQ MX560",
      priority: "rendah",
      status: "diproses",
      requester: {
        name: "Dimas Anggara",
        ident: "20231877",
        role: "Mahasiswa",
        email: "dimas.anggara@student.ibi-k57.ac.id",
        phone: "0812-3344-5566",
      },
      assignee: "Siti Rahma",
      createdAt: ago(4 * day + 6 * hr),
      updatedAt: ago(2 * day + 4 * hr),
      timeline: [
        { at: ago(4 * day + 6 * hr), type: "created", by: "Dimas Anggara", role: "user", text: "Tiket dibuat melalui SIM Helpdesk Pusdatin." },
        { at: ago(3 * day + 2 * hr), type: "assigned", by: "Tim Pusdatin", role: "staff", text: "Ditugaskan kepada Siti Rahma." },
        { at: ago(2 * day + 4 * hr), type: "comment", by: "Siti Rahma", role: "staff", text: "Kabel VGA terindikasi pin bengkok, sedang disiapkan penggantian ke jalur HDMI." },
      ],
      solvedAt: null,
    }),
    mk({
      seq: 13,
      title: "Scanner arsip surat di Sekretariat Prodi tidak terdeteksi",
      description:
        "Perangkat scanner dokumen tidak muncul di daftar perangkat Windows setelah komputer sekretariat melakukan update sistem.",
      category: "cetak",
      location: "Ruang Prodi Sistem Informasi",
      device: "Scanner Canon CanoScan LiDE 300",
      priority: "sedang",
      status: "closed",
      requester: {
        name: "Ayu Lestari",
        ident: "19930819",
        role: "Staf",
        email: "ayu.lestari@ibi-k57.ac.id",
        phone: "0817-2233-9081",
      },
      assignee: "Bagas Wirawan",
      createdAt: ago(5 * day + 4 * hr),
      updatedAt: ago(4 * day + 2 * hr),
      timeline: [
        { at: ago(5 * day + 4 * hr), type: "created", by: "Ayu Lestari", role: "user", text: "Tiket dibuat melalui SIM Helpdesk Pusdatin." },
        { at: ago(5 * day + 1 * hr), type: "assigned", by: "Tim Pusdatin", role: "staff", text: "Ditugaskan kepada Bagas Wirawan." },
        { at: ago(4 * day + 3 * hr), type: "comment", by: "Bagas Wirawan", role: "staff", text: "Driver scanner dipasang ulang dan pemindaian dokumen berhasil diuji." },
        { at: ago(4 * day + 2 * hr), type: "status", status: "closed", by: "Bagas Wirawan", role: "staff", text: "Status diubah menjadi Close ticket." },
      ],
      solvedAt: ago(4 * day + 2 * hr),
    }),
    mk({
      seq: 14,
      title: "Instalasi pustaka Python data analitik di Lab Komputer 1",
      description:
        "Praktikum Analitik Data memerlukan pustaka pandas, matplotlib, dan scikit-learn pada seluruh komputer Lab Komputer 1.",
      category: "software",
      location: "Lab Komputer 1",
      device: "30 Unit PC Lab Komputer 1",
      priority: "rendah",
      status: "closed",
      requester: {
        name: "Gilang Ramadhan",
        ident: "20228990",
        role: "Mahasiswa",
        email: "gilang.ramadhan@student.ibi-k57.ac.id",
        phone: "0813-7788-9900",
      },
      assignee: "Rizky Pratama",
      createdAt: ago(6 * day + 3 * hr),
      updatedAt: ago(5 * day + 5 * hr),
      timeline: [
        { at: ago(6 * day + 3 * hr), type: "created", by: "Gilang Ramadhan", role: "user", text: "Tiket dibuat melalui SIM Helpdesk Pusdatin." },
        { at: ago(6 * day + 1 * hr), type: "assigned", by: "Tim Pusdatin", role: "staff", text: "Ditugaskan kepada Rizky Pratama." },
        { at: ago(5 * day + 6 * hr), type: "comment", by: "Rizky Pratama", role: "staff", text: "Pustaka telah ditambahkan ke image standar Lab 1 dan tersedia di semua unit." },
        { at: ago(5 * day + 5 * hr), type: "status", status: "closed", by: "Rizky Pratama", role: "staff", text: "Status diubah menjadi Close ticket." },
      ],
      solvedAt: ago(5 * day + 5 * hr),
    }),
    mk({
      seq: 15,
      title: "Keyboard PC meja baca katalog Perpustakaan tombol macet",
      description:
        "Beberapa tombol huruf dan spasi pada komputer pencarian buku OPAC tidak merespons dengan baik.",
      category: "perangkat",
      location: "Perpustakaan Lt. 1",
      device: "PC OPAC Katalog #01 (Keyboard Logitech)",
      priority: "rendah",
      status: "closed",
      requester: {
        name: "Nabila Zahra",
        ident: "20230771",
        role: "Mahasiswa",
        email: "nabila.zahra@student.ibi-k57.ac.id",
        phone: "0858-9012-4477",
      },
      assignee: "Bagas Wirawan",
      createdAt: ago(6 * day + 5 * hr),
      updatedAt: ago(6 * day + 1 * hr),
      timeline: [
        { at: ago(6 * day + 5 * hr), type: "created", by: "Nabila Zahra", role: "user", text: "Tiket dibuat melalui SIM Helpdesk Pusdatin." },
        { at: ago(6 * day + 3 * hr), type: "assigned", by: "Tim Pusdatin", role: "staff", text: "Ditugaskan kepada Bagas Wirawan." },
        { at: ago(6 * day + 2 * hr), type: "comment", by: "Bagas Wirawan", role: "staff", text: "Keyboard diganti dengan unit cadangan yang baru dan seluruh tombol berfungsi normal." },
        { at: ago(6 * day + 1 * hr), type: "status", status: "closed", by: "Bagas Wirawan", role: "staff", text: "Status diubah menjadi Close ticket." },
      ],
      solvedAt: ago(6 * day + 1 * hr),
    }),
  ];
}
