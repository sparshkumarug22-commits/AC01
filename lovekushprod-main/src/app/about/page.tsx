"use client";

import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CTASection } from "@/components/sections/cta";

const skills = [
  { name: "Premiere Pro", level: 98 },
  { name: "DaVinci Resolve", level: 95 },
  { name: "After Effects", level: 90 },
  { name: "Color Grading", level: 96 },
  { name: "Sound Design", level: 82 },
  { name: "Motion Graphics", level: 88 },
];

const experience = [
  { year: "2023–Now", role: "Lead Video Editor", company: "Freelance / Lovekush Productions", desc: "Working with top-tier brands and agencies across India and internationally on cinematic video projects." },
  { year: "2021–2023", role: "Senior Editor", company: "Pixel House Studios", desc: "Led the post-production team delivering 60+ brand films and TVC campaigns annually." },
  { year: "2019–2021", role: "Video Editor", company: "Frame & Co.", desc: "Edited social content, event highlights, and brand documentaries for mid-market clients." },
];

const awards = [
  { title: "Best Brand Film Edit", org: "IndieFilm Awards 2023" },
  { title: "Top Creator Partner", org: "YouTube India 2022" },
  { title: "Excellence in Post", org: "Adfilm Festival 2022" },
];

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-0">
        {/* Hero */}
        <section className="px-8 pb-24">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-500 mb-3"
          >
            About
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[clamp(36px,6vw,80px)] font-black tracking-[-0.04em] leading-[1.05] mb-12 max-w-4xl"
          >
            Crafting Meaningful<br />Brands &amp; Intuitive<br />
            <span className="text-orange-500">Digital Experiences</span>
          </motion.h1>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <p className="text-base text-white/55 leading-[1.8] mb-5">
                We are Lovekush Productions — a cinematic video editing studio based in India, working with brands and creators globally. Founded on the belief that every frame matters, we bring storytelling precision and technical excellence to every project.
              </p>
              <p className="text-base text-white/55 leading-[1.8]">
                From high-concept brand films to viral social reels, we transform raw footage into compelling narratives that drive results. Our work spans commercials, music videos, documentaries, and everything in between.
              </p>
            </motion.div>

            {/* Awards */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-4"
            >
              {awards.map((a) => (
                <div key={a.title} className="flex items-center gap-4 p-5 bg-[#111] border border-white/[0.06] rounded-xl">
                  <div className="w-2 h-2 rounded-full bg-orange-500 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold">{a.title}</p>
                    <p className="text-xs text-white/40 mt-0.5">{a.org}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Skills */}
        <section className="px-8 py-20 bg-[#111]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-500 mb-3">Skills</p>
          <h2 className="text-[clamp(24px,3vw,42px)] font-black tracking-tight mb-12">Technical expertise</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl">
            {skills.map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-semibold">{s.name}</span>
                  <span className="text-sm text-orange-500 font-bold">{s.level}%</span>
                </div>
                <div className="h-1 bg-white/[0.06] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.08 + 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full bg-orange-500 rounded-full"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Experience */}
        <section className="px-8 py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-500 mb-3">Experience</p>
          <h2 className="text-[clamp(24px,3vw,42px)] font-black tracking-tight mb-12">Journey so far</h2>
          <div className="space-y-0 border-l border-white/[0.08] pl-8 ml-4 max-w-2xl">
            {experience.map((e, i) => (
              <motion.div
                key={e.year}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative pb-10 last:pb-0"
              >
                <div className="absolute -left-[37px] w-3 h-3 rounded-full bg-orange-500 border-2 border-bg" />
                <p className="text-[11px] font-bold text-orange-500 uppercase tracking-widest mb-2">{e.year}</p>
                <p className="text-base font-bold mb-0.5">{e.role}</p>
                <p className="text-sm text-white/40 mb-2">{e.company}</p>
                <p className="text-sm text-white/50 leading-relaxed">{e.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </>
  );
}
