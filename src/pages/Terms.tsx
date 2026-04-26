import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const Terms = () => (
  <div className="min-h-screen bg-background">
    <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
      <Link to="/" className="inline-flex items-center gap-2 text-[13px] text-muted-foreground hover:text-primary mb-10">
        <ArrowLeft size={14} /> Back
      </Link>
      <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-primary/70 mb-3">— Legal</p>
      <h1 className="font-display text-4xl text-foreground sm:text-5xl">Terms of Service</h1>
      <div className="luxury-line w-16 mt-8 mb-12" />
      <div className="space-y-4">
        {[
          { title: "Acceptance of Terms", content: "By using James Portal website and services, you agree to these terms." },
          { title: "Services", content: "We provide online courses, live classes, recorded videos, SMM Panel services, and Insight Editor tool." },
          { title: "User Responsibilities", content: "You are responsible for your account security. Sharing or redistributing course content is prohibited." },
          { title: "Payment Terms", content: "All payments are taken in advance. Prices may change without notice." },
          { title: "Intellectual Property", content: "All course materials, videos, and content are property of James Portal and protected by copyright laws." },
          { title: "Limitation of Liability", content: "James Portal does not guarantee earnings from courses. Results depend on individual effort." },
          { title: "Contact", content: "For terms-related queries, reach out via our support channels." },
        ].map((item, i) => (
          <div key={i} className="border border-border bg-card p-6">
            <h3 className="font-display text-lg text-foreground">{item.title}</h3>
            <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{item.content}</p>
          </div>
        ))}
      </div>
    </div>
  </div>
);

export default Terms;
