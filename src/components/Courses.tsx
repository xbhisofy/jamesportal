import { Globe, Zap, ShieldCheck, ArrowRight, CheckCircle2, XCircle, Sparkles, Lock, Cpu } from "lucide-react";

const platforms = [
  {
    id: "pro",
    title: "OrganicSMM Pro",
    subtitle: "FULL ACCESS TO THE 1% SECRETS",
    description: "Unlock the exact systems, AI scripts, and exclusive Whop strategies that generate real wealth. Stop guessing and start copying what actually works right now.",
    price: "$10",
    period: "PER MONTH (LIMITED TIME OFFER)",
    lifetime: "$99 ONE-TIME PASSPORT",
    features: [
      "Private $1k/Day Strategies",
      "Exclusive Whop Blueprints",
      "Done-For-You AI Scripts",
      "VIP Inner Circle Access",
      "Secret Automated Hacks",
      "24/7 Elite Mentorship",
    ],
    missingFeatures: [],
    theme: "amber",
    accent: "#fbbf24",
    link: "https://organicsmm.pro",
    tag: "GUARANTEED ROI",
    icon: ShieldCheck,
  },
  {
    id: "lite",
    title: "OrganicSMM Lite",
    subtitle: "TASTER OF THE REAL POTENTIAL",
    description: "A glimpse into how the elite make money online. Good for absolute beginners, but missing the heavy-hitting strategies that scale automatically.",
    price: "FREE",
    period: "FOREVER",
    lifetime: "MAJOR SECRETS LOCKED",
    features: [
      "Basic Earning Guides",
      "Public Community Access",
      "Standard Growth Tips",
      "Email Support",
    ],
    missingFeatures: [
      "Private $1k/Day Strategies",
      "Exclusive Whop Blueprints",
      "Done-For-You AI Scripts",
    ],
    theme: "zinc",
    accent: "#a1a1aa",
    link: "https://organicsmm.online",
    tag: "BEGINNER ACCESS",
    icon: Lock,
  },
];

const Courses = () => {
  return (
    <section id="courses" className="relative py-20 px-6 sm:px-10 overflow-hidden mesh-bg">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[50%] h-full bg-primary/5 blur-[120px] rounded-full opacity-20 pointer-events-none translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-[50%] h-full bg-primary/5 blur-[120px] rounded-full opacity-10 pointer-events-none -translate-x-1/2" />
      
      <div className="mx-auto max-w-7xl relative">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-[1px] w-12 bg-primary/30" />
            <span className="text-[10px] font-bold tracking-[0.6em] uppercase text-primary">High Quality Growth</span>
            <div className="h-[1px] w-12 bg-primary/30" />
          </div>
          <h2 className="font-display text-5xl sm:text-7xl lg:text-8xl text-foreground leading-[1.1] tracking-tighter">
            Our <br />
            <span className="text-gradient italic font-bold">Platforms</span>
          </h2>
        </div>

        <div className="grid gap-16 lg:grid-cols-2 max-w-6xl mx-auto">
          {platforms.map((platform, idx) => (
            <div
              key={platform.id}
              className="luxury-card group bg-white text-zinc-950"
            >
              <div className="p-10 sm:p-12 h-full flex flex-col">
                {/* Header Section */}
                <div className="flex items-start justify-between mb-12">
                  <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 border border-black/5 bg-black/5 mb-6">
                      <Sparkles size={10} className="text-primary" />
                      <span className="text-[9px] font-bold tracking-[0.3em] uppercase text-foreground/70">{platform.tag}</span>
                    </div>
                    <h3 className="font-display text-4xl sm:text-5xl text-foreground mb-3 tracking-tight">{platform.title}</h3>
                    <p className="text-[10px] font-bold tracking-[0.4em] uppercase" style={{ color: platform.accent }}>{platform.subtitle}</p>
                  </div>
                  <div className="h-14 w-14 flex items-center justify-center border border-black/5 bg-black/5 rotate-45">
                    <platform.icon size={22} className="-rotate-45" style={{ color: platform.accent }} />
                  </div>
                </div>

                <div className="luxury-line opacity-20 mb-12 shadow-sm" />

                <p className="text-[16px] text-zinc-700 leading-relaxed font-medium mb-12 min-h-[80px]">
                  {platform.description}
                </p>

                {/* Features Section */}
                <div className="space-y-5 mb-16 flex-grow">
                  {platform.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-4 group/feature">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full border border-black/5 bg-black/5">
                        <CheckCircle2 size={12} style={{ color: platform.accent }} className="font-bold border-2" />
                      </div>
                      <span className="text-[13px] text-zinc-800 font-semibold tracking-wide">{feature}</span>
                    </div>
                  ))}
                  {platform.missingFeatures.map((feature) => (
                    <div key={feature} className="flex items-center gap-4">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full border border-black/10 bg-black/5 shadow-sm">
                        <XCircle size={12} className="text-red-500 font-bold" />
                      </div>
                      <span className="text-[13px] text-zinc-500 font-medium tracking-wide line-through decoration-zinc-400">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Footer / CTA Section */}
                <div className="mt-auto pt-10 border-t border-black/5 flex flex-col sm:flex-row sm:items-end justify-between gap-8">
                  <div className="order-2 sm:order-1">
                    <p className="text-[9px] font-bold tracking-[0.4em] uppercase text-muted-foreground/60 mb-2">{platform.period}</p>
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-5xl sm:text-6xl text-foreground">{platform.price}</span>
                    </div>
                    <p className="text-[10px] font-bold tracking-[0.2em] text-primary mt-3 uppercase border-l-2 border-primary/40 pl-3">
                      {platform.lifetime}
                    </p>
                  </div>

                  <a
                    href={platform.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="order-1 sm:order-2 inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-5 text-[11px] font-bold tracking-[0.4em] uppercase text-primary-foreground shadow-2xl w-full sm:w-auto"
                    style={{ backgroundColor: platform.theme === "amber" ? "#b45309" : "#3f3f46" }}
                  >
                    Get Access Now <ArrowRight size={14} />
                  </a>
                </div>
              </div>

              {/* Decorative Corner */}
              <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-black/10" />
              <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-black/10" />
            </div>
          ))}
        </div>

        <div className="mt-32 text-center">
          <div className="inline-flex items-center gap-4 px-8 py-4 border border-black/5 bg-white/60 rounded-none backdrop-blur-xl shadow-2xl">
            <Cpu size={14} className="text-primary" />
            <span className="text-[10px] font-bold tracking-[0.4em] uppercase text-zinc-600">Global Distribution Nodes: <span className="text-primary">Operational</span></span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Courses;
