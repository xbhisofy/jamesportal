import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const RefundPolicy = () => (
  <div className="min-h-screen bg-background">
    <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
      <Link to="/" className="inline-flex items-center gap-2 text-[13px] text-muted-foreground hover:text-primary mb-10">
        <ArrowLeft size={14} /> Back
      </Link>
      <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-primary/70 mb-3">— Policy</p>
      <h1 className="font-display text-4xl text-foreground sm:text-5xl">Refund Policy</h1>
      <div className="luxury-line w-16 mt-8 mb-12" />
      <div className="space-y-4">
        {[
          { title: "Refund Eligibility", content: "You can request a refund within 7 days of purchase if you haven't accessed more than 20% of the course content." },
          { title: "Refund Process", content: "Email us with your order ID and reason. Refunds are processed within 3-5 business days." },
          { title: "Non-Refundable Items", content: "Live class tickets, SMM Panel credits, and downloadable content are non-refundable." },
          { title: "Contact", content: "For refund queries, reach out via Telegram or WhatsApp." },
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

export default RefundPolicy;
