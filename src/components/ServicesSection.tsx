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
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Our Comprehensive Services
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From routine lab tests to advanced imaging, we bring professional medical services directly to you
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 mb-16">
          {/* Lab Test Services */}
          <Card className="shadow-card border-none bg-gradient-card">
            <CardHeader className="text-center">
              <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                <img 
                  src={labTestsImage} 
                  alt="Laboratory Testing Services"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardTitle className="text-2xl text-primary">Lab Test Services</CardTitle>
              <CardDescription>Comprehensive laboratory testing at your location</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {labTests.map((test, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                    <test.icon className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-sm">{test.name}</h4>
                      <p className="text-xs text-muted-foreground">{test.description}</p>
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
          <Card className="shadow-card border-none bg-gradient-card">
            <CardHeader className="text-center">
              <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                <img 
                  src={imagingServicesImage} 
                  alt="Medical Imaging Services"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardTitle className="text-2xl text-primary">Imaging Services</CardTitle>
              <CardDescription>Advanced medical imaging and diagnostic procedures</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {imagingServices.map((service, index) => (
                  <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-secondary/50 transition-colors">
                    <service.icon className="h-5 w-5 text-primary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-sm">{service.name}</h4>
                      <p className="text-xs text-muted-foreground">{service.description}</p>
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
          <Card className="shadow-card border-none bg-gradient-card">
            <CardHeader className="text-center">
              <div className="w-full h-48 mb-4 rounded-lg overflow-hidden">
                <img 
                  src={referralServicesImage} 
                  alt="Global Referral Services"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardTitle className="text-2xl text-primary">Referral Services</CardTitle>
              <CardDescription>Global hospital partnerships for specialized care</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 mb-6">
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-secondary/30">
                  <Globe className="h-5 w-5 text-primary" />
                  <div>
                    <h4 className="font-semibold">United Kingdom</h4>
                    <p className="text-sm text-muted-foreground">Top-tier NHS and private hospitals</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-secondary/30">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <h4 className="font-semibold">Turkey</h4>
                    <p className="text-sm text-muted-foreground">Advanced medical tourism facilities</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 rounded-lg bg-secondary/30">
                  <Stethoscope className="h-5 w-5 text-primary" />
                  <div>
                    <h4 className="font-semibold">Germany</h4>
                    <p className="text-sm text-muted-foreground">World-class specialized treatment</p>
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
        <div className="text-center">
          <p className="text-muted-foreground mb-4">
            Don't see what you need? We offer many more specialized tests and services.
          </p>
          <Button variant="outline" onClick={scrollToBooking}>
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;