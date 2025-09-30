import { useState } from "react";
import { MapPin, Clock, Users, ChevronRight, Search, Filter, Briefcase, Heart, Award, TrendingUp, Star, Building, Globe } from "lucide-react";

const Careers = () => {
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");

  const jobOpenings = [
    {
      title: "Clinical Laboratory Scientist",
      department: "Laboratory",
      location: "Nairobi, Kenya",
      type: "Full-time",
      experience: "2-5 years",
      salary: "KES 80,000 - 120,000",
      description: "Join our team of dedicated laboratory professionals to provide accurate diagnostic testing services using state-of-the-art equipment.",
      requirements: ["Bachelor's degree in Medical Laboratory Science", "Valid laboratory technologist license", "Experience with automated analyzers", "Quality control knowledge"],
      featured: true
    },
    {
      title: "Phlebotomist",
      department: "Patient Care",
      location: "Mombasa, Kenya",
      type: "Full-time",
      experience: "1-3 years",
      salary: "KES 45,000 - 65,000",
      description: "Provide excellent patient care while collecting blood samples for diagnostic testing in our modern collection centers.",
      requirements: ["Certified Phlebotomy Technician", "Strong interpersonal skills", "Attention to detail", "Patient care experience"],
      featured: false
    },
    {
      title: "Quality Assurance Specialist",
      department: "Quality Control",
      location: "Nairobi, Kenya",
      type: "Full-time",
      experience: "3-6 years",
      salary: "KES 90,000 - 140,000",
      description: "Ensure laboratory operations meet the highest quality standards and regulatory requirements across all our facilities.",
      requirements: ["Bachelor's degree in Life Sciences", "Quality management experience", "Knowledge of ISO 15189 standards", "Audit experience preferred"],
      featured: true
    },
    {
      title: "Laboratory Information Systems Analyst",
      department: "IT",
      location: "Remote/Nairobi",
      type: "Full-time",
      experience: "2-4 years",
      salary: "KES 100,000 - 150,000",
      description: "Manage and optimize our laboratory information systems to enhance operational efficiency and data accuracy.",
      requirements: ["Bachelor's degree in IT or related field", "Experience with LIS systems", "Database management skills", "Healthcare IT experience"],
      featured: false
    },
    {
      title: "Customer Service Representative",
      department: "Customer Service",
      location: "Multiple Locations",
      type: "Full-time",
      experience: "Entry Level",
      salary: "KES 35,000 - 55,000",
      description: "Provide exceptional customer service to patients and healthcare providers through our omnichannel support system.",
      requirements: ["High school diploma", "Excellent communication skills", "Customer service experience preferred", "Multilingual abilities a plus"],
      featured: false
    },
    {
      title: "Molecular Diagnostics Technologist",
      department: "Laboratory",
      location: "Nairobi, Kenya",
      type: "Full-time",
      experience: "3-7 years",
      salary: "KES 110,000 - 180,000",
      description: "Work with cutting-edge molecular diagnostic equipment and techniques in our advanced genomics laboratory.",
      requirements: ["Master's degree in Molecular Biology or related", "PCR and sequencing experience", "Research experience preferred", "Publication record advantageous"],
      featured: true
    }
  ];

  const departments = ["All", "Laboratory", "Patient Care", "Quality Control", "IT", "Customer Service"];
  const locations = ["All", "Nairobi, Kenya", "Mombasa, Kenya", "Multiple Locations", "Remote/Nairobi"];

  const benefits = [
    {
      icon: Heart,
      title: "Health & Wellness",
      description: "Comprehensive medical, dental, and vision coverage for you and your family",
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=300&fit=crop&crop=center"
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Professional development opportunities and clear advancement pathways",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop&crop=center"
    },
    {
      icon: Award,
      title: "Recognition Programs",
      description: "Performance-based bonuses and employee recognition initiatives",
      image: "https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?w=400&h=300&fit=crop&crop=center"
    },
    {
      icon: Clock,
      title: "Work-Life Balance",
      description: "Flexible scheduling options and generous paid time off policies",
      image: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400&h=300&fit=crop&crop=center"
    }
  ];

  const companyStats = [
    { icon: Users, label: "Team Members", value: "500+" },
    { icon: MapPin, label: "Locations", value: "25+" },
    { icon: Globe, label: "Countries Served", value: "5" },
    { icon: Star, label: "Client Satisfaction", value: "98%" }
  ];

  const filteredJobs = jobOpenings.filter(job => {
    const departmentMatch = selectedDepartment === "All" || job.department === selectedDepartment;
    const locationMatch = selectedLocation === "All" || job.location === selectedLocation;
    return departmentMatch && locationMatch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section with Background Image */}
      <div className="relative bg-gradient-to-r from-blue-600 to-cyan-600 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=1920&h=1080&fit=crop&crop=center')"
          }}
        ></div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <span className="text-sm font-medium">🚀 Join Our Growing Team</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Shape the Future of 
              <span className="block bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                Healthcare Diagnostics
              </span>
            </h1>
            <p className="text-lg md:text-xl leading-relaxed mb-8 text-gray-100 max-w-3xl mx-auto">
              At Call2Lab, we're building the future of healthcare diagnostics. Join our team of passionate professionals 
              who are committed to improving lives through innovative laboratory services across East Africa.
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-12">
              {companyStats.map((stat, index) => {
                const IconComponent = stat.icon;
                return (
                  <div key={index} className="text-center bg-white/10 backdrop-blur-sm rounded-lg p-4">
                    <IconComponent className="h-6 w-6 mx-auto mb-2" />
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <div className="text-sm text-gray-200">{stat.label}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Why Work With Us - Modern Card Design */}
      <div className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Choose Call2Lab</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              We believe in creating an environment where our team members can thrive, grow, and make a meaningful impact.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div key={index} className="group">
                  <div className="relative overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
                    {/* Background Image */}
                    <div className="relative h-48 overflow-hidden">
                      <img 
                        src={benefit.image} 
                        alt={benefit.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                      
                      {/* Icon */}
                      <div className="absolute top-4 left-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                        <IconComponent className="h-6 w-6 text-white" />
                      </div>
                    </div>
                    
                    {/* Content */}
                    <div className="p-6">
                      <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                      <p className="text-gray-600 text-sm leading-relaxed">{benefit.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Office Culture Section */}
      <div className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Culture & Values</h2>
              <p className="text-lg text-gray-600 mb-6">
                Experience a workplace that values innovation, collaboration, and personal growth. 
                Our modern facilities and inclusive culture create the perfect environment for professional success.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">Collaborative and inclusive work environment</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">State-of-the-art facilities and equipment</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">Continuous learning and development programs</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-700">Recognition for excellence and innovation</span>
                </div>
              </div>
            </div>
            <div className="lg:pl-8">
              <div className="grid grid-cols-2 gap-4">
                <img 
                  src="https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=400&h=400&fit=crop&crop=center" 
                  alt="Modern laboratory"
                  className="rounded-lg shadow-lg"
                />
                <img 
                  src="https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=400&h=400&fit=crop&crop=center" 
                  alt="Team collaboration"
                  className="rounded-lg shadow-lg mt-8"
                />
                <img 
                  src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=400&h=400&fit=crop&crop=center" 
                  alt="Medical professionals"
                  className="rounded-lg shadow-lg -mt-8"
                />
                <img 
                  src="https://images.unsplash.com/photo-1631815589968-fdb09a223b1e?w=400&h=400&fit=crop&crop=center" 
                  alt="Advanced equipment"
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Job Openings - Enhanced Design */}
      <div className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Current Opportunities</h2>
            <p className="text-lg text-gray-600">
              Find your perfect role and take the next step in your career with us.
            </p>
          </div>

          {/* Enhanced Filters */}
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-2xl border border-blue-100 p-6 mb-8">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Department</label>
                <select 
                  className="w-full border-0 bg-white rounded-lg px-4 py-3 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                  value={selectedDepartment}
                  onChange={(e) => setSelectedDepartment(e.target.value)}
                >
                  {departments.map(dept => (
                    <option key={dept} value={dept}>{dept}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                <select 
                  className="w-full border-0 bg-white rounded-lg px-4 py-3 shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                >
                  {locations.map(location => (
                    <option key={location} value={location}>{location}</option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2 lg:col-span-1 flex items-end">
                <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl">
                  <Search className="h-4 w-4" />
                  <span>Search Jobs</span>
                </button>
              </div>

              <div className="sm:col-span-2 lg:col-span-1">
                <div className="text-center lg:text-right pt-2">
                  <span className="text-sm text-gray-600">
                    {filteredJobs.length} position{filteredJobs.length !== 1 ? 's' : ''} found
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Enhanced Job Listings */}
          <div className="space-y-6">
            {filteredJobs.map((job, index) => (
              <div key={index} className={`bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border-2 ${job.featured ? 'border-blue-200 bg-gradient-to-r from-blue-50/50 to-cyan-50/50' : 'border-gray-100 hover:border-blue-200'} group`}>
                <div className="p-6 lg:p-8">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-6">
                    <div className="flex-grow">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl lg:text-2xl font-semibold text-gray-900">{job.title}</h3>
                        {job.featured && (
                          <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white text-xs px-3 py-1 rounded-full font-medium">
                            Featured
                          </span>
                        )}
                      </div>
                      
                      <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                        <div className="flex items-center space-x-1">
                          <Briefcase className="h-4 w-4 text-blue-500" />
                          <span>{job.department}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MapPin className="h-4 w-4 text-green-500" />
                          <span>{job.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4 text-purple-500" />
                          <span>{job.type}</span>
                        </div>
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-xs font-medium">
                          {job.experience}
                        </span>
                      </div>
                      
                      <div className="text-lg font-semibold text-green-600 mb-2">
                        {job.salary}
                      </div>
                    </div>
                    
                    <div className="mt-4 lg:mt-0 lg:ml-6 flex-shrink-0">
                      <button className="w-full lg:w-auto bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-6 py-3 rounded-xl hover:from-blue-700 hover:to-cyan-700 transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg hover:shadow-xl group-hover:scale-105">
                        <span className="font-medium">Apply Now</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">{job.description}</p>
                  
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Key Requirements:</h4>
                    <div className="grid sm:grid-cols-2 gap-2">
                      {job.requirements.map((req, reqIndex) => (
                        <div key={reqIndex} className="flex items-center space-x-2 text-sm text-gray-600">
                          <div className="w-2 h-2 bg-blue-400 rounded-full flex-shrink-0"></div>
                          <span>{req}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredJobs.length === 0 && (
            <div className="text-center py-16">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No positions found</h3>
              <p className="text-gray-500 mb-6">No positions match your current filters.</p>
              <button 
                onClick={() => {
                  setSelectedDepartment("All");
                  setSelectedLocation("All");
                }}
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Call to Action - Modern Design */}
      <div className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white py-16 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=1920&h=1080&fit=crop&crop=center')"
          }}
        ></div>
        
        <div className="relative container mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Don't See the Perfect Role?</h2>
            <p className="text-lg md:text-xl mb-8 text-gray-300 leading-relaxed">
              We're always looking for talented individuals to join our team. 
              Send us your resume and we'll keep you in mind for future opportunities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl">
                Submit General Application
              </button>
              <a 
                href="mailto:careers@call2lab.com" 
                className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Contact HR Team
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Careers;