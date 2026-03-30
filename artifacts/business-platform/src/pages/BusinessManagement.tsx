import { Link } from "wouter";
import { Settings, Shield, Zap, BarChart, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function BusinessManagement() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden border-b border-border">
        <div className="absolute inset-0 z-0">
          {/* stock image for management hero */}
          <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1920&h=800&fit=crop" alt="Management" className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-l from-background via-background/90 to-background/50" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex justify-end">
          <div className="max-w-2xl text-right">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Comprehensive Business Management</h1>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
              Focus on your vision while we handle the operations. Our end-to-end management services ensure efficiency, compliance, and growth.
            </p>
            <Button asChild size="lg" variant="primary" className="text-lg px-8">
              <Link href="/request">Engage Our Team</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Operational Excellence Delivered</h2>
              <p className="text-lg text-muted-foreground mb-8">
                Managing a growing business requires robust systems and dedicated oversight. We act as an extension of your executive team.
              </p>
              
              <ul className="space-y-6">
                {[
                  { icon: Settings, text: "Daily Operations Oversight", sub: "Streamlined processes and workflow optimization." },
                  { icon: Shield, text: "Risk & Compliance Management", sub: "Ensuring regulatory adherence across all departments." },
                  { icon: BarChart, text: "Performance Tracking", sub: "KPI monitoring and executive dashboard reporting." },
                  { icon: Zap, text: "Change Management", sub: "Smooth transition handling for new initiatives." }
                ].map((item, i) => (
                  <li key={i} className="flex gap-4">
                    <div className="mt-1 w-12 h-12 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center shrink-0">
                      <item.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold">{item.text}</h4>
                      <p className="text-muted-foreground">{item.sub}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-full bg-primary/20 blur-[100px] absolute inset-0 m-auto -z-10" />
              {/* stock image abstract business */}
              <img 
                src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=800&fit=crop" 
                alt="Dashboard Data" 
                className="w-full rounded-2xl border border-border shadow-2xl relative z-10"
              />
              <div className="absolute -bottom-10 -left-10 bg-card p-6 rounded-2xl border border-border shadow-xl z-20">
                <div className="text-4xl font-black text-accent mb-1">+45%</div>
                <div className="text-sm font-medium">Average efficiency gain<br/>in first 6 months</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-accent text-accent-foreground text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Let us manage the complexity</h2>
        <Button asChild size="lg" variant="outline" className="border-black text-black hover:bg-black hover:text-accent">
          <Link href="/request">Get a Custom Proposal <ArrowRight className="w-5 h-5 ml-2" /></Link>
        </Button>
      </section>
    </div>
  );
}
