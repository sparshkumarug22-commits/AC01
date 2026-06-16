"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { toast } from "sonner";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Magnetic } from "@/components/ui/magnetic";
import { Mail, MapPin, Clock, ArrowRight, CheckCircle2 } from "lucide-react";

const schema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  projectType: z.string().min(2, "Project type required"),
  budget: z.string().min(1, "Budget range required"),
  message: z.string().min(20, "Tell us a bit more (min 20 chars)"),
});

type FormData = z.infer<typeof schema>;

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    try {
      await addDoc(collection(db, "contactLeads"), {
        ...data,
        status: "new",
        createdAt: serverTimestamp(),
      });
      setSubmitted(true);
      reset();
      toast.success("Message sent! We'll be in touch within 24 hours.");
    } catch {
      toast.error("Something went wrong. Please try again.");
    }
  };

  const inputClass = "w-full bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-orange-500/40 focus:ring-1 focus:ring-orange-500/20 transition-all";

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-[11px] font-semibold uppercase tracking-[0.12em] text-orange-500 mb-3"
        >
          Contact
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-[clamp(36px,6vw,72px)] font-black tracking-[-0.04em] leading-[1.05] mb-16"
        >
          Let&apos;s create<br />something great
        </motion.h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-xl font-bold mb-3">Tell us about your project</h2>
            <p className="text-sm text-white/45 leading-relaxed mb-10">
              Whether it&apos;s a brand film, social campaign, or music video — we&apos;d love to hear your vision. Fill in the form and we&apos;ll get back to you within 24 hours.
            </p>

            {[
              { icon: Mail, label: "Email", value: "hello@lovekushproductions.com" },
              { icon: Clock, label: "Availability", value: "Open for new projects" },
              { icon: MapPin, label: "Location", value: "India — Remote worldwide" },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-center gap-4 py-4 border-b border-white/[0.05]">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                  <Icon size={17} className="text-orange-500" />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-white/30 font-semibold">{label}</p>
                  <p className="text-sm font-medium mt-0.5">{value}</p>
                </div>
              </div>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center h-full text-center py-16">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                >
                  <CheckCircle2 size={56} className="text-orange-500 mb-5" />
                </motion.div>
                <h3 className="text-2xl font-bold mb-2">Message sent!</h3>
                <p className="text-white/45 text-sm">We&apos;ll be in touch within 24 hours.</p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-sm text-orange-500 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <input {...register("name")} placeholder="Your Name" className={inputClass} />
                    {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name.message}</p>}
                  </div>
                  <div>
                    <input {...register("email")} placeholder="Email Address" className={inputClass} />
                    {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email.message}</p>}
                  </div>
                </div>
                <div>
                  <input {...register("projectType")} placeholder="Project Type (Brand film, Reel, Music video...)" className={inputClass} />
                  {errors.projectType && <p className="text-xs text-red-400 mt-1">{errors.projectType.message}</p>}
                </div>
                <div>
                  <select {...register("budget")} className={inputClass + " cursor-none"}>
                    <option value="" disabled>Budget Range</option>
                    <option value="<1k">Under $1,000</option>
                    <option value="1k-3k">$1,000 – $3,000</option>
                    <option value="3k-5k">$3,000 – $5,000</option>
                    <option value="5k+">$5,000+</option>
                  </select>
                  {errors.budget && <p className="text-xs text-red-400 mt-1">{errors.budget.message}</p>}
                </div>
                <div>
                  <textarea
                    {...register("message")}
                    rows={5}
                    placeholder="Share your vision, timeline, and any references..."
                    className={inputClass + " resize-none"}
                  />
                  {errors.message && <p className="text-xs text-red-400 mt-1">{errors.message.message}</p>}
                </div>
                <Magnetic>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full flex items-center justify-center gap-2.5 bg-orange-500 text-white py-3.5 rounded-full text-sm font-semibold hover:shadow-[0_8px_32px_rgba(245,80,10,0.4)] transition-all duration-200 disabled:opacity-60 group"
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                    <ArrowRight size={15} className="group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </Magnetic>
              </form>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
