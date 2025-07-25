import { TestTube, Activity, Heart, Zap, Baby, Bone, Pill, Sun, Scan, Camera, Eye, Stethoscope, Globe, MapPin, ArrowRight, Clock, CheckCircle, Users } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import labTestsImage from "@/assets/lab-tests.jpg";
import imagingServicesImage from "@/assets/imaging-services.jpg";
import referralServicesImage from "@/assets/referral-services.jpg";
import labBackgroundImage from "@/assets/lab-background.jpg";
import hospitalBackgroundImage from "@/assets/hospital-background.jpg";
import imagingBackgroundImage from "@/assets/imaging-background.jpg";

const ModernServicesTemplate = () => {
  const labTests = [
    { icon: TestTube, name: "Blood Test", description: "Complete blood count and analysis", duration: "15 mins", accuracy: "99.8%" },
    { icon: Activity, name: "Liver Test", description: "Comprehensive liver function assessment", duration: "10 mins", accuracy: "99.5%" },
    { icon: Heart, name: "Cardiac Test", description: "Advanced heart health evaluation", duration: "20 mins", accuracy: "99.9%" },
    { icon: Zap, name: "Thyroid Test", description: "Complete thyroid function screening", duration: "12 mins", accuracy: "99.7%" },
    { icon: TestTube, name: "Tumor Marker", description: "Early cancer detection screening", duration: "25 mins", accuracy: "99.6%" },
    { icon: Baby, name: "Fertility Test", description: "Reproductive health assessment", duration: "18 mins", accuracy: "99.4%" },
    { icon: Bone, name: "Bone Profile", description: "Bone density and health analysis", duration: "15 mins", accuracy: "99.3%" },
    { icon: Sun, name: "Vitamin Test", description: "Complete vitamin deficiency screening", duration: "8 mins", accuracy: "99.8%" }
  ];

  const imagingServices = [
    { icon: Scan, name: "CT Scan", description: "High-resolution internal imaging", duration: "30 mins", patients: "5000+" },
    { icon: Camera, name: "MRI Scan", description: "Advanced magnetic resonance imaging", duration: "45 mins", patients: "3000+" },
    { icon: Eye, name: "Ultrasound", description: "Real-time non-invasive imaging", duration: "20 mins", patients: "8000+" },
    { icon: Pill, name: "Capsule Endoscopy", description: "Innovative digestive tract imaging", duration: "8 hours", patients: "1500+" },
    { icon: Heart, name: "ECG & Echo", description: "Complete heart rhythm analysis", duration: "25 mins", patients: "6000+" },
    { icon: Eye, name: "Gastroscopy", description: "Upper GI tract examination", duration: "15 mins", patients: "2000+" },
    { icon: Eye, name: "Colonoscopy", description: "Comprehensive colon screening", duration: "35 mins", patients: "2500+" },
    { icon: Activity, name: "Vascular Clinic", description: "Advanced vascular assessment", duration: "40 mins", patients: "1000+" }
  ];

  const referralDestinations = [
    { 
      icon: Globe, 
      country: "United Kingdom", 
      description: "Premium NHS and private hospitals", 
      specialties: ["Cardiology", "Oncology", "Neurology"],
      hospitals: "150+ Partner Hospitals"
    },
    { 
      icon: MapPin, 
      country: "Turkey", 
      description: "World-class medical tourism", 
      specialties: ["Cosmetic Surgery", "Orthopedics", "Dental"],
      hospitals: "80+ Partner Hospitals"
    },
    { 
      icon: Stethoscope, 
      country: "Germany", 
      description: "Cutting-edge specialized care", 
      specialties: ["Cancer Treatment", "Transplants", "Research"],
      hospitals: "120+ Partner Hospitals"
    }
  ];

  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/10 to-background">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-primary relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${hospitalBackgroundImage})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/60 to-primary/40"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Comprehensive Medical Services
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 leading-relaxed">
              Professional healthcare delivered to your doorstep with cutting-edge technology and expert care
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl" onClick={scrollToBooking}>
                Book Your Service Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="xl" className="border-white/30 text-white hover:bg-white/10">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white/50 backdrop-blur-sm relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
          style={{ backgroundImage: `url(${labBackgroundImage})` }}
        ></div>
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50K+</div>
              <div className="text-muted-foreground">Tests Completed</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">99.8%</div>
              <div className="text-muted-foreground">Accuracy Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">24/7</div>
              <div className="text-muted-foreground">Availability</div>
            </div>
            <div className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">350+</div>
              <div className="text-muted-foreground">Partner Hospitals</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 relative">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5"
          style={{ backgroundImage: `url(${imagingBackgroundImage})` }}
        ></div>
        <div className="container mx-auto px-6 relative z-10">
          {/* Lab Services */}
          <div className="mb-20 relative">
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15 rounded-3xl"
              style={{ backgroundImage: `url(${labBackgroundImage})` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-br from-background/90 via-background/80 to-background/70 rounded-3xl"></div>
            <div className="relative z-10 p-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">Laboratory Testing Services</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Advanced diagnostic testing with state-of-the-art equipment and certified professionals
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8 items-center mb-12">
              <div className="order-2 lg:order-1">
                <div className="grid sm:grid-cols-2 gap-4">
                  {labTests.map((test, index) => (
                    <Card key={index} className="hover:shadow-lg transition-all duration-300 border-none bg-gradient-card group hover:scale-105">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="bg-primary/10 p-3 rounded-lg group-hover:bg-primary/20 transition-colors">
                            <test.icon className="h-6 w-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-foreground mb-1">{test.name}</h4>
                            <p className="text-sm text-muted-foreground mb-3">{test.description}</p>
                            <div className="flex items-center gap-4 text-xs">
                              <div className="flex items-center gap-1 text-primary">
                                <Clock className="h-3 w-3" />
                                {test.duration}
                              </div>
                              <div className="flex items-center gap-1 text-accent">
                                <CheckCircle className="h-3 w-3" />
                                {test.accuracy}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
              
              <div className="order-1 lg:order-2">
                <div className="relative">
                  <img 
                    src={labTestsImage} 
                    alt="Laboratory Testing Services"
                    className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
                </div>
              </div>
            </div>
            
              <div className="text-center">
                <Button variant="medical" size="lg" onClick={scrollToBooking}>
                  Book Lab Test
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Imaging Services */}
          <div className="mb-20 relative">
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15 rounded-3xl"
              style={{ backgroundImage: `url(${imagingBackgroundImage})` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-bl from-background/90 via-background/80 to-background/70 rounded-3xl"></div>
            <div className="relative z-10 p-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">Advanced Imaging Services</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Cutting-edge medical imaging technology for precise diagnosis and monitoring
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8 items-center mb-12">
              <div>
                <div className="relative">
                  <img 
                    src={imagingServicesImage} 
                    alt="Medical Imaging Services"
                    className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
                </div>
              </div>
              
              <div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {imagingServices.map((service, index) => (
                    <Card key={index} className="hover:shadow-lg transition-all duration-300 border-none bg-gradient-card group hover:scale-105">
                      <CardContent className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="bg-accent/10 p-3 rounded-lg group-hover:bg-accent/20 transition-colors">
                            <service.icon className="h-6 w-6 text-accent" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-foreground mb-1">{service.name}</h4>
                            <p className="text-sm text-muted-foreground mb-3">{service.description}</p>
                            <div className="flex items-center gap-4 text-xs">
                              <div className="flex items-center gap-1 text-primary">
                                <Clock className="h-3 w-3" />
                                {service.duration}
                              </div>
                              <div className="flex items-center gap-1 text-accent">
                                <Users className="h-3 w-3" />
                                {service.patients}
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
            
              <div className="text-center">
                <Button variant="medical" size="lg" onClick={scrollToBooking}>
                  Book Imaging Service
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>

          {/* Referral Services */}
          <div className="mb-20 relative">
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-15 rounded-3xl"
              style={{ backgroundImage: `url(${hospitalBackgroundImage})` }}
            ></div>
            <div className="absolute inset-0 bg-gradient-to-tr from-background/90 via-background/80 to-background/70 rounded-3xl"></div>
            <div className="relative z-10 p-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-foreground mb-4">Global Referral Network</h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Access world-class medical care through our extensive international hospital partnerships
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-8 items-center mb-12">
              <div className="order-2 lg:order-1">
                <div className="space-y-6">
                  {referralDestinations.map((destination, index) => (
                    <Card key={index} className="hover:shadow-xl transition-all duration-300 border-none bg-gradient-card group">
                      <CardContent className="p-8">
                        <div className="flex items-start space-x-6">
                          <div className="bg-secondary/20 p-4 rounded-xl group-hover:bg-secondary/30 transition-colors">
                            <destination.icon className="h-8 w-8 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-foreground mb-2">{destination.country}</h3>
                            <p className="text-muted-foreground mb-4">{destination.description}</p>
                            <div className="flex flex-wrap gap-2 mb-4">
                              {destination.specialties.map((specialty, idx) => (
                                <span key={idx} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                                  {specialty}
                                </span>
                              ))}
                            </div>
                            <p className="text-sm text-accent font-medium">{destination.hospitals}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
              
              <div className="order-1 lg:order-2">
                <div className="relative">
                  <img 
                    src={referralServicesImage} 
                    alt="Global Referral Services"
                    className="w-full h-96 object-cover rounded-2xl shadow-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
                </div>
              </div>
            </div>
            
              <div className="text-center">
                <Button variant="medical" size="lg" onClick={scrollToBooking}>
                  Get Referral Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary relative overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${hospitalBackgroundImage})` }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/70 via-primary/60 to-primary/50"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Experience Premium Healthcare?
            </h2>
            <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied patients who trust us with their health. Book your service today and experience the difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl" onClick={scrollToBooking}>
                Start Your Health Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="outline" size="xl" className="border-white/30 text-white hover:bg-white/10">
                Speak with Specialist
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ModernServicesTemplate;