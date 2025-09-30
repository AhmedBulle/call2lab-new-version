import { ArrowLeft, FileText, Download, Eye, Lock, Shield, Clock, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

const Results = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const mockResults = [
    {
      id: "LAB001",
      testType: "Complete Blood Count",
      date: "2024-01-15",
      status: "Ready",
      doctor: "Dr. Smith",
      priority: "Normal"
    },
    {
      id: "LAB002", 
      testType: "Liver Function Test",
      date: "2024-01-10",
      status: "Ready",
      doctor: "Dr. Johnson",
      priority: "Normal"
    },
    {
      id: "LAB003",
      testType: "Thyroid Profile",
      date: "2024-01-08", 
      status: "Processing",
      doctor: "Dr. Wilson",
      priority: "High"
    }
  ];

  const features = [
    {
      icon: Shield,
      title: "Secure Access",
      description: "Bank-level encryption protects your sensitive health data"
    },
    {
      icon: Clock,
      title: "Real-time Updates",
      description: "Get notified immediately when your results are ready"
    },
    {
      icon: CheckCircle,
      title: "Verified Results",
      description: "All reports are verified by certified medical professionals"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header would go here */}
      
      {/* Enhanced Page Header */}
      <div className="pt-20 pb-16 bg-gradient-to-br from-emerald-600 via-teal-700 to-cyan-800 relative overflow-hidden">
        {/* Background Animation Elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-20 left-10 w-40 h-40 bg-white rounded-full blur-2xl animate-pulse"></div>
          <div className="absolute bottom-10 right-20 w-60 h-60 bg-white rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-40 right-10 w-24 h-24 bg-white rounded-full blur-xl animate-pulse delay-500"></div>
        </div>

        {/* Medical Icons Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='white'%3E%3Cpath d='M20 20h10v10h-10V20zm0-10h10v10h-10V10z'/%3E%3C/g%3E%3C/svg%3E")`,
              backgroundSize: '80px 80px',
            }}
          ></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="transform transition-all duration-1000 ease-out animate-in fade-in slide-in-from-bottom-8">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight">
              Test Results
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-3xl leading-relaxed">
              Access your secure lab test results and medical reports with complete confidence
            </p>
          </div>
        </div>
      </div>

      <div className="py-16">
        <div className="container mx-auto px-6">
          {!isLoggedIn ? (
            <>
              {/* Security Features Section */}
              <div className="max-w-4xl mx-auto mb-16">
                <div className="text-center mb-12">
                  <h2 className="text-3xl font-bold mb-6">Your Privacy is Our Priority</h2>
                  <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
                    We use industry-leading security measures to protect your sensitive health information
                    and ensure only you can access your test results.
                  </p>
                </div>

                {/* Features Grid */}
                <div className="grid md:grid-cols-3 gap-6 mb-16">
                  {features.map((feature, index) => (
                    <Card key={index} className="border-medical/20 hover:shadow-elegant transition-shadow text-center">
                      <CardContent className="p-6">
                        <div className="bg-gradient-to-br from-emerald-600 to-teal-700 p-4 rounded-2xl w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                          <feature.icon className="h-8 w-8 text-white" />
                        </div>
                        <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                        <p className="text-muted-foreground">{feature.description}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>

              {/* Login Form */}
              <div className="max-w-md mx-auto">
                <Card className="border-medical/20 shadow-elegant">
                  <CardHeader className="text-center pb-8">
                    <div className="bg-gradient-to-br from-emerald-600 to-teal-700 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                      <Lock className="h-10 w-10 text-white" />
                    </div>
                    <CardTitle className="text-2xl mb-2">Secure Login</CardTitle>
                    <p className="text-muted-foreground">Enter your credentials to view test results</p>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <Label htmlFor="patientId" className="text-sm font-medium">Patient ID</Label>
                        <Input 
                          id="patientId" 
                          placeholder="Enter your patient ID"
                          className="h-12"
                          required 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="dob" className="text-sm font-medium">Date of Birth</Label>
                        <Input 
                          id="dob" 
                          type="date"
                          className="h-12"
                          required 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone" className="text-sm font-medium">Phone Number</Label>
                        <Input 
                          id="phone" 
                          placeholder="Enter your phone number"
                          className="h-12"
                          required 
                        />
                      </div>
                      <Button onClick={handleLogin} className="w-full h-12 text-lg font-semibold bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800">
                        Access Results
                      </Button>
                    </div>
                    <div className="flex items-center justify-center mt-6 p-4 bg-muted/30 rounded-lg">
                      <Shield className="h-4 w-4 text-emerald-600 mr-2" />
                      <p className="text-xs text-muted-foreground text-center">
                        Your data is protected with the highest security standards
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </>
          ) : (
            /* Results Dashboard */
            <div className="max-w-6xl mx-auto">
              {/* Welcome Section */}
              <div className="text-center mb-16">
                <div className="bg-gradient-to-br from-emerald-600 via-teal-700 to-cyan-800 rounded-3xl p-8 text-white mb-8 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-4 right-4 w-32 h-32 bg-white rounded-full blur-2xl"></div>
                    <div className="absolute bottom-4 left-4 w-24 h-24 bg-white rounded-full blur-xl"></div>
                  </div>
                  <div className="relative z-10">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Welcome back, John Doe</h2>
                    <p className="text-xl text-white/90">Patient ID: PAT123456</p>
                    <p className="text-white/80 mt-2">Last login: January 15, 2024</p>
                  </div>
                </div>
              </div>

              {/* Results Grid */}
              <div className="grid gap-8 mb-16">
                {mockResults.map((result, index) => (
                  <Card key={result.id} className="border-medical/20 hover:shadow-elegant transition-all duration-300 hover:scale-[1.02]">
                    <CardContent className="p-8">
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                        <div className="flex items-start space-x-6">
                          <div className="bg-gradient-to-br from-emerald-600 to-teal-700 p-4 rounded-xl flex-shrink-0 shadow-lg">
                            <FileText className="h-8 w-8 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-2xl font-semibold mb-2">{result.testType}</h3>
                            <div className="space-y-1 text-muted-foreground">
                              <p className="flex items-center">
                                <span className="font-medium mr-2">Test ID:</span> {result.id}
                              </p>
                              <p className="flex items-center">
                                <span className="font-medium mr-2">Date:</span> {result.date}
                              </p>
                              <p className="flex items-center">
                                <span className="font-medium mr-2">Doctor:</span> {result.doctor}
                              </p>
                            </div>
                            <div className="flex items-center gap-3 mt-4">
                              <span className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${
                                result.status === 'Ready' 
                                  ? 'bg-green-100 text-green-800 border border-green-200' 
                                  : 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                              }`}>
                                {result.status}
                              </span>
                              <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                                result.priority === 'High'
                                  ? 'bg-red-100 text-red-700'
                                  : 'bg-blue-100 text-blue-700'
                              }`}>
                                {result.priority} Priority
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        {result.status === 'Ready' && (
                          <div className="flex flex-col sm:flex-row gap-3 lg:flex-col xl:flex-row">
                            <Button variant="outline" size="lg" className="h-12 px-6">
                              <Eye className="h-5 w-5 mr-2" />
                              View Report
                            </Button>
                            <Button size="lg" className="h-12 px-6 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800">
                              <Download className="h-5 w-5 mr-2" />
                              Download PDF
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Support Section */}
              <div className="text-center bg-muted/30 rounded-2xl p-8">
                <h3 className="text-2xl font-bold mb-4">Need Assistance?</h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Our medical support team is available 24/7 to help you understand your results 
                  and answer any questions you may have about your health reports.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="outline" size="lg" className="cursor-pointer">
                    Contact Support
                  </Button>
                  <Button size="lg" className="bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 cursor-pointer">
                    Schedule Consultation
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Results;