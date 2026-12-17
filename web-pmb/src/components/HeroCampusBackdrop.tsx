"use client";

import { RefObject, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { campusConfig as c } from "@/config/campusConfig";

interface HeroCampusBackdropProps {
  targetRef: RefObject<HTMLElement | null>;
}

export default function HeroCampusBackdrop({
  targetRef,
}: HeroCampusBackdropProps) {
  const [imgError, setImgError] = useState(false);

  const bgConfig = c.institution.heroBackground;
  const maxOpacity = bgConfig?.opacity ?? 0.18;

  // Pantau posisi scroll terhadap section Hero (#beranda)
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end start"],
  });

  // Haluskan pergerakan scroll dengan spring agar transisi dissolve terasa silky
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    mass: 0.4,
  });

  // Dissolve penuh sebelum user tiba di bagian Jadwal & Gelombang Pendaftaran
  const opacity = useTransform(smoothProgress, [0, 0.68], [maxOpacity, 0]);
  const scale = useTransform(smoothProgress, [0, 0.75], [1.05, 1]);
  const y = useTransform(smoothProgress, [0, 0.75], ["0%", "8%"]);

  if (imgError || !bgConfig?.src) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 h-[92vh] z-0 overflow-hidden"
      style={{
        WebkitMaskImage:
          "linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)",
        maskImage:
          "linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0) 100%)",
      }}
    >
      <motion.div
        style={{ opacity, scale, y }}
        className="w-full h-full will-change-transform"
      >
        <img
          src={bgConfig.src}
          alt={bgConfig.alt}
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-center select-none"
        />
      </motion.div>
    </div>
  );
}
