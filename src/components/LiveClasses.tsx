import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight, Users, ShieldCheck, Zap, Send } from "lucide-react";

const privateDirectives = [
  { 
    id: "1", 
    title: "SMM Platform Setup", 
    type: "Private Meeting", 
    schedule: "On Demand", 
    duration: "120 Min", 
    spots: "1-on-1", 
    description: "We will help you set up your own social media growth platform. Learn the best settings and how to manage everything easily.", 
    link: "https://t.me/HenryMiller08" 
  },
  { 
    id: "2", 
    title: "Account Growth Strategy", 
    type: "Private Call", 
    schedule: "Custom Slot", 
    duration: "60 Min", 
    spots: "Per Person", 
    description: "Consultation on how to get more views and followers. Learn the secrets of social media algorithms and how to grow fast.", 
    link: "https://t.me/HenryMiller08" 
  },
  { 
    id: "3", 
    title: "Insight Editor Tutorial", 
    type: "Workshop", 
    schedule: "Flexible", 
    duration: "90 Min", 
    spots: "All Levels", 
    description: "Full training on how to use the Instagram and TikTok Insight Editor tools. Create professional looking analytics easily.", 
    link: "https://t.me/HenryMiller08" 
  },
];

const LiveClasses = () => {
  return (
    <section id="live-classes" className="py-20 px-6 sm:px-10 relative bg-secondary/20 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] luxury-line opacity-20" />
      
      <div className="mx-auto max-w-7xl relative">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <p className="text-[11px] font-bold tracking-[0.5em] uppercase text-primary mb-6">— Expert Support</p>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-foreground">
            1-on-1 <span className="text-gradient italic">Support</span>
          </h2>
          <div className="luxury-line w-32 mx-auto mt-12 opacity-40" />
        </motion.div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {privateDirectives.map((cls, idx) => (
            <motion.div 
              key={cls.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative rounded-none border border-black/5 bg-card/40 p-10 transition-all duration-700 hover:border-primary/30"
            >
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20">
                  <ShieldCheck size={10} className="text-primary" />
                  <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-primary">{cls.type}</span>
                </div>
                <span className="text-[10px] text-muted-foreground/60 uppercase tracking-widest flex items-center gap-2">
                   {cls.spots}
                </span>
              </div>

              <h3 className="font-display text-2xl text-foreground mb-4 group-hover:text-primary transition-colors duration-500">{cls.title}</h3>
              <p className="text-[14px] text-muted-foreground/70 font-light leading-relaxed mb-10 h-16 overflow-hidden">{cls.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-10 border-t border-black/5 pt-8">
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground/50 flex items-center gap-1.5">
                    <Calendar size={10} /> Availability
                  </span>
                  <span className="text-[11px] font-medium text-foreground tracking-wide">{cls.schedule}</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] uppercase tracking-[0.2em] text-muted-foreground/50 flex items-center gap-1.5">
                    <Clock size={10} /> Duration
                  </span>
                  <span className="text-[11px] font-medium text-foreground tracking-wide">{cls.duration}</span>
                </div>
              </div>

              <a 
                href={cls.link}
                target="_blank"
                rel="noreferrer"
                className="shimmer w-full bg-black/5 border border-black/5 group-hover:border-primary/40 px-6 py-4 text-[11px] font-bold tracking-[0.3em] uppercase text-foreground transition-all flex items-center justify-center gap-3 hover:bg-primary hover:text-primary-foreground"
              >
                Book Meeting <Send size={14} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LiveClasses;


