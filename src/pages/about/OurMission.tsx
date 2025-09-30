import Header from "@/components/Header";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const OurMission = () => {
  const coreValues = [
    {
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "Excellence",
      description: "We strive for the highest standards in medical testing and patient care, ensuring accurate results every time."
    },
    {
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "Accessibility",
      description: "Making healthcare services available to everyone, regardless of location or circumstances."
    },
    {
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "Innovation",
      description: "Leveraging cutting-edge technology and modern approaches to revolutionize healthcare delivery."
    },
    {
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      title: "Integrity",
      description: "Building trust through transparent practices, ethical conduct, and reliable service delivery."
    }
  ];

  const impactStats = [
    {
      number: "50,000+",
      label: "Lives Touched",
      description: "Patients served across East Africa"
    },
    {
      number: "15+",
      label: "Cities Covered",
      description: "Strategic locations across the region"
    },
    {
      number: "99.9%",
      label: "Accuracy Rate",
      description: "Precision in every test result"
    },
    {
      number: "24/7",
      label: "Support Available",
      description: "Round-the-clock customer service"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero Section */}
      <div className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Healthcare mission"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 via-teal-800/85 to-cyan-900/90"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
              Our Mission
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Transforming healthcare accessibility across East Africa through innovative medical testing services
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            
            {/* Mission Statement */}
            <div className="mb-20 lg:mb-32">
              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <div className="space-y-8">
                  <div className="relative">
                    <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-2xl transform -rotate-1"></div>
                    <div className="relative bg-white p-8 lg:p-10 rounded-xl shadow-lg border border-emerald-100">
                      <h2 className="text-2xl lg:text-3xl font-bold text-emerald-800 mb-6">
                        Our Core Mission
                      </h2>
                      <p className="text-lg text-gray-600 leading-relaxed mb-6">
                        At Call2Lab, under the trusted Hajaara Group umbrella, we are committed to revolutionizing healthcare accessibility across East Africa. Our mission is to eliminate geographical and logistical barriers to quality medical testing by bringing professional laboratory services directly to our patients.
                      </p>
                      <p className="text-lg text-gray-600 leading-relaxed">
                        We combine over 14 years of regional expertise with cutting-edge medical technology to ensure that every individual, regardless of their location or circumstances, has access to accurate, timely, and affordable healthcare diagnostics.
                      </p>
                    </div>
                  </div>
                </div>
                
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                    alt="Healthcare professionals"
                    className="w-full h-80 lg:h-96 object-cover rounded-2xl shadow-2xl"
                  />
                  
                  <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
                    <div className="text-center">
                      <div className="text-3xl lg:text-4xl font-bold text-emerald-600 mb-2">2010</div>
                      <div className="text-sm text-gray-600 font-medium">Founded by Hajaara Group</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Vision Statement */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Our Vision
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto"></div>
              </div>

              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                  alt="Healthcare vision"
                  className="w-full h-80 lg:h-96 object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-teal-900/90 to-emerald-900/90 rounded-2xl"></div>
                
                <div className="absolute inset-0 flex items-center justify-center p-6 lg:p-12">
                  <div className="text-center text-white max-w-4xl">
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">
                      Leading Healthcare Transformation in East Africa
                    </h3>
                    <p className="text-lg lg:text-xl text-white/90 leading-relaxed">
                      To become the premier healthcare service provider in East Africa, setting new standards for medical testing accessibility, accuracy, and patient care while fostering sustainable partnerships that strengthen communities and advance regional healthcare infrastructure.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Values */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
                  Our Core Values
                </h2>
                <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  The principles that guide everything we do at Call2Lab
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {coreValues.map((value, index) => (
                  <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
                    <div className="relative">
                      <img
                        src={value.image}
                        alt={value.title}
                        className="w-full h-48 lg:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-2">{value.title}</h3>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <p className="text-gray-600 leading-relaxed">{value.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Impact & Commitment */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
                  Our Impact
                </h2>
                <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Measuring our commitment to East African healthcare
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {impactStats.map((stat, index) => (
                  <div key={index} className="text-center bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-emerald-50">
                    <div className="text-4xl lg:text-5xl font-bold text-emerald-600 mb-4">
                      {stat.number}
                    </div>
                    <div className="text-xl font-semibold text-gray-900 mb-2">
                      {stat.label}
                    </div>
                    <div className="text-gray-600">
                      {stat.description}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Call to Action */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Join our mission"
                className="w-full h-80 lg:h-96 object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-teal-900/90 rounded-2xl"></div>
              
              <div className="absolute inset-0 flex items-center justify-center p-6 lg:p-12">
                <div className="text-center text-white max-w-4xl">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">
                    Join Us in Transforming Healthcare
                  </h3>
                  <p className="text-lg lg:text-xl text-white/90 mb-8 leading-relaxed">
                    Be part of our mission to make quality healthcare accessible to everyone in East Africa. Experience the difference of professional medical testing at your doorstep.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 lg:gap-6 justify-center items-center">
                    <Button asChild size="lg" className="bg-white text-emerald-700 hover:bg-gray-100 font-semibold">
                      <Link to="/services">Explore Our Services</Link>
                    </Button>
                    <Button variant="outline" asChild size="lg" className="border-white text-white hover:bg-white hover:text-emerald-700 font-semibold">
                      <Link to="/contact">Get In Touch</Link>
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

export default OurMission;