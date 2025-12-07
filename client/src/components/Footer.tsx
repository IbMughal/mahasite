import { MapPin, Phone, Mail } from "lucide-react";
import { SiFacebook, SiInstagram, SiX } from "react-icons/si";

interface FooterProps {
  logo?: string;
  tagline?: string;
}

export default function Footer({
  logo = "Bright Smile Dental",
  tagline = "Creating beautiful, healthy smiles for our community since 2008."
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { label: "General Dentistry", href: "#services" },
    { label: "Cosmetic Dentistry", href: "#services" },
    { label: "Emergency Care", href: "#services" },
    { label: "About Dr. Mitchell", href: "#about" },
    { label: "Patient Testimonials", href: "#testimonials" },
  ];

  const handleLinkClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer 
      className="bg-[#2C3E50] text-white py-16"
      data-testid="section-footer"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-heading font-bold text-xl mb-4">
              {logo}
            </h3>
            <p className="text-white/70 leading-relaxed mb-6">
              {tagline}
            </p>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-md bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Facebook"
                data-testid="link-social-facebook"
              >
                <SiFacebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-md bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="Instagram"
                data-testid="link-social-instagram"
              >
                <SiInstagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-md bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                aria-label="X (Twitter)"
                data-testid="link-social-twitter"
              >
                <SiX className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => handleLinkClick(link.href)}
                    className="text-white/70 hover:text-white transition-colors"
                    data-testid={`link-footer-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">
              Contact Us
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-white/50" />
                <span className="text-white/70">
                  123 Dental Way, Suite 100<br />
                  San Francisco, CA 94102
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 flex-shrink-0 text-white/50" />
                <a 
                  href="tel:+15551234567" 
                  className="text-white/70 hover:text-white transition-colors"
                >
                  (555) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 flex-shrink-0 text-white/50" />
                <a 
                  href="mailto:info@brightsmile.com" 
                  className="text-white/70 hover:text-white transition-colors"
                >
                  info@brightsmile.com
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-semibold text-lg mb-4">
              Office Hours
            </h4>
            <ul className="space-y-2 text-white/70 text-sm">
              <li className="flex justify-between gap-4">
                <span>Mon - Thu</span>
                <span>8:00 AM - 6:00 PM</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Friday</span>
                <span>8:00 AM - 4:00 PM</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Saturday</span>
                <span>9:00 AM - 2:00 PM</span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Sunday</span>
                <span>Closed</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            {currentYear} {logo}. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-white/50">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Accessibility
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
