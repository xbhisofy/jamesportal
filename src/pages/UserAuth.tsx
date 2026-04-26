import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "sonner";
import { ArrowLeft } from "lucide-react";

const MAX_NAME = 100;
const MAX_EMAIL = 255;
const MIN_PASSWORD = 8;
const MAX_PASSWORD = 72;

const UserAuth = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [isSignup, setIsSignup] = useState(false);
  const navigate = useNavigate();

  const validate = (): string | null => {
    const trimmedEmail = email.trim();
    const trimmedName = name.trim();
    if (isSignup) {
      if (!trimmedName || trimmedName.length < 2) return "Name must be at least 2 characters.";
      if (trimmedName.length > MAX_NAME) return `Name must be under ${MAX_NAME} characters.`;
    }
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) return "Enter a valid email address.";
    if (trimmedEmail.length > MAX_EMAIL) return `Email must be under ${MAX_EMAIL} characters.`;
    if (password.length < MIN_PASSWORD) return `Password must be at least ${MIN_PASSWORD} characters.`;
    if (password.length > MAX_PASSWORD) return `Password must be under ${MAX_PASSWORD} characters.`;
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validate();
    if (err) { toast.error(err); return; }
    setLoading(true);
    if (isSignup) {
      const { error } = await supabase.auth.signUp({ email: email.trim(), password, options: { data: { full_name: name.trim() } } });
      if (error) { toast.error(error.message); setLoading(false); return; }
      const { error: loginError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (loginError) { toast.error(loginError.message); setLoading(false); return; }
      toast.success("Account created!");
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) { toast.error(error.message); setLoading(false); return; }
      toast.success("Welcome back!");
    }
    navigate("/dashboard");
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-5">
      <div className="w-full max-w-md border border-border bg-card p-10">
        <Link to="/" className="inline-flex items-center gap-2 text-[13px] text-muted-foreground hover:text-primary mb-8">
          <ArrowLeft size={14} /> Back
        </Link>
        <div className="mb-10">
          <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-primary/70 mb-3">— James Portal</p>
          <h1 className="font-display text-3xl text-foreground">
            {isSignup ? "Create Account" : "Welcome Back"}
          </h1>
          <p className="text-sm text-muted-foreground mt-2">
            {isSignup ? "Join James Portal" : "Login to your account"}
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-5">
          {isSignup && (
            <div>
              <label className="text-[11px] font-medium tracking-[0.15em] uppercase text-muted-foreground">Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value.slice(0, MAX_NAME))} required
                className="mt-2 w-full border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
                placeholder="Your name" autoComplete="name" />
            </div>
          )}
          <div>
            <label className="text-[11px] font-medium tracking-[0.15em] uppercase text-muted-foreground">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value.slice(0, MAX_EMAIL))} required
              className="mt-2 w-full border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
              placeholder="you@example.com" autoComplete="email" />
          </div>
          <div>
            <label className="text-[11px] font-medium tracking-[0.15em] uppercase text-muted-foreground">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value.slice(0, MAX_PASSWORD))} required minLength={MIN_PASSWORD}
              className="mt-2 w-full border border-border bg-secondary px-4 py-3 text-sm text-foreground outline-none focus:border-primary transition-colors"
              placeholder="••••••••" autoComplete={isSignup ? "new-password" : "current-password"} />
            {isSignup && <p className="mt-1 text-[11px] text-muted-foreground">Minimum {MIN_PASSWORD} characters</p>}
          </div>
          <button type="submit" disabled={loading}
            className="w-full bg-primary py-3.5 text-[13px] font-semibold tracking-wide text-primary-foreground transition-all hover:bg-primary/90 disabled:opacity-50">
            {loading ? "Please wait..." : isSignup ? "Create Account" : "Login"}
          </button>
        </form>
        <button onClick={() => setIsSignup(!isSignup)} className="mt-5 w-full text-center text-sm text-muted-foreground hover:text-primary transition-colors">
          {isSignup ? "Already have an account? Login" : "Don't have an account? Sign Up"}
        </button>
      </div>
    </div>
  );
};

export default UserAuth;
