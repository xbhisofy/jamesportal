import { Lock, Film, PlayCircle } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { Link } from "react-router-dom";

const RecordedVideos = () => {
  const { data: videos } = useQuery({
    queryKey: ["recorded_videos"],
    queryFn: async () => {
      const { data } = await supabase.from("recorded_videos").select("*, courses(title)").eq("is_active", true).order("created_at", { ascending: false });
      return data;
    },
  });

  if (!videos || videos.length === 0) return null;

  return (
    <section id="vault" className="py-32 px-6 sm:px-10 relative bg-background overflow-hidden">
      <div className="absolute top-0 right-0 w-full h-[1px] luxury-line opacity-20" />
      
      <div className="mx-auto max-w-7xl relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[11px] font-bold tracking-[0.5em] uppercase text-primary mb-6">— Video Library</p>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-foreground">
            SMM <span className="text-gradient italic">Lessons</span>
          </h2>
          <div className="luxury-line w-32 mx-auto mt-12 opacity-40" />
        </motion.div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {videos.map((video, idx) => (
            <motion.div 
              key={video.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative rounded-none border border-black/5 bg-card/20 overflow-hidden transition-all duration-700 hover:border-primary/40"
            >
              <div className="relative aspect-video overflow-hidden">
                {video.thumbnail_url ? (
                  <img src={video.thumbnail_url} alt={video.title} className="h-full w-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-110" />
                ) : (
                  <div className="h-full w-full bg-secondary/50 group-hover:bg-primary/5 transition-colors duration-1000" />
                )}
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/80 backdrop-blur-[2px] group-hover:backdrop-blur-0 group-hover:bg-transparent transition-all duration-700">
                  <div className="h-12 w-12 rounded-full border border-primary/40 flex items-center justify-center bg-primary/10 group-hover:scale-110 transition-transform duration-500">
                    <Lock size={18} className="text-primary group-hover:hidden" />
                    <PlayCircle size={18} className="text-primary hidden group-hover:block" />
                  </div>
                  <span className="mt-4 text-[9px] font-bold tracking-[0.3em] uppercase text-foreground/60 group-hover:opacity-0 transition-opacity">Private Access</span>
                </div>
                {video.duration && (
                  <span className="absolute bottom-4 right-4 glass border-black/5 px-3 py-1 text-[10px] font-bold text-foreground/80 tracking-widest">{video.duration}</span>
                )}
              </div>

              <div className="p-8">
                <div className="mb-4">
                  {(video as any).courses?.title && <span className="text-[9px] font-bold text-primary tracking-[0.3em] uppercase mb-2 block">{(video as any).courses.title}</span>}
                  <h3 className="font-display text-xl text-foreground leading-tight group-hover:text-primary transition-colors duration-500">{video.title}</h3>
                </div>
                {video.description && <p className="text-[14px] text-muted-foreground/60 font-light line-clamp-2 h-10 mb-8">{video.description}</p>}
                
                <Link to="/auth"
                  className="shimmer flex items-center justify-center gap-3 bg-white/[0.03] border border-black/5 group-hover:border-primary/40 py-4 text-[11px] font-bold tracking-[0.3em] uppercase text-foreground transition-all hover:bg-primary hover:text-primary-foreground">
                  Login to Watch
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <p className="text-[11px] tracking-[0.2em] font-medium text-muted-foreground/60 uppercase">
            Already have an account? <Link to="/dashboard" className="text-primary hover:tracking-[0.3em] transition-all ml-2">Login to your account →</Link>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default RecordedVideos;

