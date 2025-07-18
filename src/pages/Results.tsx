import Header from "@/components/Header";
import { ArrowLeft, FileText, Download, Eye, Lock } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

const Results = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  const mockResults = [
    {
      id: "LAB001",
      testType: "Complete Blood Count",
      date: "2024-01-15",
      status: "Ready",
      doctor: "Dr. Smith"
    },
    {
      id: "LAB002", 
      testType: "Liver Function Test",
      date: "2024-01-10",
      status: "Ready",
      doctor: "Dr. Johnson"
    },
    {
      id: "LAB003",
      testType: "Thyroid Profile",
      date: "2024-01-08", 
      status: "Processing",
      doctor: "Dr. Wilson"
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
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Test Results</h1>
          <p className="text-xl text-white/90 max-w-2xl">
            Access your secure lab test results and reports
          </p>
        </div>
      </div>

      <div className="py-16">
        <div className="container mx-auto px-6">
          {!isLoggedIn ? (
            /* Login Form */
            <div className="max-w-md mx-auto">
              <Card className="border-medical/20">
                <CardHeader className="text-center">
                  <div className="bg-gradient-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Lock className="h-8 w-8 text-white" />
                  </div>
                  <CardTitle className="text-2xl">Secure Login</CardTitle>
                  <p className="text-muted-foreground">Enter your credentials to view test results</p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleLogin} className="space-y-4">
                    <div>
                      <Label htmlFor="patientId">Patient ID</Label>
                      <Input 
                        id="patientId" 
                        placeholder="Enter your patient ID"
                        required 
                      />
                    </div>
                    <div>
                      <Label htmlFor="dob">Date of Birth</Label>
                      <Input 
                        id="dob" 
                        type="date"
                        required 
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input 
                        id="phone" 
                        placeholder="Enter your phone number"
                        required 
                      />
                    </div>
                    <Button type="submit" className="w-full" size="lg">
                      Access Results
                    </Button>
                  </form>
                  <p className="text-xs text-muted-foreground text-center mt-4">
                    Your data is protected with the highest security standards
                  </p>
                </CardContent>
              </Card>
            </div>
          ) : (
            /* Results Dashboard */
            <div className="max-w-4xl mx-auto">
              <div className="mb-8">
                <h2 className="text-2xl font-bold mb-2">Welcome back, John Doe</h2>
                <p className="text-muted-foreground">Patient ID: PAT123456</p>
              </div>

              <div className="grid gap-6">
                {mockResults.map((result) => (
                  <Card key={result.id} className="border-medical/20 hover:shadow-elegant transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex items-start space-x-4">
                          <div className="bg-gradient-primary p-3 rounded-lg">
                            <FileText className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold mb-1">{result.testType}</h3>
                            <p className="text-muted-foreground mb-1">Test ID: {result.id}</p>
                            <p className="text-sm text-muted-foreground">
                              Date: {result.date} | Doctor: {result.doctor}
                            </p>
                            <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium mt-2 ${
                              result.status === 'Ready' 
                                ? 'bg-green-100 text-green-800' 
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {result.status}
                            </span>
                          </div>
                        </div>
                        
                        {result.status === 'Ready' && (
                          <div className="flex space-x-2">
                            <Button variant="outline" size="sm">
                              <Eye className="h-4 w-4 mr-2" />
                              View
                            </Button>
                            <Button size="sm">
                              <Download className="h-4 w-4 mr-2" />
                              Download
                            </Button>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-12 text-center">
                <h3 className="text-xl font-semibold mb-4">Need Help?</h3>
                <p className="text-muted-foreground mb-6">
                  Contact our support team if you have questions about your results
                </p>
                <Button variant="outline" asChild>
                  <Link to="/contact">Contact Support</Link>
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Results;