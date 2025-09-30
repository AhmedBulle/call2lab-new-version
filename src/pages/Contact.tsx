import { MapPin, Clock, Globe, Phone, Mail, MessageCircle } from "lucide-react";
import { useState } from "react";

const Contact = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  return (
    <div className="min-h-screen bg-background">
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
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='white'%3E%3Cpath d='M20 20h10v10h-10V20zm0-10h10v10h-10V10z'/%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '80px 80px'
          }}></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <div className="transform transition-all duration-1000 ease-out animate-in fade-in slide-in-from-bottom-8">
            <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 sm:mb-6 tracking-tight">
              Contact Us
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/90 max-w-3xl leading-relaxed">
              Get in touch with our dedicated team for appointments, inquiries, or support. We're here to help you 24/7.
            </p>
          </div>
        </div>
      </div>

      {/* Enhanced Contact Info Cards */}
      <div className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50 to-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 mb-12 sm:mb-16 lg:mb-20">
            {/* Service Areas Card */}
            <div 
              className="group text-center border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden"
              onMouseEnter={() => setHoveredCard(0)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="p-6 sm:p-8">
                {/* Animated Background Image */}
                <div className="relative mb-6 mx-auto w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden">
                  <div 
                    className={`absolute inset-0 bg-gradient-to-br from-emerald-500 to-teal-600 transition-all duration-700 ${
                      hoveredCard === 0 ? 'scale-110 rotate-3' : 'scale-100 rotate-0'
                    }`}
                  />
                  <div 
                    className="absolute inset-0 bg-cover bg-center opacity-20 transition-opacity duration-500"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='20' cy='20' r='3' fill='white' opacity='0.8'/%3E%3Ccircle cx='50' cy='30' r='2' fill='white' opacity='0.6'/%3E%3Ccircle cx='80' cy='25' r='2.5' fill='white' opacity='0.7'/%3E%3Ccircle cx='30' cy='60' r='2' fill='white' opacity='0.5'/%3E%3Ccircle cx='70' cy='70' r='3' fill='white' opacity='0.8'/%3E%3C/svg%3E")`
                    }}
                  />
                  <div className={`absolute inset-0 flex items-center justify-center transition-transform duration-300 ${
                    hoveredCard === 0 ? 'scale-110' : 'scale-100'
                  }`}>
                    <MapPin className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                  </div>
                </div>
                
                <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-slate-800">Service Areas</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  We serve all major areas across Nairobi and surrounding regions. Home and office visits available with flexible scheduling.
                </p>
              </div>
            </div>

            {/* Operating Hours Card */}
            <div 
              className="group text-center border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden"
              onMouseEnter={() => setHoveredCard(1)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="p-6 sm:p-8">
                {/* Animated Background Image */}
                <div className="relative mb-6 mx-auto w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden">
                  <div 
                    className={`absolute inset-0 bg-gradient-to-br from-blue-500 to-indigo-600 transition-all duration-700 ${
                      hoveredCard === 1 ? 'scale-110 rotate-3' : 'scale-100 rotate-0'
                    }`}
                  />
                  <div 
                    className="absolute inset-0 bg-cover bg-center opacity-20 transition-opacity duration-500"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='40' fill='none' stroke='white' stroke-width='2' opacity='0.4'/%3E%3Cline x1='50' y1='50' x2='50' y2='20' stroke='white' stroke-width='3' opacity='0.8'/%3E%3Cline x1='50' y1='50' x2='70' y2='50' stroke='white' stroke-width='2' opacity='0.6'/%3E%3C/svg%3E")`
                    }}
                  />
                  <div className={`absolute inset-0 flex items-center justify-center transition-transform duration-300 ${
                    hoveredCard === 1 ? 'scale-110' : 'scale-100'
                  }`}>
                    <Clock className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                  </div>
                </div>
                
                <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-slate-800">Operating Hours</h3>
                <div className="text-sm sm:text-base text-slate-600 space-y-1">
                  <p><strong>Monday - Friday:</strong> 7:00 AM - 8:00 PM</p>
                  <p><strong>Saturday:</strong> 8:00 AM - 6:00 PM</p>
                  <p><strong>Sunday:</strong> Emergency only</p>
                </div>
              </div>
            </div>

            {/* Global Referrals Card */}
            <div 
              className="group text-center border-0 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 bg-white/80 backdrop-blur-sm rounded-2xl overflow-hidden"
              onMouseEnter={() => setHoveredCard(2)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              <div className="p-6 sm:p-8">
                {/* Animated Background Image */}
                <div className="relative mb-6 mx-auto w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden">
                  <div 
                    className={`absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-600 transition-all duration-700 ${
                      hoveredCard === 2 ? 'scale-110 rotate-3' : 'scale-100 rotate-0'
                    }`}
                  />
                  <div 
                    className="absolute inset-0 bg-cover bg-center opacity-20 transition-opacity duration-500"
                    style={{
                      backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='35' fill='none' stroke='white' stroke-width='1.5' opacity='0.4'/%3E%3Ccircle cx='30' cy='30' r='8' fill='white' opacity='0.2'/%3E%3Ccircle cx='70' cy='30' r='6' fill='white' opacity='0.3'/%3E%3Ccircle cx='50' cy='70' r='7' fill='white' opacity='0.25'/%3E%3Cline x1='38' y1='30' x2='62' y2='30' stroke='white' stroke-width='1' opacity='0.4'/%3E%3C/svg%3E")`
                    }}
                  />
                  <div className={`absolute inset-0 flex items-center justify-center transition-transform duration-300 ${
                    hoveredCard === 2 ? 'scale-110' : 'scale-100'
                  }`}>
                    <Globe className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
                  </div>
                </div>
                
                <h3 className="text-xl sm:text-2xl font-bold mb-3 sm:mb-4 text-slate-800">Global Referrals</h3>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                  Partner hospitals in UK, Turkey, and Germany for specialized treatments and advanced diagnostics.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Location Map Section - Updated with Real Location */}
      <div className="py-12 sm:py-16 lg:py-20 bg-slate-100">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 text-slate-800">Find Us</h2>
            <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto">
              Located in Parklands, Nairobi at Sunny Plaza with easy access and ample parking
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-start">
            {/* Map Container */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
                <div className="aspect-video bg-gradient-to-br from-emerald-100 to-teal-200 relative">
                  {/* Interactive Map with Real Location */}
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7792140734593!2d36.85165931475388!3d-1.2957687990642573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f3c54fa5b8b15%3A0x5c8b8c9b8b8b8b8b!2sParklands%2C%20Nairobi%2C%20Kenya!5e0!3m2!1sen!2s!4v1691234567890!5m2!1sen!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: 'grayscale(0.2)' }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Mobile Labs - Sunny Plaza, Parklands"
                    className="absolute inset-0"
                  ></iframe>
                  
                  {/* Map Overlay */}
                  <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-3 shadow-lg">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                      <span className="text-xs sm:text-sm font-semibold text-slate-700">Sunny Plaza, Parklands</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Details - Updated with Real Address */}
            <div className="space-y-6 sm:space-y-8">
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-xl transition-shadow">
                <h3 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-slate-800">Get Directions</h3>
                <div className="space-y-4 sm:space-y-6">
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="bg-emerald-100 p-2 rounded-lg flex-shrink-0">
                      <MapPin className="h-4 w-4 sm:h-5 sm:w-5 text-emerald-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-800 text-sm sm:text-base">Main Office</p>
                      <p className="text-slate-600 text-sm sm:text-base">
                        Sunny Plaza Building<br />
                        Wangapala Road, Parklands<br />
                        Nairobi, Kenya
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="bg-blue-100 p-2 rounded-lg flex-shrink-0">
                      <Phone className="h-4 w-4 sm:h-5 sm:w-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-800 text-sm sm:text-base">Phone</p>
                      <a href="tel:01121487337" className="text-emerald-600 hover:text-emerald-700 font-medium text-sm sm:text-base">
                        011 2148 737
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3 sm:space-x-4">
                    <div className="bg-purple-100 p-2 rounded-lg flex-shrink-0">
                      <Mail className="h-4 w-4 sm:h-5 sm:w-5 text-purple-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-800 text-sm sm:text-base">Email</p>
                       <a
                     href="https://mail.google.com/mail/?view=cm&fs=1&to=calltolab@gmail.com"
                      target="_blank"
                              rel="noopener noreferrer"
                     className="hover:text-primary transition-colors"
                      >
                     calltolab@gmail.com
                  </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <button className="bg-emerald-600 hover:bg-emerald-700 text-white p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <div className="text-center">
                    <Phone className="h-5 w-5 sm:h-6 sm:w-6 mx-auto mb-1 sm:mb-2" />
                    <span className="text-xs sm:text-sm font-semibold">Call Now</span>
                  </div>
                </button>
                
                <a
                href="https://wa.me/254112148737"
                   target="_blank"
                       rel="noopener noreferrer"
                     className="block">
  <button className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-600 hover:text-white p-4 sm:p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 w-full">
    <div className="text-center">
      <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6 mx-auto mb-1 sm:mb-2" />
      <span className="text-xs sm:text-sm font-semibold">WhatsApp</span>
    </div>
  </button>
