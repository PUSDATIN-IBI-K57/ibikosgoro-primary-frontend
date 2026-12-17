"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Copy,
  FileText,
  Home,
  Info,
  MessageCircle,
  Plus,
  Sparkles,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import {
  ApplicantRecord,
  TrackKey,
  campusConfig as c,
  rupiah,
} from "@/config/campusConfig";
import { cn } from "@/lib/utils";

const PROVINCE_CITIES: Record<string, string[]> = {
  "DKI Jakarta": [
    "Kota Jakarta Selatan",
    "Kota Jakarta Timur",
    "Kota Jakarta Pusat",
    "Kota Jakarta Barat",
    "Kota Jakarta Utara",
    "Kabupaten Kepulauan Seribu",
  ],
  "Jawa Barat": [
    "Kota Depok",
    "Kota Bogor",
    "Kabupaten Bogor",
    "Kota Bekasi",
    "Kabupaten Bekasi",
    "Kota Bandung",
  ],
  Banten: [
    "Kota Tangerang Selatan",
    "Kota Tangerang",
    "Kabupaten Tangerang",
    "Kota Serang",
  ],
  "Jawa Tengah": [
    "Kota Semarang",
    "Kota Surakarta",
    "Kabupaten Banyumas",
    "Kota Magelang",
  ],
  "DI Yogyakarta": [
    "Kota Yogyakarta",
    "Kabupaten Sleman",
    "Kabupaten Bantul",
  ],
  "Jawa Timur": [
    "Kota Surabaya",
    "Kota Malang",
    "Kabupaten Sidoarjo",
  ],
  "Luar Negeri / Internasional": ["Sekolah Internasional / Luar Negeri"],
};

const SCHOOL_TYPES = [
  "SMA (Sekolah Menengah Atas)",
  "SMK (Sekolah Menengah Kejuruan)",
  "MA (Madrasah Aliyah)",
  "Paket C / Sederajat",
  "Sekolah Internasional / Luar Negeri",
];

const GRADUATION_YEARS = ["2027", "2026", "2025", "2024", "2023"];

interface RegistrationFormData {
  fullName: string;
  gender: "Laki-Laki" | "Perempuan" | "";
  phone: string;
  email: string;
  birthDate: string;
  birthPlace: string;
  nationality: string;
  nik: string;
  province: string;
  city: string;
  schoolType: string;
  schoolName: string;
  schoolMajor: string;
  graduationYear: string;
  programChoice1: string;
  programChoice2: string;
}

