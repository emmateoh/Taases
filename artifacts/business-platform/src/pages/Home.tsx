import { useEffect, useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ArrowRight, ChevronLeft, ChevronRight, BarChart3, Briefcase, FileText, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const CAROUSEL_SLIDES = [
  {
    title: "Feasibility Studies Services",
    description: "Comprehensive market research and financial modeling to ensure your project's success before you invest.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1920&h=800&fit=crop", // business analytics
    link: "/request",
  },
  {
    title: "Business Consulting Solutions",
    description: "Expert guidance to navigate challenges, optimize operations, and scale your business to new heights.",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1920&h=800&fit=crop", // consulting meeting
    link: "/consulting",
  },
  {
    title: "Business Management Support",
    description: "End-to-end management services allowing you to focus on your core competencies while we handle the rest.",
    image: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1920&h=800&fit=crop", // management team
    link: "/business-management",
  },
  {
    title: "Digital & File Management",
    description: "Secure, organized, and accessible digital asset management solutions for the modern enterprise.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&h=800&fit=crop", // digital files
    link: "/request",
  },
];

const SERVICES = [
  {
    title: "Consulting",
    description: "Strategic advice and actionable plans tailored to your unique business challenges.",
    icon: Briefcase,
    link: "/consulting"
  },
  {
    title: "Business Management",
    description: "Comprehensive operational oversight to streamline processes and maximize efficiency.",
    icon: BarChart3,
    link: "/business-management"
  },
  {
    title: "Feasibility Studies",
    description: "Rigorous analysis to validate your business ideas and secure investor confidence.",
    icon: CheckCircle2,
    link: "/feasibility/other"
  },
  {
    title: "File Management",
    description: "Secure digitization and organization of your critical business documentation.",
    icon: FileText,
    link: "/request"
  }
];

const SHOWCASE_CATEGORIES = [
  { id: "factories", title: "Factories", desc: "Industrial and manufacturing feasibility analysis.", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&h=400&fit=crop" },
  { id: "restaurants", title: "Restaurants", desc: "F&B sector market research and operational planning.", img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=400&fit=crop" },
  { id: "ecommerce", title: "E-commerce Projects", desc: "Digital retail logistics and scaling strategies.", img: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1200&h=400&fit=crop" },
  { id: "farms", title: "Farms", desc: "Agricultural business models and yield projections.", img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1200&h=400&fit=crop" },
  { id: "schools", title: "Schools", desc: "Educational institution planning and demographics.", img: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200&h=400&fit=crop" },
  { id: "medical", title: "Medical Sector", desc: "Healthcare facility compliance and financial modeling.", img: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=1200&h=400&fit=crop" },
  { id: "other", title: "Other Projects", desc: "Custom studies tailored to unique industries.", img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1200&h=400&fit=crop" },
];

export default function Home() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 5000 })]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    return () => { emblaApi.off("select", onSelect) };
  }, [emblaApi]);

  return (
    <div className="w-full">
      {/* HERO SECTION WITH CAROUSEL */}
      <section className="relative h-screen min-h-[600px] max-h-[900px] w-full bg-background overflow-hidden">
        {/* Background Image / Pattern overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
            alt="Corporate background" 
            className="w-full h-full object-cover opacity-30" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30" />
        </div>

        {/* Carousel */}
        <div className="absolute inset-0 z-10" ref={emblaRef}>
          <div className="flex h-full">
            {CAROUSEL_SLIDES.map((slide, index) => (
              <div key={index} className="flex-[0_0_100%] h-full relative">
                <div className="absolute inset-0">
                  {/* stock image for slide background */}
                  <img src={slide.image} alt={slide.title} className="w-full h-full object-cover mix-blend-overlay opacity-20" />
                  <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
                </div>
                
                <div className="absolute inset-0 flex items-center">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <motion.div 
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: selectedIndex === index ? 1 : 0, y: selectedIndex === index ? 0 : 30 }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                      className="max-w-2xl"
                    >
                      <span className="inline-block py-1 px-3 rounded-full bg-accent/10 border border-accent/20 text-accent text-sm font-semibold tracking-wider mb-6">
                        Premium Business Services
                      </span>
                      <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                        Transform Your Business with <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-yellow-200">Expert Consulting</span>
                      </h1>
                      <h2 className="text-2xl text-white font-semibold mb-4">{slide.title}</h2>
                      <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
                        {slide.description}
                      </p>
                      <div className="flex flex-wrap gap-4">
                        <Button asChild size="lg" variant="primary" className="text-lg">
                          <Link href="/request">Request a Service</Link>
                        </Button>
                        <Button asChild size="lg" variant="outline" className="text-lg">
                          <Link href={slide.link}>Learn More</Link>
                        </Button>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="absolute bottom-10 left-0 right-0 z-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-6">
            <div className="flex gap-2">
              <button 
                onClick={() => emblaApi?.scrollPrev()} 
                className="w-12 h-12 rounded-full border border-border bg-background/50 backdrop-blur flex items-center justify-center text-white hover:bg-accent hover:border-accent hover:text-black transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                onClick={() => emblaApi?.scrollNext()} 
                className="w-12 h-12 rounded-full border border-border bg-background/50 backdrop-blur flex items-center justify-center text-white hover:bg-accent hover:border-accent hover:text-black transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="flex gap-3">
              {CAROUSEL_SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => emblaApi?.scrollTo(i)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${i === selectedIndex ? "w-8 bg-accent" : "w-3 bg-muted"}`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="py-24 bg-card relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Comprehensive Solutions</h2>
            <p className="text-muted-foreground text-lg">We provide end-to-end services designed to elevate your business operations and validate your next big move.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <Link href={service.link} className="block group">
                    <div className="bg-background rounded-2xl p-8 border border-border h-full hover:border-accent/50 hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110" />
                      
                      <div className="w-14 h-14 rounded-xl bg-card border border-border flex items-center justify-center mb-6 group-hover:bg-accent/10 group-hover:border-accent/30 transition-colors">
                        <Icon className="w-7 h-7 text-accent" />
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
                      <p className="text-muted-foreground mb-6">{service.description}</p>
                      
                      <div className="flex items-center text-sm font-medium text-white group-hover:text-accent transition-colors mt-auto">
                        Learn more <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEASIBILITY STUDIES SHOWCASE (Hero Stacked Style) */}
      <section className="bg-background">
        <div className="py-20 text-center px-4">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Feasibility Studies Showcase</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Discover industry-specific analysis designed to validate your vision and secure capital.</p>
        </div>
        
        <div className="flex flex-col w-full">
          {SHOWCASE_CATEGORIES.map((category, index) => (
            <Link key={category.id} href={`/feasibility/${category.id}`} className="group block relative w-full h-[300px] md:h-[400px] overflow-hidden">
              {/* Background Image with parallax feel */}
              <div className="absolute inset-0 transition-transform duration-1000 group-hover:scale-105">
                {/* stock image specific to category */}
                <img src={category.img} alt={category.title} className="w-full h-full object-cover" />
              </div>
              
              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent opacity-90 group-hover:opacity-80 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent md:hidden" />
              
              {/* Content */}
              <div className="absolute inset-0 flex items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                  <div className="max-w-xl transform transition-transform duration-500 group-hover:translate-x-4">
                    <h3 className="text-3xl md:text-5xl font-bold text-white mb-4 tracking-tight">{category.title}</h3>
                    <p className="text-lg text-muted-foreground mb-8 line-clamp-2 md:line-clamp-none">{category.desc}</p>
                    
                    <div className="inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium h-10 px-6 py-2 bg-primary text-primary-foreground shadow-lg transition-all group-hover:bg-primary/90 group-hover:shadow-primary/30">
                      Explore Study
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* BLOG PREVIEW */}
      <section className="py-24 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Insights</h2>
              <p className="text-muted-foreground">Expert perspectives on business growth and strategy.</p>
            </div>
            <Button asChild variant="outline" className="hidden md:flex">
              <Link href="/blog">View All Articles</Link>
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <motion.div 
                key={item}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: item * 0.1, duration: 0.5 }}
                className="bg-background rounded-2xl overflow-hidden border border-border group hover:border-accent/30 transition-all"
              >
                <div className="h-48 overflow-hidden relative">
                  {/* stock image for blog */}
                  <img 
                    src={`https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&q=${item}`} 
                    alt="Blog thumbnail" 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-background/80 backdrop-blur text-xs font-semibold px-3 py-1 rounded-full text-accent border border-border">
                      Strategy
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-xs text-muted-foreground mb-3">Oct 15, 2023 • 5 min read</div>
                  <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">Maximizing ROI through Operational Efficiency</h3>
                  <p className="text-muted-foreground mb-4 line-clamp-2">Learn how top-tier organizations streamline their workflows to achieve unprecedented margins in challenging economies.</p>
                  <Link href="/blog" className="inline-flex items-center text-sm font-semibold text-white group-hover:text-accent transition-colors">
                    Read Article <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-8 flex justify-center md:hidden">
            <Button asChild variant="outline" className="w-full">
              <Link href="/blog">View All Articles</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={`${import.meta.env.BASE_URL}images/pattern-bg.png`} 
            alt="Pattern" 
            className="w-full h-full object-cover opacity-20" 
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background to-card/90" />
        </div>
        
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Scale Your Business?</h2>
          <p className="text-xl text-muted-foreground mb-10">Partner with our experts to navigate complexities and achieve sustainable growth.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="primary" className="text-lg px-10">
              <Link href="/request">Request a Service Now</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-lg px-10">
              <Link href="/consulting">Explore Our Solutions</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
