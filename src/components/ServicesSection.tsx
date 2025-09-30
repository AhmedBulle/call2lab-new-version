import { TestTube, Activity, Heart, Zap, Baby, Bone, Pill, Sun, Scan, Camera, Eye, Stethoscope, Globe, MapPin } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import labTestsImage from "@/assets/lab-tests.jpg";
import imagingServicesImage from "@/assets/imaging-services.jpg";
import referralServicesImage from "@/assets/referral-services.jpg";

const ServicesSection = () => {
  const labTests = [
    { icon: TestTube, name: "Blood Test", description: "Complete blood count and analysis" },
    { icon: Activity, name: "Liver Test", description: "Liver function assessment" },
    { icon: Heart, name: "Cardiac Test", description: "Heart health evaluation" },
    { icon: Zap, name: "Thyroid Test", description: "Thyroid function screening" },
    { icon: TestTube, name: "Tumor Marker", description: "Cancer screening tests" },
    { icon: Baby, name: "Fertility Test", description: "Reproductive health assessment" },
    { icon: Bone, name: "Bone Profile", description: "Bone density and health" },
    { icon: Sun, name: "Vitamin Test", description: "Vitamin deficiency screening" }
  ];

  const imagingServices = [
    { icon: Scan, name: "CT Scan", description: "Detailed internal imaging" },
    { icon: Camera, name: "MRI Scan", description: "Magnetic resonance imaging" },
    { icon: Eye, name: "Ultrasound Scan", description: "Non-invasive imaging" },
    { icon: Pill, name: "Capsule Endoscopy", description: "Internal digestive tract imaging" },
    { icon: Heart, name: "ECG & Echo", description: "Heart rhythm and function" },
    { icon: Eye, name: "Gastroscopy", description: "Upper digestive tract examination" },
    { icon: Eye, name: "Colonoscopy", description: "Lower digestive tract screening" },
    { icon: Activity, name: "Varicose Veins Clinic", description: "Vascular health assessment" }
  ];

  const scrollToBooking = () => {
    const element = document.getElementById('booking');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="relative py-16 md:py-20 lg:py-24 bg-gradient-section overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-32 h-32 bg-primary rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-primary-glow rounded-full blur-3xl"></div>
      </div>

      <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16 lg:mb-20">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4 md:mb-6 leading-tight">
            Our Comprehensive Services
          </h2>
          <p className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
            From routine lab tests to advanced imaging, we bring professional medical services directly to you
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 lg:gap-12 mb-12 md:mb-16">
          {/* Lab Test Services */}
          <Card className="group bg-gradient-card border-0 shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="text-center pb-4">
              <div className="w-full h-48 sm:h-56 md:h-48 lg:h-56 mb-4 md:mb-6 rounded-xl overflow-hidden">
                <img 
                  src={labTestsImage} 
                  alt="Laboratory Testing Services"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <CardTitle className="text-xl md:text-2xl text-primary mb-2">Lab Test Services</CardTitle>
              <CardDescription className="text-base md:text-lg">Comprehensive laboratory testing at your location</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8">
                {labTests.map((test, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-accent/30 transition-all duration-300">
                    <test.icon className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-semibold text-sm md:text-base truncate">{test.name}</h4>
                      <p className="text-xs md:text-sm text-muted-foreground line-clamp-2">{test.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="medical" className="w-full" onClick={scrollToBooking}>
                Book Lab Test
              </Button>
            </CardContent>
          </Card>

          {/* Imaging Services */}
          <Card className="group bg-gradient-card border-0 shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2">
            <CardHeader className="text-center pb-4">
              <div className="w-full h-48 sm:h-56 md:h-48 lg:h-56 mb-4 md:mb-6 rounded-xl overflow-hidden">
                <img 
                  src={imagingServicesImage} 
                  alt="Medical Imaging Services"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <CardTitle className="text-xl md:text-2xl text-primary mb-2">Imaging Services</CardTitle>
              <CardDescription className="text-base md:text-lg">Advanced medical imaging and diagnostic procedures</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 mb-6 md:mb-8">
                {imagingServices.map((service, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-accent/30 transition-all duration-300">
                    <service.icon className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <h4 className="font-semibold text-sm md:text-base truncate">{service.name}</h4>
                      <p className="text-xs md:text-sm text-muted-foreground line-clamp-2">{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="medical" className="w-full" onClick={scrollToBooking}>
                Book Imaging
              </Button>
            </CardContent>
          </Card>

          {/* Referral Services */}
          <Card className="group bg-gradient-card border-0 shadow-card hover:shadow-card-hover transition-all duration-500 hover:-translate-y-2 md:col-span-2 lg:col-span-1">
            <CardHeader className="text-center pb-4">
              <div className="w-full h-48 sm:h-56 md:h-48 lg:h-56 mb-4 md:mb-6 rounded-xl overflow-hidden">
                <img 
                  src={referralServicesImage} 
                  alt="Global Referral Services"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <CardTitle className="text-xl md:text-2xl text-primary mb-2">Referral Services</CardTitle>
              <CardDescription className="text-base md:text-lg">Global hospital partnerships for specialized care</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mb-6 md:mb-8">
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-accent/20 hover:bg-accent/30 transition-all duration-300">
                  <Globe className="h-5 w-5 text-primary flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-sm md:text-base">United Kingdom</h4>
                    <p className="text-xs md:text-sm text-muted-foreground">Top-tier NHS and private hospitals</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-accent/20 hover:bg-accent/30 transition-all duration-300">
                  <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-sm md:text-base">Turkey</h4>
                    <p className="text-xs md:text-sm text-muted-foreground">Advanced medical tourism facilities</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-accent/20 hover:bg-accent/30 transition-all duration-300">
                  <Stethoscope className="h-5 w-5 text-primary flex-shrink-0" />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-sm md:text-base">Germany</h4>
                    <p className="text-xs md:text-sm text-muted-foreground">World-class specialized treatment</p>
                  </div>
                </div>
              </div>
              <Button variant="medical" className="w-full" onClick={scrollToBooking}>
                Get Referral
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Additional Services */}
        <div className="text-center bg-gradient-card p-6 md:p-8 lg:p-12 rounded-2xl shadow-elegant">
          <div className="max-w-2xl mx-auto">
            <p className="text-lg md:text-xl text-muted-foreground mb-6 md:mb-8">
              Don't see what you need? We offer many more specialized tests and services.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="medical" size="lg" onClick={scrollToBooking}>
                View All Services
              </Button>
              <Button variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                Contact Specialist
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;