"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  Calendar,
  CheckCircle2,
  Clock,
  FileCheck2,
  Globe,
  GraduationCap,
  Layers,
  MessageCircle,
  Search,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import HeroCampusBackdrop from "@/components/HeroCampusBackdrop";
import {
  ApplicantRecord,
  TrackKey,
  WaveStatus,
  campusConfig as c,
  rupiah,
} from "@/config/campusConfig";
import { cn } from "@/lib/utils";

const fadeUp = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.45 },
};

const WAVE_STATUS_META: Record<
  WaveStatus,
  { label: string; pillClass: string; dotClass: string }
> = {
  OPEN: {
    label: "Dibuka",
    pillClass: "bg-emerald-500/20 text-emerald-950 border border-emerald-600/30",
    dotClass: "bg-emerald-600 animate-pulse",
  },
  UPCOMING: {
    label: "Segera",
    pillClass: "bg-white/65 text-charcoal/80 border border-white/80",
    dotClass: "bg-amber-500",
  },
  CLOSED: {
    label: "Ditutup",
    pillClass: "bg-charcoal/10 text-charcoal/60 border border-charcoal/15",
    dotClass: "bg-charcoal/40",
  },
};

const APP_STATUS_LABEL: Record<string, string> = {
  PENDING: "Menunggu Verifikasi",
  VERIFIED: "Berkas Terverifikasi",
  ACCEPTED: "Diterima",
  REJECTED: "Tidak Lolos",
};

const TRACK_ICONS: Record<TrackKey, React.ReactNode> = {
  undangan: <Award className="w-5 h-5 text-charcoal" />,
  umum: <Users className="w-5 h-5 text-charcoal" />,
  prestasi: <Trophy className="w-5 h-5 text-charcoal" />,
  asing: <Globe className="w-5 h-5 text-charcoal" />,
};

function loadSavedApplicants(): ApplicantRecord[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem("pmb_applicants") || "[]");
  } catch {
    return [];
  }
}

