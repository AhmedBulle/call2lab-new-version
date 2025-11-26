import { Button } from "@/components/ui/button";
import { ArrowRight, CheckCircle, Phone } from "lucide-react";
import medicalTesting from "@/assets/medical-testing.jpg";
import diagnosticImaging from "@/assets/diagnostic-imaging.jpg";

const BookingSection = () => {
  const sections = [
    {
      title: "Comprehensive Laboratory Testing",
      subtitle: "Advanced Diagnostics",
      description: "Our state-of-the-art laboratory facilities provide comprehensive testing services with rapid turnaround times. From routine blood work to specialized molecular diagnostics, we ensure accurate results you can trust.",
      features: [
        "Same-day results for most tests",
        "CLIA-certified laboratory",
        "Advanced molecular diagnostics",
        "Comprehensive health panels"
      ],
      image: medicalTesting,
      imagePosition: "right"
    },
    
    {
      title: "Advanced Diagnostic Imaging", 
      subtitle: "Precision Technology",
      description: "Experience cutting-edge imaging technology with our advanced diagnostic equipment. Our expert radiologists provide detailed analysis and interpretation for accurate diagnosis and treatment planning.",
      features: [
        "High-resolution imaging systems",
        "Expert radiologist interpretation",
        "Digital reporting and storage",
        "Immediate preliminary results"
      ],
      image: diagnosticImaging,
      imagePosition: "left"
    },
    {
      title: "Seamless Online Booking",
      subtitle: "Quick & Easy",
      description:
        "Schedule your medical tests or appointments online in just a few clicks. Our system is designed to make the process fast, convenient, and stress-free for patients.",
      features: [
        "Simple 3-step booking process",
        "Instant confirmation",
        "Email & SMS reminders",
        "24/7 availability",
      ],
      image: medicalTesting,
      imagePosition: "right",
    },
    {
      title: "Personalized Consultation",
      subtitle: "Patient-Centered Care",
      description:
        "Book a consultation with our healthcare professionals who will guide you through test preparation, results interpretation, and personalized health advice.",
      features: [
        "Dedicated healthcare specialists",
        "Video & in-person consultations",
        "Detailed explanations of results",
        "Follow-up recommendations",
      ],
      image: diagnosticImaging,
      imagePosition: "left",
    },
  ];

  return (
    <section id="booking" className="py-10 md:py-16 lg:py-20 bg-background">
      <div className="container mx-auto px-4">
        {sections.map((section, index) => (
          <div
            key={index}
            className={`mb-12 md:mb-16 lg:mb-20 ${index === sections.length - 1 ? "mb-0" : ""}`}
          >
            <div
              className={`grid lg:grid-cols-2 gap-6 md:gap-10 lg:gap-12 items-center ${
                section.imagePosition === "left" ? "lg:grid-flow-col-dense" : ""
              }`}
            >
              {/* Text */}
              <div
                className={`space-y-4 md:space-y-6 ${
                  section.imagePosition === "left" ? "lg:col-start-2" : ""
                }`}
              >
                <div className="space-y-2 md:space-y-3">
                  <p className="text-emerald-600 font-semibold uppercase tracking-wide text-xs md:text-sm">
                    {section.subtitle}
                  </p>
                  <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground">
                    {section.title}
                  </h2>
                </div>

                <p className="text-sm md:text-base lg:text-lg text-muted-foreground leading-relaxed">
                  {section.description}
                </p>

                <ul className="space-y-2 md:space-y-3">
                  {section.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center space-x-2 md:space-x-3">
                      <CheckCircle className="h-4 w-4 md:h-5 md:w-5 text-emerald-600 flex-shrink-0" />
                      <span className="text-sm md:text-base text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 md:pt-4 flex flex-col sm:flex-row gap-3 md:gap-4">
                  <Button size="default" className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white group w-full sm:w-auto">
                    Book Now
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <a href="tel:0112148737" className="w-full sm:w-auto">
                    <Button variant="outline" size="default" className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 w-full">
                      <Phone className="mr-2 h-4 w-4" /> 011 2148 737
                    </Button>
                  </a>
                </div>
              </div>

              {/* Image */}
              <div
                className={`${
                  section.imagePosition === "left"
                    ? "lg:col-start-1 lg:row-start-1"
                    : ""
                }`}
              >
                <div className="relative rounded-xl md:rounded-2xl overflow-hidden shadow-xl md:shadow-2xl group">
                  <img
                    src={section.image}
                    alt={section.title}
                    className="w-full h-64 md:h-80 lg:h-96 xl:h-[500px] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BookingSection;