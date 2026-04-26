import { ArrowLeft, Download, Sparkles, ExternalLink, RefreshCw } from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const VideoDownloader = () => {
  const refreshIframe = () => {
    const iframe = document.querySelector('iframe');
    if (iframe) {
      const currentSrc = iframe.src;
      iframe.src = "";
      setTimeout(() => {
        iframe.src = currentSrc;
      }, 50);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 relative flex flex-col items-center overflow-hidden">
      {/* Ambient glow */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-primary/[0.05] blur-[150px] rounded-full pointer-events-none" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-30 w-full flex items-center justify-between px-6 sm:px-10 py-5 border-b border-white/5 bg-black/60 backdrop-blur-xl"
      >
        <Link to="/" className="flex items-center gap-3 group text-zinc-400 hover:text-white transition-all">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase">Return</span>
        </Link>
        <div className="flex items-center gap-4">
          <div className="h-10 w-10 flex items-center justify-center border border-primary/30 rotate-45 bg-primary/5 shadow-[0_0_15px_rgba(255,102,0,0.1)]">
            <Download size={16} className="text-primary -rotate-45" />
          </div>
          <div className="flex flex-col">
            <h1 className="font-display text-xl text-white tracking-tight leading-none uppercase">
              Video <span className="text-gradient italic font-bold">Downloader</span>
            </h1>
            <span className="text-[7px] uppercase tracking-[0.5em] text-primary font-bold mt-1.5 opacity-80">USA Tier Service • Ad-Free</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={refreshIframe}
            className="flex h-10 w-10 items-center justify-center border border-white/5 text-zinc-400 hover:text-white hover:border-white/20 transition-all bg-white/[0.02]"
            title="Reload Tool"
          >
            <RefreshCw size={16} />
          </button>
        </div>
      </motion.div>

      {/* Embedded Cobalt Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.99 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="relative z-20 w-full flex-grow flex flex-col"
        style={{ height: "calc(100vh - 84px)" }}
      >
        <iframe
          src="https://cobalt.tools/"
          className="w-full h-full border-0 bg-transparent"
          title="Video Downloader"
          allow="accelerometer; autoplay; clipboard-read; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        />
        
        {/* Loading / Fallback UI */}
        <div className="absolute inset-0 -z-10 flex flex-col items-center justify-center p-12 text-center bg-zinc-950">
           <div className="w-16 h-[1px] bg-primary/30 mb-8 gold-pulse" />
           <p className="text-zinc-400 text-sm font-medium tracking-wide mb-2 sm:mb-4 flex items-center gap-3">
             <Sparkles size={14} className="text-primary animate-pulse" />
             Initializing Premium Portal...
           </p>
           <p className="text-[10px] text-zinc-600 uppercase tracking-widest leading-relaxed max-w-xs mx-auto">
             Loading the video downloader engine... Please wait.
           </p>
        </div>
      </motion.div>

      {/* Bottom Decoration */}
      <div className="fixed bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent pointer-events-none z-10 opacity-60" />
    </div>
  );
};

export default VideoDownloader;
