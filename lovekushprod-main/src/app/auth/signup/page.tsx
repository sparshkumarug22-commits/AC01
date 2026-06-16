"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { useAuth } from "@/lib/auth-context";
import { ArrowRight } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name required"),
  email: z.string().email("Valid email required"),
  password: z.string().min(8, "Minimum 8 characters"),
  confirm: z.string(),
}).refine((d) => d.password === d.confirm, {
  message: "Passwords don't match",
  path: ["confirm"],
});

type FormData = z.infer<typeof schema>;

export default function SignupPage() {
  const { user, signUp, signInWithGoogle } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      router.push("/dashboard");
    }
  }, [user, router]);

  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    try {
      await signUp(data.email, data.password, data.name);
      toast.success("Account created! Check your email to verify.");
      router.push("/dashboard");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Sign up failed";
      toast.error(msg.includes("email-already") ? "Email already in use" : "Sign up failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    setLoading(true);
    try {
      await signInWithGoogle();
      router.push("/dashboard");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Google sign-in failed";
      toast.error(message);
    } finally {
      setLoading(false);
    }
  };

  const inputClass = "w-full bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-orange-500/40 transition-all";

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

        <h1 className="text-2xl font-black tracking-tight mb-1">Create account</h1>
        <p className="text-sm text-white/40 mb-8">Start saving your favourite projects</p>

        <button
          type="button"
          onClick={handleGoogle}
          className="w-full flex items-center justify-center gap-3 bg-white/[0.05] border border-white/[0.08] rounded-xl py-3 text-sm font-medium hover:bg-white/[0.08] transition-all mb-6"
        >
          <svg width="16" height="16" viewBox="0 0 16 16">
            <path d="M15.68 8.18c0-.57-.05-1.11-.14-1.64H8v3.1h4.32a3.69 3.69 0 01-1.6 2.42v2h2.59c1.52-1.4 2.39-3.46 2.39-5.88z" fill="#4285F4"/>
            <path d="M8 16c2.16 0 3.97-.72 5.3-1.94l-2.59-2a4.77 4.77 0 01-7.12-2.5H.96v2.06A8 8 0 008 16z" fill="#34A853"/>
            <path d="M3.59 9.56A4.82 4.82 0 013.34 8c0-.54.09-1.07.25-1.56V4.38H.96A8 8 0 000 8c0 1.29.31 2.51.96 3.62l2.63-2.06z" fill="#FBBC05"/>
            <path d="M8 3.18c1.22 0 2.31.42 3.17 1.24l2.38-2.38A7.98 7.98 0 008 0 8 8 0 00.96 4.38L3.59 6.44A4.77 4.77 0 018 3.18z" fill="#EA4335"/>
          </svg>
          Continue with Google
        </button>

        <div className="flex items-center gap-4 mb-6">
          <div className="flex-1 h-px bg-white/[0.06]" />
          <span className="text-xs text-white/30">or</span>
          <div className="flex-1 h-px bg-white/[0.06]" />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <input {...register("name")} placeholder="Full name" className={inputClass} />
            {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <input {...register("email")} placeholder="Email address" className={inputClass} />
            {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
          </div>
          <div>
            <input {...register("password")} type="password" placeholder="Password (min 8 chars)" className={inputClass} />
            {errors.password && <p className="text-xs text-red-400 mt-1">{errors.password.message}</p>}
          </div>
          <div>
            <input {...register("confirm")} type="password" placeholder="Confirm password" className={inputClass} />
            {errors.confirm && <p className="text-xs text-red-400 mt-1">{errors.confirm.message}</p>}
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-orange-500 text-white py-3 rounded-full text-sm font-semibold hover:shadow-[0_8px_32px_rgba(245,80,10,0.35)] transition-all disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create Account"}
            <ArrowRight size={14} />
          </button>
        </form>

        <p className="text-center text-sm text-white/40 mt-7">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-orange-400 hover:text-orange-300 font-medium">
            Sign in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
