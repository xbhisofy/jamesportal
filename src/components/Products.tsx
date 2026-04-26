import { BarChart3, Zap, ExternalLink, Check, ShieldCheck, Cpu, Instagram, Send, Youtube } from "lucide-react";

const tools = [
  {
    id: "ig-editor",
    title: "Instagram Insight Editor",
    subtitle: "Pro Dashboard Editor",
    icon: Instagram,
    description: "The best tool for creating high-quality Instagram analytics screenshots. Edit video views, likes, shares, and profile insights easily.",
    price: "PRO ACCESS",
    cta_text: "Get Access",
    link: "https://t.me/HenryMiller08",
    demo_text: "Watch IG Demo",
    demo_link: "https://t.me/whopcampaign/484",
    features: ["Edit Reel Analytics", "Profile View Editor", "Reach & Shares Control", "High-Quality Exports"],
  },
  {
    id: "tt-editor",
    title: "TikTok Insight Editor",
    subtitle: "Advanced Analytics Editor",
    icon: Send,
    description: "Control your TikTok growth story. Edit video performance metrics, audience data, and followers growth charts for your presentations.",
    price: "PRO ACCESS",
    cta_text: "Get Access",
    link: "https://t.me/HenryMiller08",
    demo_text: "Watch TikTok Demo",
    demo_link: "https://t.me/whopcampaign/486",
    features: ["Retention Graph Editor", "Viral Metric Editor", "Profile Reach Control", "Multi-Platform Sync"],
  },
];

const upcomingTools = [
  {
    id: "whop-clipper",
    title: "Whop Clipper & AI",
    subtitle: "Coming Soon",
    icon: Cpu,
    description: "Automatic video creator for Whop campaigns. Just paste your requirement doc or campaign link, and our AI will create the full video for you instantly.",
    features: ["One-Click Video Creation", "AI Script Generation", "Automatic Editing", "Viral Layouts"],
  },
  {
    id: "ig-automation",
    title: "Instagram Automation",
    subtitle: "Coming Soon",
    icon: BarChart3,
    description: "Full automation for your Instagram growth. Manage posts, stories, and engagement automatically with US-Tier quality systems.",
    features: ["Scheduled Posting", "Auto Engagement", "Smart Growth Engine", "Daily Analytics"],
  },
  {
    id: "yt-automation",
    title: "YouTube Automation",
    subtitle: "Coming Soon",
    icon: Youtube,
    description: "Scale your YouTube channel with our powerful automation tools. Handle everything from research to upload without manual work.",
    features: ["Keyword Research", "Auto Upload", "Title Optimization", "Thumbnail Suggestions"],
  },
];

const Products = () => {
  return (
    <section id="products" className="py-16 px-6 sm:px-10 bg-secondary/30 relative">
      <div className="absolute inset-0 bg-primary/[0.02] pointer-events-none" />
      
      <div className="mx-auto max-w-7xl relative">
        <div className="text-center mb-16">
          <p className="text-[11px] font-bold tracking-[0.5em] uppercase text-primary mb-6">— Excellence in Growth</p>
          <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl text-foreground">
            Growth <span className="text-gradient italic">Tools</span>
          </h2>
          <div className="luxury-line w-32 mx-auto mt-12 opacity-40" />
        </div>

        <div className="grid gap-12 lg:grid-cols-2 mb-20">
          {tools.map((tool, idx) => {
            const IconComp = tool.icon;
            return (
              <div 
                key={tool.id}
                className="group relative flex flex-col p-10 luxury-card h-full bg-white text-zinc-950"
              >
                <div className="flex items-center gap-6 mb-10">
                  <div className="flex h-16 w-16 items-center justify-center border border-primary/20 bg-primary/5">
                    <IconComp size={28} className="text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-3xl text-foreground">{tool.title}</h3>
                    <p className="text-[10px] font-bold text-primary tracking-[0.3em] uppercase">{tool.subtitle}</p>
                  </div>
                </div>

                <p className="text-[15px] text-zinc-700 font-medium leading-relaxed mb-10 h-20 overflow-hidden">
                  {tool.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-12">
                  {tool.features.map((f) => (
                    <div key={f} className="flex items-center gap-3 text-[12px] text-zinc-800 font-semibold tracking-wide uppercase">
                      <Check size={12} className="text-primary/60" />
                      {f}
                    </div>
                  ))}
                </div>

                <div className="pt-10 border-t border-black/5 mt-auto flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase tracking-[0.3em] text-muted-foreground mb-1">Access</span>
                    <span className="font-display text-3xl text-foreground">{tool.price}</span>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <a href={tool.demo_link} target="_blank" rel="noreferrer"
                      className="group flex flex-1 items-center justify-center gap-2 border border-primary/30 bg-primary/5 px-4 py-4 text-[10px] font-bold tracking-[0.2em] uppercase text-primary whitespace-nowrap"
                    >
                      {tool.demo_text}
                    </a>
                    <a href={tool.link} target="_blank" rel="noreferrer"
                      className="group flex flex-1 items-center justify-center gap-2 bg-primary px-4 py-4 text-[10px] font-bold tracking-[0.2em] uppercase text-primary-foreground shadow-xl whitespace-nowrap"
                    >
                      {tool.cta_text} <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Coming Soon Section */}
        <div className="text-center mb-16">
          <div className="h-[1px] w-full bg-black/5 mb-16" />
          <h2 className="font-display text-4xl sm:text-5xl text-foreground">
            Coming <span className="text-gradient italic">Soon</span>
          </h2>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {upcomingTools.map((tool, idx) => {
            const IconComp = tool.icon;
            return (
              <div 
                key={tool.id}
                className="group relative p-8 luxury-card bg-white text-zinc-950"
              >
                <div className="absolute top-6 right-6 px-3 py-1 bg-primary/10 border border-primary/20">
                   <span className="text-[8px] font-bold tracking-[0.2em] uppercase text-primary">Soon</span>
                </div>
                <div className="flex items-center gap-4 mb-8">
                  <div className="flex h-12 w-12 items-center justify-center border border-black/5 bg-black/5">
                    <IconComp size={20} className="text-zinc-600" />
                  </div>
                  <h3 className="font-display text-xl text-foreground">{tool.title}</h3>
                </div>
                <p className="text-[13px] text-zinc-600 font-medium leading-relaxed mb-8 h-20 overflow-hidden">
                  {tool.description}
                </p>
                <div className="space-y-3">
                  {tool.features.map((f) => (
                    <div key={f} className="flex items-center gap-3 text-[10px] text-zinc-500 font-bold tracking-widest uppercase">
                      <Zap size={10} />
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Products;
