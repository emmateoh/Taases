import { useState } from "react";
import { Link } from "wouter";
import { ArrowRight, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

const CATEGORIES = ["All", "Strategy", "Management", "Feasibility", "Market Trends"];

const POSTS = [
  { id: 1, title: "Maximizing ROI through Operational Efficiency", category: "Strategy", date: "Oct 15, 2023", excerpt: "Learn how top-tier organizations streamline their workflows to achieve unprecedented margins in challenging economies." },
  { id: 2, title: "The Importance of Feasibility Studies in 2024", category: "Feasibility", date: "Oct 12, 2023", excerpt: "Before committing capital, a rigorous feasibility study separates successful ventures from costly mistakes." },
  { id: 3, title: "Navigating E-commerce Logistics", category: "Market Trends", date: "Oct 08, 2023", excerpt: "The e-commerce landscape is shifting. Here is what you need to know about supply chain management." },
  { id: 4, title: "Leadership in Times of Transition", category: "Management", date: "Sep 28, 2023", excerpt: "Effective change management requires transparent communication and decisive leadership." },
  { id: 5, title: "Financial Modeling for Restaurant Startups", category: "Feasibility", date: "Sep 20, 2023", excerpt: "The F&B sector requires specialized financial projections to ensure long-term viability." },
  { id: 6, title: "Digital Transformation Strategies", category: "Strategy", date: "Sep 15, 2023", excerpt: "How to integrate new technologies into legacy systems without disrupting daily operations." },
];

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = activeCategory === "All" 
    ? POSTS 
    : POSTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Blog & Insights</h1>
          <p className="text-lg text-muted-foreground">Expert analysis, industry trends, and strategic advice from the BizConsult Pro team.</p>
        </div>

        {/* Filters & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div className="flex flex-wrap gap-2 justify-center md:justify-start">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors border ${
                  activeCategory === cat 
                    ? "bg-accent text-black border-accent" 
                    : "bg-transparent text-muted-foreground border-border hover:border-accent/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input className="pl-10 rounded-full bg-card" placeholder="Search articles..." />
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <div key={post.id} className="bg-card rounded-2xl overflow-hidden border border-border group flex flex-col h-full hover:border-accent/30 transition-all">
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={`https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop&q=${post.id}`} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" 
                />
                <div className="absolute top-4 left-4">
                  <span className="bg-background/80 backdrop-blur text-xs font-semibold px-3 py-1 rounded-full text-accent border border-border">
                    {post.category}
                  </span>
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="text-xs text-muted-foreground mb-3">{post.date}</div>
                <h3 className="text-xl font-bold mb-3 group-hover:text-accent transition-colors">{post.title}</h3>
                <p className="text-muted-foreground mb-6 line-clamp-3">{post.excerpt}</p>
                
                <Link href="#" className="mt-auto inline-flex items-center text-sm font-semibold text-white group-hover:text-accent transition-colors">
                  Read Article <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
