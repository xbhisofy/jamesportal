import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { BookOpen, LogOut, Clock, CheckCircle, XCircle, ArrowLeft, Send, Video, Radio, Play, ExternalLink, Settings, FileText, Loader2 } from "lucide-react";
import { useQuery, useQueryClient } from "@tanstack/react-query";

const UserDashboard = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [user, setUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const bootstrap = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (!isMounted) return;

      if (!user) {
        setAuthReady(true);
        navigate("/auth");
        return;
      }

      setUser(user);
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", user.id);
      if (isMounted) {
        setIsAdmin(!!roles?.some((r) => r.role === "admin"));
      }

      // Self-heal: ensure approved requests always create enrollment rows
      const { error } = await supabase.rpc("sync_my_enrollments");
      if (!error && isMounted) {
        queryClient.invalidateQueries({ queryKey: ["user_enrollments", user.id] });
      }

      if (isMounted) setAuthReady(true);
    };

    bootstrap();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!isMounted) return;
      if (!session?.user) {
        setUser(null);
        navigate("/auth");
        return;
      }
      setUser(session.user);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [navigate, queryClient]);

  const { data: enrollments } = useQuery({
    queryKey: ["user_enrollments", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("enrollments")
        .select("*, courses(*)")
        .eq("user_id", user.id);
      return data || [];
    },
  });

  const enrolledCourseIds = (enrollments || []).map((e: any) => e.course_id);

  const { data: liveClasses } = useQuery({
    queryKey: ["user_live_classes", enrolledCourseIds],
    enabled: enrolledCourseIds.length > 0,
    queryFn: async () => {
      const { data } = await supabase
        .from("live_classes")
        .select("*, courses(title)")
        .in("course_id", enrolledCourseIds)
        .eq("is_active", true)
        .order("created_at", { ascending: false });
      return data || [];
    },
  });

  const { data: recordedVideos } = useQuery({
    queryKey: ["user_recorded_videos", enrolledCourseIds],
    enabled: enrolledCourseIds.length > 0,
    queryFn: async () => {
      const { data } = await supabase
        .from("recorded_videos")
        .select("*, courses(title)")
        .in("course_id", enrolledCourseIds)
        .eq("is_active", true)
        .order("created_at", { ascending: false });
      return data || [];
    },
  });

  const { data: requests } = useQuery({
    queryKey: ["user_requests", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data } = await supabase
        .from("payment_requests")
        .select("*, courses(title, price)")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });
      return data || [];
    },
  });

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  const statusIcon = (status: string) => {
    if (status === "approved") return <CheckCircle size={16} className="text-accent" />;
    if (status === "rejected") return <XCircle size={16} className="text-destructive" />;
    return <Clock size={16} className="text-orange" />;
  };

  const statusColor = (status: string) => {
    if (status === "approved") return "bg-accent/10 text-accent";
    if (status === "rejected") return "bg-destructive/10 text-destructive";
    return "bg-orange/10 text-orange";
  };

  if (!authReady) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <Loader2 size={16} className="animate-spin" /> Loading your dashboard...
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Home
            </Link>
            <h1 className="font-display text-xl font-black text-gradient">My Dashboard</h1>
          </div>
          <div className="flex items-center gap-3">
            {isAdmin && (
              <Link to="/admin/dashboard" className="flex items-center gap-2 rounded-full gradient-cta px-4 py-2 text-sm font-bold text-primary-foreground transition-transform hover:scale-105">
                <Settings size={16} /> Admin Panel
              </Link>
            )}
            <span className="text-sm text-muted-foreground hidden sm:block">{user.email}</span>
            <button onClick={handleLogout} className="flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary transition-colors">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {/* Enrolled Courses */}
        <h2 className="font-display text-2xl font-extrabold text-foreground mb-6 flex items-center gap-2">
          <BookOpen size={24} className="text-primary" /> My Courses
        </h2>
        {enrollments && enrollments.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-12">
            {enrollments.map((enrollment: any) => (
              <div key={enrollment.id} className="rounded-2xl border border-accent/30 bg-card p-6 shadow-card">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle size={16} className="text-accent" />
                  <span className="text-xs font-bold text-accent uppercase">Enrolled</span>
                </div>
                <h3 className="font-display text-lg font-bold text-foreground">{enrollment.courses?.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{enrollment.courses?.description}</p>
                {enrollment.courses?.pdf_url && (
                  <a href={enrollment.courses.pdf_url} target="_blank" rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-cyan hover:underline">
                    <FileText size={14} /> Download Course Material (PDF)
                  </a>
                )}
                <p className="mt-3 text-xs text-muted-foreground">
                  Enrolled on: {new Date(enrollment.enrolled_at).toLocaleDateString("en-IN")}
                </p>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-card py-12 text-center shadow-card mb-12">
            <BookOpen size={40} className="mx-auto text-muted-foreground mb-3" />
            <p className="text-muted-foreground">No courses enrolled yet.</p>
            <Link to="/#courses" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
              Browse Courses →
            </Link>
          </div>
        )}

        {/* Live Classes for enrolled courses */}
        {enrolledCourseIds.length > 0 && (
          <>
            <h2 className="font-display text-2xl font-extrabold text-foreground mb-6 flex items-center gap-2">
              <Radio size={24} className="text-destructive" /> My Live Classes
            </h2>
            {liveClasses && liveClasses.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-12">
                {liveClasses.map((cls: any) => (
                  <div key={cls.id} className="rounded-2xl border border-border bg-card p-4 sm:p-6 shadow-card">
                    <div className="flex items-center justify-between mb-3">
                      <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                        cls.class_type === "Live" ? "bg-destructive/10 text-destructive" : "bg-accent/10 text-accent"
                      }`}>
                        {cls.class_type === "Live" ? "🔴 Live" : "📹 Recorded"}
                      </span>
                      <span className="text-xs text-muted-foreground">{cls.spots}</span>
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-foreground">{cls.title}</h3>
                    {cls.description && <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{cls.description}</p>}
                    <div className="mt-3 flex flex-wrap gap-2 text-xs text-muted-foreground">
                      {cls.schedule_date && <span className="bg-secondary rounded-full px-2.5 py-1">📅 {cls.schedule_date}</span>}
                      {cls.schedule_time && <span className="bg-secondary rounded-full px-2.5 py-1">🕐 {cls.schedule_time}</span>}
                    </div>
                    {cls.courses?.title && <p className="mt-2 text-xs font-semibold text-orange">📚 {cls.courses.title}</p>}
                    <div className="mt-4 flex flex-col sm:flex-row gap-2">
                      {cls.meeting_link && (
                        <a href={cls.meeting_link} target="_blank" rel="noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-full gradient-cta px-5 py-2.5 text-sm font-bold text-primary-foreground transition-transform hover:scale-105">
                          <ExternalLink size={14} /> Join Meeting
                        </a>
                      )}
                      {cls.pdf_url && (
                        <a href={cls.pdf_url} target="_blank" rel="noreferrer"
                          className="inline-flex items-center justify-center gap-2 rounded-full border border-cyan/30 bg-cyan/10 px-5 py-2.5 text-sm font-bold text-cyan transition-transform hover:scale-105">
                          <FileText size={14} /> Download PDF
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-card py-12 text-center shadow-card mb-12">
                <Radio size={40} className="mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground">No live classes scheduled for your courses yet.</p>
              </div>
            )}
          </>
        )}

        {/* Recorded Videos for enrolled courses */}
        {enrolledCourseIds.length > 0 && (
          <>
            <h2 className="font-display text-2xl font-extrabold text-foreground mb-6 flex items-center gap-2">
              <Video size={24} className="text-cyan" /> My Recorded Videos
            </h2>
            {recordedVideos && recordedVideos.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-12">
                {recordedVideos.map((video: any) => (
                  <div key={video.id} className="group rounded-2xl border border-border bg-card overflow-hidden shadow-card">
                    {video.thumbnail_url ? (
                      <div className="relative aspect-video overflow-hidden">
                        <img src={video.thumbnail_url} alt={video.title} className="h-full w-full object-cover transition-transform group-hover:scale-105" />
                        {video.duration && (
                          <span className="absolute bottom-2 right-2 rounded-lg bg-foreground/80 px-2 py-0.5 text-xs font-medium text-background">{video.duration}</span>
                        )}
                      </div>
                    ) : (
                      <div className="aspect-video flex items-center justify-center bg-secondary">
                        <Play size={40} className="text-muted-foreground" />
                      </div>
                    )}
                    <div className="p-4 sm:p-5">
                      <h3 className="font-display text-base sm:text-lg font-bold text-foreground line-clamp-2">{video.title}</h3>
                      {video.description && <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{video.description}</p>}
                      {video.courses?.title && <p className="mt-2 text-xs font-semibold text-orange">📚 {video.courses.title}</p>}
                      {video.video_url && (
                        <a href={video.video_url} target="_blank" rel="noreferrer"
                          className="mt-4 inline-flex items-center justify-center w-full sm:w-auto gap-2 rounded-full gradient-accent px-5 py-2.5 text-sm font-bold text-accent-foreground transition-transform hover:scale-105">
                          <Play size={14} /> Watch Now
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-border bg-card py-12 text-center shadow-card mb-12">
                <Video size={40} className="mx-auto text-muted-foreground mb-3" />
                <p className="text-muted-foreground">No recorded videos for your courses yet.</p>
              </div>
            )}
          </>
        )}

        {/* Payment Requests */}
        <h2 className="font-display text-2xl font-extrabold text-foreground mb-6 flex items-center gap-2">
          <Send size={24} className="text-orange" /> My Payment Requests
        </h2>
        {requests && requests.length > 0 ? (
          <div className="space-y-3">
            {requests.map((req: any) => (
              <div key={req.id} className="rounded-2xl border border-border bg-card p-5 shadow-card flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex-1 min-w-0">
                  <h4 className="font-display font-bold text-foreground">{req.courses?.title}</h4>
                  <p className="text-sm text-muted-foreground mt-0.5">Amount: {req.amount || req.courses?.price}</p>
                  {req.admin_note && <p className="text-sm text-primary mt-1">Admin: {req.admin_note}</p>}
                  <p className="text-xs text-muted-foreground mt-1">{new Date(req.created_at).toLocaleDateString("en-IN")}</p>
                </div>
                <div className="flex items-center gap-2">
                  {statusIcon(req.status)}
                  <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${statusColor(req.status)}`}>
                    {req.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-border bg-card py-12 text-center shadow-card">
            <p className="text-muted-foreground">No payment requests yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;
