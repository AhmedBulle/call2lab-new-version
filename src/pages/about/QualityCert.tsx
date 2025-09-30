import Header from "@/components/Header";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const QualityCertifications = () => {
  const certifications = [
    {
      image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "ISO 15189:2022",
      subtitle: "Medical Laboratories - Requirements for Quality and Competence",
      issuer: "International Organization for Standardization",
      issueDate: "March 2024",
      expiryDate: "March 2027",
      status: "Active",
      description: "International standard that specifies requirements for quality and competence in medical laboratories",
      certNumber: "ISO-15189-2024-KE-0156",
      scope: "Clinical Chemistry, Hematology, Microbiology, and Molecular Diagnostics"
    },
    {
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "CAP Laboratory Accreditation",
      subtitle: "College of American Pathologists Accreditation",
      issuer: "College of American Pathologists",
      issueDate: "January 2024",
      expiryDate: "January 2026",
      status: "Active",
      description: "Gold standard for laboratory accreditation ensuring highest quality patient care",
      certNumber: "CAP-8845632",
      scope: "Anatomic Pathology, Clinical Pathology, and Point-of-Care Testing"
    },
    {
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "ISO 9001:2015",
      subtitle: "Quality Management Systems",
      issuer: "Kenya Bureau of Standards (KEBS)",
      issueDate: "February 2024",
      expiryDate: "February 2027",
      status: "Active",
      description: "International standard for quality management systems ensuring consistent service delivery",
      certNumber: "KEBS-QMS-2024-156",
      scope: "Healthcare Services and Laboratory Testing Operations"
    },
    {
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "WHO Prequalification",
      subtitle: "World Health Organization Laboratory Assessment",
      issuer: "World Health Organization",
      issueDate: "June 2023",
      expiryDate: "June 2026",
      status: "Active",
      description: "WHO prequalification for diagnostic testing capabilities in resource-limited settings",
      certNumber: "WHO-PQ-LAB-2023-EA-047",
      scope: "HIV, TB, Malaria, and COVID-19 Diagnostics"
    },
    {
      image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "CLIA Certification",
      subtitle: "Clinical Laboratory Improvement Amendments",
      issuer: "Centers for Medicare & Medicaid Services",
      issueDate: "September 2023",
      expiryDate: "September 2025",
      status: "Active",
      description: "US federal regulatory standards for all clinical laboratory testing",
      certNumber: "CLIA-99D2108567",
      scope: "High Complexity Testing and Laboratory Operations"
    },
    {
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "NABL Accreditation",
      subtitle: "National Accreditation Board for Testing Laboratories",
      issuer: "National Accreditation Board (India)",
      issueDate: "November 2023",
      expiryDate: "November 2026",
      status: "Active",
      description: "Accreditation for testing and calibration laboratories based on ISO/IEC 17025",
      certNumber: "NABL-TC-8964",
      scope: "Chemical and Biological Testing"
    }
  ];

  const qualityStandards = [
    {
      icon: "🎯",
      title: "Six Sigma Methodology",
      description: "Data-driven approach to eliminate defects and improve processes",
      implementation: "Implemented across all laboratory processes",
      result: "99.99% accuracy rate in test results"
    },
    {
      icon: "🔬",
      title: "Good Laboratory Practice (GLP)",
      description: "Quality system focused on organizational processes and management",
      implementation: "All research and testing activities",
      result: "Consistent, reliable, and reproducible results"
    },
    {
      icon: "📊",
      title: "Statistical Quality Control",
      description: "Continuous monitoring of analytical performance using statistical methods",
      implementation: "Real-time monitoring of all analytical processes",
      result: "Early detection and correction of analytical errors"
    },
    {
      icon: "🛡️",
      title: "Risk Management Framework",
      description: "Systematic approach to identifying and mitigating laboratory risks",
      implementation: "Enterprise-wide risk assessment and management",
      result: "Zero critical incidents in the past 18 months"
    }
  ];

  const auditHistory = [
    {
      date: "March 2024",
      auditor: "ISO 15189 Surveillance Audit",
      result: "Passed",
      findings: "0 Non-conformities",
      status: "success"
    },
    {
      date: "January 2024",
      auditor: "CAP Proficiency Testing",
      result: "Excellent",
      findings: "100% Acceptable Results",
      status: "success"
    },
    {
      date: "December 2023",
      auditor: "Internal Quality Audit",
      result: "Compliant",
      findings: "2 Minor Observations",
      status: "warning"
    },
    {
      date: "October 2023",
      auditor: "WHO External Assessment",
      result: "Satisfactory",
      findings: "All Requirements Met",
      status: "success"
    },
    {
      date: "August 2023",
      auditor: "Kenya Medical Laboratory Board Inspection",
      result: "Approved",
      findings: "Full License Renewal",
      status: "success"
    }
  ];

  const performanceMetrics = [
    {
      metric: "Test Accuracy Rate",
      value: "99.97%",
      target: "≥99.5%",
      trend: "↗️"
    },
    {
      metric: "Turnaround Time Compliance",
      value: "96.8%",
      target: "≥95%",
      trend: "↗️"
    },
    {
      metric: "Customer Satisfaction",
      value: "98.2%",
      target: "≥95%",
      trend: "↗️"
    },
    {
      metric: "Equipment Uptime",
      value: "99.1%",
      target: "≥98%",
      trend: "↗️"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <div className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Quality certifications"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/90 via-indigo-800/85 to-purple-900/90"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
              <span className="text-white/90 text-sm font-medium">Excellence in Quality Assurance</span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
              Quality Certifications
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Maintaining the highest standards through rigorous quality management and international certifications
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">

            {/* Quality Commitment Overview */}
            <div className="mb-20 lg:mb-32">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <div className="space-y-8">
                  <div className="relative">
                    <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-2xl transform -rotate-1"></div>
                    <div className="relative bg-white p-8 lg:p-10 rounded-xl shadow-lg border border-blue-100">
                      <h2 className="text-2xl lg:text-3xl font-bold text-blue-800 mb-6">
                        Uncompromising Quality Standards
                      </h2>
                      <p className="text-lg text-gray-600 leading-relaxed mb-6">
                        At Call2Lab, quality is not just a commitment—it's our foundation. Our comprehensive quality management system ensures that every test, every result, and every interaction meets the highest international standards.
                      </p>
                      <p className="text-lg text-gray-600 leading-relaxed">
                        We maintain multiple international certifications and undergo regular audits to ensure continuous improvement and compliance with global best practices.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                    alt="Quality control laboratory"
                    className="w-full h-80 lg:h-96 object-cover rounded-2xl shadow-2xl"
                  />
                  
                  <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
                    <div className="text-center">
                      <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2">99.97%</div>
                      <div className="text-sm text-gray-600 font-medium">Test Accuracy Rate</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Active Certifications */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Active Certifications
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8"></div>
                <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Our comprehensive portfolio of international certifications and accreditations
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8 lg:gap-10">
                {certifications.map((cert, index) => (
                  <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
                    <div className="relative">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="w-full h-48 lg:h-56 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                      <div className="absolute top-4 right-4">
                        <Badge className={`${cert.status === 'Active' ? 'bg-green-500' : 'bg-yellow-500'} text-white`}>
                          {cert.status}
                        </Badge>
                      </div>
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <h3 className="text-xl lg:text-2xl font-bold mb-2">{cert.title}</h3>
                        <p className="text-sm opacity-90">{cert.subtitle}</p>
                      </div>
                    </div>
                    
                    <CardContent className="p-6 lg:p-8">
                      <div className="space-y-4">
                        <div>
                          <p className="text-gray-600 leading-relaxed mb-4">
                            {cert.description}
                          </p>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                          <div>
                            <div className="font-semibold text-gray-900 mb-1">Issuing Authority:</div>
                            <div className="text-gray-600">{cert.issuer}</div>
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900 mb-1">Certificate Number:</div>
                            <div className="text-gray-600 font-mono text-xs">{cert.certNumber}</div>
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900 mb-1">Issue Date:</div>
                            <div className="text-gray-600">{cert.issueDate}</div>
                          </div>
                          <div>
                            <div className="font-semibold text-gray-900 mb-1">Expiry Date:</div>
                            <div className="text-gray-600">{cert.expiryDate}</div>
                          </div>
                        </div>
                        
                        <div className="bg-blue-50 p-4 rounded-lg">
                          <div className="text-sm font-semibold text-blue-800 mb-2">Scope of Certification:</div>
                          <div className="text-sm text-blue-700">{cert.scope}</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Quality Standards */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
                  Quality Management Standards
                </h2>
                <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Comprehensive quality frameworks ensuring excellence in every aspect of our operations
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {qualityStandards.map((standard, index) => (
                  <Card key={index} className="hover:shadow-xl transition-shadow border border-blue-100 group">
                    <CardContent className="p-6 lg:p-8">
                      <div className="flex items-start space-x-4">
                        <div className="text-4xl">{standard.icon}</div>
                        <div className="flex-1">
                          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                            {standard.title}
                          </h3>
                          <p className="text-gray-600 leading-relaxed mb-4">
                            {standard.description}
                          </p>
                          <div className="space-y-2">
                            <div className="text-sm">
                              <span className="font-semibold text-gray-900">Implementation:</span>
                              <span className="text-gray-600 ml-2">{standard.implementation}</span>
                            </div>
                            <div className="text-sm">
                              <span className="font-semibold text-green-700">Result:</span>
                              <span className="text-green-600 ml-2">{standard.result}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Performance Metrics */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
                  Quality Performance Metrics
                </h2>
                <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Real-time monitoring of key quality indicators
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 lg:p-12 border border-blue-100">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                  {performanceMetrics.map((metric, index) => (
                    <div key={index} className="text-center bg-white rounded-xl p-6 shadow-sm">
                      <div className="text-3xl lg:text-4xl font-bold text-blue-600 mb-2 flex items-center justify-center gap-2">
                        {metric.value}
                        <span className="text-lg">{metric.trend}</span>
                      </div>
                      <div className="text-gray-900 font-semibold mb-1">{metric.metric}</div>
                      <div className="text-sm text-gray-600">Target: {metric.target}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Recent Audit History */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
                  Recent Audit History
                </h2>
                <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Transparent record of our external assessments and compliance reviews
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50 border-b border-gray-200">
                      <tr>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Date</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Auditor</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Result</th>
                        <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Findings</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {auditHistory.map((audit, index) => (
                        <tr key={index} className="hover:bg-gray-50 transition-colors">
                          <td className="px-6 py-4 text-sm text-gray-900">{audit.date}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{audit.auditor}</td>
                          <td className="px-6 py-4">
                            <Badge className={`${
                              audit.status === 'success' ? 'bg-green-100 text-green-700' : 
                              'bg-yellow-100 text-yellow-700'
                            }`}>
                              {audit.result}
                            </Badge>
                          </td>
                          <td className="px-6 py-4 text-sm text-gray-600">{audit.findings}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Our Quality Assurance Process */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
                  Our Quality Assurance Journey
                </h2>
                <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  A meticulous three-phase approach ensuring excellence from sample to result
                </p>
              </div>

              <div className="relative">
                <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
                  {/* Step 1 */}
                  <div className="relative group">
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300">
                      <div className="relative">
                        <img
                          src="https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                          alt="Pre-analytical phase"
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/80 to-transparent"></div>
                        <div className="absolute bottom-4 left-4">
                          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-600 text-xl font-bold shadow-lg">
                            1
                          </div>
                        </div>
                      </div>
                      <div className="p-8">
                        <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">Pre-Analytical Phase</h3>
                        <p className="text-gray-600 leading-relaxed">
                          Sample collection, handling, and processing protocols ensuring specimen integrity from collection to analysis through rigorous chain-of-custody procedures.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="relative group">
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300">
                      <div className="relative">
                        <img
                          src="https://images.unsplash.com/photo-1582719201952-c11bdbca3fa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                          alt="Analytical phase"
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-purple-900/80 to-transparent"></div>
                        <div className="absolute bottom-4 left-4">
                          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-purple-600 text-xl font-bold shadow-lg">
                            2
                          </div>
                        </div>
                      </div>
                      <div className="p-8">
                        <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">Analytical Phase</h3>
                        <p className="text-gray-600 leading-relaxed">
                          Rigorous testing procedures with real-time quality control monitoring, automated verification systems, and continuous calibration of all instruments.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Step 3 */}
                  <div className="relative group">
                    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden hover:shadow-2xl transition-all duration-300">
                      <div className="relative">
                        <img
                          src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                          alt="Post-analytical phase"
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/80 to-transparent"></div>
                        <div className="absolute bottom-4 left-4">
                          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-indigo-600 text-xl font-bold shadow-lg">
                            3
                          </div>
                        </div>
                      </div>
                      <div className="p-8">
                        <h3 className="text-xl lg:text-2xl font-bold text-gray-900 mb-4">Post-Analytical Phase</h3>
                        <p className="text-gray-600 leading-relaxed">
                          Result validation, clinical correlation, and secure reporting with multi-level review processes ensuring accuracy before delivery to healthcare providers.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Connecting elements for desktop */}
                <div className="hidden lg:flex absolute top-1/3 left-0 right-0 justify-between px-16 -translate-y-1/2 pointer-events-none">
                  <div className="w-8 h-8 bg-blue-500 rounded-full animate-pulse"></div>
                  <div className="w-8 h-8 bg-purple-500 rounded-full animate-pulse delay-200"></div>
                  <div className="w-8 h-8 bg-indigo-500 rounded-full animate-pulse delay-400"></div>
                </div>
                <div className="hidden lg:block absolute top-1/3 left-16 right-16 h-0.5 bg-gradient-to-r from-blue-300 via-purple-300 to-indigo-300 -translate-y-1/2 opacity-50"></div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Quality excellence"
                className="w-full h-80 lg:h-96 object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-purple-900/90 rounded-2xl"></div>
              
              <div className="absolute inset-0 flex items-center justify-center p-6 lg:p-12">
                <div className="text-center text-white max-w-4xl">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">
                    Trust in Our Quality Commitment
                  </h3>
                  <p className="text-lg lg:text-xl text-white/90 mb-8 leading-relaxed">
                    Our unwavering commitment to quality ensures that every test result you receive meets the highest international standards. Experience the difference that quality makes.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 justify-center items-center">
                    <Button asChild size="lg" className="bg-white text-blue-700 hover:bg-gray-100 font-semibold">
                      <Link to="/services">Our Services</Link>
                    </Button>
                    <Button variant="outline" asChild size="lg" className="border-white text-white hover:bg-white hover:text-blue-700 font-semibold">
                      <Link to="/contact">Contact Quality Team</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QualityCertifications;