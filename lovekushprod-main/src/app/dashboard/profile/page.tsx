"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { updateProfile } from "firebase/auth";
import { db, storage, auth } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";
import { Navbar } from "@/components/layout/navbar";
import { toast } from "sonner";
import { Camera, Save } from "lucide-react";
import Link from "next/link";

export default function ProfilePage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [profile, setProfile] = useState({ name: "", bio: "" });
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!loading && !user) router.push("/auth/login");
  }, [user, loading, router]);

  useEffect(() => {
    if (!user) return;
    const fetchProfile = async () => {
      const snap = await getDoc(doc(db, "users", user.uid));
      if (snap.exists()) {
        const data = snap.data();
        setProfile({ name: data.name ?? user.displayName ?? "", bio: data.bio ?? "" });
        setAvatarUrl(data.avatarUrl ?? user.photoURL ?? null);
      }
    };
    fetchProfile();
  }, [user]);

  const handleAvatarUpload = async (file: File) => {
    if (!user) return;
    setUploading(true);
    const storageRef = ref(storage, `avatars/${user.uid}`);
    const task = uploadBytesResumable(storageRef, file);
    task.on("state_changed", undefined, () => {
      toast.error("Upload failed");
      setUploading(false);
    }, async () => {
      const url = await getDownloadURL(task.snapshot.ref);
      await updateDoc(doc(db, "users", user.uid), { avatarUrl: url });
      if (auth.currentUser) await updateProfile(auth.currentUser, { photoURL: url });
      setAvatarUrl(url);
      setUploading(false);
      toast.success("Avatar updated");
    });
  };

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    try {
      await updateDoc(doc(db, "users", user.uid), {
        name: profile.name,
        bio: profile.bio,
      });
      if (auth.currentUser) {
        await updateProfile(auth.currentUser, { displayName: profile.name });
      }
      toast.success("Profile saved");
    } catch {
      toast.error("Save failed");
    } finally {
      setSaving(false);
    }
  };

  if (loading || !user) return null;

  const inputClass = "w-full bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-3 text-sm text-white placeholder-white/25 outline-none focus:border-orange-500/40 transition-all";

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
          My Profile
        </motion.h1>

        {/* Avatar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex items-center gap-5 mb-10"
        >
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-orange-500/15 border border-orange-500/25 overflow-hidden flex items-center justify-center text-2xl font-black text-orange-400">
              {avatarUrl
                ? <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                : (profile.name[0]?.toUpperCase() ?? user.email?.[0]?.toUpperCase())}
            </div>
            <label className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-orange-500 flex items-center justify-center cursor-pointer hover:scale-110 transition-transform">
              <Camera size={12} className="text-white" />
              <input type="file" accept="image/*" className="hidden" onChange={(e) => { if (e.target.files?.[0]) handleAvatarUpload(e.target.files[0]); }} />
            </label>
          </div>
          <div>
            <p className="text-sm font-semibold">{profile.name || "Your Name"}</p>
            <p className="text-xs text-white/40">{user.email}</p>
            {uploading && <p className="text-xs text-orange-400 mt-1">Uploading...</p>}
          </div>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="space-y-4"
        >
          <div>
            <label className="text-xs text-white/40 mb-1.5 block font-medium">Display Name</label>
            <input
              value={profile.name}
              onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
              className={inputClass}
              placeholder="Your name"
            />
          </div>
          <div>
            <label className="text-xs text-white/40 mb-1.5 block font-medium">Email</label>
            <input value={user.email ?? ""} disabled className={inputClass + " opacity-40 cursor-not-allowed"} />
          </div>
          <div>
            <label className="text-xs text-white/40 mb-1.5 block font-medium">Bio</label>
            <textarea
              value={profile.bio}
              onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))}
              rows={4}
              className={inputClass + " resize-none"}
              placeholder="Tell us a little about yourself..."
            />
          </div>
          <button
            onClick={handleSave}
            disabled={saving}
            className="flex items-center gap-2 bg-orange-500 text-white px-7 py-3 rounded-full text-sm font-semibold hover:shadow-[0_8px_24px_rgba(245,80,10,0.35)] transition-all disabled:opacity-60"
          >
            <Save size={14} />
            {saving ? "Saving..." : "Save Profile"}
          </button>
        </motion.div>
      </main>
    </>
  );
}
