import { Phone, Calendar, CheckCircle, Sparkles, Heart, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";


const HeroSection: React.FC = () => {
  const { t } = useTranslation();

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };


  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 md:pt-20 lg:pt-24">
      {/* Image Carousel Background */}
      <div className="absolute inset-0">
        <div className="carousel-container">
          <img
            src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=1920&q=80"
            alt="Professional medical lab testing"
            className="carousel-image"
          />
          <img
            src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1920&q=80"
            alt="Healthcare professional collecting samples"
            className="carousel-image"
          />
          <img
            src="https://images.unsplash.com/photo-1579154204601-01588f351e67?w=1920&q=80"
            alt="Modern medical laboratory"
            className="carousel-image"
          />
          <img
            src="https://images.unsplash.com/photo-1584820927498-cfe5211fd8bf?w=1920&q=80"
            alt="Home healthcare service"
            className="carousel-image"
          />
        </div>
        {/* Multi-layer gradient overlay for better text readability */}
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
            Convenient. Reliable.
            <span className="block text-white">Delivered to You.</span>
          </h1>

          {/* Enhanced Subtitle - Fully Mobile Responsive */}
          <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl mb-4 sm:mb-6 lg:mb-8 xl:mb-10 opacity-95 animate-slide-up max-w-3xl mx-auto leading-relaxed px-2">
            Say goodbye to traditional lab visits—Call2Lab brings certified testing
            to your home or office with{" "}
            <span className="font-semibold text-yellow-200">professional care</span> and{" "}
            <span className="font-semibold text-green-200">quick results</span>.
          </p>

          {/* Enhanced Key Benefits - Fully Responsive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3 lg:gap-4 xl:gap-6 mb-6 sm:mb-8 lg:mb-10 xl:mb-12 animate-slide-up max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-2 sm:space-x-3 bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl p-2 sm:p-3 lg:p-4 border border-white/20 hover:bg-white/15 transition-all duration-300 group">
              <div className="relative">
                <CheckCircle className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-green-300 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-green-300/30 rounded-full scale-0 group-hover:scale-150 transition-transform duration-300 opacity-0 group-hover:opacity-50"></div>
              </div>
              <span className="text-xs sm:text-sm lg:text-base xl:text-lg font-semibold">
                Certified Professionals
              </span>
            </div>

            <div className="flex items-center justify-center space-x-2 sm:space-x-3 bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl p-2 sm:p-3 lg:p-4 border border-white/20 hover:bg-white/15 transition-all duration-300 group">
              <div className="relative">
                <Clock className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-blue-300 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-blue-300/30 rounded-full scale-0 group-hover:scale-150 transition-transform duration-300 opacity-0 group-hover:opacity-50"></div>
              </div>
              <span className="text-xs sm:text-sm lg:text-base xl:text-lg font-semibold">
                Quick Results
              </span>
            </div>

            <div className="flex items-center justify-center space-x-2 sm:space-x-3 bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl p-2 sm:p-3 lg:p-4 border border-white/20 hover:bg-white/15 transition-all duration-300 group">
              <div className="relative">
                <Heart className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-pink-300 group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-pink-300/30 rounded-full scale-0 group-hover:scale-150 transition-transform duration-300 opacity-0 group-hover:opacity-50"></div>
              </div>
              <span className="text-xs sm:text-sm lg:text-base xl:text-lg font-semibold">
                Home Collection
              </span>
            </div>
          </div>

          {/* Enhanced CTA Buttons - Mobile First Design */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-3 sm:space-y-0 sm:space-x-4 lg:space-x-6 animate-slide-up mb-6 sm:mb-8 lg:mb-10 px-2">
            <a href="tel:01121487337" className="w-full sm:w-auto">
              <Button
                variant="hero"
                size="xl"
                className="w-full sm:w-auto min-w-[180px] sm:min-w-[200px] h-12 sm:h-14 text-sm sm:text-base lg:text-lg font-bold bg-gradient-to-r from-white to-blue-50 text-primary hover:from-blue-50 hover:to-white shadow-2xl hover:shadow-3xl transition-all duration-500 hover:scale-105 active:scale-95 relative overflow-hidden group"
              >
                <div className="flex items-center justify-center space-x-2 sm:space-x-3">
                  <Phone className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 group-hover:rotate-12 transition-transform duration-300" />
                  <span>Call Now</span>
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </Button>
            </a>

            <Button
              variant="outline"
              size="xl"
              className="w-full sm:w-auto min-w-[180px] sm:min-w-[200px] h-12 sm:h-14 text-sm sm:text-base lg:text-lg font-bold bg-white/10 border-2 border-white/40 text-white hover:bg-white/20 hover:border-white/60 backdrop-blur-sm shadow-xl hover:shadow-2xl transition-all duration-500 hover:scale-105 active:scale-95 relative overflow-hidden group"
              onClick={() => scrollToSection('booking')}
            >
              <div className="flex items-center justify-center space-x-2 sm:space-x-3">
                <Calendar className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 group-hover:rotate-12 transition-transform duration-300" />
                <span>Book Test</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </Button>
          </div>

          {/* Enhanced Contact Info - Fully Responsive */}
          <div className="animate-fade-in bg-white/5 backdrop-blur-sm rounded-xl sm:rounded-2xl p-3 sm:p-4 lg:p-6 xl:p-8 border border-white/10 max-w-sm sm:max-w-md mx-auto">
            <div className="space-y-2 sm:space-y-3 lg:space-y-4">
              <div className="flex items-center justify-center space-x-2">
                <Phone className="h-3 w-3 sm:h-4 sm:w-4 lg:h-5 lg:w-5 text-green-300" />
                <p className="text-sm sm:text-base lg:text-lg font-semibold">
                  Call us:{" "}
                  <a
                    href="tel:01121487337"
                    className="text-yellow-200 hover:text-yellow-100 transition-colors duration-300 underline decoration-2 underline-offset-2"
                  >
                    011 2148 737
                  </a>
                </p>
              </div>
              <div className="flex items-center justify-center space-x-2">
                <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-blue-300 animate-pulse" />
                <p className="text-xs sm:text-sm opacity-90 font-medium">
                  Available 24/7 for emergency testing
                </p>
              </div>
              <div className="flex items-center justify-center space-x-2 pt-2 border-t border-white/20">
                <Sparkles className="h-3 w-3 sm:h-4 sm:w-4 text-yellow-300 animate-pulse" />
                <p className="text-xs sm:text-sm opacity-90 font-medium">
                  Same-day results for most tests
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Floating Elements - Fully Responsive */}
      <div className="absolute top-20 sm:top-24 left-4 sm:left-8 lg:left-16 w-8 h-8 sm:w-12 sm:h-12 lg:w-16 lg:h-16 xl:w-20 xl:h-20 bg-white/10 rounded-full animate-float backdrop-blur-sm border border-white/20"></div>
      <div className="absolute bottom-20 sm:bottom-24 right-4 sm:right-8 lg:right-16 w-6 h-6 sm:w-10 sm:h-10 lg:w-14 lg:h-14 xl:w-16 xl:h-16 bg-white/10 rounded-full animate-float backdrop-blur-sm border border-white/20" style={{ animationDelay: '1000ms' }}></div>
      <div className="absolute top-1/3 right-6 sm:right-12 lg:right-20 w-5 h-5 sm:w-8 sm:h-8 lg:w-10 lg:h-10 xl:w-12 xl:h-12 bg-white/10 rounded-full animate-float backdrop-blur-sm border border-white/20" style={{ animationDelay: '500ms' }}></div>
      <div className="absolute bottom-1/3 left-6 sm:left-12 lg:left-20 w-4 h-4 sm:w-6 sm:h-6 lg:w-8 lg:h-8 xl:w-10 xl:h-10 bg-white/10 rounded-full animate-float backdrop-blur-sm border border-white/20" style={{ animationDelay: '1500ms' }}></div>

      {/* Additional Floating Elements */}
      <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-3 h-3 sm:w-4 sm:h-4 lg:w-6 lg:h-6 bg-yellow-300/20 rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/4 left-1/4 w-2 h-2 sm:w-3 sm:h-3 lg:w-5 lg:h-5 bg-green-300/20 rounded-full animate-pulse" style={{ animationDelay: '800ms' }}></div>

      <style>{`
        /* Carousel Styles */
        .carousel-container {
          position: relative;
          width: 100%;
          height: 100%;
        }

        .carousel-image {
          position: absolute;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: center;
          opacity: 0;
          animation: carousel-fade 20s infinite;
        }

        .carousel-image:nth-child(1) {
          animation-delay: 0s;
        }

        .carousel-image:nth-child(2) {
          animation-delay: 5s;
        }

        .carousel-image:nth-child(3) {
          animation-delay: 10s;
        }

        .carousel-image:nth-child(4) {
          animation-delay: 15s;
        }

        @keyframes carousel-fade {
          0% {
            opacity: 0;
            transform: scale(1);
          }
          5% {
            opacity: 1;
            transform: scale(1);
          }
          20% {
            opacity: 1;
            transform: scale(1.05);
          }
          25% {
            opacity: 0;
            transform: scale(1.08);
          }
          100% {
            opacity: 0;
            transform: scale(1.08);
          }
        }

        /* Mobile optimization for carousel */
        @media (max-width: 768px) {
          .carousel-image {
            object-position: center center;
          }
          
          @keyframes carousel-fade {
            0% {
              opacity: 0;
              transform: scale(1);
            }
            5% {
              opacity: 1;
              transform: scale(1);
            }
            20% {
              opacity: 1;
              transform: scale(1.03);
            }
            25% {
              opacity: 0;
              transform: scale(1.05);
            }
            100% {
              opacity: 0;
              transform: scale(1.05);
            }
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          25% {
            transform: translateY(-10px) rotate(5deg);
          }
          50% {
            transform: translateY(-5px) rotate(0deg);
          }
          75% {
            transform: translateY(-15px) rotate(-5deg);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }

        .animate-slide-up {
          animation: slide-up 1s ease-out 0.3s forwards;
          opacity: 0;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        /* Enhanced responsive breakpoints */
        @media (max-width: 480px) {
          .container {
            padding-left: 0.75rem;
            padding-right: 0.75rem;
          }
        }

        /* Touch-friendly button styles */
        @media (max-width: 768px) {
          button {
            min-height: 48px;
            min-width: 48px;
          }
        }

        /* Enhanced backdrop blur with fallbacks */
        @supports (backdrop-filter: blur(10px)) {
          .backdrop-blur-sm {
            backdrop-filter: blur(10px);
          }
        }

        @supports not (backdrop-filter: blur(10px)) {
          .backdrop-blur-sm {
            background-color: rgba(255, 255, 255, 0.15);
          }
        }

        /* Improved text readability on small screens */
        @media (max-width: 640px) {
          h1 {
            line-height: 1.1;
          }
          
          p {
            line-height: 1.4;
          }
        }

        /* Ensure proper spacing from navbar */
        @media (min-height: 600px) {
          section {
            min-height: calc(100vh - 4rem);
          }
        }

        @media (min-height: 800px) and (min-width: 768px) {
          section {
            min-height: calc(100vh - 5rem);
          }
        }

        @media (min-height: 900px) and (min-width: 1024px) {
          section {
            min-height: calc(100vh - 6rem);
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;