import { Phone, Calendar, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.jpg";

const HeroSection = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={heroImage} 
          alt="Professional medical lab testing at home"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-primary/70"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-20 pt-32">
        <div className="max-w-4xl mx-auto text-center text-white">
          {/* Main Headline */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
            Convenient. Reliable.
            <span className="block text-white">Delivered to You.</span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl md:text-2xl mb-8 opacity-90 animate-slide-up">
            Say goodbye to traditional lab visits—Call2Lab brings certified testing 
            to your home or office.
          </p>

          {/* Key Benefits */}
          <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8 mb-10 animate-slide-up">
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-accent" />
              <span className="text-lg">Certified Professionals</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-accent" />
              <span className="text-lg">Quick Results</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-accent" />
              <span className="text-lg">Home Collection</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-slide-up">
            <a href="tel:01121487337">
              <Button variant="hero" size="xl" className="w-full sm:w-auto">
                <Phone className="h-5 w-5 mr-2" />
                Call Now
              </Button>
            </a>
            <Button 
              variant="outline" 
              size="xl" 
              className="w-full sm:w-auto bg-white/10 border-white/30 text-white hover:bg-white/20"
              onClick={() => scrollToSection('booking')}
            >
              <Calendar className="h-5 w-5 mr-2" />
              Book Test
            </Button>
          </div>

          {/* Contact Info */}
          <div className="mt-8 opacity-80 animate-fade-in">
            <p className="text-lg">
              Call us: <a href="tel:01121487337" className="font-semibold hover:text-primary-glow transition-colors">+252 610 410 846</a>
            </p>
            <p className="text-sm mt-2">Available 24/7 for emergency testing</p>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full animate-float hidden lg:block"></div>
      <div className="absolute bottom-20 right-10 w-16 h-16 bg-white/10 rounded-full animate-float delay-1000 hidden lg:block"></div>
      <div className="absolute top-1/2 right-20 w-12 h-12 bg-white/10 rounded-full animate-float delay-500 hidden lg:block"></div>
    </section>
  );
};

export default HeroSection;