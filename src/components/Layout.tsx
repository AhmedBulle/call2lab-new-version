// src/components/Layout.tsx
import { ReactNode } from "react";
import { Link } from "react-router-dom";
import Header from "./Header";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react";

const Layout = ({ children }: { children: ReactNode }) => {
  const footerSections = [
    {
      title: "Laboratory Services",
      links: [
        { name: "Clinical Chemistry", path: "/services/clinical-chemistry" },
        { name: "Hematology", path: "/services/hematology" },
        { name: "Microbiology", path: "/services/microbiology" },
        { name: "Molecular Diagnostics", path: "/services/molecular-diagnostics" },
        { name: "Immunology", path: "/services/immunology" },
        { name: "Pathology", path: "/services/pathology" },
      ],
    },
    {
      title: "Patient Resources",
      links: [
        { name: "Test Directory", path: "/patients/test-directory" },
        { name: "Patient Portal", path: "/patients/portal" },
        { name: "Billing & Insurance", path: "/patients/billing" },
        { name: "Locations", path: "/patients/locations" },
        { name: "Appointment Scheduling", path: "/patients/appointments" },
        { name: "Results Delivery", path: "/patients/results" },
      ],
    },
    {
      title: "Healthcare Providers",
      links: [
        { name: "Test Catalog", path: "/providers/test-catalog" },
        { name: "Clinical Consultation", path: "/providers/consultation" },
        { name: "Reference Materials", path: "/providers/references" },
        { name: "Education Programs", path: "/providers/education" },
        { name: "Quality Assurance", path: "/providers/quality" },
        { name: "Technical Support", path: "/providers/support" },
      ],
    },
    {
      title: "About Call2Lab",
      links: [
        { name: "Our Mission", path: "/about/mission" },
        { name: "Leadership Team", path: "/about/team" },
        { name: "Careers", path: "/about/careers" },
        { name: "News & Updates", path: "/about/news" },
        { name: "Research & Innovation", path: "/about/research" },
        { name: "Quality Certifications", path: "/about/certifications" },
      ],
    },
  ];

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

      {/* New Footer */}
      <footer className="bg-foreground text-background">
        <div className="container mx-auto px-4 py-12">
          {/* Main footer content */}
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Company info */}
            <div className="lg:col-span-1">
              <div className="flex items-center space-x-2 mb-4">
                <a href="/" className="flex items-center group transition-all duration-300 hover:scale-105">
            <div className="flex flex-col items-center -space-y-0.5">
            <div className="transition-all duration-300">
              <img
                src="/call.png"
                alt="Call2Lab Logo"
                className="object-contain transition-all duration-300 h-6 w-auto sm:h-7"
              />
            </div>
            </div>
              </a>
                <span className="text-xl font-bold">Call2Lab</span>
              </div>
              <p className="text-background/70 text-sm mb-6">
                Leading provider of comprehensive laboratory testing services with a
                commitment to accuracy, speed, and patient care.
              </p>

              {/* Contact info */}
              <div className="space-y-3">
                <div className="flex items-center space-x-2 text-sm">
                  <Phone className="h-4 w-4 text-primary" />
                  <a 
                    href="tel:+254112148737" 
                    className="hover:text-primary transition-colors"
                  >
                    +254 112 148737
                  </a>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Mail className="h-4 w-4 text-primary" />
                <a
                     href="https://mail.google.com/mail/?view=cm&fs=1&to=calltolab@gmail.com"
                      target="_blank"
                              rel="noopener noreferrer"
                     className="hover:text-primary transition-colors"
                      >
                     info@call2lab.com
                  </a>

                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>Nationwide Network</span>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="mt-6">
                <p className="text-sm font-medium mb-3 text-background">Follow Us</p>
                <div className="flex space-x-3">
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
                        <div className="w-10 h-10 bg-background/10 hover:bg-primary rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110">
                          <IconComponent className="h-4 w-4 text-background/70 group-hover:text-primary-foreground transition-colors" />
                        </div>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Footer sections */}
            {footerSections.map((section) => (
              <div key={section.title}>
                <h3 className="font-semibold mb-4 text-background">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link 
                        to={link.path}
                        className="text-background/70 hover:text-background text-sm transition-all duration-200 hover:translate-x-1 inline-block"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Separator className="my-8 bg-background/20" />

          {/* Bottom footer */}
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-sm text-background/70 text-center md:text-left">
              © {new Date().getFullYear()} Call2Lab. All rights reserved. 
              <span className="mx-2">|</span>
              <Link to="/privacy" className="hover:text-background transition-colors">Privacy Policy</Link>
              <span className="mx-2">|</span>
              <Link to="/terms" className="hover:text-background transition-colors">Terms of Service</Link>
              <span className="mx-2">|</span>
              <Link to="/accessibility" className="hover:text-background transition-colors">Accessibility</Link>
            </div>

            {/* Additional contact info for mobile */}
            <div className="flex flex-col sm:flex-row items-center space-y-2 sm:space-y-0 sm:space-x-4 text-sm text-background/70">
              <span>Part of Hajaara Group</span>
              <span className="hidden sm:inline">•</span>
              <span>Serving East Africa Since 2010</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;