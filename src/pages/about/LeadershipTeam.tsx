import Header from "@/components/Header";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const LeadershipTeam = () => {
  const executiveTeam = [
    {
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      name: "Dr. Ahmed Hassan",
      position: "Chief Executive Officer",
      background: "MD, MBA - Harvard Business School",
      experience: "15+ years in healthcare leadership",
      description: "Dr. Hassan brings extensive experience in healthcare management and strategic development. Under his leadership, Call2Lab has expanded across East Africa while maintaining the highest standards of medical care.",
      expertise: ["Healthcare Strategy", "Regional Expansion", "Medical Excellence"]
    },
    {
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      name: "Dr. Amina Abdullahi",
      position: "Chief Medical Officer",
      background: "MD, Clinical Pathology - University of Nairobi",
      experience: "12+ years in laboratory medicine",
      description: "Dr. Abdullahi oversees all clinical operations and ensures the highest standards of medical testing. Her expertise in pathology and laboratory medicine drives our commitment to accuracy and quality.",
      expertise: ["Clinical Pathology", "Quality Assurance", "Laboratory Standards"]
    },
    {
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      name: "Mohamed Ali Sheikh",
      position: "Chief Technology Officer",
      background: "MSc Computer Science - Makerere University",
      experience: "10+ years in healthcare technology",
      description: "Mohamed leads our digital transformation initiatives, developing innovative platforms that make healthcare more accessible across East Africa through cutting-edge technology solutions.",
      expertise: ["Healthcare IT", "Digital Innovation", "System Integration"]
    },
    {
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
      name: "Fatima Omar",
      position: "Chief Operations Officer",
      background: "MBA Operations Management - Strathmore University",
      experience: "8+ years in healthcare operations",
      description: "Fatima manages our day-to-day operations across all locations, ensuring seamless service delivery and operational excellence. Her focus on efficiency has revolutionized our service model.",
      expertise: ["Operations Management", "Process Optimization", "Service Excellence"]
    }
  ];

  const departments = [
    {
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "Medical Services",
      head: "Dr. Sarah Wanjiku",
      description: "Leading our clinical team of certified nurses and medical technicians",
      teamSize: "45+ professionals"
    },
    {
      image: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "Laboratory Operations",
      head: "Dr. James Ochieng",
      description: "Managing laboratory processes and ensuring accurate test results",
      teamSize: "35+ specialists"
    },
    {
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "Technology & Innovation",
      head: "Eng. Rashid Juma",
      description: "Developing digital solutions and maintaining our technology infrastructure",
      teamSize: "20+ engineers"
    },
    {
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "Customer Success",
      head: "Ms. Grace Mutua",
      description: "Ensuring exceptional patient experience and support services",
      teamSize: "30+ specialists"
    }
  ];

  const boardMembers = [
    {
      name: "Hassan Hajaara",
      position: "Chairman, Hajaara Group",
      description: "Founder and visionary leader of Hajaara Group with 14+ years of business excellence in East Africa"
    },
    {
      name: "Dr. Ibrahim Mukhtar",
      position: "Healthcare Advisory Board",
      description: "Former Minister of Health, Somalia - Healthcare policy and regional development expert"
    },
    {
      name: "Prof. Mary Kiprotich",
      position: "Medical Advisory Board", 
      description: "Professor of Medicine, University of Nairobi - Clinical research and medical education specialist"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <div className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Leadership team"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 via-teal-800/85 to-cyan-900/90"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
              Leadership Team
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Meet the visionary leaders driving healthcare transformation across East Africa
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            
            {/* Leadership Introduction */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Executive Leadership
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto mb-8"></div>
                <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Our executive team combines decades of healthcare expertise with innovative leadership, driving Call2Lab's mission to transform medical testing accessibility across East Africa.
                </p>
              </div>

              {/* Executive Team Grid */}
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
                {executiveTeam.map((leader, index) => (
                  <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden bg-white">
                    <div className="lg:flex">
                      <div className="lg:w-1/3">
                        <img
                          src={leader.image}
                          alt={leader.name}
                          className="w-full h-64 lg:h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <CardContent className="lg:w-2/3 p-6 lg:p-8">
                        <h3 className="text-xl lg:text-2xl font-bold mb-2 text-gray-900 group-hover:text-emerald-600 transition-colors">
                          {leader.name}
                        </h3>
                        <div className="text-emerald-600 font-semibold mb-2">{leader.position}</div>
                        <div className="text-sm text-gray-500 mb-4">{leader.background}</div>
                        <div className="text-sm font-medium text-gray-700 mb-4">{leader.experience}</div>
                        <p className="text-gray-600 leading-relaxed mb-4">{leader.description}</p>
                        
                        <div className="flex flex-wrap gap-2">
                          {leader.expertise.map((skill, idx) => (
                            <span key={idx} className="bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-medium">
                              {skill}
                            </span>
                          ))}
                        </div>
                      </CardContent>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Department Heads */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
                  Department Leadership
                </h2>
                <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Specialized teams led by experts in their respective fields
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {departments.map((dept, index) => (
                  <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
                    <div className="relative">
                      <img
                        src={dept.image}
                        alt={dept.title}
                        className="w-full h-48 lg:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-lg font-bold text-white mb-1">{dept.title}</h3>
                        <div className="text-emerald-200 text-sm">{dept.teamSize}</div>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="font-semibold text-gray-900 mb-2">{dept.head}</div>
                      <p className="text-gray-600 text-sm leading-relaxed">{dept.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Advisory Board */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
                  Advisory Board
                </h2>
                <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Distinguished advisors guiding our strategic direction and regional impact
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-8">
                {boardMembers.map((member, index) => (
                  <Card key={index} className="hover:shadow-xl transition-shadow border border-emerald-100 bg-white">
                    <CardContent className="p-8 text-center">
                      <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mx-auto mb-6">
                        <span className="text-white font-bold text-xl">
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold mb-2 text-gray-900">{member.name}</h3>
                      <div className="text-emerald-600 font-semibold mb-4">{member.position}</div>
                      <p className="text-gray-600 leading-relaxed">{member.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Company Culture */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Team culture"
                className="w-full h-80 lg:h-96 object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-teal-900/90 rounded-2xl"></div>
              
              <div className="absolute inset-0 flex items-center justify-center p-6 lg:p-12">
                <div className="text-center text-white max-w-4xl">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">
                    Join Our Growing Team
                  </h3>
                  <p className="text-lg lg:text-xl text-white/90 mb-8 leading-relaxed">
                    We're always looking for passionate healthcare professionals, innovative technologists, and dedicated support staff to join our mission of transforming healthcare in East Africa.
                  </p>
                  
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8 mb-8">
                    <div className="text-center">
                      <div className="text-2xl lg:text-3xl font-bold text-white mb-2">130+</div>
                      <div className="text-white/80 text-sm lg:text-base">Team Members</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl lg:text-3xl font-bold text-white mb-2">15+</div>
                      <div className="text-white/80 text-sm lg:text-base">Departments</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl lg:text-3xl font-bold text-white mb-2">8</div>
                      <div className="text-white/80 text-sm lg:text-base">Regional Offices</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl lg:text-3xl font-bold text-white mb-2">95%</div>
                      <div className="text-white/80 text-sm lg:text-base">Employee Satisfaction</div>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 justify-center items-center">
                    <Button asChild size="lg" className="bg-white text-emerald-700 hover:bg-gray-100 font-semibold">
                      <Link to="/careers">View Open Positions</Link>
                    </Button>
                    <Button variant="outline" asChild size="lg" className="border-white text-white hover:bg-white hover:text-emerald-700 font-semibold">
                      <Link to="/contact">Contact Leadership</Link>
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

export default LeadershipTeam;