"use client";

import { motion } from "framer-motion";
import { Film, Play, Palette, Layers, Users, Music } from "lucide-react";

const services = [
  {
    num: "01",
    icon: Film,
    title: "Brand Film Editing",
    desc: "Narrative-driven brand films that communicate your story with cinematic quality and emotional depth.",
  },
  {
    num: "02",
    icon: Play,
    title: "Social & Reels",
    desc: "Hook-first, scroll-stopping short-form content optimized for Instagram, TikTok, and YouTube Shorts.",
  },
  {
    num: "03",
    icon: Palette,
    title: "Color Grading",
    desc: "Professional DaVinci Resolve color work — from day-to-night corrections to cinematic looks and LUT creation.",
  },
  {
    num: "04",
    icon: Layers,
    title: "Motion Graphics",
    desc: "After Effects animations, lower thirds, titles, and graphics packages that elevate production value.",
  },
  {
    num: "05",
    icon: Users,
    title: "Documentary Edit",
    desc: "Long-form documentary and interview editing with precise pacing, sound design, and story structure.",
  },
  {
    num: "06",
    icon: Music,
    title: "Music Video",
    desc: "Creative, beat-synced music video edits that match the energy of your track and amplify your identity.",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-24 bg-[#111]">
      <div className="px-8 mb-14">
        <p className="reveal text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-500 mb-3">
          What We Do
        </p>
        <h2 className="reveal text-[clamp(28px,4vw,52px)] font-black tracking-[-0.03em] leading-[1.1]">
          End-to-end video<br />production services
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.04]">
        {services.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="group relative p-10 bg-[#1A1A1A] hover:bg-[#1f1f1f] overflow-hidden transition-colors duration-300"
            >
              {/* Orange gradient on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-orange-500/[0.07] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

              <span className="text-[11px] font-bold text-orange-500 tracking-[0.06em] mb-7 block">
                {s.num}
              </span>
              <div className="w-11 h-11 rounded-xl bg-orange-500/10 flex items-center justify-center mb-5 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300">
                <Icon size={20} className="text-orange-500" />
              </div>
              <h3 className="text-[17px] font-bold tracking-tight mb-3">{s.title}</h3>
              <p className="text-[13px] text-white/40 leading-[1.7]">{s.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
