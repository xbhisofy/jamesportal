import { useState, useEffect } from "react";
import { Menu, X, User } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Platforms", href: "#courses" },
  { label: "Tools", href: "#products" },
  { label: "Downloader", href: "/downloader" },
  { label: "Support", href: "#contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const checkAdmin = async (userId: string) => {
      const { data } = await supabase.from("user_roles").select("role").eq("user_id", userId);
      setIsAdmin(!!data?.some((r) => r.role === "admin"));
    };
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user || null);
      if (session?.user) checkAdmin(session.user.id);
      else setIsAdmin(false);
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user || null);
      if (session?.user) checkAdmin(session.user.id);
    });
    return () => subscription.unsubscribe();
  }, []);

  const navigate = useNavigate();

  const scrollTo = (href: string) => {
    setIsOpen(false);
    if (href.startsWith("/")) {
      navigate(href);
      return;
    }
    
    const isHomePage = window.location.pathname === "/";
    const element = document.querySelector(href);
    
    if (isHomePage && element) {
      element.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/");
      // Wait for navigation to complete before scrolling
      setTimeout(() => {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/80 backdrop-blur-lg border-b border-black/[0.04] shadow-[0_4px_24px_rgba(0,0,0,0.02)]" : "bg-transparent"} py-4`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 sm:px-8">
        <button onClick={() => scrollTo("#home")} className="flex items-center text-left group">
          <span className="font-display text-2xl font-bold tracking-tight text-foreground transition-all">
            JamesPortal<span className="text-primary group-hover:pl-0.5 transition-all">.</span>
          </span>
        </button>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              className="text-[14px] font-medium text-foreground/70 transition-colors hover:text-foreground"
            >
              {link.label}
            </button>
          ))}
          <div className="h-4 w-[1px] bg-black/10 mx-1" />
          {user ? (
            <Link to={isAdmin ? "/admin/dashboard" : "/dashboard"} className="flex items-center gap-2 group text-[14px] font-semibold text-foreground transition-all hover:text-primary">
              <User size={16} className="text-primary group-hover:scale-110 transition-transform" /> {isAdmin ? "Admin Console" : "My Account"}
            </Link>
          ) : (
            <Link to="/auth" className="px-5 py-2 text-[14px] font-medium text-white bg-foreground rounded-full hover:bg-foreground/90 transition-all shadow-md hover:shadow-lg">
              Log in
            </Link>
          )}
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="text-foreground lg:hidden">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 border-t border-black/5 bg-white/95 backdrop-blur-xl lg:hidden shadow-2xl">
          <div className="flex flex-col px-6 py-8 gap-6">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-left text-lg font-medium text-foreground/80 transition-colors hover:text-foreground"
              >
                {link.label}
              </button>
            ))}
            <div className="h-[1px] w-full bg-black/5 my-2" />
            {user ? (
              <Link to={isAdmin ? "/admin/dashboard" : "/dashboard"} className="text-lg font-semibold text-primary">
                {isAdmin ? "Admin Console" : "My Account"}
              </Link>
            ) : (
              <Link to="/auth" className="w-full bg-foreground px-6 py-4 rounded-xl text-center text-base font-medium text-white shadow-md">
                Log in
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;