function RegistrationFormContent() {
  const searchParams = useSearchParams();

  const defaultOpenWave =
    c.waves.find((w) => w.status === "OPEN") ?? c.waves[0];

  const [selectedWaveId, setSelectedWaveId] = useState<string>(
    defaultOpenWave.id
  );
  const [selectedTrackKey, setSelectedTrackKey] = useState<TrackKey>("umum");
  const [classShift, setClassShift] = useState<"Kelas Pagi" | "Kelas Karyawan">(
    "Kelas Pagi"
  );

  // Modal states
  const [showChangeTrackModal, setShowChangeTrackModal] = useState(false);
  const [showAddSchoolModal, setShowAddSchoolModal] = useState(false);
  const [customSchoolNpsn, setCustomSchoolNpsn] = useState("");
  const [customSchoolTitle, setCustomSchoolTitle] = useState("");

  // Step & Submission states
  const [step, setStep] = useState<1 | 2>(1);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [generatedRegNo, setGeneratedRegNo] = useState<string>("");
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState<RegistrationFormData>({
    fullName: "",
    gender: "",
    phone: "",
    email: "",
    birthDate: "",
    birthPlace: "",
    nationality: "Indonesia",
    nik: "",
    province: "",
    city: "",
    schoolType: "",
    schoolName: "",
    schoolMajor: "",
    graduationYear: "",
    programChoice1: c.programs[1]?.id ?? c.programs[0]?.id ?? "",
    programChoice2: "",
  });

  // Sync URL query params (?gelombang=...&jalur=...&prodi=...)
  useEffect(() => {
    const waveParam = searchParams.get("gelombang");
    const trackParam = searchParams.get("jalur") as TrackKey | null;
    const prodiParam = searchParams.get("prodi");

    if (waveParam && c.waves.some((w) => w.id === waveParam)) {
      setSelectedWaveId(waveParam);
    }
    if (
      trackParam &&
      ["undangan", "umum", "prestasi", "asing"].includes(trackParam)
    ) {
      setSelectedTrackKey(trackParam);
      if (trackParam === "asing") {
        setForm((prev) => ({ ...prev, nationality: "Warga Negara Asing (WNA)" }));
      }
    }
    if (prodiParam && c.programs.some((p) => p.id === prodiParam)) {
      setForm((prev) => ({ ...prev, programChoice1: prodiParam }));
    }
  }, [searchParams]);

  const currentWave =
    c.waves.find((w) => w.id === selectedWaveId) ?? defaultOpenWave;
  const currentTrack =
    currentWave.tracks.find((t) => t.key === selectedTrackKey) ??
    currentWave.tracks[1];

  const availableCities = form.province
    ? PROVINCE_CITIES[form.province] ?? []
    : [];

  const updateField = <K extends keyof RegistrationFormData>(
    key: K,
    value: RegistrationFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validateForm = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!form.fullName.trim()) nextErrors.fullName = "Nama lengkap wajib diisi.";
    if (!form.gender) nextErrors.gender = "Pilih jenis kelamin.";
    if (!form.phone.trim() || form.phone.trim().length < 9) {
      nextErrors.phone = "Masukkan nomor HP / WhatsApp yang valid.";
    }
    if (!form.email.trim() || !form.email.includes("@")) {
      nextErrors.email = "Masukkan alamat email yang valid.";
    }
    if (!form.birthDate) nextErrors.birthDate = "Tanggal lahir wajib diisi.";
    if (!form.birthPlace.trim()) {
      nextErrors.birthPlace = "Tempat lahir wajib diisi.";
    }
    if (!form.nik.trim() || form.nik.trim().length < 8) {
      nextErrors.nik = "NIK / Nomor identitas wajib diisi dengan benar.";
    }
    if (!form.province) nextErrors.province = "Pilih provinsi asal sekolah.";
    if (!form.city) nextErrors.city = "Pilih kabupaten/kota asal sekolah.";
    if (!form.schoolType) nextErrors.schoolType = "Pilih jenis sekolah.";
    if (!form.schoolName.trim()) {
      nextErrors.schoolName = "Isi NPSN atau nama sekolah asal.";
    }
    if (!form.schoolMajor.trim()) {
      nextErrors.schoolMajor = "Isi jurusan sekolah (misal: IPA, IPS, TKJ).";
    }
    if (!form.graduationYear) {
      nextErrors.graduationYear = "Pilih tahun kelulusan.";
    }
    if (!form.programChoice1) {
      nextErrors.programChoice1 = "Pilih program studi pilihan pertama.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      window.scrollTo({ top: 180, behavior: "smooth" });
      return;
    }

    const randomNum = Math.floor(100 + Math.random() * 900);
    const newRegNo = `PMB-${new Date().getFullYear() + 1}-${randomNum}`;

    const newApplicant: ApplicantRecord = {
      regNo: newRegNo,
      name: form.fullName.toUpperCase(),
      nik: form.nik.trim(),
      programId: form.programChoice1,
      waveTitle: currentWave.shortTitle,
      trackName: currentTrack.name,
      status: "PENDING",
    };

    try {
      const existing = JSON.parse(
        localStorage.getItem("pmb_applicants") || "[]"
      );
      localStorage.setItem(
        "pmb_applicants",
        JSON.stringify([newApplicant, ...existing])
      );
    } catch {
      // Ignore storage quota issues in private mode
    }

    setGeneratedRegNo(newRegNo);
    setStep(2);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveCustomSchool = () => {
    if (!customSchoolTitle.trim()) return;
    const formatted = customSchoolNpsn.trim()
      ? `${customSchoolNpsn.trim()} - ${customSchoolTitle.trim().toUpperCase()}`
      : customSchoolTitle.trim().toUpperCase();
    updateField("schoolName", formatted);
    setCustomSchoolNpsn("");
    setCustomSchoolTitle("");
    setShowAddSchoolModal(false);
  };

  const selectedProgram1Obj = c.programs.find(
    (p) => p.id === form.programChoice1
  );
  const selectedProgram2Obj = c.programs.find(
    (p) => p.id === form.programChoice2
  );

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-24 sm:pt-28 pb-20">
      {/* Breadcrumb Navigation */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2 text-xs sm:text-sm font-medium text-charcoal/75 mb-5"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 hover:text-charcoal underline-offset-4 hover:underline"
        >
          <Home className="w-3.5 h-3.5" />
          <span>Beranda</span>
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-charcoal/45" />
        <span className="font-bold text-charcoal">Formulir Pendaftaran</span>
      </nav>

      {/* Main Glass Form Container */}
      <div className="glass overflow-hidden">
        {/* Top Form Header + Step Progress Bar */}
        <div className="p-6 sm:p-8 bg-white/40">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-charcoal">
                Formulir Pendaftaran
              </h1>
              <p className="text-xs sm:text-sm text-charcoal/75 mt-1">
                Lengkapi data pendaftaran untuk melanjutkan ke tahap
                selanjutnya.
              </p>
            </div>
            <span className="text-xs font-bold px-3 py-1.5 rounded-full bg-butter-yellow/80 border border-charcoal/10 self-start sm:self-auto">
              Langkah {step} dari 2
            </span>
          </div>
        </div>

        {/* Progress Track Bar */}
        <div className="w-full h-1.5 bg-charcoal/10">
          <div
            className="h-full bg-charcoal transition-all duration-500"
            style={{ width: step === 1 ? "50%" : "100%" }}
          />
        </div>

        {step === 1 ? (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-8">
            {/* ============================================================= */}
            {/* BANNER JALUR PENDAFTARAN TERPILIH (+ PINDAH JALUR)            */}
            {/* ============================================================= */}
            <div>
              <p className="text-xs sm:text-sm font-bold text-charcoal mb-2.5">
                Kamu Memilih Jalur Pendaftaran
              </p>
              <div className="rounded-2xl bg-white/75 border-2 border-charcoal/80 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
                <div className="flex items-start sm:items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-soft-yellow/60 border border-charcoal/15 grid place-items-center shrink-0">
                    <FileText className="w-5 h-5 text-charcoal" />
                  </div>
                  <div>
                    <p className="font-heading font-extrabold text-sm sm:text-base text-charcoal">
                      PMB S1 {c.institution.academicYear} - {currentTrack.name}{" "}
                      {currentWave.shortTitle}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                      <span className="text-xs font-semibold text-charcoal/75">
                        {classShift}
                      </span>
                      <span className="text-charcoal/30">•</span>
                      <span className="text-xs font-bold text-charcoal">
                        Biaya Daftar: {rupiah(currentTrack.registrationFee)}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowChangeTrackModal(true)}
                  className="text-xs sm:text-sm font-extrabold text-charcoal underline underline-offset-4 hover:text-soft-orange transition self-end sm:self-center shrink-0"
                >
                  Pindah Jalur
                </button>
              </div>
            </div>

            {/* Intro Sub-header */}
            <div className="pt-2 border-t border-white/60">
              <h2 className="text-lg sm:text-xl font-extrabold text-charcoal">
                Lengkapi Datamu Sekarang
              </h2>
              <p className="text-xs sm:text-sm text-charcoal/75 mt-1">
                Jangan sampai kehabisan kuota! Sedikit lagi kamu akan terdaftar
                di perguruan tinggi impianmu.
              </p>
            </div>

            {/* ============================================================= */}
            {/* SECTION A: INFORMASI PRIBADI                                  */}
            {/* ============================================================= */}
            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <h3 className="text-sm sm:text-base font-extrabold text-charcoal shrink-0">
                  Informasi Pribadi
                </h3>
                <div className="h-px flex-1 bg-charcoal/15" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {/* Nama Lengkap */}
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-charcoal mb-1.5">
                    <span>
                      Nama Lengkap <span className="text-red-600">*</span>
                    </span>
                    <span title="Isi nama lengkap sesuai Ijazah atau KTP">
                      <Info className="w-3.5 h-3.5 text-sky-600" />
                    </span>
                  </label>
                  <input
                    type="text"
                    value={form.fullName}
                    onChange={(e) =>
                      updateField("fullName", e.target.value.toUpperCase())
                    }
                    placeholder="ISI NAMA LENGKAP ANDA"
                    className="form-input uppercase"
                  />
                  {errors.fullName && (
                    <p className="text-[11px] font-semibold text-red-700 mt-1">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                {/* Jenis Kelamin */}
                <div>
                  <label className="block text-xs font-bold text-charcoal mb-2">
                    Jenis Kelamin <span className="text-red-600">*</span>
                  </label>
                  <div className="flex items-center gap-6 h-[42px]">
                    {(["Laki-Laki", "Perempuan"] as const).map((option) => (
                      <label
                        key={option}
                        className="inline-flex items-center gap-2 text-sm font-medium text-charcoal cursor-pointer"
                      >
                        <input
                          type="radio"
                          name="gender"
                          checked={form.gender === option}
                          onChange={() => updateField("gender", option)}
                          className="w-4 h-4 accent-charcoal"
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                  {errors.gender && (
                    <p className="text-[11px] font-semibold text-red-700 mt-1">
                      {errors.gender}
                    </p>
                  )}
                </div>

                {/* No. HP */}
                <div>
                  <label className="block text-xs font-bold text-charcoal mb-1.5">
                    No. HP <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="tel"
                    value={form.phone}
                    onChange={(e) =>
                      updateField("phone", e.target.value.replace(/[^0-9+]/g, ""))
                    }
                    placeholder="0812xxxxxxxx"
                    className="form-input"
                  />
                  {errors.phone && (
                    <p className="text-[11px] font-semibold text-red-700 mt-1">
                      {errors.phone}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-charcoal mb-1.5">
                    <span>
                      Email <span className="text-red-600">*</span>
                    </span>
                    <span title="Gunakan email aktif untuk menerima bukti pendaftaran">
                      <Info className="w-3.5 h-3.5 text-sky-600" />
                    </span>
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    placeholder="email@domain.com"
                    className="form-input"
                  />
                  {errors.email && (
                    <p className="text-[11px] font-semibold text-red-700 mt-1">
                      {errors.email}
                    </p>
                  )}
                </div>

                {/* Tanggal Lahir */}
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-charcoal mb-1.5">
                    <span>
                      Tanggal Lahir <span className="text-red-600">*</span>
                    </span>
                    <span title="Sesuai akta kelahiran / ijazah">
                      <Info className="w-3.5 h-3.5 text-sky-600" />
                    </span>
                  </label>
                  <input
                    type="date"
                    value={form.birthDate}
                    onChange={(e) => updateField("birthDate", e.target.value)}
                    className="form-input"
                  />
                  {errors.birthDate && (
                    <p className="text-[11px] font-semibold text-red-700 mt-1">
                      {errors.birthDate}
                    </p>
                  )}
                </div>

                {/* Tempat Lahir */}
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-charcoal mb-1.5">
                    <span>
                      Tempat Lahir <span className="text-red-600">*</span>
                    </span>
                    <span title="Isi sesuai Ijazah terakhir atau Akta Kelahiran">
                      <Info className="w-3.5 h-3.5 text-sky-600" />
                    </span>
                  </label>
                  <input
                    type="text"
                    value={form.birthPlace}
                    onChange={(e) =>
                      updateField("birthPlace", e.target.value.toUpperCase())
                    }
                    placeholder="ISI SESUAI IJAZAH TERAKHIR / AKTA KELAHIRAN"
                    className="form-input uppercase"
                  />
                  {errors.birthPlace && (
                    <p className="text-[11px] font-semibold text-red-700 mt-1">
                      {errors.birthPlace}
                    </p>
                  )}
                </div>

                {/* Kewarganegaraan */}
                <div>
                  <label className="block text-xs font-bold text-charcoal mb-1.5">
                    Kewarganegaraan <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={form.nationality}
                    onChange={(e) => updateField("nationality", e.target.value)}
                    className="form-input"
                  >
                    <option value="Indonesia">Indonesia</option>
                    <option value="Warga Negara Asing (WNA)">
                      Warga Negara Asing (WNA)
                    </option>
                  </select>
                </div>

                {/* NIK / No. KTP */}
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-charcoal mb-1.5">
                    <span>
                      {form.nationality === "Indonesia"
                        ? "NIK / No. KTP"
                        : "Nomor Paspor"}{" "}
                      <span className="text-red-600">*</span>
                    </span>
                    <span title="16 digit NIK sesuai KTP / Kartu Keluarga">
                      <Info className="w-3.5 h-3.5 text-sky-600" />
                    </span>
                  </label>
                  <input
                    type="text"
                    maxLength={20}
                    value={form.nik}
                    onChange={(e) => updateField("nik", e.target.value)}
                    placeholder={
                      form.nationality === "Indonesia"
                        ? "Isi No. KTP Anda"
                        : "Isi Nomor Paspor Anda"
                    }
                    className="form-input"
                  />
                  {errors.nik && (
                    <p className="text-[11px] font-semibold text-red-700 mt-1">
                      {errors.nik}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* ============================================================= */}
            {/* SECTION B: ASAL SEKOLAH                                       */}
            {/* ============================================================= */}
            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <h3 className="text-sm sm:text-base font-extrabold text-charcoal shrink-0">
                  Asal Sekolah
                </h3>
                <div className="h-px flex-1 bg-charcoal/15" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {/* Provinsi */}
                <div>
                  <label className="block text-xs font-bold text-charcoal mb-1.5">
                    Provinsi <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={form.province}
                    onChange={(e) => {
                      updateField("province", e.target.value);
                      updateField("city", "");
                    }}
                    className="form-input"
                  >
                    <option value="">-- Pilih Provinsi --</option>
                    {Object.keys(PROVINCE_CITIES).map((prov) => (
                      <option key={prov} value={prov}>
                        {prov}
                      </option>
                    ))}
                  </select>
                  {errors.province && (
                    <p className="text-[11px] font-semibold text-red-700 mt-1">
                      {errors.province}
                    </p>
                  )}
                </div>

                {/* Kabupaten / Kota */}
                <div>
                  <label className="block text-xs font-bold text-charcoal mb-1.5">
                    Kabupaten / Kota <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={form.city}
                    onChange={(e) => updateField("city", e.target.value)}
                    disabled={!form.province}
                    className="form-input disabled:opacity-60"
                  >
                    <option value="">-- Pilih Kabupaten / Kota --</option>
                    {availableCities.map((cityName) => (
                      <option key={cityName} value={cityName}>
                        {cityName}
                      </option>
                    ))}
                  </select>
                  {errors.city && (
                    <p className="text-[11px] font-semibold text-red-700 mt-1">
                      {errors.city}
                    </p>
                  )}
                </div>

                {/* Jenis Sekolah */}
                <div>
                  <label className="block text-xs font-bold text-charcoal mb-1.5">
                    Jenis Sekolah <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={form.schoolType}
                    onChange={(e) => updateField("schoolType", e.target.value)}
                    className="form-input"
                  >
                    <option value="">-- Pilih Jenis Sekolah --</option>
                    {SCHOOL_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.schoolType && (
                    <p className="text-[11px] font-semibold text-red-700 mt-1">
                      {errors.schoolType}
                    </p>
                  )}
                </div>

                {/* NPSN / Nama Sekolah + +Tambah Sekolah */}
                <div>
                  <label className="block text-xs font-bold text-charcoal mb-1.5">
                    NPSN / Nama Sekolah <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.schoolName}
                    onChange={(e) => updateField("schoolName", e.target.value)}
                    placeholder="Isi NPSN / Nama Sekolah Anda"
                    className="form-input"
                  />
                  <p className="text-[11px] text-amber-900/80 mt-1">
                    Jika data tidak ditemukan, silakan{" "}
                    <button
                      type="button"
                      onClick={() => setShowAddSchoolModal(true)}
                      className="font-bold text-sky-700 underline hover:text-sky-900 inline-flex items-center gap-0.5"
                    >
                      <Plus className="w-3 h-3" />
                      Tambah Sekolah
                    </button>
                  </p>
                  {errors.schoolName && (
                    <p className="text-[11px] font-semibold text-red-700 mt-0.5">
                      {errors.schoolName}
                    </p>
                  )}
                </div>

                {/* Jurusan Sekolah */}
                <div>
                  <label className="block text-xs font-bold text-charcoal mb-1.5">
                    Jurusan Sekolah (Cth: IPA, IPS){" "}
                    <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={form.schoolMajor}
                    onChange={(e) =>
                      updateField("schoolMajor", e.target.value.toUpperCase())
                    }
                    placeholder="ISI JURUSAN SEKOLAH ANDA"
                    className="form-input uppercase"
                  />
                  {errors.schoolMajor && (
                    <p className="text-[11px] font-semibold text-red-700 mt-1">
                      {errors.schoolMajor}
                    </p>
                  )}
                </div>

                {/* Tahun Lulus */}
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-charcoal mb-1.5">
                    <span>
                      Tahun Lulus <span className="text-red-600">*</span>
                    </span>
                    <span title="Tahun kelulusan SMA/SMK/MA">
                      <Info className="w-3.5 h-3.5 text-sky-600" />
                    </span>
                  </label>
                  <select
                    value={form.graduationYear}
                    onChange={(e) =>
                      updateField("graduationYear", e.target.value)
                    }
                    className="form-input"
                  >
                    <option value="">-- Pilih Tahun Lulus --</option>
                    {GRADUATION_YEARS.map((year) => (
                      <option key={year} value={year}>
                        {year}
                      </option>
                    ))}
                  </select>
                  {errors.graduationYear && (
                    <p className="text-[11px] font-semibold text-red-700 mt-1">
                      {errors.graduationYear}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* ============================================================= */}
            {/* SECTION C: PILIHAN PROGRAM STUDI                              */}
            {/* ============================================================= */}
            <section className="space-y-4">
              <div className="flex items-center gap-3">
                <h3 className="text-sm sm:text-base font-extrabold text-charcoal shrink-0">
                  Pilihan Program Studi
                </h3>
                <div className="h-px flex-1 bg-charcoal/15" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {/* Pilihan 1 */}
                <div>
                  <label className="block text-xs font-bold text-charcoal mb-1.5">
                    Pilihan 1 <span className="text-red-600">*</span>
                  </label>
                  <select
                    value={form.programChoice1}
                    onChange={(e) => {
                      updateField("programChoice1", e.target.value);
                      if (form.programChoice2 === e.target.value) {
                        updateField("programChoice2", "");
                      }
                    }}
                    className="form-input"
                  >
                    <option value="">-- Pilih Pilihan 1 --</option>
                    {c.programs.map((program) => (
                      <option key={program.id} value={program.id}>
                        {program.degree} - {program.name}
                      </option>
                    ))}
                  </select>
                  {errors.programChoice1 && (
                    <p className="text-[11px] font-semibold text-red-700 mt-1">
                      {errors.programChoice1}
                    </p>
                  )}
                </div>

                {/* Pilihan 2 */}
                <div>
                  <label className="block text-xs font-bold text-charcoal mb-1.5">
                    Pilihan 2
                  </label>
                  <select
                    value={form.programChoice2}
                    onChange={(e) =>
                      updateField("programChoice2", e.target.value)
                    }
                    className="form-input"
                  >
                    <option value="">-- Pilih Pilihan 2 --</option>
                    {c.programs
                      .filter((p) => p.id !== form.programChoice1)
                      .map((program) => (
                        <option key={program.id} value={program.id}>
                          {program.degree} - {program.name}
                        </option>
                      ))}
                  </select>
                </div>
              </div>
            </section>

            {/* Bottom Submit Action */}
            <div className="pt-4 border-t border-white/60 flex flex-col sm:flex-row items-center justify-between gap-4">
              <Link
                href="/"
                className="text-xs sm:text-sm font-bold text-charcoal/75 hover:text-charcoal inline-flex items-center gap-1.5"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Kembali ke Beranda</span>
              </Link>

              <button
                type="submit"
                className="w-full sm:w-auto bg-charcoal hover:bg-charcoal/90 active:scale-[0.99] text-white font-heading font-bold text-sm px-7 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all inline-flex items-center justify-center gap-2"
              >
                <span>Lanjutkan Mendaftar</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        ) : (
          /* =============================================================== */
          /* STEP 2: KONFIRMASI & KARTU BUKTI PENDAFTARAN SEMENTARA          */
          /* =============================================================== */
          <div className="p-6 sm:p-10 space-y-6">
            <div className="rounded-3xl bg-white/80 border border-white p-6 sm:p-8 text-center">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-600/30 grid place-items-center mx-auto text-emerald-800">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-charcoal mt-4">
                Pendaftaran Berhasil Dicatat!
              </h2>
              <p className="text-sm text-charcoal/75 mt-1.5 max-w-lg mx-auto">
                Simpan Nomor Pendaftaran di bawah ini untuk mengecek status
                verifikasi berkas dan jadwal seleksi.
              </p>

              {/* Registration Number Box */}
              <div className="mt-6 inline-flex items-center gap-3 px-5 py-3 rounded-2xl bg-butter-yellow/80 border border-charcoal/20">
                <div className="text-left">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-charcoal/65">
                    Nomor Pendaftaran
                  </p>
                  <p className="font-heading font-extrabold text-xl sm:text-2xl text-charcoal">
                    {generatedRegNo}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(generatedRegNo);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                  }}
                  className="p-2.5 rounded-xl bg-white/80 hover:bg-white text-charcoal border border-charcoal/15 transition"
                  title="Salin Nomor Pendaftaran"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              {copied && (
                <p className="text-xs font-bold text-emerald-800 mt-1.5">
                  Nomor pendaftaran berhasil disalin!
                </p>
              )}

              {/* Summary Table */}
              <div className="mt-7 text-left rounded-2xl bg-white/65 border border-white p-5 grid sm:grid-cols-2 gap-3.5 text-xs sm:text-sm">
                <div>
                  <p className="text-charcoal/60">Nama Lengkap</p>
                  <p className="font-bold text-charcoal">{form.fullName}</p>
                </div>
                <div>
                  <p className="text-charcoal/60">Gelombang & Jalur</p>
                  <p className="font-bold text-charcoal">
                    {currentWave.shortTitle} — {currentTrack.name} ({classShift})
                  </p>
                </div>
                <div>
                  <p className="text-charcoal/60">Asal Sekolah</p>
                  <p className="font-bold text-charcoal">
                    {form.schoolName} ({form.schoolMajor})
                  </p>
                </div>
                <div>
                  <p className="text-charcoal/60">Pilihan Program Studi</p>
                  <p className="font-bold text-charcoal">
                    1.{" "}
                    {selectedProgram1Obj
                      ? `${selectedProgram1Obj.degree} ${selectedProgram1Obj.name}`
                      : "-"}
                    {selectedProgram2Obj
                      ? ` | 2. ${selectedProgram2Obj.degree} ${selectedProgram2Obj.name}`
                      : ""}
                  </p>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`https://wa.me/${c.institution.whatsapp}?text=${encodeURIComponent(
                    `Halo Panitia PMB ${c.institution.shortName}, saya telah mengisi formulir pendaftaran dengan Nomor: ${generatedRegNo} atas nama ${form.fullName} (${currentWave.shortTitle} - ${currentTrack.name}).`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-cta text-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Konfirmasi via WhatsApp</span>
                </a>
                <Link href="/#status" className="btn-glass text-sm">
                  Cek Status Pendaftaran
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* =================================================================== */}
      {/* MODAL: PINDAH JALUR / GELOMBANG / KELAS                             */}
      {/* =================================================================== */}
      {showChangeTrackModal && (
        <div
          className="fixed inset-0 z-[60] bg-charcoal/45 backdrop-blur-sm grid place-items-center p-4"
          onClick={() => setShowChangeTrackModal(false)}
        >
          <div
            className="glass !bg-white/95 p-6 sm:p-7 max-w-lg w-full space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg sm:text-xl font-extrabold text-charcoal">
                Ubah Gelombang & Jalur Pendaftaran
              </h3>
              <button
                type="button"
                onClick={() => setShowChangeTrackModal(false)}
                className="p-1.5 rounded-full hover:bg-charcoal/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Pilih Gelombang */}
            <div>
              <label className="block text-xs font-bold text-charcoal mb-2">
                1. Pilih Gelombang
              </label>
              <div className="grid grid-cols-2 gap-2">
                {c.waves.map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    disabled={w.status === "CLOSED"}
                    onClick={() => setSelectedWaveId(w.id)}
                    className={cn(
                      "p-3 rounded-xl border text-left text-xs transition",
                      selectedWaveId === w.id
                        ? "bg-soft-yellow/60 border-charcoal font-bold"
                        : "bg-white border-charcoal/15 hover:bg-soft-yellow/20",
                      w.status === "CLOSED" && "opacity-45 cursor-not-allowed"
                    )}
                  >
                    <p className="font-extrabold">{w.shortTitle}</p>
                    <p className="text-[11px] text-charcoal/70 mt-0.5">
                      {w.periodLabel}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Pilih Jalur */}
            <div>
              <label className="block text-xs font-bold text-charcoal mb-2">
                2. Pilih Jalur Seleksi
              </label>
              <div className="grid grid-cols-2 gap-2">
                {currentWave.tracks.map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => {
                      setSelectedTrackKey(t.key);
                      if (t.key === "asing") {
                        updateField("nationality", "Warga Negara Asing (WNA)");
                      } else {
                        updateField("nationality", "Indonesia");
                      }
                    }}
                    className={cn(
                      "p-3 rounded-xl border text-left text-xs transition",
                      selectedTrackKey === t.key
                        ? "bg-soft-yellow/60 border-charcoal font-bold"
                        : "bg-white border-charcoal/15 hover:bg-soft-yellow/20"
                    )}
                  >
                    <p className="font-extrabold">{t.name}</p>
                    <p className="text-[11px] text-charcoal/70 mt-0.5">
                      {rupiah(t.registrationFee)}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Pilih Waktu Kuliah */}
            <div>
              <label className="block text-xs font-bold text-charcoal mb-2">
                3. Pilih Waktu Perkuliahan
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(["Kelas Pagi", "Kelas Karyawan"] as const).map((shift) => (
                  <button
                    key={shift}
                    type="button"
                    onClick={() => setClassShift(shift)}
                    className={cn(
                      "py-2.5 px-3 rounded-xl border text-xs font-bold transition",
                      classShift === shift
                        ? "bg-charcoal text-white border-charcoal"
                        : "bg-white text-charcoal border-charcoal/15"
                    )}
                  >
                    {shift}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowChangeTrackModal(false)}
              className="btn-cta w-full text-sm"
            >
              <Sparkles className="w-4 h-4" />
              <span>Simpan Pilihan Jalur</span>
            </button>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL: +TAMBAH SEKOLAH MANUAL                                       */}
      {/* =================================================================== */}
      {showAddSchoolModal && (
        <div
          className="fixed inset-0 z-[60] bg-charcoal/45 backdrop-blur-sm grid place-items-center p-4"
          onClick={() => setShowAddSchoolModal(false)}
        >
          <div
            className="glass !bg-white/95 p-6 max-w-md w-full space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-charcoal">
                Tambah Data Sekolah Manual
              </h3>
              <button
                type="button"
                onClick={() => setShowAddSchoolModal(false)}
                className="p-1.5 rounded-full hover:bg-charcoal/10"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                NPSN (Opsional)
              </label>
              <input
                type="text"
                value={customSchoolNpsn}
                onChange={(e) => setCustomSchoolNpsn(e.target.value)}
                placeholder="Contoh: 20102568"
                className="form-input"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-charcoal mb-1">
                Nama Lengkap Sekolah <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={customSchoolTitle}
                onChange={(e) => setCustomSchoolTitle(e.target.value)}
                placeholder="Contoh: SMAN 38 JAKARTA"
                className="form-input uppercase"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddSchoolModal(false)}
                className="btn-glass !py-2 text-xs"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleSaveCustomSchool}
                className="btn-cta !py-2 text-xs"
              >
                Gunakan Sekolah Ini
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function DaftarPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Suspense
        fallback={
          <div className="pt-32 text-center text-sm font-semibold text-charcoal">
            Memuat formulir pendaftaran...
          </div>
        }
      >
        <RegistrationFormContent />
      </Suspense>
    </main>
  );
}
