import { Link } from "wouter";
import { motion } from "framer-motion";
import { Briefcase, Target, TrendingUp, Users, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Consulting() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden border-b border-border">
        <div className="absolute inset-0 z-0">
          {/* stock image for consulting hero */}
          <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=800&fit=crop" alt="Consulting" className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Strategic Business Consulting</h1>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
              Navigate complex market dynamics with our expert advisory services. We turn challenges into actionable strategies for sustainable growth.
            </p>
            <Button asChild size="lg" variant="primary" className="text-lg px-8">
              <Link href="/request">Request Consultation</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Our Expertise</h2>
            <div className="w-20 h-1 bg-accent mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { icon: Target, title: "Market Entry Strategy", desc: "Comprehensive analysis and roadmap for entering new markets or launching products." },
              { icon: TrendingUp, title: "Financial Restructuring", desc: "Optimizing capital structures and operational costs to improve bottom-line performance." },
              { icon: Users, title: "Organizational Design", desc: "Aligning human capital with strategic objectives to boost productivity." },
              { icon: Briefcase, title: "M&A Advisory", desc: "Due diligence and strategic counsel for mergers, acquisitions, and partnerships." }
            ].map((srv, i) => (
              <div key={i} className="bg-card p-8 rounded-2xl border border-border hover:border-accent transition-colors">
                <srv.icon className="w-10 h-10 text-accent mb-6" />
                <h3 className="text-2xl font-bold mb-3">{srv.title}</h3>
                <p className="text-muted-foreground text-lg">{srv.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-24 bg-card/50 border-t border-b border-border relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-16 text-center">Our Methodology</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-10 right-10 h-0.5 bg-border -z-10" />
            
            {[
              { step: "01", title: "Discovery", desc: "In-depth analysis of your current state and objectives." },
              { step: "02", title: "Strategy", desc: "Development of tailored, actionable roadmaps." },
              { step: "03", title: "Execution", desc: "Hands-on support during the implementation phase." },
              { step: "04", title: "Optimization", desc: "Continuous monitoring and refinement of results." }
            ].map((p, i) => (
              <div key={i} className="text-center">
                <div className="w-24 h-24 mx-auto bg-background border-4 border-card rounded-full flex items-center justify-center text-2xl font-bold text-accent mb-6 shadow-xl">
                  {p.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{p.title}</h3>
                <p className="text-muted-foreground">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to overcome your business hurdles?</h2>
        <Button asChild size="lg" variant="primary" className="text-lg px-10">
          <Link href="/request">Start the Conversation <ArrowRight className="w-5 h-5 ml-2" /></Link>
        </Button>
      </section>
    </div>
  );
}
