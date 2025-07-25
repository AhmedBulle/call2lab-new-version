import { useState } from "react";
import { Calendar, Clock, MapPin, Phone, User, FileText, Plus, X } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

const BookingSection = () => {
  const { toast } = useToast();
  const [selectedTests, setSelectedTests] = useState<string[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    preferredDate: "",
    preferredTime: "",
    notes: ""
  });

  const availableTests = [
    "Blood Test", "Liver Test", "Cardiac Test", "Thyroid Test", "Tumor Marker",
    "Fertility Test", "Bone Profile", "Vitamin Test", "CT Scan", "MRI Scan",
    "Ultrasound Scan", "ECG & Echo", "Gastroscopy", "Colonoscopy"
  ];

  const timeSlots = [
    "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM"
  ];

  const addTest = (test: string) => {
    if (!selectedTests.includes(test)) {
      setSelectedTests([...selectedTests, test]);
    }
  };

  const removeTest = (test: string) => {
    setSelectedTests(selectedTests.filter(t => t !== test));
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.phone || !formData.address || selectedTests.length === 0) {
      toast({
        title: "Please fill in all required fields",
        description: "Name, phone, address, and at least one test are required.",
        variant: "destructive"
      });
      return;
    }

    try {
      const { data, error } = await supabase
        .from('appointments')
        .insert([
          {
            name: formData.name,
            phone: formData.phone,
            email: formData.email || null,
            address: formData.address,
            selected_tests: selectedTests,
            preferred_date: formData.preferredDate || null,
            preferred_time: formData.preferredTime || null,
            notes: formData.notes || null,
            status: 'pending',
            created_at: new Date().toISOString()
          }
        ]);

      if (error) {
        throw error;
      }

      toast({
        title: "Booking Request Submitted!",
        description: "We'll contact you within 30 minutes to confirm your appointment.",
      });

      // Reset form
      setFormData({
        name: "",
        phone: "",
        email: "",
        address: "",
        preferredDate: "",
        preferredTime: "",
        notes: ""
      });
      setSelectedTests([]);
    } catch (error) {
      console.error('Error submitting booking:', error);
      toast({
        title: "Booking Failed",
        description: "There was an error submitting your booking. Please try again.",
        variant: "destructive"
      });
    }
  };

  return (
    <section id="booking" className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Book Your Appointment
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Schedule your home lab test collection in just a few minutes
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card className="shadow-card border-none bg-white">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl text-primary">Appointment Booking</CardTitle>
              <CardDescription>Fill in your details and we'll arrange everything for you</CardDescription>
            </CardHeader>
            <CardContent className="p-8">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Personal Information */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>Full Name *</span>
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="flex items-center space-x-2">
                      <Phone className="h-4 w-4" />
                      <span>Phone Number *</span>
                    </Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleInputChange('phone', e.target.value)}
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      placeholder="Enter your email (optional)"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="address" className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>Collection Address *</span>
                    </Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleInputChange('address', e.target.value)}
                      placeholder="Home or office address"
                      required
                    />
                  </div>
                </div>

                {/* Test Selection */}
                <div className="space-y-4">
                  <Label className="flex items-center space-x-2">
                    <FileText className="h-4 w-4" />
                    <span>Select Tests *</span>
                  </Label>
                  
                  <Select onValueChange={addTest}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose tests you need" />
                    </SelectTrigger>
                    <SelectContent>
                      {availableTests
                        .filter(test => !selectedTests.includes(test))
                        .map(test => (
                        <SelectItem key={test} value={test}>{test}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  {/* Selected Tests */}
                  {selectedTests.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-medium">Selected Tests:</p>
                      <div className="flex flex-wrap gap-2">
                        {selectedTests.map(test => (
                          <div key={test} className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm flex items-center space-x-2">
                            <span>{test}</span>
                            <button
                              type="button"
                              onClick={() => removeTest(test)}
                              className="hover:bg-primary/20 rounded-full p-1"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Schedule */}
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="date" className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>Preferred Date</span>
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => handleInputChange('preferredDate', e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="time" className="flex items-center space-x-2">
                      <Clock className="h-4 w-4" />
                      <span>Preferred Time</span>
                    </Label>
                    <Select onValueChange={(value) => handleInputChange('preferredTime', value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select time slot" />
                      </SelectTrigger>
                      <SelectContent>
                        {timeSlots.map(time => (
                          <SelectItem key={time} value={time}>{time}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Additional Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    value={formData.notes}
                    onChange={(e) => handleInputChange('notes', e.target.value)}
                    placeholder="Any special instructions or medical conditions we should know about"
                    className="min-h-[100px]"
                  />
                </div>

                {/* Submit Button */}
                <div className="flex flex-col items-center space-y-4">
                  <Button type="submit" variant="medical" size="lg" className="w-full md:w-auto">
                    Book Appointment
                  </Button>
                  <p className="text-sm text-muted-foreground text-center">
                    * Required fields. We'll call you within 30 minutes to confirm your appointment.
                  </p>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Quick Call Option */}
          <div className="text-center mt-8">
            <p className="text-muted-foreground mb-4">
              Prefer to book by phone? Call us directly:
            </p>
            <a href="tel:01121487337">
              <Button variant="outline" size="lg">
                <Phone className="h-5 w-5 mr-2" />
                011 2148 737
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BookingSection;