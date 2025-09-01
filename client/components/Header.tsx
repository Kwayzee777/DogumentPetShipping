import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Phone, Mail, Menu, X } from "lucide-react";
import { useState } from "react";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="bg-white border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo and Company Name */}
          <Link
            to="/"
            className="flex items-center space-x-3"
            onClick={closeMobileMenu}
          >
            <div className="w-10 h-10 rounded-lg overflow-hidden flex items-center justify-center">
              <img
                src="https://i.imgur.com/1zdekaj.png"
                alt="Dogument Pet Shipping Logo"
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.currentTarget.src = "https://i.imgur.com/1zdekaj.jpg";
                }}
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-lg lg:text-xl font-bold text-foreground">
                Dogument Pet Shipping
              </h1>
              <p className="text-xs text-muted-foreground">
                Professional Pet Transport
              </p>
            </div>
            <div className="block sm:hidden">
              <h1 className="text-lg font-bold text-foreground">Dogument</h1>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-8">
            <Link
              to="/"
              className="text-foreground hover:text-primary transition-colors"
            >
              Home
            </Link>
            <Link
              to="/services"
              className="text-foreground hover:text-primary transition-colors"
            >
              Services
            </Link>
            <Link
              to="/about"
              className="text-foreground hover:text-primary transition-colors"
            >
              About
            </Link>
            <Link
              to="/testimonials"
              className="text-foreground hover:text-primary transition-colors"
            >
              Testimonials
            </Link>
            <Link
              to="/contact"
              className="text-foreground hover:text-primary transition-colors"
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Contact Info & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <Phone className="w-4 h-4" />
              <span>(415) 535-3078</span>
            </div>
            <Button asChild>
              <Link to="/contact">Get Quote</Link>
            </Button>
          </div>

          {/* Mobile CTA & Hamburger */}
          <div className="flex items-center space-x-3 lg:hidden">
            <Button size="sm" className="hidden sm:block" asChild>
              <Link to="/contact">Get Quote</Link>
            </Button>
            <button
              onClick={toggleMobileMenu}
              className="p-2 text-foreground hover:text-primary transition-colors"
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
              onClick={closeMobileMenu}
            />

            {/* Mobile Menu */}
            <div className="absolute top-full left-0 right-0 bg-white border-b border-border shadow-lg z-50 lg:hidden">
              <nav className="container mx-auto px-4 py-6">
                <div className="flex flex-col space-y-6">
                  {/* Mobile Navigation Links */}
                  <Link
                    to="/"
                    className="text-lg font-medium text-foreground hover:text-primary transition-colors py-2"
                    onClick={closeMobileMenu}
                  >
                    Home
                  </Link>
                  <Link
                    to="/services"
                    className="text-lg font-medium text-foreground hover:text-primary transition-colors py-2"
                    onClick={closeMobileMenu}
                  >
                    Services
                  </Link>
                  <Link
                    to="/about"
                    className="text-lg font-medium text-foreground hover:text-primary transition-colors py-2"
                    onClick={closeMobileMenu}
                  >
                    About
                  </Link>
                  <Link
                    to="/testimonials"
                    className="text-lg font-medium text-foreground hover:text-primary transition-colors py-2"
                    onClick={closeMobileMenu}
                  >
                    Testimonials
                  </Link>
                  <Link
                    to="/contact"
                    className="text-lg font-medium text-foreground hover:text-primary transition-colors py-2"
                    onClick={closeMobileMenu}
                  >
                    Contact
                  </Link>

                  {/* Mobile Contact Info */}
                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center space-x-2 text-muted-foreground mb-4">
                      <Phone className="w-4 h-4" />
                      <span className="font-medium">(415) 535-3078</span>
                    </div>
                    <Button
                      className="w-full"
                      asChild
                      onClick={closeMobileMenu}
                    >
                      <Link to="/contact">Get Free Quote</Link>
                    </Button>
                  </div>
                </div>
              </nav>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
