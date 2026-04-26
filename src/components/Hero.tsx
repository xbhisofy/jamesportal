import { ArrowRight, Zap, ShieldCheck, Globe } from "lucide-react";
import avatar from "@/assets/avatar.jpeg";

const Hero = () => {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-16 sm:pb-24 bg-[#FAFAFA]">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-primary/[0.05] blur-[160px] pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-[400px] h-[400px] rounded-full bg-primary/[0.03] blur-[120px] pointer-events-none" />
      
      <div className="relative mx-auto flex max-w-7xl flex-col items-center px-6 sm:px-10 lg:flex-row lg:gap-20 lg:pt-12">
        {/* Text Area */}
        <div className="flex-1 text-center lg:text-left">
          <p className="mb-6 text-[13px] font-bold tracking-[0.3em] uppercase text-primary">
            — EXCLUSIVE EARNING METHODS
          </p>
          <h1 className="font-display text-[3.2rem] leading-[1.1] sm:text-7xl lg:text-8xl text-zinc-950 font-bold">
            The Ultimate
            <br />
            <span className="text-gradient italic font-bold">Wealth Blueprint</span>
          </h1>

          <p className="mt-8 max-w-lg text-[17px] leading-relaxed text-zinc-700 lg:text-xl font-medium">
            Access top-tier earning methods, exclusive Whop strategies, and premium secrets used by industry leaders. Scale your income automatically.
          </p>

          <div className="mt-12 flex flex-col items-center gap-5 sm:flex-row lg:justify-start">
            <button
              onClick={() => scrollTo("#courses")}
              className="group flex w-full items-center justify-center gap-3 rounded-2xl bg-primary px-10 py-5 text-[15px] font-bold text-white shadow-[0_20px_40px_-10px_rgba(255,102,0,0.3)] sm:w-auto"
            >
              Unlock Access <ArrowRight size={18} />
            </button>
            <button
              onClick={() => scrollTo("#products")}
              className="group flex w-full items-center justify-center gap-3 rounded-2xl border border-zinc-200 bg-white px-10 py-5 text-[15px] font-bold text-zinc-950 shadow-sm sm:w-auto"
            >
              View Methods
            </button>
          </div>

          {/* Luxury Stats Bar */}
          <div className="mt-20">
            <div className="h-[1px] w-full bg-zinc-200 mb-10" />
            <div className="flex items-center justify-center gap-12 lg:justify-start">
              {[
                { value: "$1M+", label: "Generated" },
                { value: "100%", label: "Working Methods" },
                { value: "Verified", label: "Results" },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <p className="font-display text-3xl text-zinc-950 font-bold">{stat.value}</p>
                  <p className="mt-1 text-[11px] tracking-[0.2em] font-bold uppercase text-zinc-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Visual Composition - Avatar Reinstalled Premium Way */}
        <div className="mt-24 lg:mt-0 flex-shrink-0 relative">
          <div className="relative group">
            {/* Multi-layered border effects */}
            <div className="absolute -inset-6 rounded-[3rem] border-2 border-primary/10" />
            <div className="absolute -inset-2 rounded-[2.5rem] bg-gradient-to-tr from-primary/20 via-transparent to-primary/10 opacity-30" />
            
            <div className="relative overflow-hidden rounded-[2.2rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.25)] border-4 border-white">
              <img
                src={avatar}
                alt="James Portal"
                className="relative h-[520px] w-[380px] object-cover brightness-105 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
            </div>

            {/* Premium Floater */}
            <div className="absolute -bottom-8 -left-8 bg-white rounded-3xl p-6 shadow-[0_30px_60px_-10px_rgba(0,0,0,0.15)] border border-zinc-50 flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <ShieldCheck size={24} className="text-primary" />
              </div>
              <div>
                <h4 className="text-[15px] font-bold text-zinc-950 tracking-tight leading-tight">Whop Strategies</h4>
                <p className="text-[10px] text-zinc-400 font-bold uppercase tracking-[0.1em]">Methods V2.0 Active</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;


