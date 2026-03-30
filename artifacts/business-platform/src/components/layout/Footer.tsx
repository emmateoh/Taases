import { Link } from "wouter";
import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin, ArrowRight } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-border pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2 group inline-block">
              <div className="w-8 h-8 rounded bg-gradient-to-br from-accent to-primary flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
                <span className="text-white font-bold text-lg leading-none">B</span>
              </div>
              <span className="font-bold text-xl tracking-tight text-white group-hover:text-accent transition-colors">
                BizConsult <span className="text-accent font-normal">Pro</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Transforming businesses with premium consulting, feasibility studies, and expert management solutions globally.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-card flex items-center justify-center text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><FooterLink href="/about">About Us</FooterLink></li>
              <li><FooterLink href="/consulting">Consulting</FooterLink></li>
              <li><FooterLink href="/business-management">Management</FooterLink></li>
              <li><FooterLink href="/blog">Our Blog</FooterLink></li>
              <li><FooterLink href="/request">Request Service</FooterLink></li>
            </ul>
          </div>

          {/* Feasibility */}
          <div>
            <h4 className="text-white font-semibold mb-6">Feasibility Studies</h4>
            <ul className="space-y-3">
              <li><FooterLink href="/feasibility/factories">Factories</FooterLink></li>
              <li><FooterLink href="/feasibility/restaurants">Restaurants</FooterLink></li>
              <li><FooterLink href="/feasibility/ecommerce">E-commerce Projects</FooterLink></li>
              <li><FooterLink href="/feasibility/farms">Farms</FooterLink></li>
              <li><FooterLink href="/feasibility/medical">Medical Sector</FooterLink></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                <span>100 Corporate Drive, Suite 500<br/>Business District, NY 10001</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Phone className="w-5 h-5 text-accent shrink-0" />
                <span>+1 (800) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-foreground">
                <Mail className="w-5 h-5 text-accent shrink-0" />
                <span>contact@bizconsultpro.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} BizConsult Pro. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-muted-foreground">
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, children }: { href: string, children: React.ReactNode }) {
  return (
    <Link href={href} className="group flex items-center text-sm text-muted-foreground hover:text-white transition-colors">
      <ArrowRight className="w-3 h-3 mr-2 opacity-0 -ml-5 group-hover:opacity-100 group-hover:ml-0 transition-all text-accent" />
      {children}
    </Link>
  );
}
