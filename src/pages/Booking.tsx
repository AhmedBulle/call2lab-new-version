import Header from "@/components/Header";
import BookingSection from "@/components/BookingSection";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const Booking = () => {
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
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Book Your Test</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Schedule your convenient home or office lab test appointment
          </p>
        </div>
      </div>

      <BookingSection />
      
      {/* Additional Info */}
      <div className="py-16 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">What to Expect</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div>
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Book Online</h3>
                <p className="text-muted-foreground">Fill out the form and select your preferred time</p>
              </div>
              <div>
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Confirmation Call</h3>
                <p className="text-muted-foreground">We'll call to confirm your appointment details</p>
              </div>
              <div>
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-2">Sample Collection</h3>
                <p className="text-muted-foreground">Our certified nurse arrives at your location</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Booking;