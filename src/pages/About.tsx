import Header from "@/components/Header";
import HowItWorksSection from "@/components/HowItWorksSection";
import { ArrowLeft, Award, Users, Clock, Shield } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const features = [
    {
      icon: Award,
      title: "Certified Professionals",
      description: "All our nurses and technicians are certified and experienced in medical sample collection"
    },
    {
      icon: Users,
      title: "Expert Team",
      description: "Dedicated healthcare professionals committed to providing excellent service"
    },
    {
      icon: Clock,
      title: "Quick Results",
      description: "Fast and accurate test results delivered securely to your account"
    },
    {
      icon: Shield,
      title: "Secure & Confidential",
      description: "Your health data is protected with the highest security standards"
    }
  ];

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
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About Call2Lab</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Revolutionizing healthcare by bringing professional medical testing to your doorstep
          </p>
        </div>
      </div>

      {/* About Content */}
      <div className="py-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                At Call2Lab, we believe healthcare should be convenient, reliable, and accessible. 
                Our mission is to eliminate the barriers of traditional lab visits by bringing 
                certified medical testing services directly to your home or office. We combine 
                professional expertise with modern convenience to deliver accurate results when you need them.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid md:grid-cols-2 gap-6 mb-16">
              {features.map((feature, index) => (
                <Card key={index} className="border-medical/20 hover:shadow-elegant transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-gradient-primary p-3 rounded-lg flex-shrink-0">
                        <feature.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                        <p className="text-muted-foreground">{feature.description}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Global Partnerships */}
            <div className="text-center bg-muted/30 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4">Global Healthcare Partnerships</h3>
              <p className="text-muted-foreground mb-6">
                We partner with leading hospitals and medical facilities in the UK, Turkey, and Germany 
                to provide comprehensive referral services for specialized treatments and procedures.
              </p>
              <Button asChild>
                <Link to="/contact">Learn More About Our Partners</Link>
              </Button>
            </div>
          </div>
        </div>
      </div>

      <HowItWorksSection />
    </div>
  );
};

export default About;