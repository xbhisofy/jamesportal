import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const FAQ = () => (
  <div className="min-h-screen bg-background">
    <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
      <Link to="/" className="inline-flex items-center gap-2 text-[13px] text-muted-foreground hover:text-primary mb-10">
        <ArrowLeft size={14} /> Back
      </Link>
      <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-primary/70 mb-3">— Help Center</p>
      <h1 className="font-display text-4xl text-foreground sm:text-5xl">Frequently Asked Questions</h1>
      <div className="luxury-line w-16 mt-8 mb-12" />
      <div className="space-y-4">
        {[
          { q: "How do I access courses?", a: "After purchase, you'll receive access via your dashboard. Login and go to My Dashboard to view all enrolled courses." },
          { q: "Is refund available?", a: "Yes, you can request a refund within 7 days of purchase if you haven't accessed more than 20% of the content." },
          { q: "Do I get recordings of live classes?", a: "Yes, all live class recordings are available for enrolled students in your dashboard." },
          { q: "What is OrganicSMM Panel?", a: "OrganicSMM is an AI-powered organic growth panel for social media with natural delivery patterns." },
          { q: "What is Insight Editor?", a: "Insight Editor is a premium analytics and content tool that helps you track social media growth." },
          { q: "What payment methods are accepted?", a: "We accept UPI, Net Banking, Credit/Debit Cards, and Wallet payments via Razorpay." },
          { q: "How to contact support?", a: "You can reach us via Telegram or WhatsApp. Links are available in the footer." },
        ].map((item, i) => (
          <div key={i} className="border border-border bg-card p-6">
            <h3 className="font-display text-lg text-foreground">{item.q}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.a}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default FAQ;
