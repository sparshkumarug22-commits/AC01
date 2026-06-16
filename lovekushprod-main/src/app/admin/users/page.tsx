"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { collection, getDocs, doc, updateDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";
import { Navbar } from "@/components/layout/navbar";
import { Shield, ShieldOff } from "lucide-react";
import { toast } from "sonner";
import { formatDate } from "@/lib/utils";

interface AppUser {
  uid: string;
  email: string;
  name: string;
  role: string;
  createdAt: any;
  currentPlan?: string;
}

export default function AdminUsersPage() {
  const { user, loading, isAdmin } = useAuth();
  const router = useRouter();
  const [users, setUsers] = useState<AppUser[]>([]);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) router.push("/");
  }, [user, loading, isAdmin, router]);

  useEffect(() => {
    if (!isAdmin) return;
    const fetch = async () => {
      const snap = await getDocs(collection(db, "users"));
      setUsers(snap.docs.map((d) => ({ uid: d.id, ...d.data() } as AppUser)));
    };
    fetch();
  }, [isAdmin]);

  const toggleAdmin = async (uid: string, current: string) => {
    const newRole = current === "admin" ? "user" : "admin";
    await updateDoc(doc(db, "users", uid), { role: newRole });
    setUsers((prev) => prev.map((u) => u.uid === uid ? { ...u, role: newRole } : u));
    toast.success(`Role updated to ${newRole}`);
  };

  if (loading || !isAdmin) return null;

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 px-8 max-w-5xl mx-auto">
        <Link href="/admin" className="text-xs text-white/30 hover:text-white/60 mb-2 block">← Admin</Link>
        <h1 className="text-2xl font-black mb-10">Users ({users.length})</h1>

        <div className="space-y-3">
          {users.map((u) => (
            <div key={u.uid} className="flex items-center gap-4 p-5 bg-[#111] border border-white/[0.06] rounded-xl">
              <div className="w-10 h-10 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-sm font-bold text-orange-400 flex-shrink-0">
                {u.name?.[0]?.toUpperCase() ?? "?"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold">{u.name ?? "—"}</p>
                <p className="text-xs text-white/40 truncate">{u.email}</p>
              </div>
              <div className="hidden md:block text-xs text-white/30">
                {u.createdAt?.toDate ? formatDate(u.createdAt.toDate()) : "—"}
              </div>
              {u.currentPlan && (
                <span className="text-[10px] bg-orange-500/10 text-orange-400 px-2 py-0.5 rounded-full">
                  {u.currentPlan}
                </span>
              )}
              <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                u.role === "admin" ? "bg-blue-500/15 text-blue-400" : "bg-white/[0.05] text-white/35"
              }`}>
                {u.role}
              </span>
              <button
                onClick={() => toggleAdmin(u.uid, u.role)}
                className="w-8 h-8 rounded-lg bg-white/[0.04] flex items-center justify-center hover:bg-white/[0.1] transition-colors"
                title={u.role === "admin" ? "Remove admin" : "Make admin"}
              >
                {u.role === "admin"
                  ? <ShieldOff size={13} className="text-white/40" />
                  : <Shield size={13} className="text-white/40" />
                }
              </button>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
