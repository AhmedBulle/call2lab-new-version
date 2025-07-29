import { useState } from "react";
import { Phone, Menu, X, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-border shadow-soft">
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="relative flex items-center group">
            <div className="relative">
              {/* Background animated text */}
              <div className="absolute inset-0 flex flex-col items-center justify-center opacity-20 group-hover:opacity-30 transition-opacity duration-300">
                <span className="text-xs font-bold text-primary animate-pulse">CALL2LAB</span>
                <span className="text-[8px] font-medium text-muted-foreground animate-fade-in">PRIORITIZE YOUR HEALTH</span>
              </div>
              {/* Main logo */}
              <img
                src="/images/logo.png"
                alt="Call2Lab Logo"
                className="h-16 w-auto relative z-10 hover-scale transition-transform duration-300"
              />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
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
              to="/results"
              className="text-foreground hover:text-primary transition-colors"
            >
              Results
            </Link>
            <Link 
              to="/contact"
              className="text-foreground hover:text-primary transition-colors"
            >
              Contact
            </Link>
            <Link 
              to="/cart"
              className="text-foreground hover:text-primary transition-colors flex items-center space-x-1"
            >
              <ShoppingCart className="h-4 w-4" />
              <span>Cart</span>
            </Link>
            <div className="flex items-center space-x-3">
              <a href="tel:01121487337" className="flex items-center space-x-2 text-primary font-semibold">
                <Phone className="h-4 w-4" />
                <span> +252 610 410 846 </span>
              </a>
            <Button 
              variant="medical" 
              size="sm"
              asChild
            >
              <Link to="/booking">Book Test</Link>
            </Button>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border">
            <div className="flex flex-col space-y-4 pt-4">
              <Link 
                to="/services"
                className="text-left text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </Link>
              <Link 
                to="/about"
                className="text-left text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                About
              </Link>
              <Link 
                to="/results"
                className="text-left text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Results
              </Link>
              <Link 
                to="/contact"
                className="text-left text-foreground hover:text-primary transition-colors"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <Link 
                to="/cart"
                className="text-left text-foreground hover:text-primary transition-colors flex items-center space-x-2"
                onClick={() => setIsMenuOpen(false)}
              >
                <ShoppingCart className="h-4 w-4" />
                <span>Cart</span>
              </Link>
              <div className="flex flex-col space-y-3 pt-2">
                <a href="tel:01121487337" className="flex items-center space-x-2 text-primary font-semibold">
                  <Phone className="h-4 w-4" />
                  <span>011 2148 737</span>
                </a>
                <Button 
                  variant="medical" 
                  size="sm"
                  className="w-fit"
                  asChild
                >
                  <Link to="/booking" onClick={() => setIsMenuOpen(false)}>Book Test</Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