</a>

              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Emergency Contact */}
      <div className="py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-red-50 to-orange-50 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-10 left-1/4 w-32 h-32 bg-red-400 rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 right-1/4 w-40 h-40 bg-orange-400 rounded-full blur-2xl"></div>
        </div>
        
        <div className="container mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-6 sm:p-8 lg:p-12 shadow-2xl">
              <div className="bg-gradient-to-r from-red-500 to-orange-500 w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center mx-auto mb-6 sm:mb-8">
                <Phone className="h-8 w-8 sm:h-10 sm:w-10 text-white" />
              </div>
              
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
                Emergency Contact
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-slate-600 mb-6 sm:mb-8 max-w-2xl mx-auto">
                For urgent medical concerns, emergency sample collections, or critical test results
              </p>
              
              <div className="space-y-4 sm:space-y-6">
                <a 
                  href="tel:01121487337" 
                  className="inline-flex items-center justify-center bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-2xl text-lg sm:text-2xl font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
                >
                  <Phone className="h-6 w-6 sm:h-8 sm:w-8 mr-2 sm:mr-3" />
                  011 2148 737
                </a>
                
                <p className="text-xs sm:text-sm text-slate-500 px-2">
                  🚨 Available 24/7 for emergencies • Average response time: 30 minutes
                </p>
                
                {/* Emergency Services Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-8 sm:mt-12 max-w-3xl mx-auto">
                  <div className="bg-white/60 rounded-xl p-4 sm:p-6 shadow-lg">
                    <div className="text-sm sm:text-lg font-semibold text-red-600 mb-2">Urgent Collections</div>
                    <div className="text-xs sm:text-sm text-slate-600">Same-day sample pickup for critical tests</div>
                  </div>
                  <div className="bg-white/60 rounded-xl p-4 sm:p-6 shadow-lg">
                    <div className="text-sm sm:text-lg font-semibold text-red-600 mb-2">Critical Results</div>
                    <div className="text-xs sm:text-sm text-slate-600">Immediate notification of abnormal findings</div>
                  </div>
                  <div className="bg-white/60 rounded-xl p-4 sm:p-6 shadow-lg">
                    <div className="text-sm sm:text-lg font-semibold text-red-600 mb-2">Medical Support</div>
                    <div className="text-xs sm:text-sm text-slate-600">Direct line to our medical consultants</div>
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

export default Contact;