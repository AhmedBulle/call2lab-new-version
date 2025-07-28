import { Phone, UserCheck, FileText, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import labBackground from "@/assets/lab-background.jpg";
import hospitalBackground from "@/assets/hospital-background.jpg";
import imagingBackground from "@/assets/imaging-background.jpg";

const HowItWorksSection = () => {
  const steps = [
    {
      icon: Phone,
      title: "Contact from Home/Office",
      description: "Simply call us or book online. No need to travel to a lab.",
      step: "01",
      background: labBackground,
      bgText: "LABORATORY"
    },
    {
      icon: UserCheck,
      title: "Nurse Collects Sample",
      description: "Our certified professionals visit your location for sample collection.",
      step: "02",
      background: hospitalBackground,
      bgText: "PROFESSIONAL"
    },
    {
      icon: FileText,
      title: "Results Delivered to Patient",
      description: "Receive your secure test results directly through our platform.",
      step: "03",
      background: imagingBackground,
      bgText: "TECHNOLOGY"
    }
  ];

  return (
    <section id="how-it-works" className="relative py-20 overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img 
          src={hospitalBackground} 
          alt="Medical background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-white/60 via-white/40 to-primary/10"></div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 text-6xl font-bold text-primary animate-pulse transform rotate-12">
          MEDICAL
        </div>
        <div className="absolute bottom-20 right-20 text-4xl font-bold text-primary animate-pulse transform -rotate-12 delay-1000">
          TESTING
        </div>
        <div className="absolute top-1/2 left-1/4 text-5xl font-bold text-primary animate-pulse transform rotate-6 delay-500">
          LAB
        </div>
      </div>

      <div className="relative z-10 container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 drop-shadow-md">
            How It Works
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto drop-shadow-sm">
            Getting your medical tests done has never been easier. Follow these simple steps.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative group">
              <Card className="shadow-card border-none bg-white h-full hover:shadow-lg transition-all duration-500 overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity duration-500">
                  <img 
                    src={step.background} 
                    alt={`Medical ${step.bgText}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-primary/10"></div>
                </div>

                {/* Animated Background Text */}
                <div className="absolute inset-0 flex items-center justify-center opacity-5 group-hover:opacity-10 transition-opacity duration-500">
                  <span className="text-6xl font-bold text-primary transform -rotate-12 animate-pulse">
                    {step.bgText}
                  </span>
                </div>

                <CardContent className="relative z-10 p-8 text-center">
                  {/* Step Number */}
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-primary text-white w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg shadow-lg group-hover:scale-110 transition-transform duration-300">
                    {step.step}
                  </div>
                  
                  {/* Icon */}
                  <div className="bg-gradient-primary p-4 rounded-full w-20 h-20 mx-auto mb-6 mt-4 flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
                    <step.icon className="h-10 w-10 text-white" />
                  </div>
                  
                  {/* Title */}
                  <h3 className="text-xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors duration-300">
                    {step.title}
                  </h3>
                  
                  {/* Description */}
                  <p className="text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </CardContent>
              </Card>

              {/* Arrow for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                  <ArrowRight className="h-8 w-8 text-primary animate-pulse" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="text-center mt-16">
          <div className="bg-white rounded-xl p-8 shadow-card max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-foreground mb-4">
              Why Choose Call2Lab?
            </h3>
            <div className="grid md:grid-cols-3 gap-6 text-center">
              <div>
                <div className="text-3xl font-bold text-primary mb-2">24/7</div>
                <p className="text-muted-foreground">Available for emergency testing</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <p className="text-muted-foreground">Certified professionals</p>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-2">Fast</div>
                <p className="text-muted-foreground">Quick result delivery</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;