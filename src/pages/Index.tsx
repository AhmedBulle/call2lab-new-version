// Update this page (the content is just a fallback if you fail to update the page)
import i18n from "@/i18n";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import BookingSection from "@/components/BookingSection";
import ContactSection from "@/components/ContactSection";
import { Link } from "react-router-dom";


const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <ServicesSection />
      <HowItWorksSection />
      <BookingSection />
      <ContactSection />

    </div>
  );
};

export default Index;
