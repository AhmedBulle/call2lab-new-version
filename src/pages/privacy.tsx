import React, { useState, useEffect } from 'react';
import { Shield, Lock, Eye, Users, FileText, Globe, UserCheck, AlertTriangle, Mail, Phone, MapPin } from 'lucide-react';

const PrivacyPolicy = () => {
  const [activeSection, setActiveSection] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const sections = [
    { id: 'intro', title: 'Introduction', icon: Shield },
    { id: 'collect', title: 'Information We Collect', icon: Eye },
    { id: 'use', title: 'How We Use Your Information', icon: FileText },
    { id: 'sharing', title: 'Information Sharing', icon: Users },
    { id: 'security', title: 'Data Security', icon: Lock },
    { id: 'retention', title: 'Data Retention', icon: Globe },
    { id: 'rights', title: 'Your Rights', icon: UserCheck },
    { id: 'children', title: 'Children\'s Privacy', icon: Shield },
    { id: 'third-party', title: 'Third-Party Services', icon: Globe },
    { id: 'transfers', title: 'International Data Transfers', icon: Globe },
    { id: 'changes', title: 'Changes to This Policy', icon: AlertTriangle },
    { id: 'contact', title: 'Contact Us', icon: Mail }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 to-purple-700 text-white">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-black opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/80 to-purple-700/80"></div>
        </div>
        
        <div className={`relative max-w-6xl mx-auto px-6 py-20 transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="flex items-center justify-center mb-8">
            <div className="p-4 bg-white/20 rounded-full backdrop-blur-sm">
              <Shield className="w-16 h-16 text-white" />
            </div>
          </div>
          
          <h1 className="text-5xl font-bold text-center mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-100">
            Privacy Policy
          </h1>
          <p className="text-xl text-center text-blue-100 max-w-3xl mx-auto leading-relaxed">
            Your privacy is our priority. We're committed to protecting your data with enterprise-grade security and transparent practices.
          </p>

          <div className="text-center mt-6">
            <span className="inline-flex items-center px-4 py-2 bg-white/20 rounded-full text-sm backdrop-blur-sm">
              <Lock className="w-4 h-4 mr-2" />
              Last updated: {new Date().toLocaleDateString()}
            </span>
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
        <div className="space-y-16">
          
          {/* Section 1: Introduction */}
          <section id="intro" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Introduction</h2>
              </div>

              <p className="text-lg text-gray-700 leading-relaxed">
                This Privacy Policy explains how Call2Lab Limited ("we", "our", "us") collects, uses, and protects your personal information. 
                Call2Lab Limited is a legally registered entity under the Companies Act, 2015 in Kenya.
              </p>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Legal Entity Information</h3>
                <div className="space-y-2 text-blue-800">
                  <p><strong>Legal Name:</strong> CALL2LAB LIMITED</p>
                  <p><strong>Registration Number:</strong> PVT-L51DKMZ6</p>
                  <p><strong>Date of Incorporation:</strong> 06 November 2025</p>
                  <p><strong>Registered Address:</strong> Diamond Plaza, Parklands, Nairobi, Kenya</p>
                </div>
              </div>
            </div>
          </section>


          {/* Section 2: Information We Collect */}
          <section id="collect" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-green-500 to-teal-600 rounded-xl shadow-lg">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Information We Collect</h2>
              </div>

              <p className="text-gray-700 mb-6">We collect the following types of data:</p>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                  <div className="flex items-center mb-4">
                    <Users className="w-6 h-6 text-blue-600 mr-3" />
                    <h3 className="text-xl font-semibold text-blue-900">Personal Information</h3>
                  </div>
                  <ul className="space-y-3 text-gray-700">
                    <li>Name and contact information</li>
                    <li>Account credentials</li>
                    <li>Profile details</li>
                    <li>Communication preferences</li>
                  </ul>
                </div>

                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100">
                  <div className="flex items-center mb-4">
                    <FileText className="w-6 h-6 text-purple-600 mr-3" />
                    <h3 className="text-xl font-semibold text-purple-900">Usage Information</h3>
                  </div>
                  <ul className="space-y-3 text-gray-700">
                    <li>Device information</li>
                    <li>App usage statistics</li>
                    <li>Crash logs</li>
                    <li>Location data (if permitted)</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>


          {/* Section 3: How We Use Your Information */}
          <section id="use" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl shadow-lg">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">How We Use Your Information</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <Shield className="w-6 h-6 text-blue-600 mb-3" />
                  <h4 className="font-semibold text-gray-900">Service Delivery</h4>
                  <p className="text-sm text-gray-600">To operate and maintain the Call2Lab application.</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <UserCheck className="w-6 h-6 text-blue-600 mb-3" />
                  <h4 className="font-semibold text-gray-900">User Experience</h4>
                  <p className="text-sm text-gray-600">To personalize and enhance your usage experience.</p>
                </div>

                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <Mail className="w-6 h-6 text-blue-600 mb-3" />
                  <h4 className="font-semibold text-gray-900">Communication</h4>
                  <p className="text-sm text-gray-600">To send updates and customer support messages.</p>
                </div>
              </div>
            </div>
          </section>

          {/* Section: Contact */}
          <section id="contact" className="group">
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl shadow-xl p-8 text-white">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-white/20 rounded-xl shadow-lg">
                  <Mail className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold ml-4">Contact Us</h2>
              </div>

              <p className="text-indigo-100 mb-8 text-lg">If you have any questions about this Privacy Policy, reach out to us:</p>

              <div className="grid md:grid-cols-3 gap-6">

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <Mail className="w-8 h-8 text-white mb-4" />
                  <h4 className="font-semibold mb-2">Email</h4>
                  <a href="mailto:info@call2lab.com" className="underline text-indigo-100 hover:text-white">
                    info@call2lab.com
                  </a>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <MapPin className="w-8 h-8 text-white mb-4" />
                  <h4 className="font-semibold mb-2">Address</h4>
                  <p>Diamond Plaza, Parklands, Nairobi, Kenya</p>
                </div>

                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <Phone className="w-8 h-8 text-white mb-4" />
                  <h4 className="font-semibold mb-2">Phone</h4>
                  <a href="tel:+254112148737" className="underline text-indigo-100 hover:text-white">
                    +254 112 148 737
                  </a>
                </div>

              </div>
            </div>
          </section>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-gray-200 text-center text-gray-600">
          © {new Date().getFullYear()} CALL2LAB LIMITED. All rights reserved.
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
