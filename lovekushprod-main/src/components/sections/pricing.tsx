"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

const plans = [
  {
    name: "Starter",
    price: "$799",
    period: "per project",
    desc: "Perfect for one-off projects",
    features: [
      "Up to 3 min edit",
      "Basic color correction",
      "2 revision rounds",
      "5-day delivery",
      "1080p export",
    ],
    featured: false,
    cta: "Get Started",
    href: "/pricing",
  },
  {
    name: "Pro",
    price: "$2,499",
    period: "per project",
    desc: "For serious brands & creators",
    features: [
      "Up to 10 min edit",
      "Cinema color grade",
      "Motion graphics",
      "Unlimited revisions",
      "3-day delivery",
      "4K export",
      "Sound design",
    ],
    featured: true,
    cta: "Get Started",
    href: "/pricing",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "monthly retainer",
    desc: "For agencies & high-volume brands",
    features: [
      "Unlimited projects",
      "Dedicated editor",
      "Same-day turnaround",
      "Strategy & consulting",
      "Custom deliverables",
      "Priority support",
    ],
    featured: false,
    cta: "Let's Talk",
    href: "/contact",
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="px-8 py-24 bg-[#111]">
      <div className="text-center mb-14">
        <p className="reveal text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-500 mb-3">
          Pricing
        </p>
        <h2 className="reveal text-[clamp(28px,4vw,52px)] font-black tracking-[-0.03em] leading-[1.1]">
          Transparent, project-based pricing
        </h2>
        <p className="reveal text-sm text-white/40 mt-3">
          No surprises. Pick a plan or reach out for a custom quote.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl mx-auto">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.name}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={cn(
              "rounded-2xl p-9 border transition-transform duration-300",
              plan.featured
                ? "bg-orange-500 border-transparent scale-[1.03]"
                : "bg-[#0A0A0A] border-white/[0.06] hover:-translate-y-1.5 hover:border-orange-500/25"
            )}
          >
            <p
              className={cn(
                "text-[11px] font-bold uppercase tracking-[0.1em] mb-6",
                plan.featured ? "text-white/70" : "text-white/40"
              )}
            >
              {plan.name}
            </p>
            <div
              className={cn(
                "text-[48px] font-black leading-none tracking-[-0.04em] mb-1",
                plan.featured ? "text-white" : "text-white"
              )}
            >
              {plan.price}
            </div>
            <p
              className={cn(
                "text-[13px] mb-7",
                plan.featured ? "text-white/60" : "text-white/40"
              )}
            >
              {plan.period}
            </p>
            <div
              className={cn(
                "h-px mb-7",
                plan.featured ? "bg-white/20" : "bg-white/[0.06]"
              )}
            />
            <ul className="space-y-3 mb-8">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-3">
                  <span
                    className={cn(
                      "w-[18px] h-[18px] rounded-full flex items-center justify-center flex-shrink-0",
                      plan.featured
                        ? "bg-white/20"
                        : "bg-orange-500/15"
                    )}
                  >
                    <Check
                      size={10}
                      className={plan.featured ? "text-white" : "text-orange-500"}
                    />
                  </span>
                  <span
                    className={cn(
                      "text-[13px]",
                      plan.featured ? "text-white/85" : "text-white/50"
                    )}
                  >
                    {f}
                  </span>
                </li>
              ))}
            </ul>
            <Link
              href={plan.href}
              className={cn(
                "block w-full text-center py-3 rounded-full text-[13px] font-semibold border transition-all duration-200",
                plan.featured
                  ? "bg-[#0A0A0A] border-transparent text-white hover:bg-[#1a1a1a]"
                  : "bg-transparent border-white/10 text-white hover:bg-white/[0.06]"
              )}
            >
              {plan.cta}
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
