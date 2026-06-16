"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Magnetic } from "@/components/ui/magnetic";

export function CTASection() {
  return (
    <section className="px-8 py-32 text-center relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full bg-orange-500/[0.08] blur-[100px]" />
      </div>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-500 mb-4"
      >
        Ready to create?
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-[clamp(36px,6vw,72px)] font-black tracking-[-0.04em] leading-[1.05] mb-4"
      >
        Let&apos;s make something<br />
        <span className="text-orange-500">unforgettable</span>
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="text-base text-white/40 mb-10"
      >
        From idea to final cut — let&apos;s craft a video that moves people.
      </motion.p>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        <Magnetic>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2.5 bg-orange-500 text-white px-9 py-4 rounded-full text-sm font-semibold hover:scale-[1.04] hover:shadow-[0_8px_40px_rgba(245,80,10,0.45)] transition-all duration-200 group"
          >
            Start a project
            <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </Magnetic>
      </motion.div>
    </section>
  );
}
