"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { doc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";
import { Navbar } from "@/components/layout/navbar";
import { CreditCard, CheckCircle2, ExternalLink } from "lucide-react";
import { toast } from "sonner";

export default function BillingPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [plan, setPlan] = useState<string | null>(null);
  const [customerId, setCustomerId] = useState<string | null>(null);
  const [portalLoading, setPortalLoading] = useState(false);

  const successParam = searchParams.get("success");

  useEffect(() => {
    if (!loading && !user) router.push("/auth/login");
  }, [user, loading, router]);

  useEffect(() => {
    if (successParam) toast.success("Payment successful! Welcome aboard.");
  }, [successParam]);

  useEffect(() => {
    if (!user) return;
    const fetchData = async () => {
      const snap = await getDoc(doc(db, "users", user.uid));
      if (snap.exists()) {
        setPlan(snap.data().currentPlan ?? null);
        setCustomerId(snap.data().stripeCustomerId ?? null);
      }
    };
    fetchData();
  }, [user]);

  const openPortal = async () => {
    if (!customerId) return;
    setPortalLoading(true);
    try {
      const res = await fetch("/api/stripe/portal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customerId }),
      });
      const { url } = await res.json();
      window.location.href = url;
    } catch {
      toast.error("Could not open billing portal");
    } finally {
      setPortalLoading(false);
    }
  };

  if (loading || !user) return null;

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 px-8 max-w-xl mx-auto">
        <Link href="/dashboard" className="text-xs text-white/30 hover:text-white/60 mb-2 block">← Dashboard</Link>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl font-black mb-10"
        >
          Billing
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#111] border border-white/[0.06] rounded-2xl p-7 mb-5"
        >
          <div className="flex items-center gap-3 mb-5">
            <CreditCard size={18} className="text-orange-500" />
            <h2 className="text-sm font-bold">Current Plan</h2>
          </div>

          {plan ? (
            <div className="flex items-center gap-3 mb-6">
              <CheckCircle2 size={16} className="text-green-400" />
              <span className="text-sm font-semibold capitalize">{plan} Plan — Active</span>
            </div>
          ) : (
            <div className="text-sm text-white/40 mb-6">
              No active plan. <Link href="/pricing" className="text-orange-400 hover:underline">View pricing →</Link>
            </div>
          )}

          {customerId ? (
            <button
              onClick={openPortal}
              disabled={portalLoading}
              className="flex items-center gap-2 bg-white/[0.06] border border-white/[0.08] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-white/[0.1] transition-all disabled:opacity-60"
            >
              <ExternalLink size={13} />
              {portalLoading ? "Opening..." : "Manage Billing & Invoices"}
            </button>
          ) : (
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 bg-orange-500 text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:shadow-[0_4px_20px_rgba(245,80,10,0.35)] transition-all"
            >
              Choose a Plan →
            </Link>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#111] border border-white/[0.06] rounded-2xl p-7"
        >
          <h2 className="text-sm font-bold mb-4">Need help?</h2>
          <p className="text-sm text-white/40 mb-4">
            For billing questions, refunds, or invoice requests, reach out to our support team.
          </p>
          <Link href="/contact" className="text-sm text-orange-400 hover:underline">
            Contact support →
          </Link>
        </motion.div>
      </main>
    </>
  );
}
