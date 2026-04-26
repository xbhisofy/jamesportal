import { Play, Youtube } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";

const fallbackVideos = [
  { id: "1", youtube_id: "LzjPV5zmejI", title: "Whop Clipping Insight Editor App - Complete Tutorial" },
  { id: "2", youtube_id: "I0zvbhrZGF8", title: "SMM Panel & Growth Strategy - Full Guide" },
];

const YouTubeSection = () => {
  const { data: videos } = useQuery({
    queryKey: ["youtube_videos"],
    queryFn: async () => {
      const { data } = await supabase.from("youtube_videos").select("*").eq("is_active", true).order("created_at");
      return data && data.length > 0 ? data : null;
    },
  });

  const displayVideos = videos || fallbackVideos;

  return (
    <section id="videos" className="py-20 px-6 sm:px-10 bg-background relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] luxury-line opacity-20" />
      
      <div className="mx-auto max-w-7xl relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-[11px] font-bold tracking-[0.5em] uppercase text-primary mb-6">— Free Tutorials</p>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-foreground">
            Learn & <span className="text-gradient italic">Grow</span>
          </h2>
          <div className="luxury-line w-32 mx-auto mt-12 opacity-40" />
        </motion.div>

        <div className={`grid gap-10 ${displayVideos.length === 1 ? "max-w-3xl mx-auto" : displayVideos.length === 2 ? "md:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3"}`}>
          {displayVideos.map((video: any, idx) => (
            <motion.div 
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative rounded-none border border-black/5 bg-card/20 overflow-hidden transition-all duration-700 hover:border-primary/30"
            >
              <div className="relative aspect-video w-full overflow-hidden">
                <iframe
                  src={`https://www.youtube.com/embed/${video.youtube_id}`}
                  title={video.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full transition-all duration-1000"
                  loading="lazy"
                />
                <div className="absolute inset-0 pointer-events-none border-[12px] border-card/40 transition-all duration-700 group-hover:border-card/0" />
              </div>
              <div className="p-8">
                <div className="flex items-start gap-4">
                  <Youtube size={16} className="text-primary mt-1 shrink-0" />
                  <h3 className="font-display text-xl text-foreground/90 leading-tight group-hover:text-primary transition-colors duration-500">{video.title}</h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default YouTubeSection;

