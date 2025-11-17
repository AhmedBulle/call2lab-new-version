import React, { useState, useEffect } from 'react';
import { Heart, Eye, Ear, Hand, MessageSquare, CheckCircle, AlertCircle, Mail, Phone, MapPin } from 'lucide-react';

const Accessibility = () => {
  const [activeSection, setActiveSection] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const sections = [
    { id: 'commitment', title: 'Our Commitment', icon: Heart },
    { id: 'standards', title: 'Standards', icon: CheckCircle },
    { id: 'features', title: 'Accessibility Features', icon: Eye },
    { id: 'limitations', title: 'Known Limitations', icon: AlertCircle },
    { id: 'feedback', title: 'Feedback', icon: MessageSquare },
    { id: 'contact', title: 'Contact Us', icon: Mail }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-teal-600 to-cyan-700 text-white">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-teal-600/80 to-cyan-700/80"></div>
        </div>
        
        <div className={`relative max-w-6xl mx-auto px-6 py-20 transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="flex items-center justify-center mb-8">
            <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm">
              <Heart className="w-16 h-16 text-white" />
            </div>
          </div>
          
          <h1 className="text-5xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-cyan-100">
            Accessibility Statement
          </h1>
          <p className="text-xl text-center text-cyan-100 max-w-3xl mx-auto leading-relaxed">
            Call2Lab is committed to ensuring digital accessibility for people of all abilities.
          </p>
          <div className="text-center mt-6">
            <span className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full text-sm backdrop-blur-sm">
              <Heart className="w-4 h-4 mr-2" />
              Updated: {new Date().toLocaleDateString()}
            </span>
          </div>
        </div>

        {/* Animated Icons */}
        <div className="absolute top-20 left-10 animate-pulse">
          <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
            <Eye className="w-4 h-4 text-white" />
          </div>
        </div>
        <div className="absolute top-40 right-20 animate-pulse delay-300">
          <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center">
            <Ear className="w-3 h-3 text-white" />
          </div>
        </div>
        <div className="absolute bottom-20 left-1/4 animate-pulse delay-700">
          <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
            <Hand className="w-5 h-5 text-white" />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex overflow-x-auto space-x-6 scrollbar-hide">
            {sections.map((section, index) => {
              const IconComponent = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' })}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all duration-300 hover:scale-105 ${
                    activeSection === section.id 
                      ? 'bg-teal-100 text-teal-700 shadow-md' 
                      : 'text-gray-600 hover:text-teal-600 hover:bg-teal-50'
                  }`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <IconComponent className="w-4 h-4" />
                  <span className="text-sm font-medium">{section.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="space-y-12">
          
          {/* Section 1: Our Commitment */}
          <section id="commitment" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-teal-500 to-cyan-600 rounded-xl shadow-lg">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Our Commitment</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed mb-6">
                <strong>Call2Lab Limited</strong> is committed to ensuring that our mobile application is accessible to all users, including those with disabilities. We believe everyone should be able to access healthcare services with ease and dignity, regardless of their abilities.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We continuously work to improve the accessibility of our application and strive to adhere to recognized accessibility standards and best practices. Our goal is to provide an inclusive experience that empowers all users to take control of their healthcare needs.
              </p>
            </div>
          </section>

          {/* Section 2: Standards Compliance */}
          <section id="standards" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl shadow-lg">
                  <CheckCircle className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Standards Compliance</h2>
              </div>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                Call2Lab strives to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA standards and follows mobile accessibility best practices for both iOS and Android platforms.
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { standard: "WCAG 2.1 Level AA", status: "Striving for compliance" },
                  { standard: "iOS Accessibility", status: "VoiceOver support" },
                  { standard: "Android Accessibility", status: "TalkBack support" },
                  { standard: "Keyboard Navigation", status: "Full support" }
                ].map((item, index) => (
                  <div key={index} className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-4 border border-blue-100">
                    <div className="flex items-start">
                      <CheckCircle className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0 mt-1" />
                      <div>
                        <h4 className="font-semibold text-gray-900">{item.standard}</h4>
                        <p className="text-sm text-gray-600">{item.status}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 3: Accessibility Features */}
          <section id="features" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl shadow-lg">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Accessibility Features</h2>
              </div>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                Call2Lab includes the following accessibility features:
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100">
                  <div className="flex items-center mb-4">
                    <Eye className="w-6 h-6 text-purple-600 mr-3" />
                    <h3 className="text-xl font-semibold text-purple-900">Visual</h3>
                  </div>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mr-3 mt-2"></div>
                      <span>High contrast mode support</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mr-3 mt-2"></div>
                      <span>Adjustable text sizes</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mr-3 mt-2"></div>
                      <span>Screen reader compatibility</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mr-3 mt-2"></div>
                      <span>Clear visual indicators</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-gradient-to-br from-orange-50 to-yellow-50 rounded-xl p-6 border border-orange-100">
                  <div className="flex items-center mb-4">
                    <Ear className="w-6 h-6 text-orange-600 mr-3" />
                    <h3 className="text-xl font-semibold text-orange-900">Auditory</h3>
                  </div>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-3 mt-2"></div>
                      <span>Visual alternatives for audio</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-3 mt-2"></div>
                      <span>Text notifications</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-3 mt-2"></div>
                      <span>Captioning support</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-orange-500 rounded-full mr-3 mt-2"></div>
                      <span>Visual alerts</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border border-blue-100">
                  <div className="flex items-center mb-4">
                    <Hand className="w-6 h-6 text-blue-600 mr-3" />
                    <h3 className="text-xl font-semibold text-blue-900">Motor</h3>
                  </div>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2"></div>
                      <span>Large touch targets</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2"></div>
                      <span>Voice control support</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2"></div>
                      <span>Adjustable timing</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3 mt-2"></div>
                      <span>Alternative navigation</span>
                    </li>
                  </ul>
                </div>
                
                <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-xl p-6 border border-green-100">
                  <div className="flex items-center mb-4">
                    <MessageSquare className="w-6 h-6 text-green-600 mr-3" />
                    <h3 className="text-xl font-semibold text-green-900">Cognitive</h3>
                  </div>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2"></div>
                      <span>Clear, simple language</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2"></div>
                      <span>Consistent navigation</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2"></div>
                      <span>Error prevention and recovery</span>
                    </li>
                    <li className="flex items-start">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3 mt-2"></div>
                      <span>Helpful instructions</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Section 4: Known Limitations */}
          <section id="limitations" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-yellow-500 to-orange-600 rounded-xl shadow-lg">
                  <AlertCircle className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Known Limitations</h2>
              </div>
              
              <p className="text-gray-700 leading-relaxed mb-6">
                While we strive for full accessibility, we acknowledge the following areas where improvements are ongoing:
              </p>
              
              <div className="space-y-3">
                {[
                  "Some third-party integrations may have limited accessibility features",
                  "Certain complex forms may require additional navigation steps for screen reader users",
                  "We are continuously working to improve compatibility with all assistive technologies"
                ].map((item, index) => (
                  <div key={index} className="flex items-start p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                    <AlertCircle className="w-5 h-5 text-yellow-600 mr-3 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-blue-800">
                  We are committed to addressing these limitations and welcome your feedback to help us improve.
                </p>
              </div>
            </div>
          </section>

          {/* Section 5: Feedback */}
          <section id="feedback" className="group">
            <div className="bg-gradient-to-br from-teal-600 to-cyan-700 rounded-2xl shadow-xl p-8 text-white transition-all duration-500 hover:shadow-2xl hover:scale-[1.02]">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-white/20 rounded-xl shadow-lg backdrop-blur-sm">
                  <MessageSquare className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold ml-4">Feedback & Assistance</h2>
              </div>
              
              <p className="text-cyan-100 leading-relaxed mb-6">
                Your feedback is invaluable in helping us improve accessibility. If you encounter any accessibility barriers while using Call2Lab, or if you have suggestions for improvement, please let us know.
              </p>
              
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <h3 className="font-semibold text-white mb-3">We aim to respond to accessibility feedback within:</h3>
                <ul className="space-y-2 text-cyan-100">
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3" />
                    <span>2 business days for initial acknowledgment</span>
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="w-5 h-5 mr-3" />
                    <span>10 business days for detailed response</span>
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="group">
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl shadow-xl p-8 text-white transition-all duration-500 hover:shadow-2xl hover:scale-[1.02]">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-white/20 rounded-xl shadow-lg backdrop-blur-sm">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold ml-4">Contact Us</h2>
              </div>
              
              <p className="text-indigo-100 mb-8 text-lg">
                For accessibility support or to report accessibility issues, please contact us:
              </p>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <Mail className="w-8 h-8 text-white mb-4" />
                  <h4 className="font-semibold text-white mb-2">Email</h4>
                  <a 
                    href="mailto:info@call2lab.com" 
                    className="text-indigo-100 hover:text-white transition-colors duration-200 underline hover:no-underline"
                  >
                    info@call2lab.com
                  </a>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <MapPin className="w-8 h-8 text-white mb-4" />
                  <h4 className="font-semibold text-white mb-2">Address</h4>
                  <p className="text-indigo-100">Diamond Plaza, Parklands, Nairobi, Kenya</p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <Phone className="w-8 h-8 text-white mb-4" />
                  <h4 className="font-semibold text-white mb-2">Phone</h4>
                  <a 
                    href="tel:+254112148737" 
                    className="text-indigo-100 hover:text-white transition-colors duration-200 underline hover:no-underline"
                  >
                    +254 112 148 737
                  </a>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-gray-200">
          <div className="flex items-center justify-center space-x-2 text-gray-500">
            <Heart className="w-4 h-4" />
            <span>© {new Date().getFullYear()} Call2Lab Limited. Committed to accessibility for all.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accessibility;