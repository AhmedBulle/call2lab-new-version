import Header from "@/components/Header";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const ResearchInnovation = () => {
  const researchAreas = [
    {
      image: "https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Artificial Intelligence in Diagnostics",
      description: "Developing AI-powered analysis systems that enhance accuracy and speed of medical test interpretation",
      progress: "85%",
      timeline: "2024 - 2025",
      impact: "40% faster results, 99.8% accuracy rate"
    },
    {
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Point-of-Care Testing Technology",
      description: "Revolutionary portable testing devices that provide instant results at the patient's location",
      progress: "70%",
      timeline: "2024 - 2026",
      impact: "Real-time results, reduced transport costs"
    },
    {
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Telemedicine Integration",
      description: "Advanced telemedicine platforms connecting patients with healthcare professionals across East Africa",
      progress: "90%",
      timeline: "2023 - 2024",
      impact: "500+ remote consultations monthly"
    },
    {
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Genomic Research",
      description: "Pioneering genetic analysis research focused on East African population health patterns",
      progress: "60%",
      timeline: "2024 - 2027",
      impact: "Personalized medicine for regional populations"
    }
  ];

  const innovations = [
    {
      image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "Mobile Laboratory Units",
      description: "State-of-the-art mobile labs bringing comprehensive testing to remote areas",
      year: "2024",
      status: "Active"
    },
    {
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "Digital Health Records Platform",
      description: "Secure, interoperable health data management system for seamless care coordination",
      year: "2023",
      status: "Deployed"
    },
    {
      image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "AI-Powered Sample Analysis",
      description: "Machine learning algorithms for automated sample analysis and pattern recognition",
      year: "2024",
      status: "Beta Testing"
    }
  ];

  const partnerships = [
    {
      logo: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      name: "University of Nairobi",
      type: "Academic Partnership",
      description: "Joint research programs in tropical medicine and public health",
      established: "2023"
    },
    {
      logo: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      name: "Imperial College London",
      type: "Research Collaboration",
      description: "Advanced medical technology development and knowledge exchange",
      established: "2024"
    },
    {
      logo: "https://images.unsplash.com/photo-1576086213369-97a306d36557?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      name: "WHO Africa Regional Office",
      type: "Strategic Partnership",
      description: "Healthcare infrastructure development and capacity building initiatives",
      established: "2024"
    },
    {
      logo: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      name: "Charité Medical University",
      type: "Technology Transfer",
      description: "Advanced diagnostic technology implementation and training programs",
      established: "2023"
    }
  ];

  const publications = [
    {
      title: "AI-Enhanced Diagnostic Accuracy in Resource-Limited Settings",
      journal: "Journal of Medical Innovation",
      date: "November 2024",
      authors: "Dr. Ahmed Hassan, Dr. Amina Abdullahi, et al."
    },
    {
      title: "Mobile Health Solutions for East African Healthcare Systems",
      journal: "Global Health Technology Review",
      date: "October 2024",
      authors: "Mohamed Ali Sheikh, Dr. James Ochieng, et al."
    },
    {
      title: "Point-of-Care Testing Implementation in Rural Communities",
      journal: "African Medical Research Quarterly",
      date: "September 2024",
      authors: "Dr. Sarah Wanjiku, Fatima Omar, et al."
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
            alt="Research and innovation"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 via-teal-800/85 to-cyan-900/90"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
              Research & Innovation
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Pioneering the future of healthcare through cutting-edge research and innovative medical technologies
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            
            {/* Innovation Overview */}
            <div className="mb-20 lg:mb-32">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <div className="space-y-8">
                  <div className="relative">
                    <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-2xl transform rotate-1"></div>
                    <div className="relative bg-white p-8 lg:p-10 rounded-xl shadow-lg border border-emerald-100">
                      <h2 className="text-2xl lg:text-3xl font-bold text-emerald-800 mb-6">
                        Advancing Healthcare Through Innovation
                      </h2>
                      <p className="text-lg text-gray-600 leading-relaxed mb-6">
                        At Call2Lab, innovation is at the heart of everything we do. Our dedicated research and development team works tirelessly to develop breakthrough technologies that enhance healthcare delivery across East Africa.
                      </p>
                      <p className="text-lg text-gray-600 leading-relaxed">
                        From AI-powered diagnostic tools to mobile health solutions, we're committed to making advanced healthcare technology accessible to all communities in our region.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                    alt="Research facility"
                    className="w-full h-80 lg:h-96 object-cover rounded-2xl shadow-2xl"
                  />
                  
                  <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
                    <div className="text-center">
                      <div className="text-3xl lg:text-4xl font-bold text-emerald-600 mb-2">$2.5M</div>
                      <div className="text-sm text-gray-600 font-medium">Annual R&D Investment</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Research Areas */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Active Research Areas
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto mb-8"></div>
                <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Our multidisciplinary research initiatives focused on transforming healthcare delivery
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
                {researchAreas.map((area, index) => (
                  <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
                    <div className="relative">
                      <img
                        src={area.image}
                        alt={area.title}
                        className="w-full h-64 lg:h-72 object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4 text-white">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm bg-emerald-600 px-2 py-1 rounded">{area.timeline}</span>
                          <span className="text-sm">{area.progress} Complete</span>
                        </div>
                        <div className="w-full bg-white/20 rounded-full h-2">
                          <div 
                            className="bg-emerald-400 h-2 rounded-full transition-all duration-300"
                            style={{ width: area.progress }}
                          ></div>
                        </div>
                      </div>
                    </div>
                    
                    <CardContent className="p-6 lg:p-8">
                      <h3 className="text-xl lg:text-2xl font-bold mb-4 text-gray-900 group-hover:text-emerald-600 transition-colors">
                        {area.title}
                      </h3>
                      <p className="text-gray-600 mb-4 leading-relaxed">
                        {area.description}
                      </p>
                      <div className="bg-emerald-50 p-4 rounded-lg">
                        <div className="text-sm font-medium text-emerald-800 mb-1">Expected Impact:</div>
                        <div className="text-sm text-emerald-700">{area.impact}</div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Innovation Showcase */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
                  Innovation Showcase
                </h2>
                <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Breakthrough technologies transforming healthcare delivery
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-8">
                {innovations.map((innovation, index) => (
                  <Card key={index} className="group hover:shadow-xl transition-all duration-300 border border-emerald-100">
                    <div className="relative">
                      <img
                        src={innovation.image}
                        alt={innovation.title}
                        className="w-full h-48 lg:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-4 right-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          innovation.status === 'Active' ? 'bg-green-100 text-green-700' :
                          innovation.status === 'Deployed' ? 'bg-blue-100 text-blue-700' :
                          'bg-orange-100 text-orange-700'
                        }`}>
                          {innovation.status}
                        </span>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="text-lg font-bold text-gray-900">{innovation.title}</h3>
                        <span className="text-sm text-emerald-600 font-medium">{innovation.year}</span>
                      </div>
                      <p className="text-gray-600 text-sm leading-relaxed">{innovation.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Research Partnerships */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
                  Research Partnerships
                </h2>
                <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Collaborating with world-class institutions to advance medical research
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {partnerships.map((partner, index) => (
                  <Card key={index} className="hover:shadow-xl transition-shadow border border-gray-100">
                    <CardContent className="p-6 lg:p-8">
                      <div className="flex items-start space-x-4">
                        <img
                          src={partner.logo}
                          alt={partner.name}
                          className="w-16 h-16 object-cover rounded-lg flex-shrink-0"
                        />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="text-lg font-bold text-gray-900">{partner.name}</h3>
                            <span className="text-sm text-emerald-600">Est. {partner.established}</span>
                          </div>
                          <div className="text-emerald-600 text-sm font-medium mb-3">{partner.type}</div>
                          <p className="text-gray-600 text-sm leading-relaxed">{partner.description}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Research Publications */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
                  Recent Publications
                </h2>
                <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Contributing to global medical knowledge through peer-reviewed research
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                {publications.map((publication, index) => (
                  <div key={index} className={`p-6 lg:p-8 hover:bg-gray-50 transition-colors ${index !== publications.length - 1 ? 'border-b border-gray-200' : ''}`}>
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg lg:text-xl font-semibold mb-2 text-gray-900 hover:text-emerald-600 transition-colors">
                          {publication.title}
                        </h3>
                        <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 text-sm text-gray-600 mb-2">
                          <span className="font-medium">{publication.journal}</span>
                          <span className="hidden sm:inline">•</span>
                          <span>{publication.date}</span>
                        </div>
                        <p className="text-gray-500 text-sm">{publication.authors}</p>
                      </div>
                      <div className="mt-4 lg:mt-0 lg:ml-8">
                        <Button variant="outline" size="sm" className="border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white">
                          View Abstract
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Research Statistics */}
            <div className="mb-20 lg:mb-32">
              <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 lg:p-12 border border-emerald-100">
                <div className="text-center mb-12">
                  <h2 className="text-2xl lg:text-3xl font-bold mb-4 text-emerald-800">
                    Research Impact
                  </h2>
                  <p className="text-gray-600 max-w-2xl mx-auto">
                    Measuring our contribution to advancing healthcare knowledge and technology
                  </p>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                  <div className="text-center">
                    <div className="text-3xl lg:text-4xl font-bold text-emerald-600 mb-2">25+</div>
                    <div className="text-gray-600 text-sm lg:text-base">Research Projects</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl lg:text-4xl font-bold text-emerald-600 mb-2">12</div>
                    <div className="text-gray-600 text-sm lg:text-base">Published Papers</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl lg:text-4xl font-bold text-emerald-600 mb-2">8</div>
                    <div className="text-gray-600 text-sm lg:text-base">Partner Institutions</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl lg:text-4xl font-bold text-emerald-600 mb-2">50+</div>
                    <div className="text-gray-600 text-sm lg:text-base">Research Scientists</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Call to Action */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Join our research"
                className="w-full h-80 lg:h-96 object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-teal-900/90 rounded-2xl"></div>
              
              <div className="absolute inset-0 flex items-center justify-center p-6 lg:p-12">
                <div className="text-center text-white max-w-4xl">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">
                    Collaborate with Our Research Team
                  </h3>
                  <p className="text-lg lg:text-xl text-white/90 mb-8 leading-relaxed">
                    Join us in advancing healthcare innovation. Whether you're a researcher, institution, or technology partner, we welcome collaborations that can improve healthcare outcomes across East Africa.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 justify-center items-center">
                    <Button asChild size="lg" className="bg-white text-emerald-700 hover:bg-gray-100 font-semibold">
                      <Link to="/contact">Partner with Us</Link>
                    </Button>
                    <Button variant="outline" asChild size="lg" className="border-white text-white hover:bg-white hover:text-emerald-700 font-semibold">
                      <Link to="/careers">Join Our Team</Link>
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

export default ResearchInnovation;