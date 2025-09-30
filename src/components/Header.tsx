import { useState, useEffect } from "react";
import { Phone, Menu, X, ShoppingCart, Home, Sparkles } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Function to handle dashboard navigation
  const handleBookTestClick = () => {
    // Navigate to dashboard (you'll need to implement this with your router)
    console.log('Navigate to dashboard');
    setIsMenuOpen(false); // Close mobile menu if open
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-lg border-b border-gray-200/50 shadow-lg py-1' 
          : 'bg-white/98 backdrop-blur-xl border-b border-gray-100/80 shadow-md py-2'
      }`}
    >
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16 lg:h-18">
          
          {/* Updated Logo */}
          <a 
            href="/"
            className="flex items-center group transition-all duration-300 hover:scale-105"
          >
            <div className="flex flex-col items-center">
              
              {/* Logo Image at Top */}
              <div className={`transition-all duration-300 ${
                isScrolled ? 'mb-0' : 'mb-0.5'
              }`}>
                <img 
                  src="/call.png" 
                  alt="Call2Lab Logo"
                  className={`object-contain transition-all duration-300 ${
                    isScrolled ? 'h-6 w-auto sm:h-7' : 'h-7 w-auto sm:h-8'
                  }`}
                />
              </div>

              {/* Text Content Below Logo */}
              <div className="text-center">
                
                {/* call2lab Text */}
                <div className={`font-bold tracking-tight transition-all duration-300 ${
                  isScrolled ? 'text-xs sm:text-sm lg:text-base' : 'text-sm sm:text-base lg:text-lg'
                }`}>
                  <span className={`transition-colors duration-300 ${
                    isScrolled ? 'text-teal-700' : 'text-white'
                  }`}>call2lab</span>
                </div>
                
                {/* Tagline */}
                <div className={`font-normal transition-all duration-300 tracking-wide leading-tight ${
                  isScrolled ? 'text-[10px] hidden sm:block' : 'text-[10px] sm:text-xs'
                } ${
                  isScrolled ? 'text-gray-600' : 'text-white/90'
                }`}>
                  prioritize your health
                </div>
                
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1 xl:space-x-3">
            {[
              { to: "/", label: "Home", icon: Home },
              { to: "/services", label: "Services" },
              { to: "/about", label: "About" },
              { to: "/results", label: "Results" },
              { to: "/contact", label: "Contact" }
            ].map((item) => (
              <a
                key={item.label}
                href={item.to}
                className="relative text-gray-800 hover:text-emerald-600 transition-all duration-300 font-semibold text-sm xl:text-base group py-2.5 lg:py-3 px-3 lg:px-4 xl:px-5 rounded-lg hover:bg-emerald-50/80 hover:shadow-sm"
              >
                <div className="flex items-center space-x-1.5 lg:space-x-2">
                  {item.icon && <item.icon className="h-4 w-4 lg:h-4 lg:w-4 xl:h-5 xl:w-5 transition-transform duration-300 group-hover:scale-110" />}
                  <span className="font-medium">{item.label}</span>
                </div>
                <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300 group-hover:w-4/5 rounded-full"></span>
              </a>
            ))}
            
            {/* Cart */}
            <a 
              href="/cart"
              className="relative text-gray-800 hover:text-emerald-600 transition-all duration-300 flex items-center space-x-1.5 lg:space-x-2 group py-2.5 lg:py-3 px-3 lg:px-4 xl:px-5 rounded-lg hover:bg-emerald-50/80 hover:shadow-sm"
            >
              <ShoppingCart className="h-4 w-4 lg:h-4 lg:w-4 xl:h-5 xl:w-5 transition-all duration-300 group-hover:scale-110" />
              <span className="font-semibold text-sm xl:text-base">Cart</span>
              <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-300 group-hover:w-4/5 rounded-full"></span>
            </a>
          </div>

          {/* Right side - Phone & CTA */}
          <div className="flex items-center space-x-2 sm:space-x-3 lg:space-x-4">
            <a 
              href="tel:01121487337" 
              className="hidden md:flex items-center space-x-2 text-gray-700 hover:text-emerald-600 font-semibold hover:text-emerald-700 transition-all duration-300 group py-2 px-3 rounded-lg hover:bg-gray-50"
            >
              <Phone className="h-4 w-4 lg:h-5 lg:w-5 transition-all duration-300 group-hover:rotate-12" />
              <span className="text-sm lg:text-base font-medium">
                011 2148 737
              </span>
            </a>
            
            {/* Updated Book Test Button */}
            <button 
              onClick={handleBookTestClick}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-3 sm:px-4 lg:px-5 xl:px-6 py-2 lg:py-2.5 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg text-sm lg:text-base font-semibold flex items-center space-x-1.5 lg:space-x-2"
            >
              <span>Book Test</span>
              <Sparkles className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
            </button>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-all duration-300"
            >
              {isMenuOpen ? (
                <X className="h-5 w-5 text-gray-800" />
              ) : (
                <Menu className="h-5 w-5 text-gray-800" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-500 ${
          isMenuOpen 
            ? 'max-h-96 opacity-100 mt-3 pb-4' 
            : 'max-h-0 opacity-0 mt-0 pb-0'
        }`}>
          <div className="bg-gray-50/95 backdrop-blur-sm rounded-xl p-4 space-y-1 border border-gray-200/50 shadow-lg">
            {[
              { to: "/", label: "Home", icon: Home },
              { to: "/services", label: "Services" },
              { to: "/about", label: "About" },
              { to: "/results", label: "Results" },
              { to: "/contact", label: "Contact" }
            ].map((item) => (
              <a
                key={item.label}
                href={item.to}
                className="flex items-center space-x-3 text-gray-800 hover:text-emerald-600 hover:bg-white/80 py-3 px-4 rounded-lg transition-all duration-300 font-medium hover:shadow-sm"
                onClick={() => setIsMenuOpen(false)}
              >
                {item.icon && <item.icon className="h-5 w-5" />}
                <span className="text-base">{item.label}</span>
              </a>
            ))}
            
            {/* Mobile Cart */}
            <a 
              href="/cart"
              className="flex items-center space-x-3 text-gray-800 hover:text-emerald-600 hover:bg-white/80 py-3 px-4 rounded-lg transition-all duration-300 font-medium hover:shadow-sm"
              onClick={() => setIsMenuOpen(false)}
            >
              <ShoppingCart className="h-5 w-5" />
              <span className="text-base">Cart</span>
            </a>
            
            {/* Mobile Contact & CTA */}
            <div className="pt-3 border-t border-gray-200/50 mt-3 space-y-3">
              <a 
                href="tel:01121487337" 
                className="flex items-center space-x-3 text-emerald-600 hover:text-emerald-700 font-semibold py-2 px-4 rounded-lg hover:bg-emerald-50/50 transition-all duration-300"
              >
                <Phone className="h-5 w-5" />
                <span className="text-base">011 2148 737</span>
              </a>
              
              {/* Updated Mobile Book Test Button */}
              <button 
                onClick={handleBookTestClick}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-300 hover:shadow-md"
              >
                <span className="text-base">Book Test</span>
                <Sparkles className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export const HeaderSpacer = () => {
  return <div className="h-16 sm:h-18 lg:h-20" />;
};

export default Header;