export default function HomePage() {
  const heroSectionRef = useRef<HTMLElement | null>(null);
  const defaultWave =
    c.waves.find((wave) => wave.status === "OPEN") ?? c.waves[0];

  const [selectedWaveId, setSelectedWaveId] = useState<string>(defaultWave.id);
  const [selectedFaculty, setSelectedFaculty] = useState<string>("Semua");
  const [selectedProgram, setSelectedProgram] = useState<
    (typeof c.programs)[0] | null
  >(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [searchResult, setSearchResult] = useState<
    ApplicantRecord | "none" | null
  >(null);

  const activeWave =
    c.waves.find((wave) => wave.id === selectedWaveId) ?? defaultWave;
  const openWave = c.waves.find((wave) => wave.status === "OPEN");

  const faculties = [
    "Semua",
    ...Array.from(new Set(c.programs.map((program) => program.faculty))),
  ];

  const totalQuota = c.programs.reduce((sum, p) => sum + p.quota, 0);

  const handleCheckStatus = () => {
    const keyword = searchQuery.trim().toLowerCase();
    if (!keyword) return;

    const allApplicants = [...c.initialApplicants, ...loadSavedApplicants()];
    const found = allApplicants.find(
      (item) =>
        item.regNo.toLowerCase() === keyword ||
        item.nik.toLowerCase() === keyword
    );

    setSearchResult(found ?? "none");
  };

  return (
    <main className="relative overflow-x-hidden">
      <HeroCampusBackdrop targetRef={heroSectionRef} />
      <Navbar />

      {/* =================================================================== */}
      {/* 1. MODERN GLASSMORPHISM HERO SECTION                                */}
      {/* =================================================================== */}
      <section
        ref={heroSectionRef}
        id="beranda"
        className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-28 sm:pt-36 pb-16 sm:pb-24"
      >
        <div className="glass !bg-white/45 p-7 sm:p-12 md:p-14 text-center relative overflow-hidden">
          {/* Subtle decorative highlight */}
          <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-butter-yellow/40 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-soft-orange/30 blur-3xl" />

          {/* Top Live Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/65 border border-white/80 shadow-sm text-xs sm:text-sm font-semibold text-charcoal mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            <span>{c.institution.heroBadge}</span>
            <span className="hidden sm:inline text-charcoal/40">•</span>
            <span className="hidden sm:inline font-bold text-charcoal">
              TA {c.institution.academicYear}
            </span>
          </motion.div>

          {/* Modern Multi-Tier Hero Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-charcoal leading-[1.15] tracking-tight max-w-4xl mx-auto"
          >
            {c.institution.heroHeadlineTop}{" "}
            <span className="inline-block mt-1 sm:mt-2 px-4 py-1 rounded-2xl bg-gradient-to-r from-soft-yellow via-butter-yellow to-warm-peach shadow-sm border border-white/70">
              {c.institution.heroHeadlineHighlight}
            </span>
          </motion.h1>

          {/* Institution Full Name Sub-badge */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="mt-4 text-xs sm:text-sm uppercase tracking-[0.18em] font-bold text-charcoal/70"
          >
            Penerimaan Mahasiswa Baru — {c.institution.name}
          </motion.p>

          {/* Value Proposition Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
            className="mt-4 text-base sm:text-lg text-charcoal/85 max-w-2xl mx-auto leading-relaxed"
          >
            {c.institution.tagline}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24 }}
            className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
          >
            <Link href="/daftar" className="btn-cta text-sm sm:text-base px-7 py-3.5">
              <span>Daftar Sekarang</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a href="#jadwal" className="btn-glass text-sm sm:text-base px-7 py-3.5">
              <Calendar className="w-4 h-4" />
              <span>Lihat 4 Gelombang & Jalur</span>
            </a>
          </motion.div>

          {/* 4 Glass Metric Highlights */}
          <div className="mt-10 pt-8 border-t border-white/50 grid grid-cols-2 lg:grid-cols-4 gap-3.5 text-left">
            <div className="glass-card p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-charcoal/70">
                <GraduationCap className="w-4 h-4 text-charcoal" />
                <span>Tahun Akademik</span>
              </div>
              <p className="mt-1.5 font-heading font-extrabold text-lg sm:text-xl text-charcoal">
                {c.institution.academicYear}
              </p>
            </div>

            <div className="glass-card p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-charcoal/70">
                <Sparkles className="w-4 h-4 text-charcoal" />
                <span>Gelombang Aktif</span>
              </div>
              <p className="mt-1.5 font-heading font-extrabold text-lg sm:text-xl text-charcoal">
                {openWave?.shortTitle ?? "Gelombang 2"}
              </p>
            </div>

            <div className="glass-card p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-charcoal/70">
                <Layers className="w-4 h-4 text-charcoal" />
                <span>Pilihan Jalur</span>
              </div>
              <p className="mt-1.5 font-heading font-extrabold text-lg sm:text-xl text-charcoal">
                4 Jalur Seleksi
              </p>
            </div>

            <div className="glass-card p-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-charcoal/70">
                <Users className="w-4 h-4 text-charcoal" />
                <span>Total Daya Tampung</span>
              </div>
              <p className="mt-1.5 font-heading font-extrabold text-lg sm:text-xl text-charcoal">
                {totalQuota} Kursi
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================================== */}
      {/* 2. JADWAL & 4 GELOMBANG (TIAP GELOMBANG: UNDANGAN, UMUM, PRESTASI, ASING) */}
      {/* =================================================================== */}
      <section id="jadwal" className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-white/60 border border-white/80 mb-2">
              Timeline Admisi {c.institution.academicYear}
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-charcoal">
              Jadwal & Gelombang Pendaftaran
            </h2>
            <p className="text-sm sm:text-base text-charcoal/80 mt-1 max-w-2xl">
              Pilih gelombang pendaftaran untuk melihat rincian tanggal seleksi dan
              4 jalur penerimaan yang tersedia.
            </p>
          </div>
        </div>

        {/* 4 Wave Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {c.waves.map((wave) => {
            const isSelected = wave.id === activeWave.id;
            const statusMeta = WAVE_STATUS_META[wave.status];

            return (
              <button
                key={wave.id}
                type="button"
                onClick={() => setSelectedWaveId(wave.id)}
                className={cn(
                  "text-left p-4 rounded-2xl border transition-all duration-200",
                  isSelected
                    ? "bg-white/80 border-charcoal/30 shadow-lg scale-[1.01]"
                    : "bg-white/35 border-white/60 hover:bg-white/55"
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-heading font-extrabold text-sm sm:text-base text-charcoal">
                    {wave.shortTitle}
                  </span>
                  <span
                    className={cn(
                      "inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full",
                      statusMeta.pillClass
                    )}
                  >
                    <span className={cn("w-1.5 h-1.5 rounded-full", statusMeta.dotClass)} />
                    {statusMeta.label}
                  </span>
                </div>
                <p className="text-xs font-medium text-charcoal/75 mt-2">
                  {wave.periodLabel}
                </p>
              </button>
            );
          })}
        </div>

        {/* Active Wave Detail Panel */}
        <motion.div
          key={activeWave.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="glass p-6 sm:p-8"
        >
          {/* Wave Header Summary */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-white/50">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="text-xl sm:text-2xl font-extrabold text-charcoal">
                  {activeWave.title}
                </h3>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full",
                    WAVE_STATUS_META[activeWave.status].pillClass
                  )}
                >
                  <span
                    className={cn(
                      "w-2 h-2 rounded-full",
                      WAVE_STATUS_META[activeWave.status].dotClass
                    )}
                  />
                  {WAVE_STATUS_META[activeWave.status].label}
                </span>
              </div>
              <p className="text-sm text-charcoal/80 mt-1.5 max-w-2xl">
                {activeWave.description}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs shrink-0">
              <div className="bg-white/55 border border-white/70 rounded-xl px-3.5 py-2.5">
                <p className="text-charcoal/65 font-medium">Periode Daftar</p>
                <p className="font-bold text-charcoal mt-0.5">
                  {activeWave.periodLabel}
                </p>
              </div>
              <div className="bg-white/55 border border-white/70 rounded-xl px-3.5 py-2.5">
                <p className="text-charcoal/65 font-medium">Jadwal Seleksi</p>
                <p className="font-bold text-charcoal mt-0.5">
                  {activeWave.examDate}
                </p>
              </div>
              <div className="bg-white/55 border border-white/70 rounded-xl px-3.5 py-2.5">
                <p className="text-charcoal/65 font-medium">Pengumuman</p>
                <p className="font-bold text-charcoal mt-0.5">
                  {activeWave.announcementDate}
                </p>
              </div>
            </div>
          </div>

          {/* 4 Jalur Pendaftaran Grid (Undangan, Umum, Prestasi, Asing) */}
          <div className="mt-6 grid md:grid-cols-2 gap-4">
            {activeWave.tracks.map((track) => {
              const isWaveClosed = activeWave.status === "CLOSED";
              const registerUrl = `/daftar?gelombang=${activeWave.id}&jalur=${track.key}`;

              return (
                <div
                  key={track.key}
                  className="glass-card p-5 sm:p-6 flex flex-col justify-between hover:bg-white/65 transition-all"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-soft-yellow/70 border border-white grid place-items-center shrink-0">
                          {TRACK_ICONS[track.key]}
                        </div>
                        <div>
                          <h4 className="text-base sm:text-lg font-extrabold text-charcoal">
                            {track.name}
                          </h4>
                          <span className="inline-block text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-butter-yellow/80 text-charcoal mt-0.5">
                            {track.badge}
                          </span>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <p className="text-[11px] font-medium text-charcoal/65">
                          Biaya Daftar
                        </p>
                        <p className="font-heading font-extrabold text-sm sm:text-base text-charcoal">
                          {rupiah(track.registrationFee)}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm text-charcoal/80 mt-3 leading-relaxed">
                      {track.tagline}
                    </p>

                    <div className="mt-3 px-3 py-2 rounded-xl bg-soft-orange/15 border border-soft-orange/30 text-xs font-bold text-charcoal flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 shrink-0" />
                      <span>{track.benefit}</span>
                    </div>

                    <ul className="mt-3.5 space-y-1.5">
                      {track.requirements.map((req) => (
                        <li
                          key={req}
                          className="text-xs text-charcoal/80 flex items-start gap-2"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0 mt-0.5" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 pt-4 border-t border-white/60 flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-charcoal/65">
                      {activeWave.shortTitle} • {track.name}
                    </span>

                    {isWaveClosed ? (
                      <span className="text-xs font-bold px-4 py-2 rounded-full bg-charcoal/10 text-charcoal/50 cursor-not-allowed">
                        Gelombang Ditutup
                      </span>
                    ) : (
                      <Link
                        href={registerUrl}
                        className="btn-cta !px-4 !py-2 text-xs"
                      >
                        <span>Daftar Jalur Ini</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* =================================================================== */}
      {/* 3. PROGRAM STUDI & KUOTA KURSI                                      */}
      {/* =================================================================== */}
      <section id="prodi" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="mb-6">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-charcoal">
            Pilihan Program Studi
          </h2>
          <p className="text-sm sm:text-base text-charcoal/80 mt-1">
            Klik kartu program studi untuk melihat akreditasi, deskripsi keilmuan,
            dan sisa kuota kursi.
          </p>
        </div>

        <div className="flex gap-2 flex-wrap mb-6">
          {faculties.map((faculty) => (
            <button
              key={faculty}
              type="button"
              onClick={() => setSelectedFaculty(faculty)}
              className={cn(
                "px-4 py-2 rounded-full text-xs sm:text-sm font-bold border transition-all",
                selectedFaculty === faculty
                  ? "bg-soft-yellow border-charcoal/20 shadow-sm text-charcoal"
                  : "bg-white/35 border-white/60 text-charcoal/80 hover:bg-white/55"
              )}
            >
              {faculty}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {c.programs
            .filter(
              (program) =>
                selectedFaculty === "Semua" ||
                program.faculty === selectedFaculty
            )
            .map((program) => {
              const fillPercent = Math.min(
                100,
                Math.round((program.filled / program.quota) * 100)
              );

              return (
                <button
                  key={program.id}
                  type="button"
                  onClick={() => setSelectedProgram(program)}
                  className="glass p-6 text-left hover:scale-[1.015] hover:bg-white/50 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-charcoal/70">
                        {program.faculty}
                      </span>
                      <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-butter-yellow/80">
                        Akreditasi {program.accreditation}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-charcoal mt-2">
                      {program.degree} {program.name}
                    </h3>
                    <p className="text-xs text-charcoal/75 mt-1.5 line-clamp-2">
                      {program.description}
                    </p>
                  </div>

                  <div className="mt-4">
                    <div className="h-2 rounded-full bg-white/60 overflow-hidden">
                      <div
                        className="h-full bg-soft-orange rounded-full"
                        style={{ width: `${fillPercent}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs font-semibold text-charcoal/75 mt-1.5">
                      <span>
                        Terisi {program.filled}/{program.quota} kursi
                      </span>
                      <span>Sisa {program.quota - program.filled}</span>
                    </div>
                  </div>
                </button>
              );
            })}
        </div>
      </section>

      {/* Modal Detail Program Studi */}
      {selectedProgram && (
        <div
          className="fixed inset-0 z-[60] bg-charcoal/45 backdrop-blur-sm grid place-items-center p-4"
          onClick={() => setSelectedProgram(null)}
        >
          <div
            className="glass !bg-white/90 p-7 sm:p-8 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-soft-yellow">
              Akreditasi {selectedProgram.accreditation}
            </span>
            <h3 className="text-2xl font-extrabold text-charcoal mt-3">
              {selectedProgram.degree} {selectedProgram.name}
            </h3>
            <p className="text-xs font-semibold text-charcoal/70 mt-0.5">
              {selectedProgram.faculty}
            </p>
            <p className="mt-4 text-sm text-charcoal/85 leading-relaxed">
              {selectedProgram.description}
            </p>
            <div className="mt-4 p-3.5 rounded-2xl bg-soft-orange/15 border border-soft-orange/30 text-sm">
              Sisa kuota tersedia:{" "}
              <b>{selectedProgram.quota - selectedProgram.filled} kursi</b> dari
              total {selectedProgram.quota} kursi.
            </div>
            <div className="mt-6 flex items-center gap-3">
              <Link
                href={`/daftar?prodi=${selectedProgram.id}`}
                className="btn-cta flex-1 text-sm"
              >
                Pilih Prodi Ini
              </Link>
              <button
                type="button"
                className="btn-glass text-sm"
                onClick={() => setSelectedProgram(null)}
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* 4. ALUR PENDAFTARAN                                                 */}
      {/* =================================================================== */}
      <section id="alur" className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <h2 className="text-2xl sm:text-4xl font-extrabold text-charcoal mb-8">
          Alur Pendaftaran Online
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              step: "01",
              title: "Pilih Jalur & Isi Formulir",
              desc: "Tentukan gelombang dan jalur seleksi, lalu lengkapi biodata serta asal sekolah.",
            },
            {
              step: "02",
              title: "Unggah Berkas Persyaratan",
              desc: "Siapkan pas foto, KTP/KK, rapor, dan ijazah/SKL sesuai jalur yang dipilih.",
            },
            {
              step: "03",
              title: "Seleksi & Verifikasi Panitia",
              desc: "Tim admisi memvalidasi dokumen dan menjadwalkan tes/wawancara bila diperlukan.",
            },
            {
              step: "04",
              title: "Pengumuman & Daftar Ulang",
              desc: "Cek hasil kelulusan secara online dan selesaikan registrasi ulang mahasiswa baru.",
            },
          ].map((item) => (
            <motion.div key={item.step} {...fadeUp} className="glass p-6">
              <span className="inline-flex items-center justify-center w-10 h-10 rounded-2xl bg-soft-yellow font-heading font-extrabold text-sm text-charcoal shadow-sm">
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-extrabold text-charcoal">
                {item.title}
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-charcoal/80 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 5. CEK STATUS PENDAFTARAN                                           */}
      {/* =================================================================== */}
      <section id="status" className="max-w-xl mx-auto px-4 sm:px-6 py-16">
        <div className="glass p-7 sm:p-9">
          <div className="flex items-center gap-2.5 mb-2">
            <FileCheck2 className="w-6 h-6 text-charcoal" />
            <h2 className="text-2xl font-extrabold text-charcoal">
              Cek Status Pendaftaran
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-charcoal/75 mb-5">
            Masukkan Nomor Pendaftaran (contoh: <b>PMB-2027-001</b>) atau NIK
            untuk memantau progres verifikasi.
          </p>

          <div className="flex gap-2">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCheckStatus()}
              placeholder="Contoh: PMB-2027-001"
              className="flex-1 rounded-full px-5 py-3 bg-white/75 border border-white text-sm text-charcoal placeholder:text-charcoal/45 outline-none focus:ring-2 focus:ring-soft-orange"
            />
            <button
              type="button"
              onClick={handleCheckStatus}
              className="btn-cta !px-5"
              aria-label="Cari Status Pendaftaran"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>

          {searchResult === "none" && (
            <p className="mt-4 text-sm font-medium text-red-800 bg-red-100/80 px-4 py-2.5 rounded-2xl">
              Data tidak ditemukan. Pastikan Nomor Pendaftaran atau NIK sudah
              sesuai.
            </p>
          )}

          {searchResult && searchResult !== "none" && (
            <div className="mt-4 p-4 rounded-2xl bg-white/70 border border-white flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs text-charcoal/65 font-semibold">
                  {searchResult.regNo}
                </p>
                <p className="font-heading font-extrabold text-base text-charcoal">
                  {searchResult.name}
                </p>
                {searchResult.trackName && (
                  <p className="text-xs text-charcoal/75 mt-0.5">
                    {searchResult.waveTitle} • {searchResult.trackName}
                  </p>
                )}
              </div>
              <span className="bg-butter-yellow border border-charcoal/15 px-3.5 py-1.5 rounded-full text-xs font-extrabold text-charcoal inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {APP_STATUS_LABEL[searchResult.status] ?? searchResult.status}
              </span>
            </div>
          )}
        </div>
      </section>

      {/* =================================================================== */}
      {/* 6. FOOTER                                                           */}
      {/* =================================================================== */}
      <footer className="bg-charcoal text-white mt-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
          <div>
            <p className="font-heading font-extrabold text-lg">
              {c.institution.name}
            </p>
            <p className="text-xs sm:text-sm text-white/75 mt-1 max-w-xl">
              {c.institution.address}
            </p>
            <p className="text-xs sm:text-sm text-white/75 mt-1">
              Email: {c.institution.email}
            </p>
          </div>

          <a
            href={`https://wa.me/${c.institution.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-cta text-sm shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp Helpdesk PMB</span>
          </a>
        </div>
      </footer>
    </main>
  );
}
