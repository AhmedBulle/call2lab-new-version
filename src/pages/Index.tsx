// Update this page (the content is just a fallback if you fail to update the page)

import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import BookingSection from "@/components/BookingSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ServicesSection />
      <HowItWorksSection />
      <BookingSection />
      <ContactSection />
      
      {/* Footer */}
      <footer className="bg-primary text-white py-8">
        <div className="container mx-auto px-6 text-center">
          <p className="text-lg font-semibold mb-2 text-primary-foreground">Call2Lab - Convenient. Reliable. Delivered to You.</p>
          <p className="text-sm opacity-80">© 2024 Call2Lab. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
