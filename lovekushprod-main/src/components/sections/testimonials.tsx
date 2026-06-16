"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    initials: "SL",
    name: "Sarah Lin",
    role: "Founder, Lumio Studio",
    rating: 5,
    text: "Lovekush completely transformed our brand film. The pacing, color, and emotional beats were exactly what we imagined — delivered ahead of schedule.",
  },
  {
    initials: "JM",
    name: "Jordan Mack",
    role: "Content Creator, 350k Subs",
    rating: 5,
    text: "Our YouTube channel went from 2k to 80k in 4 months after working with Lovekush. The editing quality is simply a different level.",
  },
  {
    initials: "RC",
    name: "Ravi Chopra",
    role: "Marketing Director, Velo",
    rating: 5,
    text: "The color grade alone was worth every penny. Lovekush has an incredible eye. We use them for all our product launches now.",
  },
];

export function TestimonialsSection() {
  return (
    <section className="px-8 py-24">
      <div className="mb-14">
        <p className="reveal text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-500 mb-3">
          Client Love
        </p>
        <h2 className="reveal text-[clamp(28px,4vw,52px)] font-black tracking-[-0.03em] leading-[1.1]">
          Trusted by creators<br />and brands worldwide
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -4 }}
            className="bg-[#111] border border-white/[0.06] rounded-2xl p-7 hover:border-orange-500/25 transition-colors duration-300"
          >
            <div className="flex gap-0.5 mb-5">
              {Array(t.rating).fill(null).map((_, j) => (
                <span key={j} className="text-orange-500 text-sm">★</span>
              ))}
            </div>
            <p className="text-[13px] text-white/60 leading-[1.7] mb-6">{`"${t.text}"`}</p>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-orange-500/10 border border-orange-500/25 flex items-center justify-center text-xs font-bold text-orange-400">
                {t.initials}
              </div>
              <div>
                <p className="text-[13px] font-semibold">{t.name}</p>
                <p className="text-[11px] text-white/40">{t.role}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
