import { useState, useEffect } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, CheckCircle, CreditCard, Upload, ShieldCheck, ChevronRight } from "lucide-react";

const MAX_NAME = 100;
const MAX_EMAIL = 255;
const MAX_PHONE = 20;
const MAX_PAYMENT_ID = 100;

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  course: { id: string; title: string; price: string } | null;
}

const PaymentModal = ({ isOpen, onClose, course }: PaymentModalProps) => {
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [paymentId, setPaymentId] = useState("");
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [step, setStep] = useState<"info" | "proof">("info");

  const { data: settings } = useQuery({
    queryKey: ["site_settings"],
    queryFn: async () => {
      const { data } = await supabase.from("site_settings").select("*");
      const map: Record<string, string> = {};
      data?.forEach((s: any) => { map[s.key] = s.value; });
      return map;
    },
  });

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) { setUser(user); setEmail(user.email || ""); setName(user.user_metadata?.full_name || ""); }
    };
    if (isOpen) { getUser(); setSubmitted(false); setStep("info"); setPaymentId(""); setScreenshotFile(null); }
  }, [isOpen]);

  const validate = (): string | null => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (!trimmedName || trimmedName.length < 2) return "Name must be at least 2 characters.";
    if (trimmedName.length > MAX_NAME) return `Name too long (max ${MAX_NAME}).`;
    if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) return "Enter a valid email.";
    if (trimmedEmail.length > MAX_EMAIL) return `Email too long (max ${MAX_EMAIL}).`;
    if (phone.trim() && !/^[+\d\s()-]{7,20}$/.test(phone.trim())) return "Enter a valid phone number.";
    return null;
  };

  const validateProof = (): string | null => {
    if (!paymentId.trim()) return "Payment ID is required.";
    if (paymentId.trim().length > MAX_PAYMENT_ID) return `Payment ID too long (max ${MAX_PAYMENT_ID}).`;
    return null;
  };

  const handleGoToPayment = () => {
    const err = validate();
    if (err) { toast.error(err); return; }
    if (!user) { toast.error("Please login first!"); onClose(); navigate("/auth"); return; }
    setStep("proof");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user || !course) return;
    const err = validateProof();
    if (err) { toast.error(err); return; }
    setLoading(true);

    let screenshotUrl: string | null = null;
    if (screenshotFile) {
      const fileExt = screenshotFile.name.split('.').pop();
      const filePath = `payment-screenshots/${user.id}/${Date.now()}.${fileExt}`;
      const { error: uploadError } = await supabase.storage.from("course-materials").upload(filePath, screenshotFile);
      if (uploadError) { toast.error("Screenshot upload failed: " + uploadError.message); setLoading(false); return; }
      const { data: urlData } = supabase.storage.from("course-materials").getPublicUrl(filePath);
      screenshotUrl = urlData.publicUrl;
    }

    const { error } = await supabase.from("payment_requests").insert({
      user_id: user.id, course_id: course.id,
      user_name: name.trim().slice(0, MAX_NAME), user_email: email.trim().slice(0, MAX_EMAIL),
      user_phone: phone.trim().slice(0, MAX_PHONE) || null, amount: course.price,
      payment_id: paymentId.trim().slice(0, MAX_PAYMENT_ID), payment_screenshot_url: screenshotUrl,
    } as any);

    if (error) { toast.error(error.message); setLoading(false); return; }
    setSubmitted(true);
    setLoading(false);
  };

  if (!isOpen || !course) return null;
  const razorpayLink = settings?.razorpay_link || "https://razorpay.me/@trivedihussainmustufabhai";

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-background/80 backdrop-blur-md"
      >
        <div className="absolute inset-0" onClick={onClose} />
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-xl border border-black/5 bg-card/95 p-12 overflow-hidden shadow-2xl"
        >
          <div className="absolute top-0 left-0 w-full h-[1px] luxury-line opacity-40" />
          
          <button onClick={onClose} className="absolute top-6 right-6 text-muted-foreground/50 hover:text-primary transition-colors">
            <X size={20} />
          </button>

          {submitted ? (
            <div className="text-center py-12">
              <div className="h-20 w-20 rounded-full border border-primary/30 bg-primary/5 flex items-center justify-center mx-auto mb-10">
                <CheckCircle size={40} className="text-primary" />
              </div>
              <h3 className="font-display text-4xl text-foreground mb-4">Request Initiated</h3>
              <p className="max-w-xs mx-auto text-[15px] text-muted-foreground/80 leading-relaxed font-light mb-12">
                Your credentials and proof of transfer have been added to the verification queue. Access will be granted upon validation.
              </p>
              <button 
                onClick={onClose} 
                className="shimmer bg-primary px-12 py-4 text-[11px] font-bold tracking-[0.3em] uppercase text-primary-foreground transition-all hover:scale-105 active:scale-95"
              >
                Conclude Session
              </button>
            </div>
          ) : step === "info" ? (
            <>
              <div className="mb-12">
                <p className="text-[10px] font-bold tracking-[0.5em] uppercase text-primary mb-3">— Enrollment Terminal</p>
                <h3 className="font-display text-4xl text-foreground group-hover:text-primary transition-colors">{course.title}</h3>
                <div className="luxury-line w-20 mt-6" />
              </div>

              <div className="grid gap-8">
                <div className="flex items-center justify-between p-6 border border-black/5 bg-white/[0.02]">
                  <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-muted-foreground">Required Assets</span>
                  <span className="font-display text-3xl text-primary">{course.price}</span>
                </div>

                <div className="space-y-6">
                  <div>
                    <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground/60 block mb-3">Identify Your Presence</label>
                    <input type="text" value={name} onChange={(e) => setName(e.target.value.slice(0, MAX_NAME))} required
                      className="w-full border border-black/5 bg-white/[0.03] px-6 py-4 text-[14px] text-foreground outline-none focus:border-primary/40 transition-all placeholder:text-muted-foreground/30" placeholder="Full Legal Name" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground/60 block mb-3">Communication Channel</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value.slice(0, MAX_EMAIL))} required
                      className="w-full border border-black/5 bg-white/[0.03] px-6 py-4 text-[14px] text-foreground outline-none focus:border-primary/40 transition-all placeholder:text-muted-foreground/30" placeholder="Encrypted Email Address" />
                  </div>
                  {user ? (
                    <button onClick={handleGoToPayment}
                      className="shimmer w-full bg-primary py-5 text-[11px] font-bold tracking-[0.3em] uppercase text-primary-foreground transition-all flex items-center justify-center gap-3 hover:scale-[1.02]">
                      Initialize Protocol <ChevronRight size={14} />
                    </button>
                  ) : (
                    <div className="p-6 border border-red-500/20 bg-red-500/5 text-center">
                      <p className="text-[13px] text-red-400 font-medium mb-4">Authentication Required</p>
                      <button onClick={() => { onClose(); navigate("/auth"); }} className="text-[11px] font-bold tracking-[0.2em] uppercase text-primary hover:underline">Verify Identity →</button>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-4 p-4 opacity-40">
                  <ShieldCheck size={16} className="text-primary" />
                  <span className="text-[9px] font-medium tracking-[0.2em] uppercase text-muted-foreground">Secure Transfer Protocol Enforced</span>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="mb-10">
                <p className="text-[10px] font-bold tracking-[0.5em] uppercase text-primary mb-3">— Ledger Verification</p>
                <h3 className="font-display text-4xl text-foreground">Asset Transfer</h3>
                <p className="text-[14px] text-muted-foreground/60 font-light mt-4 italic">Provisioning: {course.price} for {course.title}</p>
                <div className="luxury-line w-20 mt-6" />
              </div>

              <div className="space-y-8">
                <a href={razorpayLink} target="_blank" rel="noreferrer"
                  className="shimmer group w-full flex items-center justify-between bg-white/[0.03] border border-black/5 px-8 py-6 transition-all hover:border-primary/40 hover:bg-primary/5">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-bold tracking-[0.2em] uppercase text-foreground">External Gateway</span>
                    <span className="text-[10px] text-muted-foreground mt-1 uppercase">Razorpay Secure</span>
                  </div>
                  <ExternalLink size={20} className="text-primary group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground/60 block mb-3">Transaction Reference Key</label>
                    <input type="text" value={paymentId} onChange={(e) => setPaymentId(e.target.value.slice(0, MAX_PAYMENT_ID))} required
                      className="w-full border border-black/5 bg-white/[0.03] px-6 py-4 text-[14px] text-foreground outline-none focus:border-primary/40 transition-all font-mono" placeholder="pay_XXXXXXXXXXXXXX" />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground/60 block mb-3">Proof of Asset Transfer</label>
                    <input type="file" accept="image/*" onChange={(e) => setScreenshotFile(e.target.files?.[0] || null)} className="hidden" id="screenshot-upload" />
                    <label htmlFor="screenshot-upload"
                      className="flex items-center justify-center gap-3 w-full border border-dashed border-black/5 bg-white/[0.02] px-6 py-6 text-[13px] text-muted-foreground cursor-pointer hover:border-primary/30 transition-all">
                      <Upload size={16} className="text-primary" />
                      {screenshotFile ? screenshotFile.name : "Upload Capture"}
                    </label>
                  </div>
                  <div className="grid grid-cols-2 gap-4 pt-4">
                    <button type="button" onClick={() => setStep("info")}
                      className="border border-black/5 py-5 text-[10px] font-bold tracking-[0.2em] uppercase text-muted-foreground hover:text-foreground hover:bg-white/[0.02] transition-all">← Revert</button>
                    <button type="submit" disabled={loading}
                      className="shimmer bg-primary py-5 text-[10px] font-bold tracking-[0.2em] uppercase text-primary-foreground transition-all hover:scale-[1.02] disabled:opacity-50">
                      {loading ? "Decrypting..." : "Finalize Proof"}
                    </button>
                  </div>
                </form>
              </div>
            </>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default PaymentModal;

