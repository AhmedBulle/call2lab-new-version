import React, { useState, useEffect } from "react";
import { Phone, Menu, X, Home, Sparkles, MessageCircle, Send } from "lucide-react";

// Contact Popup Component
const WhatsAppChatPopup: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [message, setMessage] = useState("");
  const phoneNumber = "0716636869"; // Your office number
  const phoneNumberFormatted = "011 2148 737";

  const quickMessages = [
    "I'd like to book a lab test",
    "What tests are available?",
    "What are your prices?",
    "Where are you located?",
  ];

  const handleSendMessage = (msg?: string) => {
    const textToSend = msg || message;
    if (textToSend.trim()) {
      // Open SMS with pre-filled message
      const smsUrl = `sms:${phoneNumber}${/iPhone|iPad|iPod/.test(navigator.userAgent) ? '&' : '?'}body=${encodeURIComponent(textToSend)}`;
      window.location.href = smsUrl;
      onClose();
      setMessage("");
    }
  };

  const handleCallNow = () => {
    window.location.href = `tel:${phoneNumber}`;
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 animate-fadeIn" onClick={onClose} />

      {/* Popup */}
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-full max-w-md mx-4 animate-slideUp">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-6 relative">
            <button onClick={onClose} className="absolute top-4 right-4 text-white/90 hover:text-white transition-colors">
              <X className="h-6 w-6" />
            </button>
            <div className="flex items-center space-x-4">
              <div className="bg-white/20 backdrop-blur-sm p-3 rounded-full">
                <MessageCircle className="h-8 w-8 text-white" />
              </div>
              <div>
                <h3 className="text-white font-bold text-xl">Chat with Us</h3>
                <p className="text-white/90 text-sm">We typically reply within minutes</p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-4">
            <p className="text-gray-700 text-center mb-4">
              Send us a message on WhatsApp and we'll assist you right away!
            </p>

            {/* Quick Message Buttons */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-600 mb-2">Quick messages:</p>
              {quickMessages.map((msg, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(msg)}
                  className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-emerald-50 border border-gray-200 hover:border-emerald-300 rounded-lg transition-all duration-200 text-gray-700 hover:text-emerald-700 text-sm group"
                >
                  <div className="flex items-center justify-between">
                    <span>{msg}</span>
                    <Send className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </button>
              ))}
            </div>

            {/* Custom Message */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm font-semibold text-gray-600 mb-2">Or write your own message:</p>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                />
                <button
                  onClick={() => handleSendMessage()}
                  disabled={!message.trim()}
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 disabled:from-gray-400 disabled:to-gray-400 text-white px-4 py-3 rounded-lg transition-all duration-200 disabled:cursor-not-allowed hover:shadow-lg"
                >
                  <Send className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4 text-center">
            <p className="text-xs text-gray-500">
              You'll be redirected to WhatsApp to complete your message
            </p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translate(-50%, -40%) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </>
  );
};

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isWhatsAppOpen, setIsWhatsAppOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleBookTestClick = () => {
    setIsWhatsAppOpen(true);
    setIsMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-lg border-b border-gray-200/50 shadow-lg py-1"
            : "bg-white/98 backdrop-blur-xl border-b border-gray-100/80 shadow-md py-2"
        }`}
      >
        <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-12 sm:h-14 lg:h-16">
            {/* Logo */}
            <a href="/" className="flex items-center group transition-all duration-300 hover:scale-105">
              <div className="flex flex-col items-center -space-y-0.5">
                <div className="transition-all duration-300">
                  <img
                    src="/call.png"
                    alt="Call2Lab Logo"
                    className={`object-contain transition-all duration-300 ${
                      isScrolled ? "h-5 w-auto sm:h-6" : "h-6 w-auto sm:h-7"
                    }`}
                  />
                </div>

                <div className="text-center">
                  <div
                    className={`font-bold tracking-tight transition-all duration-300 leading-none ${
                      isScrolled ? "text-xs sm:text-sm lg:text-base" : "text-sm sm:text-base lg:text-lg"
                    }`}
                  >
                    <span className={`transition-colors duration-300 ${isScrolled ? "text-teal-700" : "text-white"}`}>
                      call2lab
                    </span>
                  </div>

                  <div
                    className={`font-normal transition-all duration-300 tracking-wide leading-none mt-0.5 ${
                      isScrolled ? "text-[9px] hidden sm:block" : "text-[10px] sm:text-xs"
                    } ${isScrolled ? "text-gray-600" : "text-white/90"}`}
                  >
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
                { to: "/contact", label: "Contact" },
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
            </div>

            {/* Right side - Phone, CTA, Mobile Toggle */}
            <div className="flex items-center space-x-2 sm:space-x-3 lg:space-x-4">
              <a
                href="tel:01121487337"
                className="hidden md:flex items-center space-x-2 text-gray-700 hover:text-emerald-600 font-semibold transition-all duration-300 group py-2 px-3 rounded-lg hover:bg-gray-50"
              >
                <Phone className="h-4 w-4 lg:h-5 lg:w-5 transition-all duration-300 group-hover:rotate-12" />
                <span className="text-sm lg:text-base font-medium">011 2148 737</span>
              </a>

              {/* Book Test Button */}
              <button
                onClick={handleBookTestClick}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white px-3 sm:px-4 lg:px-5 xl:px-6 py-2 lg:py-2.5 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg text-sm lg:text-base font-semibold flex items-center space-x-1.5 lg:space-x-2"
              >
                <span>Book Test</span>
                <Sparkles className="h-3.5 w-3.5 lg:h-4 lg:w-4" />
              </button>

              {/* Mobile menu toggle */}
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="lg:hidden p-2 rounded-lg hover:bg-gray-100 transition-all duration-300">
                {isMenuOpen ? <X className="h-5 w-5 text-gray-800" /> : <Menu className="h-5 w-5 text-gray-800" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <div className={`lg:hidden overflow-hidden transition-all duration-500 ${isMenuOpen ? "max-h-96 opacity-100 mt-3 pb-4" : "max-h-0 opacity-0 mt-0 pb-0"}`}>
            <div className="bg-gray-50/95 backdrop-blur-sm rounded-xl p-4 space-y-1 border border-gray-200/50 shadow-lg">
              {[
                { to: "/", label: "Home", icon: Home },
                { to: "/services", label: "Services" },
                { to: "/about", label: "About" },
                { to: "/contact", label: "Contact" },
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

              <div className="pt-3 border-t border-gray-200/50 mt-3 space-y-3">
                <a href="tel:01121487337" className="flex items-center space-x-3 text-emerald-600 hover:text-emerald-700 font-semibold py-2 px-4 rounded-lg hover:bg-emerald-50/50 transition-all duration-300">
                  <Phone className="h-5 w-5" />
                  <span className="text-base">011 2148 737</span>
                </a>

                {/* Mobile Book Test Button */}
                <button onClick={handleBookTestClick} className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all duration-300 hover:shadow-md">
                  <span className="text-base">Book Test</span>
                  <Sparkles className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </nav>
      </header>

      {/* WhatsApp Chat Popup */}
      <WhatsAppChatPopup isOpen={isWhatsAppOpen} onClose={() => setIsWhatsAppOpen(false)} />
    </>
  );
};

export const HeaderSpacer: React.FC = () => {
  return <div className="h-14 sm:h-16 lg:h-18" />;
};

export default Header;