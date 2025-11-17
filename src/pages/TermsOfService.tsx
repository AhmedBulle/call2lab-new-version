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

        {/* Animated Icons */}
        <div className="absolute top-20 left-10 animate-pulse">
          <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
            <Scale className="w-4 h-4 text-white" />
          </div>
        </div>
        <div className="absolute top-40 right-20 animate-pulse delay-300">
          <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center">
            <Shield className="w-3 h-3 text-white" />
          </div>
        </div>
        <div className="absolute bottom-20 left-1/4 animate-pulse delay-700">
          <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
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
                      ? 'bg-blue-100 text-blue-700 shadow-md' 
                      : 'text-gray-600 hover:text-blue-600 hover:bg-blue-50'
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
          
          {/* Section 1: Acceptance of Terms */}
          <section id="acceptance" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl shadow-lg">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Acceptance of Terms</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed mb-4">
                By accessing or using Call2Lab mobile application, operated by <strong>Call2Lab Limited</strong> (Company Registration Number: <em>Pending Registration</em>), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <p className="text-blue-800">
                  <strong>Important:</strong> These terms constitute a legally binding agreement between you and Call2Lab Limited, registered at Diamond Plaza, Parklands, Nairobi, Kenya.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: User Accounts */}
          <section id="accounts" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl shadow-lg">
                  <UserCheck className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">User Accounts</h2>
              </div>
              
              <div className="space-y-4">
                <p className="text-gray-700 leading-relaxed">
                  To use certain features of Call2Lab, you must create an account. You are responsible for:
                </p>
                <div className="grid md:grid-cols-2 gap-4">
                  {[
                    "Maintaining account confidentiality",
                    "Providing accurate information",
                    "All activities under your account",
                    "Notifying us of unauthorized access"
                  ].map((item, index) => (
                    <div key={index} className="flex items-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: Acceptable Use */}
          <section id="use" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-purple-500 to-pink-600 rounded-xl shadow-lg">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Acceptable Use</h2>
              </div>
              
              <p className="text-gray-700 mb-4 leading-relaxed">You agree not to:</p>
              <div className="space-y-3">
                {[
                  "Violate any laws or regulations",
                  "Infringe on intellectual property rights",
                  "Transmit harmful code or malware",
                  "Harass, abuse, or harm others",
                  "Interfere with service operations",
                  "Attempt unauthorized access to systems"
                ].map((item, index) => (
                  <div key={index} className="flex items-center p-3 bg-red-50 rounded-lg border border-red-100 hover:bg-red-100 transition-colors duration-300">
                    <Ban className="w-5 h-5 text-red-600 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 4: Intellectual Property */}
          <section id="property" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl shadow-lg">
                  <Scale className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Intellectual Property</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                All content, features, and functionality of Call2Lab, including but not limited to text, graphics, logos, and software, are owned by Call2Lab Limited and protected by international copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.
              </p>
            </div>
          </section>

          {/* Section 5: Limitation of Liability */}
          <section id="liability" className="group">
            <div className="bg-gradient-to-br from-yellow-500 to-orange-600 rounded-2xl shadow-xl p-8 text-white transition-all duration-500 hover:shadow-2xl hover:scale-[1.02]">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-white/20 rounded-xl shadow-lg backdrop-blur-sm">
                  <AlertTriangle className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold ml-4">Limitation of Liability</h2>
              </div>
              <p className="text-yellow-50 leading-relaxed mb-4">
                Call2Lab Limited provides services on an "as is" and "as available" basis. We do not warrant that:
              </p>
              <div className="space-y-3">
                {[
                  "Services will be uninterrupted or error-free",
                  "Results will be accurate or reliable",
                  "Defects will be corrected"
                ].map((item, index) => (
                  <div key={index} className="flex items-center p-3 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20">
                    <div className="w-2 h-2 bg-white rounded-full mr-3"></div>
                    <span className="text-yellow-50">{item}</span>
                  </div>
                ))}
              </div>
              <p className="text-yellow-50 leading-relaxed mt-4">
                To the maximum extent permitted by law, Call2Lab Limited shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of our services.
              </p>
            </div>
          </section>

          {/* Section 6: Termination */}
          <section id="termination" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-red-500 to-pink-600 rounded-xl shadow-lg">
                  <Ban className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Termination</h2>
              </div>
              <p className="text-gray-700 leading-relaxed">
                We reserve the right to suspend or terminate your access to Call2Lab at any time, with or without notice, for conduct that we believe violates these Terms of Service or is harmful to other users, us, or third parties, or for any other reason at our sole discretion. You may terminate your account at any time by contacting us.
              </p>
            </div>
          </section>

          {/* Section 7: Governing Law */}
          <section id="governing" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Governing Law</h2>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                These Terms of Service shall be governed by and construed in accordance with the laws of Kenya. Any disputes arising from these terms shall be subject to the exclusive jurisdiction of the courts of Kenya.
              </p>
              <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-4">
                <p className="text-indigo-800">
                  <strong>Changes to Terms:</strong> We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting. Your continued use of Call2Lab after changes constitutes acceptance of the modified terms.
                </p>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="group">
            <div className="bg-gradient-to-br from-slate-700 to-blue-900 rounded-2xl shadow-xl p-8 text-white transition-all duration-500 hover:shadow-2xl hover:scale-[1.02]">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-white/20 rounded-xl shadow-lg backdrop-blur-sm">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold ml-4">Contact Us</h2>
              </div>
              
              <p className="text-blue-100 mb-8 text-lg">
                Questions about our Terms of Service? Reach out to us.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <Mail className="w-8 h-8 text-white mb-4" />
                  <h4 className="font-semibold text-white mb-2">Email</h4>
                  <a 
                    href="mailto:info@call2lab.com" 
                    className="text-blue-100 hover:text-white transition-colors duration-200 underline hover:no-underline"
                  >
                    info@call2lab.com
                  </a>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <MapPin className="w-8 h-8 text-white mb-4" />
                  <h4 className="font-semibold text-white mb-2">Address</h4>
                  <p className="text-blue-100">Diamond Plaza, Parklands, Nairobi, Kenya</p>
                </div>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <Phone className="w-8 h-8 text-white mb-4" />
                  <h4 className="font-semibold text-white mb-2">Phone</h4>
                  <a 
                    href="tel:+254112148737" 
                    className="text-blue-100 hover:text-white transition-colors duration-200 underline hover:no-underline"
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
            <FileText className="w-4 h-4" />
            <span>© {new Date().getFullYear()} Call2Lab Limited. All rights reserved.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;