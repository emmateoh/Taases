import { Link, useParams } from "wouter";
import { ArrowRight, CheckCircle2, FileBarChart } from "lucide-react";
import { Button } from "@/components/ui/button";

const CONTENT_MAP: Record<string, { title: string, img: string, desc: string, benefits: string[] }> = {
  "factories": {
    title: "Factory Feasibility Studies",
    img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1920&h=800&fit=crop",
    desc: "Rigorous industrial and manufacturing analysis. We evaluate site locations, supply chain logistics, equipment procurement costs, and regulatory compliance to ensure your facility operates at maximum profitability.",
    benefits: ["Capacity planning and yield projections", "Environmental and zoning compliance", "CAPEX vs OPEX optimization"]
  },
  "restaurants": {
    title: "Restaurant Feasibility Studies",
    img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=800&fit=crop",
    desc: "In-depth F&B sector market research. From foot traffic analysis and demographic studies to menu pricing models and competitive landscaping, we validate your culinary concept before doors open.",
    benefits: ["Detailed demographic and location analysis", "Menu engineering and margin projections", "Staffing and operational cost modeling"]
  },
  "ecommerce": {
    title: "E-commerce Project Feasibility",
    img: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1920&h=800&fit=crop",
    desc: "Validating digital retail ventures. We analyze platform costs, digital marketing acquisition metrics (CAC/LTV), shipping logistics, and target market penetration strategies.",
    benefits: ["Digital market penetration analysis", "Logistics and fulfillment cost modeling", "Tech stack ROI evaluation"]
  },
  "farms": {
    title: "Agricultural Feasibility Studies",
    img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&h=800&fit=crop",
    desc: "Comprehensive agribusiness modeling. We evaluate soil quality, water rights, climate data, and commodity market pricing to construct reliable agricultural yield and revenue projections.",
    benefits: ["Crop yield and market price modeling", "Equipment and land utilization efficiency", "Sustainability and grant assessments"]
  },
  "schools": {
    title: "School Feasibility Studies",
    img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1920&h=800&fit=crop",
    desc: "Educational institution planning. Our studies cover regional demographic growth, curriculum demand, facility construction costs, and tuition revenue modeling for private and charter institutions.",
    benefits: ["Regional demographic trend analysis", "Facility and campus cost projections", "Tuition and enrollment scaling models"]
  },
  "medical": {
    title: "Medical Sector Feasibility",
    img: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1920&h=800&fit=crop",
    desc: "Healthcare facility compliance and financial modeling. We provide highly specialized analysis for clinics, specialized care centers, and hospitals, factoring in insurance reimbursement rates and medical equipment costs.",
    benefits: ["Insurance and revenue cycle modeling", "Specialized facility construction costs", "Healthcare regulatory compliance assessment"]
  },
  "other": {
    title: "Custom Project Feasibility",
    img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&h=800&fit=crop",
    desc: "Tailored studies for unique business models. Regardless of your industry, our team can construct custom analytical frameworks to validate your specific business hypothesis.",
    benefits: ["Custom-built financial models", "Niche market demand analysis", "Specialized risk assessment frameworks"]
  }
};

export default function FeasibilityStudy() {
  const params = useParams();
  const industry = params.industry || "other";
  const content = CONTENT_MAP[industry] || CONTENT_MAP["other"];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden border-b border-border">
        <div className="absolute inset-0 z-0">
          <img src={content.img} alt={content.title} className="w-full h-full object-cover opacity-20 mix-blend-overlay" />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-transparent" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 border border-primary/30 text-primary text-sm font-semibold tracking-wider mb-6">
              Feasibility Services
            </span>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 text-white">{content.title}</h1>
            <p className="text-xl text-muted-foreground mb-10 leading-relaxed">
              {content.desc}
            </p>
            <Button asChild size="lg" variant="primary" className="text-lg px-8">
              <Link href="/request">Request this Study</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-bold mb-6">Why commission this study?</h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                Entering this sector requires substantial capital commitment. Our feasibility study acts as your insurance policy, detailing every potential risk, cost, and revenue stream before you commit funds. We utilize proprietary data sets and industry-standard modeling to provide a clear "Go/No-Go" recommendation.
              </p>
              
              <div className="bg-card border border-border p-8 rounded-2xl mb-8">
                <h3 className="text-xl font-bold mb-6 text-accent flex items-center">
                  <FileBarChart className="w-6 h-6 mr-3" /> Key Deliverables
                </h3>
                <ul className="space-y-4">
                  {content.benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start">
                      <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mr-3" />
                      <span className="text-foreground">{benefit}</span>
                    </li>
                  ))}
                  <li className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mr-3" />
                    <span className="text-foreground">5-Year Pro-forma Financial Statements</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0 mr-3" />
                    <span className="text-foreground">Investor-ready Pitch Deck Materials</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-gradient-to-b from-card to-background border border-border rounded-2xl p-8 sticky top-32">
                <h3 className="text-2xl font-bold mb-4">Our Process</h3>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-accent text-black font-bold flex items-center justify-center shrink-0">1</div>
                    <div>
                      <h4 className="font-bold mb-1">Initial Consultation</h4>
                      <p className="text-sm text-muted-foreground">We define the scope, boundaries, and specific deliverables for your project.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-accent text-black font-bold flex items-center justify-center shrink-0">2</div>
                    <div>
                      <h4 className="font-bold mb-1">Data Collection & Analysis</h4>
                      <p className="text-sm text-muted-foreground">Our analysts gather primary and secondary data specific to your target market.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-accent text-black font-bold flex items-center justify-center shrink-0">3</div>
                    <div>
                      <h4 className="font-bold mb-1">Financial Modeling</h4>
                      <p className="text-sm text-muted-foreground">We build rigorous financial projections based on realistic assumptions.</p>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-accent text-black font-bold flex items-center justify-center shrink-0">4</div>
                    <div>
                      <h4 className="font-bold mb-1">Final Report Delivery</h4>
                      <p className="text-sm text-muted-foreground">A comprehensive presentation of findings and strategic recommendations.</p>
                    </div>
                  </div>
                </div>
                
                <Button asChild variant="primary" className="w-full mt-8">
                  <Link href="/request">Start Your Project <ArrowRight className="w-4 h-4 ml-2" /></Link>
                </Button>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
