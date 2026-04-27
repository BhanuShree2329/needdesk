import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingCart, BarChart3, Truck, ArrowRight, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden min-h-[80vh] flex items-center" style={{ background: "var(--gradient-hero)" }}>
      {/* Decorative organic shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-24 -right-24 w-[400px] h-[400px] rounded-full bg-primary/8 blur-[80px]" />
        <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[100px]" />
        <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] rounded-full bg-secondary/30 blur-[60px]" />
      </div>

      {/* Subtle dot pattern */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: "radial-gradient(circle, hsl(160 15% 20%) 1px, transparent 1px)",
        backgroundSize: "40px 40px"
      }} />

      <div className="container relative z-10 mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full bg-primary/10 border border-primary/15">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary/90 tracking-wide">Campus Delivery Service</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-[1.15] mb-6 tracking-tight">
            Get What You Need,
            <br />
            <span className="text-primary/90">When You Need It</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl mx-auto leading-relaxed">
            Vote for the items you need every week. The top-demanded supplies get delivered straight to campus.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg" variant="default" className="text-base font-semibold px-8 h-12 rounded-full shadow-lg hover:shadow-xl transition-all">
              <Link to="/catalogue">
                Browse Catalogue
                <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-base font-semibold px-8 h-12 rounded-full border-foreground/20 hover:bg-foreground/5">
              <Link to="/dashboard">View Dashboard</Link>
            </Button>
          </div>
        </div>

        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {[
            { icon: ShoppingCart, title: "100+ Items", desc: "Electronics, stationery, hardware & more" },
            { icon: BarChart3, title: "Demand-Driven", desc: "Top 15 items shortlisted every week" },
            { icon: Truck, title: "Campus Delivery", desc: "Delivered within 2-3 days" },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group flex items-start gap-4 bg-card/60 backdrop-blur-sm border border-border/50 rounded-2xl p-5 hover:bg-card hover:border-primary/10 transition-all duration-300">
              <div className="p-2.5 rounded-xl bg-primary/10">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground text-sm">{title}</h3>
                <p className="text-sm text-muted-foreground mt-0.5 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
