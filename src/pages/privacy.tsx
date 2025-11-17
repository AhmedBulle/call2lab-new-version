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

        {/* Animated Security Icons */}
        <div className="absolute top-20 left-10 animate-pulse">
          <div className="w-8 h-8 bg-white/10 rounded-full flex items-center justify-center">
            <Lock className="w-4 h-4 text-white" />
          </div>
        </div>
        <div className="absolute top-40 right-20 animate-pulse delay-300">
          <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center">
            <Shield className="w-3 h-3 text-white" />
          </div>
        </div>
        <div className="absolute bottom-20 left-1/4 animate-pulse delay-700">
          <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center">
            <UserCheck className="w-5 h-5 text-white" />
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
            <div className="bg-white rounded-2xl shadow-xl p-8 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4 bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
                  Introduction
                </h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                Call2Lab, operated by <strong>Call2Lab Limited</strong> (Company Registration Number:<em> Pending Registration </em> ) ("<strong>we</strong>," "<strong>our</strong>," or "<strong>us</strong>") is committed to protecting your privacy with industry-leading security measures. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile 
                application and related services. We believe in transparency and your right to understand exactly how your data is handled.
              </p>
              
              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-900 mb-2">Legal Entity Information</h3>
                <div className="space-y-2 text-blue-800">
                  <p><strong>Legal Name:</strong> Call2Lab Limited</p>
                  <p><strong>Registration Number:</strong> <em>Pending Company Registration</em></p>
                  <p><strong>Registered Address:</strong> Sunny Plaza, Parklands, Nairobi, Kenya</p>
                </div>
              </div>
            </div>
          </section>

          {/* Section 2: Information We Collect */}
          <section id="collect" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-green-500 to-teal-600 rounded-xl shadow-lg">
                  <Eye className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Information We Collect</h2>
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                  <div className="flex items-center mb-4">
                    <Users className="w-6 h-6 text-blue-600 mr-3" />
                    <h3 className="text-xl font-semibold text-blue-900">Personal Information</h3>
                  </div>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-center"><div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>Name and contact information</li>
                    <li className="flex items-center"><div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>Account credentials</li>
                    <li className="flex items-center"><div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>Profile information</li>
                    <li className="flex items-center"><div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>Communication preferences</li>
                  </ul>
                </div>
                
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-100">
                  <div className="flex items-center mb-4">
                    <FileText className="w-6 h-6 text-purple-600 mr-3" />
                    <h3 className="text-xl font-semibold text-purple-900">Usage Information</h3>
                  </div>
                  <ul className="space-y-3 text-gray-700">
                    <li className="flex items-center"><div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>Device information and identifiers</li>
                    <li className="flex items-center"><div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>App usage statistics</li>
                    <li className="flex items-center"><div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>Log files and crash reports</li>
                    <li className="flex items-center"><div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>Location data (if permitted)</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* Section 3: How We Use Your Information */}
          <section id="use" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-orange-500 to-red-600 rounded-xl shadow-lg">
                  <FileText className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">How We Use Your Information</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { icon: Shield, title: "Service Provision", desc: "To provide and maintain our services" },
                  { icon: UserCheck, title: "User Experience", desc: "To improve user experience and app functionality" },
                  { icon: Mail, title: "Communication", desc: "To communicate with you about updates and support" },
                  { icon: Lock, title: "Security", desc: "To ensure security and prevent fraud" },
                  { icon: FileText, title: "Compliance", desc: "To comply with legal obligations" },
                  { icon: Eye, title: "Analytics", desc: "To analyze usage patterns and optimize performance" }
                ].map((item, index) => (
                  <div key={index} className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-6 border border-gray-100 hover:border-blue-200 transition-all duration-300">
                    <div className="flex items-center mb-3">
                      <item.icon className="w-6 h-6 text-blue-600 mr-3" />
                      <h4 className="font-semibold text-gray-900">{item.title}</h4>
                    </div>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 4: Information Sharing */}
          <section id="sharing" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-teal-500 to-cyan-600 rounded-xl shadow-lg">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Information Sharing</h2>
              </div>
              
              <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl p-6 mb-6">
                <div className="flex items-center mb-3">
                  <AlertTriangle className="w-6 h-6 text-red-600 mr-3" />
                  <h3 className="text-lg font-semibold text-red-900">We Never Sell Your Data</h3>
                </div>
                <p className="text-red-800">Call2Lab Limited does not sell, trade, or rent your personal information to third parties under any circumstances.</p>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">We may share your information only in these specific circumstances:</h3>
              <div className="space-y-4">
                {[
                  "With your explicit consent",
                  "To comply with legal requirements",
                  "To protect our rights and safety",
                  "With trusted service providers who assist in app operations",
                  "In case of business merger or acquisition"
                ].map((item, index) => (
                  <div key={index} className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors duration-300">
                    <div className="w-3 h-3 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mr-4"></div>
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Section 5: Data Security */}
          <section id="security" className="group">
            <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-2xl shadow-xl p-8 text-white transition-all duration-500 hover:shadow-2xl hover:scale-[1.02]">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-white/20 rounded-xl shadow-lg backdrop-blur-sm">
                  <Lock className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold ml-4">Data Security</h2>
              </div>
              
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                {[
                  { icon: Shield, title: "Encryption", desc: "End-to-end encryption for all data transmission" },
                  { icon: Lock, title: "Access Control", desc: "Multi-factor authentication and role-based access" },
                  { icon: Eye, title: "Monitoring", desc: "24/7 security monitoring and threat detection" }
                ].map((item, index) => (
                  <div key={index} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                    <item.icon className="w-8 h-8 text-white mb-3" />
                    <h4 className="font-semibold text-white mb-2">{item.title}</h4>
                    <p className="text-blue-100 text-sm">{item.desc}</p>
                  </div>
                ))}
              </div>
              
              <p className="text-blue-100 leading-relaxed">
                Call2Lab Limited implements enterprise-grade security measures to protect your personal information against 
                unauthorized access, alteration, disclosure, or destruction. While no method of transmission 
                over the internet is 100% secure, we use industry best practices to safeguard your data.
              </p>
            </div>
          </section>

          {/* Section 7: Your Rights */}
          <section id="rights" className="group">
            <div className="bg-white rounded-2xl shadow-xl p-8 transition-all duration-500 hover:shadow-2xl hover:scale-[1.02] border border-gray-100">
              <div className="flex items-center mb-6">
                <div className="p-3 bg-gradient-to-r from-emerald-500 to-green-600 rounded-xl shadow-lg">
                  <UserCheck className="w-8 h-8 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 ml-4">Your Rights</h2>
              </div>
              
              <p className="text-lg text-gray-700 mb-6">You have complete control over your personal data. Here are your rights:</p>
              
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  "Access to your personal information",
                  "Correction of inaccurate data",
                  "Deletion of your personal information",
                  "Restriction of processing",
                  "Data portability",
                  "Withdrawal of consent"
                ].map((right, index) => (
                  <div key={index} className="flex items-center p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-100 hover:border-green-200 transition-colors duration-300">
                    <UserCheck className="w-5 h-5 text-green-600 mr-3" />
                    <span className="text-gray-700 font-medium">{right}</span>
                  </div>
                ))}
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
                Have questions about our privacy practices? We're here to help and ensure complete transparency.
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
            <Shield className="w-4 h-4" />
            <span>© {new Date().getFullYear()} Call2Lab Limited. All rights reserved. Your privacy is protected.</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;