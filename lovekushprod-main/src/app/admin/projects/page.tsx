"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  collection, getDocs, deleteDoc, doc, addDoc,
  serverTimestamp, updateDoc
} from "firebase/firestore";
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { db, storage } from "@/lib/firebase";
import { useAuth } from "@/lib/auth-context";
import { Navbar } from "@/components/layout/navbar";
import { Plus, Trash2, Edit2, Upload, X, Check } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface Project {
  id: string;
  title: string;
  category: string;
  client: string;
  year: number;
  featured: boolean;
  thumbnailUrl?: string;
}

const categories = ["Brand", "Music", "Social", "Commercial", "Documentary"];

export default function AdminProjectsPage() {
  const { user, loading, isAdmin } = useAuth();
  const router = useRouter();
  const [projects, setProjects] = useState<Project[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [form, setForm] = useState({
    title: "", category: "Brand", client: "", year: new Date().getFullYear(),
    description: "", videoUrl: "", featured: false, thumbnailUrl: "",
  });

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) router.push("/");
  }, [user, loading, isAdmin, router]);

  useEffect(() => {
    if (!isAdmin) return;
    fetchProjects();
  }, [isAdmin]);

  const fetchProjects = async () => {
    const snap = await getDocs(collection(db, "projects"));
    setProjects(snap.docs.map((d) => ({ id: d.id, ...d.data() } as Project)));
  };

  const handleUpload = async (file: File) => {
    setUploading(true);
    const storageRef = ref(storage, `projects/${Date.now()}_${file.name}`);
    const task = uploadBytesResumable(storageRef, file);
    task.on(
      "state_changed",
      (snap) => setUploadProgress(Math.round((snap.bytesTransferred / snap.totalBytes) * 100)),
      () => { toast.error("Upload failed"); setUploading(false); },
      async () => {
        const url = await getDownloadURL(task.snapshot.ref);
        setForm((f) => ({ ...f, thumbnailUrl: url }));
        setUploading(false);
        toast.success("Image uploaded");
      }
    );
  };

  const handleSave = async () => {
    if (!form.title || !form.client) { toast.error("Title and client required"); return; }
    try {
      if (editId) {
        await updateDoc(doc(db, "projects", editId), { ...form, updatedAt: serverTimestamp() });
        toast.success("Project updated");
      } else {
        await addDoc(collection(db, "projects"), { ...form, createdAt: serverTimestamp(), order: Date.now() });
        toast.success("Project added");
      }
      setShowForm(false);
      setEditId(null);
      setForm({ title: "", category: "Brand", client: "", year: new Date().getFullYear(), description: "", videoUrl: "", featured: false, thumbnailUrl: "" });
      fetchProjects();
    } catch {
      toast.error("Save failed");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    await deleteDoc(doc(db, "projects", id));
    toast.success("Deleted");
    fetchProjects();
  };

  const startEdit = (p: Project) => {
    setForm({ ...form, ...p });
    setEditId(p.id);
    setShowForm(true);
  };

  const inputClass = "w-full bg-white/[0.04] border border-white/[0.07] rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/25 outline-none focus:border-orange-500/40 transition-all";

  if (loading || !isAdmin) return null;

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24 px-8 max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-10">
          <div>
            <Link href="/admin" className="text-xs text-white/30 hover:text-white/60 mb-1 block">← Admin</Link>
            <h1 className="text-2xl font-black">Projects</h1>
          </div>
          <button
            onClick={() => { setShowForm(true); setEditId(null); }}
            className="flex items-center gap-2 bg-orange-500 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:shadow-[0_4px_20px_rgba(245,80,10,0.35)] transition-all"
          >
            <Plus size={14} /> Add Project
          </button>
        </div>

        {/* Form Modal */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-[#111] border border-white/[0.08] rounded-2xl p-8 w-full max-w-lg max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold">{editId ? "Edit Project" : "New Project"}</h2>
                <button onClick={() => setShowForm(false)} className="text-white/40 hover:text-white">
                  <X size={18} />
                </button>
              </div>
              <div className="space-y-4">
                <input placeholder="Project Title*" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} className={inputClass} />
                <input placeholder="Client Name*" value={form.client} onChange={(e) => setForm((f) => ({ ...f, client: e.target.value }))} className={inputClass} />
                <div className="grid grid-cols-2 gap-3">
                  <select value={form.category} onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))} className={inputClass}>
                    {categories.map((c) => <option key={c} value={c}>{c}</option>)}
                  </select>
                  <input type="number" placeholder="Year" value={form.year} onChange={(e) => setForm((f) => ({ ...f, year: +e.target.value }))} className={inputClass} />
                </div>
                <textarea placeholder="Description" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} rows={3} className={inputClass + " resize-none"} />
                <input placeholder="Video URL (YouTube, Vimeo...)" value={form.videoUrl} onChange={(e) => setForm((f) => ({ ...f, videoUrl: e.target.value }))} className={inputClass} />

                {/* Thumbnail Upload */}
                <div>
                  <p className="text-xs text-white/40 mb-2">Thumbnail Image</p>
                  <label className="flex items-center gap-3 p-4 border border-dashed border-white/10 rounded-xl cursor-pointer hover:border-orange-500/30 transition-colors">
                    <Upload size={16} className="text-white/40" />
                    <span className="text-sm text-white/40">
                      {form.thumbnailUrl ? "Image uploaded ✓" : "Upload thumbnail"}
                    </span>
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => { if (e.target.files?.[0]) handleUpload(e.target.files[0]); }} />
                  </label>
                  {uploading && (
                    <div className="mt-2 h-1 bg-white/[0.06] rounded-full overflow-hidden">
                      <div className="h-full bg-orange-500 transition-all" style={{ width: `${uploadProgress}%` }} />
                    </div>
                  )}
                </div>

                <label className="flex items-center gap-3 cursor-pointer">
                  <div
                    onClick={() => setForm((f) => ({ ...f, featured: !f.featured }))}
                    className={cn("w-10 h-5 rounded-full transition-colors", form.featured ? "bg-orange-500" : "bg-white/10")}
                  >
                    <div className={cn("w-4 h-4 rounded-full bg-white shadow m-0.5 transition-transform", form.featured ? "translate-x-5" : "")} />
                  </div>
                  <span className="text-sm text-white/60">Featured project</span>
                </label>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={handleSave} className="flex-1 flex items-center justify-center gap-2 bg-orange-500 text-white py-2.5 rounded-full text-sm font-semibold">
                  <Check size={14} /> {editId ? "Update" : "Create"}
                </button>
                <button onClick={() => setShowForm(false)} className="flex-1 border border-white/10 text-white/60 py-2.5 rounded-full text-sm">
                  Cancel
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}

        {/* Projects List */}
        <div className="space-y-3">
          {projects.length === 0 && (
            <div className="text-center py-16 text-white/30 text-sm">
              No projects yet. Add your first one above.
            </div>
          )}
          {projects.map((p) => (
            <div key={p.id} className="flex items-center gap-4 p-5 bg-[#111] border border-white/[0.06] rounded-xl">
              <div className="w-12 h-12 rounded-lg bg-orange-500/10 flex-shrink-0 overflow-hidden">
                {p.thumbnailUrl ? (
                  <img src={p.thumbnailUrl} alt={p.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-orange-500/40 text-xs">IMG</div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{p.title}</p>
                <p className="text-xs text-white/35">{p.client} · {p.category} · {p.year}</p>
              </div>
              {p.featured && (
                <span className="text-[10px] bg-orange-500/15 text-orange-400 px-2 py-0.5 rounded-full font-medium">
                  Featured
                </span>
              )}
              <div className="flex gap-2">
                <button onClick={() => startEdit(p)} className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center hover:bg-white/[0.1] transition-colors">
                  <Edit2 size={13} className="text-white/50" />
                </button>
                <button onClick={() => handleDelete(p.id)} className="w-8 h-8 rounded-lg bg-white/[0.05] flex items-center justify-center hover:bg-red-500/20 transition-colors">
                  <Trash2 size={13} className="text-white/50 hover:text-red-400" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
