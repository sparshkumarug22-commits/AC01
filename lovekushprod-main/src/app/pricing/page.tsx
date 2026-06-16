"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, Zap } from "lucide-react";
import { loadStripe } from "@stripe/stripe-js";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { cn } from "@/lib/utils";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!);

const plans = [
  {
    id: "starter",
    name: "Starter",
    price: 799,
    period: "per project",
    desc: "Perfect for one-off projects",
    features: [
      "Up to 3 min edit",
      "Basic color correction",
      "2 revision rounds",
      "5-day delivery",
      "1080p export",
      "Email support",
    ],
    notIncluded: ["Motion graphics", "Sound design", "4K export"],
    featured: false,
    cta: "Get Started",
  },
  {
    id: "pro",
    name: "Pro",
    price: 2499,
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
      "Priority support",
    ],
    notIncluded: [],
    featured: true,
    cta: "Get Started",
    badge: "Most Popular",
  },
  {
    id: "enterprise",
    name: "Enterprise",
    price: null,
    period: "monthly retainer",
    desc: "For agencies & high-volume brands",
    features: [
      "Unlimited projects",
      "Dedicated editor",
      "Same-day turnaround",
      "Strategy & consulting",
      "Custom deliverables",
      "White-label option",
      "Dedicated Slack channel",
      "Priority support",
    ],
    notIncluded: [],
    featured: false,
    cta: "Let's Talk",
  },
];

const faqs = [
  {
    q: "How does the revision process work?",
    a: "We share a review link after the first cut. You leave timestamped comments and we implement your feedback. The Starter plan includes 2 rounds; Pro includes unlimited rounds.",
  },
  {
    q: "What formats do you deliver in?",
    a: "We deliver in H.264 MP4 (1080p or 4K depending on plan) and can also provide ProRes masters, vertical cuts for social, and custom export presets on request.",
  },
  {
    q: "Do you provide raw footage editing?",
    a: "Yes — you send us the raw footage via WeTransfer, Google Drive, or Frame.io and we take it from there. We can also work from existing edits that need a refresh.",
  },
  {
    q: "What if I need a custom scope?",
    a: "Reach out via the contact form or book a call. We build custom quotes for projects that fall outside standard plans — no surprises, just a clear breakdown.",
  },
  {
    q: "Is there a contract?",
    a: "For project-based work, we use a simple Statement of Work. For retainers, we have a month-to-month agreement with 30 days notice to cancel.",
  },
];

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const { user } = useAuth();
  const router = useRouter();

  const handleCheckout = async (planId: string) => {
    if (planId === "enterprise") {
      router.push("/contact");
      return;
    }
    if (!user) {
      router.push("/auth/signup");
      return;
    }
    setLoadingPlan(planId);
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ planId, userId: user.uid, email: user.email }),
      });
      const { sessionId } = await res.json();
      const stripe = await stripePromise;
      await stripe?.redirectToCheckout({ sessionId });
    } catch {
      toast.error("Checkout failed. Please try again.");
    } finally {
      setLoadingPlan(null);
    }
  };

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-0">
        {/* Header */}
        <section className="px-8 pb-16 text-center">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-500 mb-3"
          >
            Pricing
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-[clamp(36px,6vw,72px)] font-black tracking-[-0.04em] leading-[1.05] mb-4"
          >
            Transparent,<br />project-based pricing
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-base text-white/40 max-w-md mx-auto"
          >
            No hidden fees. Pick a plan, send us your footage, get back
            cinema-quality video.
          </motion.p>
        </section>

        {/* Plans */}
        <section className="px-8 pb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className={cn(
                  "relative rounded-2xl p-8 border flex flex-col transition-transform duration-300",
                  plan.featured
                    ? "bg-orange-500 border-transparent scale-[1.03]"
                    : "bg-[#111] border-white/[0.06] hover:-translate-y-1.5 hover:border-orange-500/20"
                )}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-white text-black px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wide">
                    <Zap size={10} className="fill-orange-500 text-orange-500" />
                    {plan.badge}
                  </div>
                )}

                <p className={cn("text-[11px] font-bold uppercase tracking-[0.1em] mb-5",
                  plan.featured ? "text-white/60" : "text-white/35"
                )}>
                  {plan.name}
                </p>

                <div className={cn("text-[52px] font-black leading-none tracking-[-0.04em] mb-1",
                  plan.featured ? "text-white" : "text-white"
                )}>
                  {plan.price ? `$${plan.price.toLocaleString()}` : "Custom"}
                </div>
                <p className={cn("text-[13px] mb-2", plan.featured ? "text-white/55" : "text-white/35")}>
                  {plan.period}
                </p>
                <p className={cn("text-xs mb-7", plan.featured ? "text-white/55" : "text-white/35")}>
                  {plan.desc}
                </p>

                <div className={cn("h-px mb-7", plan.featured ? "bg-white/20" : "bg-white/[0.06]")} />

                <ul className="space-y-3 mb-8 flex-1">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-3">
                      <span className={cn(
                        "w-[18px] h-[18px] rounded-full flex items-center justify-center flex-shrink-0",
                        plan.featured ? "bg-white/20" : "bg-orange-500/15"
                      )}>
                        <Check size={10} className={plan.featured ? "text-white" : "text-orange-500"} />
                      </span>
                      <span className={cn("text-[13px]", plan.featured ? "text-white/85" : "text-white/55")}>
                        {f}
                      </span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleCheckout(plan.id)}
                  disabled={loadingPlan === plan.id}
                  className={cn(
                    "w-full flex items-center justify-center gap-2 py-3 rounded-full text-[13px] font-semibold border transition-all duration-200 group",
                    plan.featured
                      ? "bg-[#0A0A0A] border-transparent text-white hover:bg-[#1a1a1a]"
                      : "bg-transparent border-white/10 text-white hover:bg-white/[0.06]"
                  )}
                >
                  {loadingPlan === plan.id ? "Loading..." : plan.cta}
                  <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                </button>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section className="px-8 py-20 bg-[#111]">
          <div className="max-w-2xl mx-auto">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-500 mb-3 text-center">FAQ</p>
            <h2 className="text-[clamp(24px,3vw,42px)] font-black tracking-tight mb-12 text-center">
              Common questions
            </h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="border border-white/[0.06] rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors"
                  >
                    <span className="text-sm font-semibold">{faq.q}</span>
                    <span className={cn(
                      "text-orange-500 text-lg leading-none transition-transform duration-200 flex-shrink-0 ml-4",
                      openFaq === i ? "rotate-45" : ""
                    )}>+</span>
                  </button>
                  <motion.div
                    initial={false}
                    animate={{ height: openFaq === i ? "auto" : 0, opacity: openFaq === i ? 1 : 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <p className="px-5 pb-5 text-sm text-white/45 leading-relaxed">{faq.a}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="px-8 py-24 text-center relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] rounded-full bg-orange-500/[0.07] blur-[100px]" />
          </div>
          <h2 className="text-[clamp(28px,4vw,52px)] font-black tracking-[-0.03em] mb-4">
            Not sure which plan?
          </h2>
          <p className="text-sm text-white/40 mb-8">
            Tell us about your project and we&apos;ll recommend the best fit.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2.5 bg-orange-500 text-white px-8 py-3.5 rounded-full text-sm font-semibold hover:shadow-[0_8px_32px_rgba(245,80,10,0.4)] transition-all"
          >
            Get a custom quote
            <ArrowRight size={14} />
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
