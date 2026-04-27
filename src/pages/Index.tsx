import HeroSection from "@/components/HeroSection";
import { ArrowRight, Shield, Zap, Crown, Leaf } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />

      {/* How it works */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary/70 mb-3">Process</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">How It Works</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { step: "01", title: "Browse", desc: "Explore 100+ project items in our weekly catalogue" },
              { step: "02", title: "Order & Pay", desc: "Fill your details and pre-pay for items you need" },
              { step: "03", title: "We Shortlist", desc: "Top 15 most demanded items get shortlisted" },
              { step: "04", title: "Delivered", desc: "Items arrive on campus within 2-3 days" },
            ].map(({ step, title, desc }, i) => (
              <div key={step} className="relative text-center group">
                <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center text-lg font-bold mx-auto mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                  {step}
                </div>
                <h3 className="font-semibold text-foreground mb-1 text-lg">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                {i < 3 && <ArrowRight className="hidden md:block absolute -right-3 top-5 w-5 h-5 text-border" />}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Policies */}
      <section className="py-20 bg-card/50 border-y border-border/50">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary/70 mb-3">Transparency</span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-tight">Our Policies</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: Shield, title: "No Refund Policy", desc: "All sales are final. We do not offer monetary refunds for any orders.", color: "text-rose-600 bg-rose-50/60" },
              { icon: Zap, title: "Inspect & Replace", desc: "Inspect items at delivery. Defective items replaced immediately — no questions asked.", color: "text-teal-600 bg-teal-50/60" },
              { icon: Leaf, title: "Demand-Driven Delivery", desc: "Only the top 15 most-ordered items each week are procured, minimizing waste.", color: "text-primary bg-primary/10" },
              { icon: Crown, title: "Premium — ₹199/semester", desc: "Free delivery, priority access, and procurement of low-demand items.", color: "text-amber-600 bg-amber-50/60" },
            ].map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="bg-card border border-border/60 rounded-2xl p-6 hover:border-primary/15 hover:shadow-sm transition-all duration-300">
                <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-4`}>
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold text-foreground mb-1.5">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center rounded-3xl p-10 md:p-14 border border-border/50" style={{ background: "var(--gradient-soft)" }}>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Ready to order?</h2>
            <p className="text-muted-foreground mb-8">Browse the catalogue and vote for items you need this week.</p>
            <Button asChild size="lg" className="h-12 px-8 rounded-full text-base font-semibold shadow-lg hover:shadow-xl transition-all">
              <Link to="/catalogue">
                Browse Catalogue
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <footer className="py-8 border-t border-border/50 text-center text-sm text-muted-foreground">
        © 2026 NeedDesk. Demand-driven campus procurement.
      </footer>
    </div>
  );
};

export default Index;