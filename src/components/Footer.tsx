import { Youtube, Send, Instagram, Users, Lock, ChevronRight } from "lucide-react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";

const quickLinks = [
  { label: "Home", href: "/#home", type: "scroll" },
  { label: "Platforms", href: "/#courses", type: "scroll" },
  { label: "Tools", href: "/#products", type: "scroll" },
  { label: "Support", href: "/#live-classes", type: "scroll" },
];
const productLinks = [
  { label: "Instagram Editor", href: "/#products", type: "scroll" },
  { label: "OrganicSMM Pro", href: "/#products", type: "scroll" },
  { label: "Video Downloader", href: "/downloader", type: "route" },
  { label: "My Account", href: "/dashboard", type: "route" },
];
const supportLinks = [
  { label: "Support", href: "https://t.me/HenryMiller08", type: "external" },
  { label: "FAQ", href: "/faq", type: "route" },
  { label: "Terms", href: "/terms", type: "route" },
  { label: "Refunds", href: "/refund-policy", type: "route" },
];

const allGroups = [
  { title: "Quick Links", links: quickLinks },
  { title: "Our Tools", links: productLinks },
  { title: "Support", links: supportLinks },
];

const socials = [
  { icon: Youtube, href: "https://youtube.com/@extipsguide?si=IyMmKrv7unRAvVWq", label: "YouTube" },
  { icon: Send, href: "https://t.me/HenryMiller08", label: "Telegram" },
  { icon: Users, href: "https://t.me/whopcampaign", label: "Community" },
  { icon: Lock, href: "https://t.me/+MKMMwWcrNw1jOGRl", label: "Private" },
  { icon: Instagram, href: "https://instagram.com/infoxabhi", label: "Instagram" },
];

const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleScrollLink = (href: string) => {
    const hash = href.replace("/", "");
    if (location.pathname === "/") {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
      setTimeout(() => { document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" }); }, 300);
    }
  };

  return (
    <footer id="contact" className="relative bg-background pt-20 pb-16 px-6 sm:px-10 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[1px] luxury-line opacity-30" />
      
      <div className="mx-auto max-w-7xl relative">
        <div className="grid gap-16 lg:grid-cols-6 mb-16">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-8 w-8 flex items-center justify-center border border-primary/30 rotate-45 gold-pulse">
                <span className="font-display text-sm text-primary -rotate-45">JP</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-2xl text-foreground tracking-tight leading-none">
                  James <span className="text-gradient italic font-bold">Portal</span>
                </span>
                <span className="text-[8px] uppercase tracking-[0.3em] text-primary font-bold mt-1">The Master</span>
              </div>
            </div>
            <p className="max-w-xs text-[15px] text-muted-foreground/80 leading-relaxed font-light mb-10">
              USA Based Social Media Growth Tools. High-quality support and fast growth for all your accounts.
            </p>
            <div className="flex gap-4">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}
                  className="flex h-10 w-10 items-center justify-center border border-black/5 bg-white/[0.02] text-muted-foreground transition-all hover:border-primary/40 hover:text-primary hover:bg-primary/5">
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>
          
          <div className="lg:col-span-4 grid gap-12 sm:grid-cols-3">
            {allGroups.map((group) => (
              <div key={group.title}>
                <h4 className="text-[10px] font-bold tracking-[0.4em] uppercase text-primary mb-8">{group.title}</h4>
                <ul className="space-y-4">
                  {group.links.map((link) => (
                    <li key={link.label} className="group">
                      {link.type === "route" ? (
                        <Link to={link.href} className="text-[13px] text-muted-foreground transition-all group-hover:text-foreground flex items-center gap-0 group-hover:gap-2">
                          <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-all text-primary" />
                          {link.label}
                        </Link>
                      ) : link.type === "external" ? (
                        <a href={link.href} target="_blank" rel="noreferrer" className="text-[13px] text-muted-foreground transition-all group-hover:text-foreground flex items-center gap-0 group-hover:gap-2">
                          <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-all text-primary" />
                          {link.label}
                        </a>
                      ) : (
                        <button onClick={() => handleScrollLink(link.href)} className="text-[13px] text-muted-foreground transition-all group-hover:text-foreground flex items-center gap-0 group-hover:gap-2">
                          <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-all text-primary" />
                          {link.label}
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="h-[1px] w-full bg-black/5 mb-12" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-[10px] font-medium tracking-[0.2em] uppercase text-muted-foreground/60">
          <div className="flex items-center gap-8">
            <span>© {new Date().getFullYear()} James Portal</span>
            <span className="hidden sm:inline opacity-20">|</span>
            <span className="text-primary/60">USA Based • High Quality</span>
          </div>
          <div className="flex gap-8">
            <a href="https://t.me/whopcampaign" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Community</a>
            <a href="https://t.me/+MKMMwWcrNw1jOGRl" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Private Library</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

