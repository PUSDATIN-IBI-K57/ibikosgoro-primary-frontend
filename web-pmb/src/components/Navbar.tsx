"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { campusConfig as c } from "@/config/campusConfig";

const NAV_LINKS = [
  { label: "Beranda", href: "/#beranda" },
  { label: "Jadwal", href: "/#jadwal" },
  { label: "Program Studi", href: "/#prodi" },
  { label: "Alur", href: "/#alur" },
  { label: "Cek Status", href: "/#status" },
];

export default function Navbar() {
  const [logoError, setLogoError] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 px-4 sm:px-6 py-2.5">
        {/* Brand Logo + 2-Line Compact Campus Title */}
        <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
          <div className="w-9 h-9 rounded-xl bg-white/70 border border-white/80 shadow-sm grid place-items-center overflow-hidden shrink-0">
            {!logoError && c.institution.logo?.src ? (
              <img
                src={c.institution.logo.src}
                alt={c.institution.logo.alt}
                onError={() => setLogoError(true)}
                className="w-7 h-7 object-contain"
              />
            ) : (
              <span className="font-heading font-extrabold text-[11px] text-charcoal">
                {c.institution.logoInitials}
              </span>
            )}
          </div>

          <div className="leading-tight max-w-[175px] sm:max-w-[215px]">
            <p className="font-heading font-extrabold text-xs sm:text-sm text-charcoal tracking-tight group-hover:text-charcoal/80 transition">
              PMB {c.institution.shortName}
            </p>
            <p className="text-[10px] sm:text-[11px] font-medium text-charcoal/75 line-clamp-1">
              {c.institution.headerSubtitle}
            </p>
          </div>
        </Link>

        {/* Desktop Navigation Links (Clean spacing with breathing room) */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-charcoal/85">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="hover:text-charcoal relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-charcoal hover:after:w-full after:transition-all"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <Link href="/daftar" className="btn-cta !px-4 !py-2 text-xs sm:text-sm">
            Daftar Sekarang
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 rounded-xl bg-white/40 border border-white/60 text-charcoal"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/40 bg-white/80 backdrop-blur-xl px-4 py-3 space-y-2">
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 px-3 rounded-xl text-sm font-semibold text-charcoal hover:bg-soft-yellow/30 transition"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
