"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Clock } from "lucide-react";
import { Magnetic } from "@/components/ui/magnetic";

export function HeroSection() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const nameY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const titleWords = ["Cinematic", "Video Editing", "That Converts"];

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center px-8 pt-28 pb-0 overflow-hidden"
    >
      {/* Background glow */}
      <motion.div
        style={{ scale: bgScale }}
        className="absolute inset-0 pointer-events-none"
      >
        <div className="absolute top-1/3 right-1/4 w-[600px] h-[400px] rounded-full bg-orange-500/[0.06] blur-[120px]" />
      </motion.div>

      {/* Available badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="inline-flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 text-orange-400 px-4 py-1.5 rounded-full text-xs font-medium mb-7 w-fit"
      >
        <span className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-[pulseDot_2s_infinite]" />
        Available for projects
      </motion.div>

      {/* Title */}
      <div className="overflow-hidden mb-6">
        {titleWords.map((word, i) => (
          <motion.h1
            key={i}
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              delay: 0.35 + i * 0.13,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="text-[clamp(48px,8vw,90px)] font-black leading-[1.0] tracking-[-0.04em] block"
          >
            {i === 1 ? (
              <>
                Video{" "}
                <span className="text-orange-500">Editing</span>
              </>
            ) : (
              word
            )}
          </motion.h1>
        ))}
      </div>

      {/* Sub + CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.8 }}
        className="max-w-sm mb-10"
      >
        <p className="text-base text-white/50 leading-[1.7]">
          We craft high-impact video content for brands, agencies, and creators —
          from cinematic brand films to viral social reels.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 1.0 }}
        className="flex items-center gap-5"
      >
        <Magnetic>
          <Link
            href="/portfolio"
            className="flex items-center gap-2.5 bg-orange-500 text-white px-7 py-3.5 rounded-full text-sm font-semibold hover:scale-[1.04] hover:shadow-[0_8px_32px_rgba(245,80,10,0.4)] transition-all duration-200 group"
          >
            View our work
            <ArrowRight
              size={15}
              className="group-hover:translate-x-0.5 transition-transform"
            />
          </Link>
        </Magnetic>
        <Magnetic>
          <Link
            href="/contact"
            className="flex items-center gap-2 text-sm font-medium text-white/50 hover:text-white transition-colors"
          >
            <Clock size={14} />
            Let&apos;s talk
          </Link>
        </Magnetic>
      </motion.div>

      {/* Large name BG */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        style={{ y: nameY }}
        className="absolute bottom-[-30px] left-[-10px] right-0 text-[clamp(100px,20vw,200px)] font-black leading-none tracking-[-0.05em] text-transparent select-none pointer-events-none"
        style={{
          WebkitTextStroke: "1px rgba(255,255,255,0.04)",
          y: nameY,
        } as React.CSSProperties}
      >
        LOVEKUSH
      </motion.div>
    </section>
  );
}
