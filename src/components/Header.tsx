import React, { useState, useEffect } from "react";
import { Phone, Menu, X, Home, Sparkles, MessageCircle, Send } from "lucide-react";

// Contact Popup Component
// Contact Popup Component
const WhatsAppChatPopup: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [message, setMessage] = useState("");
  const phoneNumber = "+254 112 148 737";
  const phoneNumberFormatted = "+254 112 148 737";

  const quickMessages = [
    "I'd like to book a lab test",
    "What tests are available?",
    "What are your prices?",
    "Where are you located?",
  ];

  const handleWhatsApp = (msg?: string) => {
    const textToSend = msg || message;
    if (textToSend.trim()) {
      const whatsappUrl = `https://wa.me/254${phoneNumber.slice(1)}?text=${encodeURIComponent(textToSend)}`;
      window.open(whatsappUrl, '_blank');
      onClose();
      setMessage("");
    }
  };

  const handleSMS = (msg?: string) => {
    const textToSend = msg || message;
    if (textToSend.trim()) {
      const smsUrl = `sms:${phoneNumber}${/iPhone|iPad|iPod/.test(navigator.userAgent) ? '&' : '?'}body=${encodeURIComponent(textToSend)}`;
      window.location.href = smsUrl;
      onClose();
      setMessage("");
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 animate-fadeIn" onClick={onClose} />

{/* Popup */}
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50 w-[90%] max-w-md mx-auto animate-slideUp sm:top-1/2 sm:left-1/2 sm:transform sm:-translate-x-1/2 sm:-translate-y-1/2">
        <div className="bg-white rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden max-h-[85vh] sm:max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>
            
            <button onClick={onClose} className="absolute top-5 right-5 text-white/90 hover:text-white hover:bg-white/20 rounded-full p-2 transition-all duration-200">
              <X className="h-5 w-5" />
            </button>
            
            <div className="relative z-10">
              <div className="bg-white/20 backdrop-blur-md p-4 rounded-2xl inline-block mb-4 shadow-lg">
                <MessageCircle className="h-10 w-10 text-white" />
              </div>
              <h3 className="text-white font-bold text-2xl mb-1">Get in Touch</h3>
              <p className="text-white/95 text-sm font-medium flex items-center gap-2">
                <Phone className="h-4 w-4" />
                {phoneNumberFormatted}
              </p>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-5">
            <div className="text-center">
              <p className="text-gray-700 text-base font-medium">
                Choose how you'd like to reach us
              </p>
              <p className="text-gray-500 text-sm mt-1">
                We're here to help with your lab test needs
              </p>
            </div>

            {/* Quick Message Buttons */}
            <div className="space-y-2">
              <p className="text-sm font-semibold text-gray-700 mb-3">Quick messages:</p>
              {quickMessages.map((msg, idx) => (
                <div key={idx} className="flex gap-2">
                  <button
                    onClick={() => handleWhatsApp(msg)}
                    className="flex-1 text-left px-4 py-3 bg-gradient-to-r from-green-50 to-emerald-50 hover:from-green-100 hover:to-emerald-100 border border-green-200 hover:border-green-300 rounded-xl transition-all duration-200 text-gray-700 hover:text-green-700 text-sm group shadow-sm hover:shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-medium">{msg}</span>
                      <MessageCircle className="h-4 w-4 opacity-60 group-hover:opacity-100 transition-opacity text-green-600" />
                    </div>
                  </button>
                  <button
                    onClick={() => handleSMS(msg)}
                    className="px-4 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 hover:from-blue-100 hover:to-indigo-100 border border-blue-200 hover:border-blue-300 rounded-xl transition-all duration-200 shadow-sm hover:shadow-md group"
                    title="Send via SMS"
                  >
                    <Send className="h-4 w-4 text-blue-600 group-hover:scale-110 transition-transform" />
                  </button>
                </div>
              ))}
            </div>

            {/* Custom Message */}
            <div className="pt-5 border-t-2 border-gray-100">
              <p className="text-sm font-semibold text-gray-700 mb-3">Or write your own message:</p>
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleWhatsApp()}
                  placeholder="Type your message..."
                  className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                />
                <button
                  onClick={() => handleWhatsApp()}
                  disabled={!message.trim()}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 disabled:from-gray-300 disabled:to-gray-400 text-white px-4 py-3 rounded-xl transition-all duration-200 disabled:cursor-not-allowed hover:shadow-lg group"
                  title="Send via WhatsApp"
                >
                  <MessageCircle className="h-5 w-5 group-hover:scale-110 transition-transform" />
                </button>
                <button
                  onClick={() => handleSMS()}
                  disabled={!message.trim()}
                  className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 disabled:from-gray-300 disabled:to-gray-400 text-white px-4 py-3 rounded-xl transition-all duration-200 disabled:cursor-not-allowed hover:shadow-lg group"
                  title="Send via SMS"
                >
                  <Send className="h-5 w-5 group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gradient-to-r from-gray-50 to-slate-50 px-6 py-4">
            <div className="flex items-center justify-center gap-2 text-xs text-gray-600">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="font-medium">We typically respond within minutes</span>
            </div>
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
className={`relative transition-all duration-300 font-semibold text-sm xl:text-base group py-2.5 lg:py-3 px-3 lg:px-4 xl:px-5 rounded-lg 
  ${isScrolled ? "text-gray-800 hover:text-emerald-600" : "text-white/90 hover:text-white"}
`}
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
            <div className="flex items-center space-x-2 sm:space-x-3 lg:space-x-4 ">
             <a
  href="tel:01121487337"
  className={`hidden md:flex items-center space-x-2 font-semibold transition-all duration-300 group py-2 px-3 rounded-lg
    ${isScrolled ? "text-gray-700 hover:text-emerald-600 hover:bg-gray-50" : "text-white hover:text-white/90"}
  `}
>

                <Phone className="h-4 w-4 lg:h-5 lg:w-5 transition-all duration-300 group-hover:rotate-12" />
                <span className="text-sm  lg:text-base font-medium">011 2148 737</span>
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