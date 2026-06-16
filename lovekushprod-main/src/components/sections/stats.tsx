"use client";

import { useCounterAnimation } from "@/hooks/use-scroll-reveal";

const stats = [
  { value: 120, suffix: "+", label: "Projects delivered" },
  { value: 6, suffix: "+ yrs", label: "Industry experience" },
  { value: 48, suffix: "", label: "Brands worked with" },
  { value: 98, suffix: "%", label: "Client satisfaction" },
];

const tickerItems = [
  "Brand Films",
  "Documentary",
  "Social Reels",
  "Music Videos",
  "Commercials",
  "Motion Graphics",
  "Color Grading",
  "Corporate",
];

function StatItem({ value, suffix, label }: (typeof stats)[0]) {
  const ref = useCounterAnimation(value);
  return (
    <div className="reveal flex-1 px-8 border-r border-white/[0.06] last:border-r-0 first:pl-0">
      <div className="text-[clamp(24px,3vw,36px)] font-black leading-none tracking-[-0.03em]">
        <span ref={ref}>0</span>
        <span className="text-orange-500">{suffix}</span>
      </div>
      <div className="text-xs text-white/40 mt-1.5 font-medium">{label}</div>
    </div>
  );
}

export function StatsBar() {
  return (
    <div className="border-t border-white/[0.06] mx-8 py-9 flex items-center">
      {stats.map((s) => (
        <StatItem key={s.label} {...s} />
      ))}
    </div>
  );
}

export function Ticker() {
  const items = [...tickerItems, ...tickerItems];
  return (
    <div className="overflow-hidden py-4 border-y border-white/[0.05] bg-[#111]">
      <div className="flex gap-12 w-max animate-ticker">
        {items.map((item, i) => (
          <div
            key={i}
            className="flex items-center gap-3 text-[11px] font-semibold text-white/20 uppercase tracking-[0.1em] whitespace-nowrap"
          >
            {item}
            <span className="w-1 h-1 rounded-full bg-orange-500/50" />
          </div>
        ))}
      </div>
    </div>
  );
}
