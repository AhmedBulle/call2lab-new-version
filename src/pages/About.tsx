import Header from "@/components/Header";
import HowItWorksSection from "@/components/HowItWorksSection";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const features = [
    {
      image: "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Certified Professionals",
      description: "All our nurses and technicians are certified and experienced in medical sample collection",
    },
    {
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Expert Team",
      description: "Dedicated healthcare professionals committed to providing excellent service",
    },
    {
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Quick Results",
      description: "Fast and accurate test results delivered securely to your account",
    },
    {
      image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      title: "Secure & Confidential",
      description: "Your health data is protected with the highest security standards",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Modern Hero Section */}
      <div className="relative pt-20 pb-32 overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Medical professionals"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/90 via-teal-800/85 to-cyan-900/90"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white/30 rounded-full animate-pulse"></div>
          <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-white/40 rounded-full animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 right-1/4 w-3 h-3 bg-white/20 rounded-full animate-pulse delay-500"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight leading-tight">
              About Call2Lab
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed">
              Revolutionizing healthcare by bringing professional medical testing to your doorstep
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            
            {/* Company Background Section */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  Who We Are
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-emerald-500 to-teal-500 mx-auto"></div>
              </div>

              <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                <div className="space-y-8">
                  <div className="relative">
                    <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 rounded-2xl transform rotate-1"></div>
                    <div className="relative bg-white p-6 lg:p-8 rounded-xl shadow-lg border border-emerald-100">
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-emerald-800 mb-4 leading-tight">
                        YOUR TRUSTED, MULTI-SECTORAL GROUP OF BUSINESS PARTNERS IN SOMALIA AND THE EAST AFRICAN REGION… FOR MORE THAN A DECADE.
                      </h3>
                    </div>
                  </div>
                  
                  <div className="space-y-6 text-base lg:text-lg text-gray-600 leading-relaxed">
                    <p>
                      <span className="font-semibold text-gray-900">Founded in 2010</span>, with strategically located offices and satellite operations across Somalia and East Africa, <span className="font-semibold text-emerald-600">Hajaara Group</span> is ideally poised to assist enterprises to unlock the wealth of emerging opportunities within these accelerated developing regions and economies.
                    </p>
                    
                    <p>
                      To this end, the group also holds the necessary certified registrations to render services in these regions.
                    </p>
                    
                    <p>
                      Ultimately, we aim to connect businesses from around the globe with businesses from these areas to establish symbiotic partnerships and alliances that serve all involved. All whilst reducing our impact on Mother Nature – and making a positive contribution to both the socio-economies and the economies of the regions within which we operate.
                    </p>
                  </div>
                </div>
                
                <div className="relative">
                  <img
                    src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                    alt="Modern office building representing Hajaara Group"
                    className="w-full h-80 lg:h-96 object-cover rounded-2xl shadow-2xl"
                  />
                  
                  <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-xl border border-gray-100">
                    <div className="text-center">
                      <div className="text-3xl lg:text-4xl font-bold text-emerald-600 mb-2">14+</div>
                      <div className="text-sm text-gray-600 font-medium">Years of Excellence</div>
                      
                      <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-gray-100">
                        <div className="text-center">
                          <div className="text-lg font-bold text-emerald-700">Somalia</div>
                          <div className="text-xs text-gray-500">Primary Market</div>
                        </div>
                        <div className="text-center">
                          <div className="text-lg font-bold text-emerald-700">East Africa</div>
                          <div className="text-xs text-gray-500">Regional Presence</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mission & Vision Section */}
            <div className="mb-20 lg:mb-32">
              <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                <div className="relative group">
                  <img
                    src="https://images.unsplash.com/photo-1559757175-0eb30cd8c063?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Healthcare mission"
                    className="w-full h-64 lg:h-80 object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/80 to-transparent rounded-2xl"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 text-white">
                    <h3 className="text-2xl lg:text-3xl font-bold mb-4">Our Mission</h3>
                    <p className="text-white/90 leading-relaxed">
                      At Call2Lab, under the Hajaara Group umbrella, we believe healthcare should be convenient, reliable, and accessible. Our mission is to eliminate the barriers of traditional lab visits by bringing certified medical testing services directly to your home or office.
                    </p>
                  </div>
                </div>

                <div className="relative group">
                  <img
                    src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="Healthcare vision"
                    className="w-full h-64 lg:h-80 object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 to-transparent rounded-2xl"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8 text-white">
                    <h3 className="text-2xl lg:text-3xl font-bold mb-4">Our Vision</h3>
                    <p className="text-white/90 leading-relaxed">
                      To become the leading healthcare service provider in East Africa, connecting global healthcare standards with local accessibility while fostering sustainable partnerships that benefit communities and preserve our environment.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Features Grid */}
            <div className="mb-20 lg:mb-32">
              <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
                  Why Choose Call2Lab
                </h2>
                <p className="text-lg lg:text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  Built on over a decade of excellence in East Africa, we deliver professional medical testing services with the reliability and trust of the Hajaara Group.
                </p>
              </div>
              
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                {features.map((feature, index) => (
                  <Card key={index} className="group hover:shadow-2xl transition-all duration-300 border-0 overflow-hidden">
                    <div className="relative">
                      <img
                        src={feature.image}
                        alt={feature.title}
                        className="w-full h-48 lg:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </div>
                    <CardContent className="p-6 lg:p-8 bg-white">
                      <h3 className="text-xl lg:text-2xl font-semibold mb-3 text-gray-900">{feature.title}</h3>
                      <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Global Partnerships */}
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1551601651-2a8555f1a136?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
                alt="Global healthcare partnerships"
                className="w-full h-80 lg:h-96 object-cover rounded-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/90 to-teal-900/90 rounded-2xl"></div>
              
              <div className="absolute inset-0 flex items-center justify-center p-6 lg:p-12">
                <div className="text-center text-white max-w-4xl">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-6">
                    Global Healthcare Partnerships
                  </h3>
                  <p className="text-lg lg:text-xl text-white/90 mb-8 leading-relaxed">
                    Leveraging our established network across Somalia and East Africa, we partner with leading hospitals and medical facilities in the UK, Turkey, and Germany to provide comprehensive referral services for specialized treatments and procedures.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Button asChild size="lg" className="bg-white text-emerald-700 hover:bg-gray-100 font-semibold">
                      <Link to="/contact">Learn More About Our Partners</Link>
                    </Button>
                    <Button variant="outline" asChild size="lg" className="border-white text-white hover:bg-white hover:text-emerald-700 font-semibold">
                      <Link to="/services">Explore Our Services</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <HowItWorksSection />
    </div>
  );
};

export default About;