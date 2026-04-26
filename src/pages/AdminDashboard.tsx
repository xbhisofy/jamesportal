import { useEffect, useState, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { BookOpen, Video, Package, Radio, LogOut, Plus, Trash2, Edit2, Save, X, Home, Eye, EyeOff, CreditCard, Settings, CheckCircle, XCircle, Clock, Youtube, Upload, FileText, Loader2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

type Tab = "courses" | "live_classes" | "videos" | "products" | "youtube" | "requests" | "settings";

const tabs: { key: Tab; label: string; icon: React.ElementType }[] = [
  { key: "courses", label: "Courses", icon: BookOpen },
  { key: "live_classes", label: "Live Classes", icon: Radio },
  { key: "videos", label: "Videos", icon: Video },
  { key: "youtube", label: "YouTube", icon: Youtube },
  { key: "products", label: "Products", icon: Package },
  { key: "requests", label: "Requests", icon: CreditCard },
  { key: "settings", label: "Settings", icon: Settings },
];

const AdminDashboard = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [activeTab, setActiveTab] = useState<Tab>("courses");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [isAdding, setIsAdding] = useState(false);
  const [uploadingPdf, setUploadingPdf] = useState(false);
  const pdfInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const checkAdmin = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { navigate("/admin"); return; }
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
      if (!roles?.some((r) => r.role === "admin")) { navigate("/admin"); return; }
    };
    checkAdmin();
  }, [navigate]);

  const { data: courses } = useQuery({ queryKey: ["admin_courses"], queryFn: async () => { const { data } = await supabase.from("courses").select("*").order("created_at"); return data || []; } });
  const { data: liveClasses } = useQuery({ queryKey: ["admin_live_classes"], queryFn: async () => { const { data } = await supabase.from("live_classes").select("*, courses(title)").order("created_at"); return data || []; } });
  const { data: videos } = useQuery({ queryKey: ["admin_videos"], queryFn: async () => { const { data } = await supabase.from("recorded_videos").select("*, courses(title)").order("created_at"); return data || []; } });
  const { data: products } = useQuery({ queryKey: ["admin_products"], queryFn: async () => { const { data } = await supabase.from("products").select("*").order("created_at"); return data || []; } });
  const { data: youtubeVideos } = useQuery({ queryKey: ["admin_youtube"], queryFn: async () => { const { data } = await supabase.from("youtube_videos").select("*").order("created_at"); return data || []; } });
  const { data: requests } = useQuery({
    queryKey: ["admin_requests"],
    queryFn: async () => {
      const { data } = await supabase.from("payment_requests").select("*, courses(title)").order("created_at", { ascending: false });
      return data || [];
    },
  });
  const { data: siteSettings } = useQuery({
    queryKey: ["admin_settings"],
    queryFn: async () => {
      const { data } = await supabase.from("site_settings").select("*").order("key");
      return data || [];
    },
  });

  const getTableName = () => {
    if (activeTab === "videos") return "recorded_videos" as const;
    if (activeTab === "youtube") return "youtube_videos" as const;
    if (activeTab === "requests") return "payment_requests" as const;
    if (activeTab === "settings") return "site_settings" as const;
    return activeTab;
  };

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => { const { error } = await supabase.from(getTableName()).delete().eq("id", id); if (error) throw error; },
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: [`admin_${activeTab}`] }); toast.success("Deleted!"); },
    onError: (e: Error) => toast.error(e.message),
  });

  const toggleActiveMutation = useMutation({
    mutationFn: async ({ id, isActive }: { id: string; isActive: boolean }) => {
      const { error } = await supabase.from(getTableName()).update({ is_active: !isActive } as any).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: [`admin_${activeTab}`] }); queryClient.invalidateQueries({ queryKey: [activeTab] }); toast.success("Status updated!"); },
    onError: (e: Error) => toast.error(e.message),
  });

  const saveMutation = useMutation({
    mutationFn: async ({ id, data }: { id?: string; data: Record<string, unknown> }) => {
      const tn = getTableName();
      if (id) { const { error } = await supabase.from(tn).update(data as any).eq("id", id); if (error) throw error; }
      else { const { error } = await supabase.from(tn).insert(data as any); if (error) throw error; }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [`admin_${activeTab}`] });
      queryClient.invalidateQueries({ queryKey: [activeTab] });
      setEditingId(null); setIsAdding(false); setFormData({});
      toast.success("Saved!");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  // Approve payment request: update status + create enrollment
  const approveRequest = useMutation({
    mutationFn: async (req: any) => {
      const { error: updateError } = await supabase.from("payment_requests").update({ status: "approved" } as any).eq("id", req.id);
      if (updateError) throw updateError;
      const { error: enrollError } = await supabase.from("enrollments").insert({
        user_id: req.user_id,
        course_id: req.course_id,
      } as any);
      if (enrollError && !enrollError.message.includes("duplicate")) throw enrollError;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin_requests"] });
      toast.success("Approved! User enrolled in course. ✅");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const rejectRequest = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("payment_requests").update({ status: "rejected" } as any).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin_requests"] });
      toast.success("Request rejected.");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const saveSettingMutation = useMutation({
    mutationFn: async ({ id, value }: { id: string; value: string }) => {
      const { error } = await supabase.from("site_settings").update({ value } as any).eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin_settings"] });
      queryClient.invalidateQueries({ queryKey: ["site_settings"] });
      toast.success("Setting saved!");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const handleLogout = async () => { await supabase.auth.signOut(); navigate("/admin"); };

  const getItems = (): Record<string, unknown>[] => {
    switch (activeTab) {
      case "courses": return courses || [];
      case "live_classes": return liveClasses || [];
      case "videos": return videos || [];
      case "products": return products || [];
      case "youtube": return youtubeVideos || [];
      default: return [];
    }
  };

  const getFields = (): { key: string; label: string; type?: string }[] => {
    switch (activeTab) {
      case "courses": return [{ key: "title", label: "Title" }, { key: "description", label: "Description" }, { key: "price", label: "Price" }, { key: "original_price", label: "Original Price" }, { key: "tag", label: "Tag" }, { key: "duration", label: "Duration" }, { key: "features", label: "Features (comma separated)" }, { key: "image_url", label: "Image URL" }, { key: "external_link", label: "External Link (free/direct access URL)" }, { key: "pdf_url", label: "PDF / Material", type: "pdf" }];
      case "live_classes": return [{ key: "title", label: "Title" }, { key: "description", label: "Description" }, { key: "class_type", label: "Type", type: "class_type" }, { key: "schedule_date", label: "Schedule Date", type: "date" }, { key: "schedule_time", label: "Schedule Time", type: "time" }, { key: "spots", label: "Spots" }, { key: "meeting_link", label: "Meeting Link" }, { key: "course_id", label: "Link to Course" }, { key: "pdf_url", label: "PDF / Material", type: "pdf" }];
      case "videos": return [{ key: "title", label: "Title" }, { key: "description", label: "Description" }, { key: "video_url", label: "Video File / URL", type: "video" }, { key: "thumbnail_url", label: "Thumbnail URL" }, { key: "duration", label: "Duration" }, { key: "course_id", label: "Link to Course" }];
      case "youtube": return [{ key: "title", label: "Video Title" }, { key: "youtube_id", label: "YouTube Video ID (e.g. LzjPV5zmejI)" }];
      case "products": return [{ key: "title", label: "Title" }, { key: "subtitle", label: "Subtitle" }, { key: "description", label: "Description" }, { key: "price", label: "Price" }, { key: "icon", label: "Icon (Zap/BarChart3)" }, { key: "cta_text", label: "CTA Text" }, { key: "features", label: "Features (comma separated)" }, { key: "external_link", label: "External Link" }];
      default: return [];
    }
  };

  const [uploadingVideo, setUploadingVideo] = useState(false);

  const handlePdfUpload = async (file: File, fieldKey: string) => {
    setUploadingPdf(true);
    try {
      const ext = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`;
      const filePath = `${activeTab}/${fileName}`;
      const { error } = await supabase.storage.from('course-materials').upload(filePath, file);
      if (error) throw error;
      const { data: { publicUrl } } = supabase.storage.from('course-materials').getPublicUrl(filePath);
      setFormData(prev => ({ ...prev, [fieldKey]: publicUrl }));
      toast.success("File uploaded! ✅");
    } catch (e: any) {
      toast.error("Upload failed: " + e.message);
    } finally {
      setUploadingPdf(false);
    }
  };

  const handleVideoUpload = async (file: File, fieldKey: string) => {
    setUploadingVideo(true);
    try {
      const ext = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${ext}`;
      const filePath = `recordings/${fileName}`;
      const { error } = await supabase.storage.from('videos').upload(filePath, file, {
        cacheControl: '3600',
        upsert: false,
      });
      if (error) throw error;
      const { data: { publicUrl } } = supabase.storage.from('videos').getPublicUrl(filePath);
      setFormData(prev => ({ ...prev, [fieldKey]: publicUrl }));
      toast.success("Video uploaded successfully! ✅");
    } catch (e: any) {
      toast.error("Upload failed: " + e.message);
    } finally {
      setUploadingVideo(false);
    }
  };

  const startEdit = (item: Record<string, unknown>) => {
    setEditingId(item.id as string);
    const fd: Record<string, string> = {};
    getFields().forEach((f) => { const val = item[f.key]; fd[f.key] = Array.isArray(val) ? val.join(", ") : (val as string) || ""; });
    setFormData(fd);
    setIsAdding(false);
  };

  const startAdd = () => { setIsAdding(true); setEditingId(null); const fd: Record<string, string> = {}; getFields().forEach((f) => { fd[f.key] = ""; }); setFormData(fd); };

  const handleSave = () => {
    const data: Record<string, unknown> = {};
    getFields().forEach((f) => {
      if (f.key === "features") data[f.key] = formData[f.key]?.split(",").map((s) => s.trim()).filter(Boolean) || [];
      else if (f.key === "course_id") data[f.key] = formData[f.key] || null;
      else data[f.key] = formData[f.key] || null;
    });
    if (!formData.title) { toast.error("Title is required"); return; }
    saveMutation.mutate({ id: editingId || undefined, data });
  };

  const isCrudTab = ["courses", "live_classes", "videos", "products", "youtube"].includes(activeTab);
  const items = isCrudTab ? getItems() : [];

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <Home size={16} /> Home
            </Link>
            <h1 className="font-display text-xl font-black text-gradient">Admin Dashboard</h1>
          </div>
          <button onClick={handleLogout} className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary transition-colors">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map((tab) => (
            <button key={tab.key} onClick={() => { setActiveTab(tab.key); setEditingId(null); setIsAdding(false); }}
              className={`flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold transition-all ${activeTab === tab.key ? "gradient-cta text-primary-foreground shadow-lg glow-primary" : "border border-border bg-background text-muted-foreground hover:bg-secondary"}`}>
              <tab.icon size={16} /> <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>

        {/* CRUD Tabs */}
        {isCrudTab && (
          <>
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-between sm:items-center mb-6">
              <h2 className="font-display text-2xl font-extrabold text-foreground capitalize">{activeTab.replace("_", " ")}</h2>
              <button onClick={startAdd} className="flex items-center gap-2 rounded-full gradient-accent px-5 py-2.5 text-sm font-bold text-accent-foreground transition-transform hover:scale-105 shadow-md">
                <Plus size={16} /> Add New
              </button>
            </div>

            {(isAdding || editingId) && (
              <div className="mb-8 rounded-2xl border border-primary/20 bg-card p-6 shadow-elevated">
                <div className="flex justify-between items-center mb-5">
                  <h3 className="font-display text-lg font-bold text-foreground">{isAdding ? "Add New" : "Edit Item"}</h3>
                  <button onClick={() => { setIsAdding(false); setEditingId(null); }} className="text-muted-foreground hover:text-foreground"><X size={20} /></button>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {getFields().map((field) => (
                    <div key={field.key}>
                      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{field.label}</label>
                      {field.key === "course_id" ? (
                        <select value={formData[field.key] || ""} onChange={(e) => setFormData((prev) => ({ ...prev, [field.key]: e.target.value }))}
                          className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20">
                          <option value="">-- No Course --</option>
                          {(courses || []).map((c: any) => <option key={c.id} value={c.id}>{c.title}</option>)}
                        </select>
                      ) : field.type === "class_type" ? (
                        <select value={formData[field.key] || ""} onChange={(e) => setFormData((prev) => ({ ...prev, [field.key]: e.target.value }))}
                          className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20">
                          <option value="">-- Select Type --</option>
                          <option value="Live">🔴 Live</option>
                          <option value="Recorded">📹 Recorded</option>
                        </select>
                      ) : field.type === "date" ? (
                        <input type="date" value={formData[field.key] || ""} onChange={(e) => setFormData((prev) => ({ ...prev, [field.key]: e.target.value }))}
                          className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                      ) : field.type === "time" ? (
                        <input type="time" value={formData[field.key] || ""} onChange={(e) => setFormData((prev) => ({ ...prev, [field.key]: e.target.value }))}
                          className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
                      ) : field.type === "pdf" ? (
                        <div className="mt-1.5">
                          {formData[field.key] && (
                            <div className="flex items-center gap-2 mb-2 text-sm text-accent">
                              <FileText size={14} />
                              <a href={formData[field.key]} target="_blank" rel="noreferrer" className="underline truncate max-w-[200px]">View uploaded file</a>
                              <button onClick={() => setFormData(prev => ({ ...prev, [field.key]: "" }))} className="text-destructive hover:text-destructive/80"><X size={14} /></button>
                            </div>
                          )}
                          <label className="flex items-center gap-2 cursor-pointer rounded-xl border border-dashed border-primary/30 bg-primary/5 px-4 py-3 text-sm text-primary font-medium hover:bg-primary/10 transition-colors">
                            {uploadingPdf ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                            {uploadingPdf ? "Uploading..." : "Upload PDF / File"}
                            <input type="file" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.jpg,.png,.webp" className="hidden"
                              onChange={(e) => { const f = e.target.files?.[0]; if (f) handlePdfUpload(f, field.key); e.target.value = ""; }} />
                          </label>
                        </div>
                      ) : field.type === "video" ? (
                        <div className="mt-1.5">
                          {formData[field.key] && (
                            <div className="flex items-center gap-2 mb-2 text-sm text-accent">
                              <Video size={14} />
                              <a href={formData[field.key]} target="_blank" rel="noreferrer" className="underline truncate max-w-[200px]">View video</a>
                              <button onClick={() => setFormData(prev => ({ ...prev, [field.key]: "" }))} className="text-destructive hover:text-destructive/80"><X size={14} /></button>
                            </div>
                          )}
                          <label className="flex items-center gap-2 cursor-pointer rounded-xl border border-dashed border-accent/30 bg-accent/5 px-4 py-3 text-sm text-accent font-medium hover:bg-accent/10 transition-colors">
                            {uploadingVideo ? <Loader2 size={16} className="animate-spin" /> : <Upload size={16} />}
                            {uploadingVideo ? "Uploading video..." : "Upload Video File"}
                            <input type="file" accept="video/*" className="hidden"
                              onChange={(e) => { const f = e.target.files?.[0]; if (f) handleVideoUpload(f, field.key); e.target.value = ""; }} />
                          </label>
                          <p className="mt-1.5 text-xs text-muted-foreground">Or paste URL below:</p>
                          <input value={formData[field.key] || ""} onChange={(e) => setFormData((prev) => ({ ...prev, [field.key]: e.target.value }))}
                            className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                            placeholder="https://... or upload above" />
                        </div>
                      ) : (
                        <input value={formData[field.key] || ""} onChange={(e) => setFormData((prev) => ({ ...prev, [field.key]: e.target.value }))}
                          className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                          placeholder={field.label} />
                      )}
                    </div>
                  ))}
                </div>
                <button onClick={handleSave} disabled={saveMutation.isPending}
                  className="mt-5 flex items-center gap-2 rounded-full gradient-cta px-6 py-2.5 text-sm font-bold text-primary-foreground disabled:opacity-50 shadow-lg">
                  <Save size={16} /> {saveMutation.isPending ? "Saving..." : "Save"}
                </button>
              </div>
            )}

            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id as string} className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-border bg-card p-5 shadow-card transition-all hover:shadow-elevated">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-display font-bold text-foreground">{item.title as string}</h4>
                    <p className="text-sm text-muted-foreground line-clamp-1 mt-0.5">{item.description as string}</p>
                    <div className="mt-1.5 flex flex-wrap gap-3 text-xs">
                      {item.price && <span className="font-semibold text-primary">{item.price as string}</span>}
                      {item.class_type && <span className={`font-semibold ${item.class_type === "Live" ? "text-destructive" : "text-accent"}`}>{item.class_type as string}</span>}
                      {item.schedule_date && <span className="text-muted-foreground">📅 {item.schedule_date as string}</span>}
                      {item.schedule_time && <span className="text-muted-foreground">🕐 {item.schedule_time as string}</span>}
                      {(item as any).courses?.title && <span className="font-semibold text-orange">📚 {(item as any).courses.title}</span>}
                      {(item as any).pdf_url && <a href={(item as any).pdf_url} target="_blank" rel="noreferrer" className="font-semibold text-cyan flex items-center gap-1"><FileText size={12} /> PDF</a>}
                      <span className={`font-semibold ${item.is_active ? "text-accent" : "text-destructive"}`}>{item.is_active ? "● Active" : "● Inactive"}</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => toggleActiveMutation.mutate({ id: item.id as string, isActive: !!item.is_active })}
                      className={`rounded-xl border border-border bg-background p-2.5 transition-colors ${item.is_active ? "text-accent hover:text-destructive" : "text-destructive hover:text-accent"}`}>
                      {item.is_active ? <Eye size={16} /> : <EyeOff size={16} />}
                    </button>
                    <button onClick={() => startEdit(item)} className="rounded-xl border border-border bg-background p-2.5 text-muted-foreground hover:text-primary hover:border-primary/30 transition-colors">
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => deleteMutation.mutate(item.id as string)} className="rounded-xl border border-border bg-background p-2.5 text-muted-foreground hover:text-destructive hover:border-destructive/30 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
              {items.length === 0 && (
                <div className="rounded-2xl border border-border bg-card py-12 text-center shadow-card">
                  <p className="text-muted-foreground">No items yet. Click "Add New" to get started. 🚀</p>
                </div>
              )}

              {/* Example format guide - only show when no items */}
              {items.length === 0 && <div className="mt-10">
                <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4 flex items-center gap-2">
                  💡 Example Format — Aise dikhega website pe
                </h3>
                <div className="rounded-2xl border border-dashed border-primary/30 bg-primary/5 p-6">
                  {activeTab === "courses" && (
                    <div className="space-y-3">
                      <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-xs font-bold text-orange bg-orange/10 rounded-full px-2 py-0.5">🔥 Bestseller</span>
                            <h4 className="mt-2 font-display font-bold text-foreground">Whop Business Mastery</h4>
                            <p className="text-sm text-muted-foreground mt-1">Learn to build & scale your Whop store from zero to profit.</p>
                            <div className="mt-2 flex gap-3 text-xs">
                              <span className="text-primary font-bold">₹999</span>
                              <span className="text-muted-foreground line-through">₹2999</span>
                              <span className="text-accent">⏱ 4 weeks</span>
                            </div>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {["Live Sessions", "Recorded Videos", "1-on-1 Support"].map(f => (
                                <span key={f} className="text-[10px] bg-secondary rounded-full px-2 py-0.5 text-muted-foreground">{f}</span>
                              ))}
                            </div>
                          </div>
                          <img src="https://placehold.co/80x80/6c3beb/fff?text=IMG" alt="" className="w-16 h-16 rounded-xl object-cover" />
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground bg-card rounded-lg p-3 border border-border">
                        <p className="font-semibold text-foreground mb-1">📝 Fields to fill:</p>
                        <p><strong>Title:</strong> Whop Business Mastery</p>
                        <p><strong>Description:</strong> Learn to build & scale...</p>
                        <p><strong>Price:</strong> ₹999</p>
                        <p><strong>Original Price:</strong> ₹2999</p>
                        <p><strong>Tag:</strong> 🔥 Bestseller</p>
                        <p><strong>Duration:</strong> 4 weeks</p>
                        <p><strong>Features:</strong> Live Sessions, Recorded Videos, 1-on-1 Support</p>
                        <p><strong>Image URL:</strong> https://example.com/image.jpg</p>
                        <p><strong>External Link:</strong> (optional) direct access URL for free courses</p>
                      </div>
                    </div>
                  )}

                  {activeTab === "live_classes" && (
                    <div className="space-y-3">
                      <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold bg-destructive/10 text-destructive rounded-full px-2.5 py-1 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-destructive animate-pulse" /> Live</span>
                          <span className="text-xs text-muted-foreground">20 Seats</span>
                        </div>
                        <h4 className="mt-3 font-display font-bold text-foreground">Whop Business Live Workshop</h4>
                        <p className="text-sm text-muted-foreground mt-1">Interactive live session with Q&A</p>
                        <div className="mt-3 flex gap-3 text-xs text-muted-foreground">
                          <span>📅 Every Sunday</span>
                          <span>🕐 8:00 PM IST</span>
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground bg-card rounded-lg p-3 border border-border">
                        <p className="font-semibold text-foreground mb-1">📝 Fields to fill:</p>
                        <p><strong>Title:</strong> Whop Business Live Workshop</p>
                        <p><strong>Description:</strong> Interactive live session...</p>
                        <p><strong>Type:</strong> Live or Recorded</p>
                        <p><strong>Schedule Date:</strong> Every Sunday</p>
                        <p><strong>Schedule Time:</strong> 8:00 PM IST</p>
                        <p><strong>Spots:</strong> 20 Seats</p>
                        <p><strong>Meeting Link:</strong> https://meet.google.com/xyz</p>
                        <p><strong>Link to Course:</strong> (optional) select a course</p>
                      </div>
                    </div>
                  )}

                  {activeTab === "videos" && (
                    <div className="space-y-3">
                      <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                        <div className="flex gap-4">
                          <div className="w-28 h-20 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                            <Video size={24} className="text-muted-foreground" />
                          </div>
                          <div>
                            <h4 className="font-display font-bold text-foreground">SMM Panel Setup Guide</h4>
                            <p className="text-sm text-muted-foreground mt-1">Step-by-step panel setup tutorial</p>
                            <div className="mt-2 flex gap-3 text-xs text-muted-foreground">
                              <span>⏱ 45 mins</span>
                              <span className="text-accent">📹 Watch Now</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground bg-card rounded-lg p-3 border border-border">
                        <p className="font-semibold text-foreground mb-1">📝 Fields to fill:</p>
                        <p><strong>Title:</strong> SMM Panel Setup Guide</p>
                        <p><strong>Description:</strong> Step-by-step panel setup...</p>
                        <p><strong>Video URL:</strong> https://youtube.com/watch?v=xyz</p>
                        <p><strong>Thumbnail URL:</strong> https://example.com/thumb.jpg</p>
                        <p><strong>Duration:</strong> 45 mins</p>
                        <p><strong>Link to Course:</strong> (optional) select a course</p>
                      </div>
                    </div>
                  )}

                  {activeTab === "youtube" && (
                    <div className="space-y-3">
                      <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                        <div className="flex gap-4 items-center">
                          <div className="w-28 h-20 rounded-lg bg-secondary flex items-center justify-center flex-shrink-0">
                            <Youtube size={28} className="text-destructive" />
                          </div>
                          <div>
                            <h4 className="font-display font-bold text-foreground">How I Made ₹50K in 30 Days</h4>
                            <p className="text-xs text-muted-foreground mt-1">YouTube ID: <code className="bg-secondary px-1.5 py-0.5 rounded">LzjPV5zmejI</code></p>
                          </div>
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground bg-card rounded-lg p-3 border border-border">
                        <p className="font-semibold text-foreground mb-1">📝 Fields to fill:</p>
                        <p><strong>Video Title:</strong> How I Made ₹50K in 30 Days</p>
                        <p><strong>YouTube Video ID:</strong> LzjPV5zmejI (URL ke end me jo code hota hai, e.g. youtube.com/watch?v=<strong>LzjPV5zmejI</strong>)</p>
                      </div>
                    </div>
                  )}

                  {activeTab === "products" && (
                    <div className="space-y-3">
                      <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">⚡</div>
                          <div>
                            <h4 className="font-display font-bold text-foreground">SMM Panel Reseller</h4>
                            <p className="text-xs text-muted-foreground">Start your own SMM Panel business</p>
                            <p className="text-sm font-bold text-primary mt-1">₹499/mo</p>
                            <div className="mt-2 flex flex-wrap gap-1.5">
                              {["Unlimited Orders", "API Access", "24/7 Support"].map(f => (
                                <span key={f} className="text-[10px] bg-secondary rounded-full px-2 py-0.5 text-muted-foreground">{f}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="text-xs text-muted-foreground bg-card rounded-lg p-3 border border-border">
                        <p className="font-semibold text-foreground mb-1">📝 Fields to fill:</p>
                        <p><strong>Title:</strong> SMM Panel Reseller</p>
                        <p><strong>Subtitle:</strong> Start your own SMM Panel business</p>
                        <p><strong>Description:</strong> Detailed description...</p>
                        <p><strong>Price:</strong> ₹499/mo</p>
                        <p><strong>Icon:</strong> Zap or BarChart3</p>
                        <p><strong>CTA Text:</strong> Get Started</p>
                        <p><strong>Features:</strong> Unlimited Orders, API Access, 24/7 Support</p>
                        <p><strong>External Link:</strong> https://example.com/buy</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>}
            </div>
          </>
        )}

        {/* Payment Requests Tab */}
        {activeTab === "requests" && (
          <>
            <h2 className="font-display text-2xl font-extrabold text-foreground mb-6">Payment Requests</h2>
            <div className="space-y-3">
              {(requests || []).map((req: any) => (
                <div key={req.id} className="rounded-2xl border border-border bg-card p-5 shadow-card">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display font-bold text-foreground">{req.courses?.title || "Unknown Course"}</h4>
                      <div className="mt-2 grid gap-1 text-sm text-muted-foreground">
                        <span><strong>Name:</strong> {req.user_name}</span>
                        <span><strong>Email:</strong> {req.user_email}</span>
                        {req.user_phone && <span><strong>Phone:</strong> {req.user_phone}</span>}
                        {req.telegram_username && <span><strong>Telegram:</strong> {req.telegram_username}</span>}
                        <span><strong>Amount:</strong> {req.amount}</span>
                        <span><strong>Date:</strong> {new Date(req.created_at).toLocaleDateString("en-IN")}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize flex items-center gap-1.5 ${
                        req.status === "approved" ? "bg-accent/10 text-accent" :
                        req.status === "rejected" ? "bg-destructive/10 text-destructive" :
                        "bg-orange/10 text-orange"
                      }`}>
                        {req.status === "approved" ? <CheckCircle size={12} /> : req.status === "rejected" ? <XCircle size={12} /> : <Clock size={12} />}
                        {req.status}
                      </span>
                      {req.status === "pending" && (
                        <div className="flex gap-2 mt-2">
                          <button onClick={() => approveRequest.mutate(req)}
                            className="flex items-center gap-1.5 rounded-full gradient-accent px-4 py-2 text-xs font-bold text-accent-foreground transition-transform hover:scale-105">
                            <CheckCircle size={14} /> Approve
                          </button>
                          <button onClick={() => rejectRequest.mutate(req.id)}
                            className="flex items-center gap-1.5 rounded-full border border-destructive/30 bg-destructive/5 px-4 py-2 text-xs font-bold text-destructive transition-colors hover:bg-destructive/10">
                            <XCircle size={14} /> Reject
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              {(!requests || requests.length === 0) && (
                <div className="rounded-2xl border border-border bg-card py-20 text-center shadow-card">
                  <p className="text-muted-foreground">No payment requests yet. 📭</p>
                </div>
              )}
            </div>
          </>
        )}

        {/* Settings Tab */}
        {activeTab === "settings" && (
          <>
            <h2 className="font-display text-2xl font-extrabold text-foreground mb-6">Site Settings</h2>
            <div className="space-y-4">
              {(siteSettings || []).map((setting: any) => (
                <SettingRow key={setting.id} setting={setting} onSave={saveSettingMutation.mutate} isPending={saveSettingMutation.isPending} />
              ))}
              {(!siteSettings || siteSettings.length === 0) && (
                <div className="rounded-2xl border border-border bg-card py-20 text-center shadow-card">
                  <p className="text-muted-foreground">No settings configured. 📭</p>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

const SettingRow = ({ setting, onSave, isPending }: { setting: any; onSave: (d: { id: string; value: string }) => void; isPending: boolean }) => {
  const [value, setValue] = useState(setting.value);
  const changed = value !== setting.value;
  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-card">
      <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">{setting.label || setting.key}</label>
      <div className="mt-2 flex flex-col gap-2 sm:flex-row">
        <input value={value} onChange={(e) => setValue(e.target.value)}
          className="flex-1 rounded-xl border border-border bg-background px-4 py-2.5 text-sm text-foreground outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
        {changed && (
          <button onClick={() => onSave({ id: setting.id, value })} disabled={isPending}
            className="flex items-center gap-1.5 rounded-xl gradient-cta px-5 py-2.5 text-sm font-bold text-primary-foreground disabled:opacity-50">
            <Save size={14} /> Save
          </button>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
