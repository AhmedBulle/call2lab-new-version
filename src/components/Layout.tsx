// src/components/Layout.tsx
import { ReactNode } from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Layout = ({ children }: { children: ReactNode }) => {
  const socialLinks = [
    {
      name: "Facebook",
      icon: Facebook,
      url: "https://www.facebook.com/share/1EPqxsoivr/",
      label: "Follow us on Facebook"
    },
    {
      name: "Twitter",
      icon: Twitter,
      url: "https://www.twitter.com/call2lab",
      label: "Follow us on Twitter"
    },
    {
      name: "LinkedIn",
      icon: Linkedin,
      url: "https://www.linkedin.com/company/call2lab",
      label: "Connect with us on LinkedIn"
    },
    {
      name: "Instagram",
      icon: Instagram,
      url: "https://www.instagram.com/call2lab?igsh=cTJ4bHkzb3U4YXVi",
      label: "Follow us on Instagram"
    },
    {
      name: "TikTok",
      icon: () => (
        <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-.88-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
        </svg>
      ),
      url: "https://www.tiktok.com/@call2lab?_r=1&_d=ef33385gkflldf&sec_uid=MS4wLjABAAAAstH2h3opsNmAPm6tWU50B-AR_cs6DC6lTixuM6BK4W74RMkpjaH59E9WSKRP9xMt&share_author_id=6954690745874891781&sharer_language=en&source=h5_m&u_code=di834ag7ec618f&timestamp=1755852032&user_id=6954690745874891781&sec_user_id=MS4wLjABAAAAstH2h3opsNmAPm6tWU50B-AR_cs6DC6lTixuM6BK4W74RMkpjaH59E9WSKRP9xMt&item_author_type=1&utm_source=more&utm_campaign=client_share&utm_medium=android&share_iid=7540963234658191110&share_link_id=67909d73-a760-4ab7-9d18-2343e992f724&share_app_id=1233&ugbiz_name=ACCOUNT&ug_btm=b8727%2Cb7360&social_share_type=5&enable_checksum=1",
      label: "Follow us on TikTok"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />
      <main className="flex-grow">{children}</main>

      {/* Simple Footer */}
      <footer className="bg-slate-900 text-white">
        <div className="container mx-auto px-4 py-12">
          {/* Main footer content */}
          <div className="grid md:grid-cols-2 gap-12 mb-8">
            {/* About Call2Lab Section */}
         <div>
  <div className="flex flex-col items-center sm:items-start mb-4 space-y-3">
    <a href="/" className="flex items-center group transition-all duration-300 hover:scale-105">
      <div className="flex flex-col items-center">
        <img
          src="/call.png"
          alt="Call2Lab Logo"
          className="object-contain transition-all duration-300 h-12 w-auto sm:h-14 md:h-16"
        />
      </div>
    </a>
    <span className="text-2xl sm:text-xl font-bold text-center sm:text-left">Call2Lab</span>
  </div>
  <p className="text-gray-300 text-sm mb-6 leading-relaxed text-center sm:text-left">
    Leading provider of comprehensive laboratory testing services with a
    commitment to accuracy, speed, and patient care.
  </p>


              {/* Contact info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-sm">
                  <div className="bg-emerald-600/20 p-2 rounded-lg">
                    <Phone className="h-4 w-4 text-emerald-400" />
                  </div>
                  <a 
                    href="tel:+254112148737" 
                    className="hover:text-emerald-400 transition-colors"
                  >
                    +254 112 148737
                  </a>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <div className="bg-emerald-600/20 p-2 rounded-lg">
                    <Mail className="h-4 w-4 text-emerald-400" />
                  </div>
                  <a
                    href="https://mail.google.com/mail/?view=cm&fs=1&to=info@call2lab.com"
  target="_blank"
  rel="noopener noreferrer"
  className="hover:text-emerald-400 transition-colors"
>
  info@call2lab.com
</a>
                </div>
                <div className="flex items-center space-x-3 text-sm">
                  <div className="bg-emerald-600/20 p-2 rounded-lg">
                    <MapPin className="h-4 w-4 text-emerald-400" />
                  </div>
                  <span className="text-gray-300">Nationwide Network</span>
                </div>
              </div>
            </div>

            {/* Social Media Section */}
            <div>
              <h3 className="font-semibold mb-4 text-lg">Connect With Us</h3>
              <p className="text-gray-300 text-sm mb-6">
                Stay updated with our latest news and health tips
              </p>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => {
                  const IconComponent = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group"
                      aria-label={social.label}
                    >
                      <div className="w-12 h-12 bg-slate-800 hover:bg-emerald-600 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                        <IconComponent className="h-5 w-5 text-gray-300 group-hover:text-white transition-colors" />
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="border-t border-slate-700 my-8"></div>

          {/* Bottom footer */}
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-gray-400">
            <div className="text-center md:text-left">
              © {new Date().getFullYear()} Call2Lab. All rights reserved.
            </div>
            
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/privacy" className="hover:text-emerald-400 transition-colors">
                Privacy Policy
              </Link>
              <span>•</span>
              <Link to="/terms" className="hover:text-emerald-400 transition-colors">
                Terms of Service
              </Link>
              <span>•</span>
              <Link to="/accessibility" className="hover:text-emerald-400 transition-colors">
                Accessibility
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;