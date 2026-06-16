"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { useAuth } from "@/lib/auth-context";
import { toast } from "sonner";
import { CheckCircle2, ArrowLeft } from "lucide-react";

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      await resetPassword(email);
      setSent(true);
    } catch {
      toast.error("Email not found");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-bg">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        <Link href="/" className="flex items-center gap-2.5 mb-10">
          <div className="w-7 h-7 rounded-full bg-orange-500 flex items-center justify-center text-xs font-black">LP</div>
          <span className="text-sm font-semibold">Lovekush Productions</span>
        </Link>

        {sent ? (
          <div className="text-center">
            <CheckCircle2 size={48} className="text-orange-500 mx-auto mb-4" />
            <h1 className="text-xl font-black mb-2">Check your inbox</h1>
            <p className="text-sm text-white/40 mb-8">
              We sent a reset link to <span className="text-white/70">{email}</span>
            </p>
            <Link href="/auth/login" className="text-sm text-orange-400 hover:underline flex items-center justify-center gap-1.5">
              <ArrowLeft size={13} /> Back to sign in
            </Link>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-black tracking-tight mb-1">Reset password</h1>
            <p className="text-sm text-white/40 mb-8">
              Enter your email and we&apos;ll send a reset link.
            </p>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-orange-500/40 transition-all"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-orange-500 text-white py-3 rounded-full text-sm font-semibold hover:shadow-[0_8px_32px_rgba(245,80,10,0.35)] transition-all disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Reset Link"}
              </button>
            </form>
            <Link href="/auth/login" className="mt-6 text-sm text-white/40 hover:text-white/70 flex items-center gap-1.5 transition-colors">
              <ArrowLeft size={13} /> Back to sign in
            </Link>
          </>
        )}
      </motion.div>
    </div>
  );
}
