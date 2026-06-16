"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = ["All", "Brand", "Music", "Social", "Commercial"];

const projects = [
  {
    id: "1",
    title: "Nomad — Brand Story",
    category: "Brand",
    year: 2024,
    size: "large",
    gradient: "from-[#1a0a00] via-[#3d1a0a] to-[#f5500a22]",
  },
  {
    id: "2",
    title: "Echoes — Music Video",
    category: "Music",
    year: 2024,
    size: "small",
    gradient: "from-[#0a0a1a] via-[#1a1a3d] to-[#f5500a11]",
  },
  {
    id: "3",
    title: "Pulse Campaign",
    category: "Social",
    year: 2023,
    size: "small",
    gradient: "from-[#0a1a0a] via-[#1a3d1a] to-[#f5500a11]",
  },
  {
    id: "4",
    title: "Velo — Product Spot",
    category: "Commercial",
    year: 2023,
    size: "large",
    gradient: "from-[#1a0a1a] via-[#3d0a3d] to-[#f5500a11]",
  },
];

export function WorkSection() {
  const [active, setActive] = useState("All");

  const filtered =
    active === "All" ? projects : projects.filter((p) => p.category === active);

  return (
    <section id="work" className="px-8 py-24">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-12">
        <div className="reveal">
          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-500 mb-3">
            Selected Work
          </p>
          <h2 className="text-[clamp(28px,4vw,52px)] font-black tracking-[-0.03em] leading-[1.1]">
            Projects that<br />made an impact
          </h2>
        </div>
        <div className="flex gap-2 flex-wrap reveal reveal-delay-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={cn(
                "px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-200",
                active === cat
                  ? "bg-orange-500/15 border-orange-500/30 text-orange-400"
                  : "bg-white/[0.04] border-white/[0.06] text-white/40 hover:text-white/70"
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-12 gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((p, i) => (
            <motion.div
              key={p.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className={cn(
                "relative overflow-hidden rounded-2xl group cursor-none",
                p.size === "large"
                  ? "col-span-12 md:col-span-7 aspect-[16/10]"
                  : "col-span-12 md:col-span-5 aspect-[4/3]"
              )}
            >
              {/* Thumbnail placeholder */}
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-br",
                  p.gradient
                )}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full border border-white/10 flex items-center justify-center animate-[breathe_4s_ease-in-out_infinite]">
                    <div className="w-8 h-8 rounded-full bg-orange-500/20" />
                  </div>
                </div>
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <p className="text-[11px] font-semibold text-orange-400 uppercase tracking-[0.1em] mb-1.5">
                    {p.category}
                  </p>
                  <p className="text-lg font-bold tracking-tight">{p.title}</p>
                  <p className="text-xs text-white/40 mt-1">{p.year}</p>
                </div>
              </div>

              {/* Play btn */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-orange-500/90 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                <Play size={18} fill="white" className="text-white ml-0.5" />
              </div>

              {/* Scale on hover */}
              <div className="absolute inset-0 group-hover:scale-[1.03] transition-transform duration-500 ease-out pointer-events-none" />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-10 text-center reveal">
        <Link
          href="/portfolio"
          className="inline-flex items-center gap-2 text-sm text-white/40 hover:text-white border border-white/[0.08] hover:border-white/20 px-8 py-3 rounded-full transition-all duration-200"
        >
          View all projects →
        </Link>
      </div>
    </section>
  );
}
