import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const FEASIBILITY_INDUSTRIES = [
  { name: "Factories", path: "/feasibility/factories" },
  { name: "Restaurants", path: "/feasibility/restaurants" },
  { name: "E-commerce Projects", path: "/feasibility/ecommerce" },
  { name: "Farms", path: "/feasibility/farms" },
  { name: "Schools", path: "/feasibility/schools" },
  { name: "Medical Sector", path: "/feasibility/medical" },
  { name: "Other Projects", path: "/feasibility/other" },
];

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [location]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        isScrolled ? "bg-background/80 backdrop-blur-md border-border shadow-md" : "bg-transparent py-2"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded bg-gradient-to-br from-accent to-primary flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
              <span className="text-white font-bold text-lg leading-none">B</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-white group-hover:text-accent transition-colors">
              BizConsult <span className="text-accent font-normal">Pro</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <NavLink href="/" current={location}>Home</NavLink>
            <NavLink href="/request" current={location}>Request Service</NavLink>
            
            {/* Dropdown */}
            <div 
              className="relative group"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button className={cn(
                "flex items-center gap-1 text-sm font-medium transition-colors py-2",
                location.startsWith("/feasibility") ? "text-accent" : "text-muted-foreground hover:text-white"
              )}>
                Feasibility Studies <ChevronDown className="w-4 h-4" />
              </button>
              
              <div className={cn(
                "absolute top-full left-0 w-56 pt-2 transition-all duration-200 origin-top-left",
                dropdownOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible"
              )}>
                <div className="bg-card border border-border rounded-xl shadow-xl overflow-hidden flex flex-col p-1">
                  {FEASIBILITY_INDUSTRIES.map((ind) => (
                    <Link 
                      key={ind.path} 
                      href={ind.path}
                      className={cn(
                        "px-4 py-2.5 text-sm rounded-lg transition-colors hover:bg-accent/10 hover:text-accent",
                        location === ind.path ? "text-accent bg-accent/5 font-medium" : "text-muted-foreground"
                      )}
                    >
                      {ind.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <NavLink href="/consulting" current={location}>Consulting</NavLink>
            <NavLink href="/business-management" current={location}>Management</NavLink>
            <NavLink href="/blog" current={location}>Blog</NavLink>
            <NavLink href="/about" current={location}>About</NavLink>
          </nav>

          {/* Auth Button (Desktop) */}
          <div className="hidden lg:block">
            <Button asChild variant="primary">
              <Link href="/auth">Log In / Sign Up</Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden text-foreground p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className={cn(
        "lg:hidden fixed inset-x-0 top-[72px] bg-card border-b border-border shadow-xl transition-all duration-300 origin-top overflow-hidden",
        mobileMenuOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="flex flex-col px-4 py-6 gap-4 overflow-y-auto max-h-[70vh]">
          <MobileNavLink href="/" current={location}>Home</MobileNavLink>
          <MobileNavLink href="/request" current={location}>Request Service</MobileNavLink>
          
          <div className="flex flex-col gap-2">
            <div className="text-sm font-semibold text-foreground/50 px-3 uppercase tracking-wider">Feasibility Studies</div>
            <div className="flex flex-col pl-4 border-l border-border ml-3 gap-1">
              {FEASIBILITY_INDUSTRIES.map(ind => (
                <MobileNavLink key={ind.path} href={ind.path} current={location}>{ind.name}</MobileNavLink>
              ))}
            </div>
          </div>
          
          <MobileNavLink href="/consulting" current={location}>Consulting</MobileNavLink>
          <MobileNavLink href="/business-management" current={location}>Management</MobileNavLink>
          <MobileNavLink href="/blog" current={location}>Blog</MobileNavLink>
          <MobileNavLink href="/about" current={location}>About Us</MobileNavLink>
          
          <div className="pt-4 border-t border-border mt-2">
            <Button asChild variant="primary" className="w-full">
              <Link href="/auth">Log In / Sign Up</Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}

function NavLink({ href, current, children }: { href: string, current: string, children: React.ReactNode }) {
  const isActive = current === href;
  return (
    <Link 
      href={href} 
      className={cn(
        "text-sm font-medium transition-colors relative group py-2",
        isActive ? "text-accent" : "text-muted-foreground hover:text-white"
      )}
    >
      {children}
      <span className={cn(
        "absolute -bottom-1 left-0 h-0.5 bg-accent transition-all duration-300",
        isActive ? "w-full" : "w-0 group-hover:w-full"
      )} />
    </Link>
  );
}

function MobileNavLink({ href, current, children }: { href: string, current: string, children: React.ReactNode }) {
  const isActive = current === href;
  return (
    <Link 
      href={href} 
      className={cn(
        "px-3 py-2 text-base rounded-md transition-colors",
        isActive ? "bg-accent/10 text-accent font-medium" : "text-muted-foreground hover:bg-white/5 hover:text-white"
      )}
    >
      {children}
    </Link>
  );
}
