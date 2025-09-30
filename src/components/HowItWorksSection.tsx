import { Card, CardContent } from "@/components/ui/card";
<<<<<<< HEAD
import { Button } from "@/components/ui/button";
import { ArrowRight, Phone, Calendar, Stethoscope, FileCheck } from "lucide-react";
import processBackground from "@/assets/process-background.jpg";
import step1Call from "@/assets/step-1-call.jpg";
import step2Schedule from "@/assets/step-2-schedule.jpg";
import step3Test from "@/assets/step-3-test.jpg";
import step4Results from "@/assets/step-4-results.jpg";
=======
import labBackground from "@/assets/lab-background.jpg";
import hospitalBackground from "@/assets/hospital-background.jpg";
import imagingBackground from "@/assets/imaging-background.jpg";
>>>>>>> fe646e9add64aaea914d1273536ff37050b3a072

const HowItWorksSection = () => {
  const steps = [
    {
      icon: Phone,
<<<<<<< HEAD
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
=======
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
>>>>>>> fe646e9add64aaea914d1273536ff37050b3a072
    }
  ];

  return (
<<<<<<< HEAD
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
=======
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
>>>>>>> fe646e9add64aaea914d1273536ff37050b3a072
          </p>
          <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
            <Phone className="mr-2 h-5 w-5" />
            Call Now: +254112148737
          </Button>
        </div>

<<<<<<< HEAD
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
=======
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
>>>>>>> fe646e9add64aaea914d1273536ff37050b3a072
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