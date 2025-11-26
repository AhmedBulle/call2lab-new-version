import React, { useState, useEffect } from 'react';
import { FileText, UserCheck, Shield, AlertTriangle, Scale, Ban, Globe, Mail, Phone, MapPin } from 'lucide-react';

const TermsOfService = () => {
  const [activeSection, setActiveSection] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const sections = [
    { id: 'acceptance', title: 'Acceptance of Terms', icon: FileText },
    { id: 'accounts', title: 'User Accounts', icon: UserCheck },
    { id: 'use', title: 'Acceptable Use', icon: Shield },
    { id: 'property', title: 'Intellectual Property', icon: Scale },
    { id: 'liability', title: 'Limitation of Liability', icon: AlertTriangle },
    { id: 'termination', title: 'Termination', icon: Ban },
    { id: 'governing', title: 'Governing Law', icon: Globe },
    { id: 'contact', title: 'Contact Us', icon: Mail }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">

      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-slate-700 to-blue-900 text-white">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-700/80 to-blue-900/80"></div>
        </div>
        
        <div className={`relative max-w-6xl mx-auto px-6 py-20 transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="flex items-center justify-center mb-8">
            <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm">
              <FileText className="w-16 h-16 text-white" />
            </div>
          </div>
          
          <h1 className="text-5xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
            Terms of Service
          </h1>
          <p className="text-xl text-center text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Clear guidelines for using Call2Lab services. Please read these terms carefully.
          </p>
          <div className="text-center mt-6">
            <span className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full text-sm backdrop-blur-sm">
              <FileText className="w-4 h-4 mr-2" />
              Effective Date: {new Date().toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex overflow-x-auto space-x-6 scrollbar-hide">
            {sections.map((section) => {
              const IconComponent = section.icon;
              return (
                <button
                  key={section.id}
                  onClick={() => document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth' })}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-full whitespace-nowrap transition-all duration-300 hover:scale-105 ${
                    activeSection === section.id 
                      ? 'bg-blue-100 text-blue-700 shadow-md' 
                      : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
                  }`}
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

          {/* Section 1 */}
          <section id="acceptance">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl shadow-lg">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Acceptance of Terms</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                By accessing or using the Call2Lab mobile application operated by <strong>CALL2LAB LIMITED</strong>, 
                registered under the Companies Act, 2015, with Company Registration Number <strong>PVT-L51DKMZ6</strong>, 
                you agree to be bound by these Terms of Service.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-800">
                  <strong>Registered Address:</strong> Diamond Plaza, Parklands, Nairobi, Kenya.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2 */}
          <section id="accounts">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl shadow-lg">
                  <UserCheck className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">User Accounts</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                To access certain features, you must create an account. You are responsible for providing accurate information and maintaining the confidentiality of your login credentials.
              </p>
            </div>
          </section>

          {/* Section 3 */}
          <section id="use">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl shadow-lg">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Acceptable Use</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                Users must not violate laws, abuse the platform, or attempt unauthorized access. Harmful activities such as transmitting malicious code or interfering with system operations are strictly prohibited.
              </p>
            </div>
          </section>

          {/* Section 4 */}
          <section id="property">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl shadow-lg">
                  <Scale className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Intellectual Property</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                All content, branding, and software are the property of CALL2LAB LIMITED and protected under international IP laws.
              </p>
            </div>
          </section>

          {/* Section 5 */}
          <section id="liability">
            <div className="bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl shadow-xl p-8 text-white">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-white/20 rounded-xl shadow-lg">
                  <AlertTriangle className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold ml-4">Limitation of Liability</h2>
              </div>
              <p className="leading-relaxed">
                CALL2LAB LIMITED shall not be liable for indirect or consequential damages resulting from your use of the service.
              </p>
            </div>
          </section>

          {/* Section 6 */}
          <section id="termination">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-red-500 to-pink-600 rounded-xl shadow-lg">
                  <Ban className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Termination</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                We may suspend or terminate accounts that violate these terms.
              </p>
            </div>
          </section>

          {/* Section 7 */}
          <section id="governing">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Governing Law</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                These terms are governed by the laws of Kenya. Disputes fall under the jurisdiction of Kenyan courts.
              </p>
            </div>
          </section>

          {/* Section 8 */}
          <section id="contact">
            <div className="bg-gradient-to-br from-slate-700 to-blue-900 rounded-2xl shadow-xl p-8 text-white">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-white/20 rounded-xl">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold ml-4">Contact Us</h2>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                <div>
                  <Mail className="w-8 h-8 mb-2" />
                  info@call2lab.com
                </div>
                <div>
                  <MapPin className="w-8 h-8 mb-2" />
                  Diamond Plaza, Parklands, Nairobi
                </div>
                <div>
                  <Phone className="w-8 h-8 mb-2" />
                  +254 112 148 737
                </div>
              </div>
            </div>
          </section>

        </div>

        <div className="mt-16 pt-8 border-t border-gray-200 text-center text-gray-600">
          © {new Date().getFullYear()} CALL2LAB LIMITED. All rights reserved.
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
