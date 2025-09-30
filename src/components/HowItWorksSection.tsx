import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Calendar, Stethoscope, FileCheck } from "lucide-react";
import processBackground from "@/assets/process-background.jpg";
import step1Call from "@/assets/step-1-call.jpg";
import step2Schedule from "@/assets/step-2-schedule.jpg";
import step3Test from "@/assets/step-3-test.jpg";
import step4Results from "@/assets/step-4-results.jpg";

const HowItWorksSection = () => {
  const steps = [
    {
      icon: Phone,
      title: "Call or Book Online",
      description: "Contact our friendly team or use our convenient online booking system to schedule your test",
      step: "01",
      image: step1Call
    },
    {
      icon: Calendar,
      title: "Schedule Your Visit",
      description: "Choose a time that works for you at any of our convenient locations or request at-home collection",
      step: "02",
      image: step2Schedule
    },
    {
      icon: Stethoscope,
      title: "Quick Sample Collection",
      description: "Our certified technicians collect your samples with care, precision, and minimal discomfort",
      step: "03",
      image: step3Test
    },
    {
      icon: FileCheck,
      title: "Get Your Results",
      description: "Receive accurate, detailed results quickly through our secure patient portal or by phone",
      step: "04",
      image: step4Results
    }
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img 
          src={processBackground} 
          alt="Medical facility background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/95 via-primary/90 to-primary/95" />
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-white">
            How Call2Lab Works
          </h2>
          <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
            Our streamlined process makes getting the medical testing you need simple, fast, and convenient
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
            <Phone className="mr-2 h-5 w-5" />
            Call Now: +254112148737
          </Button>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const IconComponent = step.icon;
            return (
              <div key={step.title} className="relative">
                <Card className="text-center relative overflow-hidden bg-white/95 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group hover:scale-105">
                  <CardContent className="p-0">
                    {/* Step Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                      
                      {/* Step Number Badge */}
                      <div className="absolute top-4 right-4 w-12 h-12 bg-accent rounded-full flex items-center justify-center shadow-lg">
                        <span className="text-lg font-bold text-white">{step.step}</span>
                      </div>
                    </div>
                    
                    <div className="p-6">
                      {/* Icon */}
                      <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                        <IconComponent className="h-8 w-8 text-primary" />
                      </div>
                      
                      {/* Content */}
                      <h3 className="text-xl font-bold mb-3 text-foreground">{step.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                    </div>
                  </CardContent>
                </Card>
                
                {/* Connector Arrow (hidden on last item) */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-1/2 -right-4 transform -translate-y-1/2 z-20">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
                      <ArrowRight className="h-4 w-4 text-primary" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Ready to Get Started?
            </h3>
            <p className="text-white/90 mb-6">
              Join thousands of satisfied patients who trust Call2Lab for their medical testing needs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                Book Online Now
              </Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-primary">
                <Phone className="mr-2 h-4 w-4" />
                Call +254112148737
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;