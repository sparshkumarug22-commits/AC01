"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CTASection } from "@/components/sections/cta";
import { Film, Play, Palette, Layers, Users, Music, ArrowRight, CheckCircle2 } from "lucide-react";

const services = [
  {
    icon: Film,
    title: "Brand Film Editing",
    tagline: "Tell your brand story cinematically",
    desc: "We take your raw footage and transform it into a compelling brand narrative with precision pacing, cinematic color, and sound design that keeps viewers watching until the final frame.",
    deliverables: ["Final cut MP4 / ProRes", "Vertical social cut", "Color graded master", "SFX & music mix"],
    timeline: "5–10 days",
  },
  {
    icon: Play,
    title: "Social & Reels",
    tagline: "Hook, hold, convert",
    desc: "Short-form content built for algorithms. We edit for attention — strong first-frame hooks, dynamic pacing, captions, and platform-native formatting for Instagram, TikTok, and YouTube Shorts.",
    deliverables: ["9:16 vertical cut", "1:1 square cut", "Captions & text", "Thumbnail frame"],
    timeline: "2–4 days",
  },
  {
    icon: Palette,
    title: "Color Grading",
    tagline: "The look that sets the mood",
    desc: "Professional DaVinci Resolve grading from basic correction to full cinematic LUT creation. We match across cameras, build cohesive show LUTs, and deliver in any color space you need.",
    deliverables: ["Graded deliverable", "LUT file (optional)", "Stills for approval", "Rec. 709 / HDR export"],
    timeline: "2–5 days",
  },
  {
    icon: Layers,
    title: "Motion Graphics",
    tagline: "Animate your brand identity",
    desc: "After Effects animation work — lower thirds, animated logos, kinetic typography, infographics, and full broadcast graphics packages that elevate your production value.",
    deliverables: ["AE project file", "Rendered elements", "Transparent PNGs", "Looping versions"],
    timeline: "3–7 days",
  },
  {
    icon: Users,
    title: "Documentary Editing",
    tagline: "Long-form storytelling mastery",
    desc: "Interview-driven or observational documentaries demand a different editorial eye. We build story arcs from hours of footage, shape compelling characters, and balance pacing across long runtimes.",
    deliverables: ["Full cut", "Chapter markers", "Transcripts", "B-roll assembly"],
    timeline: "2–4 weeks",
  },
  {
    icon: Music,
    title: "Music Videos",
    tagline: "Visual energy that matches your sound",
    desc: "Beat-synced cuts, performance edits, creative visual storytelling — we work to amplify the energy of your track and build a visual world that fans want to live in.",
    deliverables: ["Director's cut", "Clean version", "Social teaser cut", "Lyric video (optional)"],
    timeline: "5–10 days",
  },
];

const process = [
  { num: "01", title: "Brief & Discovery", desc: "You share the footage, references, and creative direction. We ask the right questions." },
  { num: "02", title: "First Assembly", desc: "We build the rough cut and share it for your first review via Frame.io with timestamped notes." },
  { num: "03", title: "Refinement", desc: "We implement your feedback round by round until the cut is exactly right." },
  { num: "04", title: "Final Delivery", desc: "Clean exports in your required formats, delivered via the platform of your choice." },
];

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-28 pb-0">
        {/* Hero */}
        <section className="px-8 pb-20">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-500 mb-3"
          >
            Services
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[clamp(36px,6vw,80px)] font-black tracking-[-0.04em] leading-[1.05] mb-5 max-w-3xl"
          >
            Everything post-production,<br />
            <span className="text-orange-500">done right</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base text-white/45 max-w-lg leading-relaxed"
          >
            From the first cut to the final export — Lovekush Productions handles every stage
            of post-production with cinematic precision.
          </motion.p>
        </section>

        {/* Services */}
        <section className="px-8 pb-20">
          <div className="space-y-5">
            {services.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
                  className="group grid grid-cols-1 lg:grid-cols-3 gap-8 p-8 bg-[#111] border border-white/[0.06] rounded-2xl hover:border-orange-500/20 transition-colors duration-300"
                >
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-orange-500/10 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300">
                      <Icon size={20} className="text-orange-500" />
                    </div>
                    <h3 className="text-xl font-bold tracking-tight mb-1">{s.title}</h3>
                    <p className="text-sm text-orange-400 font-medium">{s.tagline}</p>
                  </div>
                  <div className="lg:col-span-1">
                    <p className="text-sm text-white/50 leading-[1.75]">{s.desc}</p>
                    <p className="text-xs text-white/30 mt-4">
                      Typical timeline: <span className="text-white/60 font-medium">{s.timeline}</span>
                    </p>
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-white/30 mb-3">Deliverables</p>
                    <ul className="space-y-2">
                      {s.deliverables.map((d) => (
                        <li key={d} className="flex items-center gap-2.5 text-sm text-white/50">
                          <CheckCircle2 size={13} className="text-orange-500 flex-shrink-0" />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* Process */}
        <section className="px-8 py-20 bg-[#111]">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-500 mb-3">How it works</p>
          <h2 className="text-[clamp(24px,3vw,48px)] font-black tracking-tight mb-14">Our process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <motion.div
                key={p.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <span className="text-5xl font-black text-orange-500/20 block mb-4 leading-none">{p.num}</span>
                <h3 className="text-base font-bold mb-2">{p.title}</h3>
                <p className="text-sm text-white/40 leading-relaxed">{p.desc}</p>
                {i < process.length - 1 && (
                  <div className="hidden md:block absolute top-8 right-0 w-6 text-white/10 text-lg">→</div>
                )}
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
