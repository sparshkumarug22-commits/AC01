"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Play, Heart } from "lucide-react";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { cn } from "@/lib/utils";
import { useAuth } from "@/lib/auth-context";
import { doc, updateDoc, arrayUnion, arrayRemove } from "firebase/firestore";
import { db } from "@/lib/firebase";

const categories = ["All", "Brand", "Music", "Social", "Commercial", "Documentary"];

const projects = [
  { id: "1", title: "Nomad — Brand Story", category: "Brand", year: 2024, client: "Nomad Co.", gradient: "from-[#1a0a00] via-[#3d1a0a] to-[#f5500a22]" },
  { id: "2", title: "Echoes — Music Video", category: "Music", year: 2024, client: "Indie Label", gradient: "from-[#0a0a1a] via-[#1a1a3d] to-[#f5500a11]" },
  { id: "3", title: "Pulse Campaign", category: "Social", year: 2023, client: "Pulse App", gradient: "from-[#0a1a0a] via-[#1a3d1a] to-[#f5500a11]" },
  { id: "4", title: "Velo — Product Spot", category: "Commercial", year: 2023, client: "Velo Sports", gradient: "from-[#1a0a1a] via-[#3d0a3d] to-[#f5500a11]" },
  { id: "5", title: "Untold Stories", category: "Documentary", year: 2023, client: "StreamCo", gradient: "from-[#0a1010] via-[#1a3030] to-[#f5500a11]" },
  { id: "6", title: "Drift — Visual Album", category: "Music", year: 2022, client: "Artist Collective", gradient: "from-[#100a1a] via-[#2d1a3d] to-[#f5500a11]" },
  { id: "7", title: "Ember Brand Film", category: "Brand", year: 2022, client: "Ember Labs", gradient: "from-[#1a0f00] via-[#3d2200] to-[#f5500a22]" },
  { id: "8", title: "QuickFit Reels", category: "Social", year: 2022, client: "QuickFit", gradient: "from-[#0a0a0a] via-[#1d1d1d] to-[#f5500a11]" },
];

export default function PortfolioPage() {
  const [active, setActive] = useState("All");
  const [search, setSearch] = useState("");
  const { user } = useAuth();

  const filtered = projects.filter((p) => {
    const matchCat = active === "All" || p.category === active;
    const matchSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.client.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const toggleSave = async (projectId: string, saved: boolean) => {
    if (!user) return;
    const ref = doc(db, "users", user.uid);
    await updateDoc(ref, {
      savedProjects: saved ? arrayRemove(projectId) : arrayUnion(projectId),
    });
  };

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 px-8">
        {/* Header */}
        <div className="mb-14">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-500 mb-3"
          >
            Portfolio
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[clamp(36px,6vw,72px)] font-black tracking-[-0.04em] leading-[1.05] mb-6"
          >
            Work that speaks<br />for itself
          </motion.h1>

          {/* Search + filters */}
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            <div className="relative">
              <Search size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                type="text"
                placeholder="Search projects..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="bg-white/[0.04] border border-white/[0.07] rounded-full pl-10 pr-5 py-2.5 text-sm text-white placeholder-white/30 outline-none focus:border-orange-500/40 w-56 transition-colors"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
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
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <motion.div
                key={p.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                className="group relative overflow-hidden rounded-2xl aspect-[4/3] cursor-none"
              >
                <div className={cn("absolute inset-0 bg-gradient-to-br", p.gradient)}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center animate-[breathe_4s_ease-in-out_infinite]">
                      <div className="w-6 h-6 rounded-full bg-orange-500/20" />
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="text-[10px] font-bold text-orange-400 uppercase tracking-[0.1em] mb-1">{p.category}</p>
                    <p className="text-base font-bold">{p.title}</p>
                    <p className="text-xs text-white/40 mt-0.5">{p.client} · {p.year}</p>
                  </div>
                </div>

                {/* Play button */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-orange-500/90 flex items-center justify-center opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100 transition-all duration-300">
                  <Play size={16} fill="white" className="text-white ml-0.5" />
                </div>

                {/* Save button */}
                {user && (
                  <button
                    onClick={() => toggleSave(p.id, false)}
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <Heart size={14} className="text-white/70" />
                  </button>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-white/30">
            No projects found for &quot;{search}&quot;
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
