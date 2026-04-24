import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="group flex items-center hover:no-underline">
              <img
                src="https://cdn.builder.io/api/v1/image/assets%2Fc48d291b08aa4757862794e638ae93a1%2F1da9d81f82c1436d94d542c54f1103c2?format=webp&width=600&height=360"
                alt="TeacherJosh - Teach Inspire Empower"
                className="h-20 w-auto group-hover:opacity-85 transition-opacity cursor-pointer"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-10">
              <Link to="/about" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200 font-medium">
                About
              </Link>
              <Link to="/programs" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200 font-medium">
                Programs
              </Link>
              <Link to="/why-choose" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200 font-medium">
                Why Us
              </Link>
              <Link to="/resources" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200 font-medium">
                Resources
              </Link>
              <Link to="/contact" className="text-sm text-foreground/80 hover:text-primary transition-colors duration-200 font-medium">
                Contact
              </Link>
            </nav>

            {/* CTA Button */}
            <div className="hidden md:flex">
              <Link to="/contact" className="px-5 py-2 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors duration-200 shadow-sm hover:shadow-md">
                Book Free Consultation
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 -mr-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6 text-foreground" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <nav className="md:hidden mt-4 flex flex-col gap-3 pb-4 border-t border-border/40 pt-4">
              <Link to="/about" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                About
              </Link>
              <Link to="/programs" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                Programs
              </Link>
              <Link to="/why-choose" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                Why Us
              </Link>
              <Link to="/resources" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                Resources
              </Link>
              <Link to="/contact" className="text-sm font-medium text-foreground/80 hover:text-primary transition-colors">
                Contact
              </Link>
              <Link to="/contact" className="px-5 py-2 bg-primary text-primary-foreground rounded-lg font-semibold text-sm hover:bg-primary/90 transition-colors inline-block mt-2">
                Book Consultation
              </Link>
            </nav>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-white mt-24">
        <div className="section-container py-16 md:py-20">
          {/* Tagline */}
          <p className="text-sm text-white/70 leading-relaxed mb-12">
            Expert education for global success.
          </p>

          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            {/* Programs */}
            <div>
              <h4 className="font-semibold text-sm mb-5 uppercase tracking-wider text-white/90">Programs</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link to="/programs" className="text-white/70 hover:text-white transition-colors duration-200">
                    Cambridge Pathways
                  </Link>
                </li>
                <li>
                  <Link to="/programs" className="text-white/70 hover:text-white transition-colors duration-200">
                    IELTS Success
                  </Link>
                </li>
                <li>
                  <Link to="/resources" className="text-white/70 hover:text-white transition-colors duration-200">
                    Resources
                  </Link>
                </li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="font-semibold text-sm mb-5 uppercase tracking-wider text-white/90">Company</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <Link to="/about" className="text-white/70 hover:text-white transition-colors duration-200">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link to="/why-choose" className="text-white/70 hover:text-white transition-colors duration-200">
                    Why Choose Us
                  </Link>
                </li>
                <li>
                  <Link to="/contact" className="text-white/70 hover:text-white transition-colors duration-200">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold text-sm mb-5 uppercase tracking-wider text-white/90">Contact</h4>
              <div className="space-y-4 text-sm">
                <div>
                  <p className="text-white/70 text-xs mb-1 font-medium">Email</p>
                  <a href="mailto:contact@teacherjosh.com" className="text-white hover:text-primary transition-colors">
                    contact@teacherjosh.com
                  </a>
                </div>
                <div>
                  <p className="text-white/70 text-xs mb-1 font-medium">Phone</p>
                  <a href="tel:+1234567890" className="text-white hover:text-primary transition-colors">
                    +1 (234) 567-8900
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-white/10 pt-8 md:pt-10">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <p className="text-xs text-white/60">
                &copy; 2024 TeacherJosh. All rights reserved.
              </p>
              <div className="flex gap-6">
                <a href="#" className="text-white/60 hover:text-white transition-colors text-xs font-medium">
                  LinkedIn
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors text-xs font-medium">
                  Instagram
                </a>
                <a href="#" className="text-white/60 hover:text-white transition-colors text-xs font-medium">
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
