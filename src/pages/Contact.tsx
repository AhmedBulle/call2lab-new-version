import Header from "@/components/Header";
import ContactSection from "@/components/ContactSection";
import { ArrowLeft, MapPin, Clock, Globe } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";

const Contact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Page Header */}
      <div className="pt-20 pb-8 bg-gradient-primary">
        <div className="container mx-auto px-6">
          <Link to="/" className="inline-flex items-center text-white/80 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Contact Us</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Get in touch with our team for appointments, inquiries, or support
          </p>
        </div>
      </div>

      {/* Contact Info Cards */}
      <div className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <Card className="text-center border-medical/20 hover:shadow-elegant transition-shadow">
              <CardContent className="p-6">
                <div className="bg-gradient-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Service Areas</h3>
                <p className="text-muted-foreground">
                  We serve all major areas across the region. Home and office visits available.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-medical/20 hover:shadow-elegant transition-shadow">
              <CardContent className="p-6">
                <div className="bg-gradient-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Operating Hours</h3>
                <p className="text-muted-foreground">
                  Monday - Friday: 7:00 AM - 8:00 PM<br />
                  Saturday: 8:00 AM - 6:00 PM<br />
                  Sunday: Emergency only
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-medical/20 hover:shadow-elegant transition-shadow">
              <CardContent className="p-6">
                <div className="bg-gradient-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Global Referrals</h3>
                <p className="text-muted-foreground">
                  Partner hospitals in UK, Turkey, and Germany for specialized treatments.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <ContactSection />

      {/* Emergency Contact */}
      <div className="py-16 bg-medical/5">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4 text-medical">Emergency Contact</h2>
          <p className="text-lg text-muted-foreground mb-6">
            For urgent medical concerns or emergency sample collections
          </p>
          <a 
            href="tel:01121487337" 
            className="inline-flex items-center text-2xl font-bold text-medical hover:text-medical-dark transition-colors"
          >
            📞 011 2148 737
          </a>
          <p className="text-sm text-muted-foreground mt-2">Available 24/7 for emergencies</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;