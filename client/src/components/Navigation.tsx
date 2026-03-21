import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

interface NavigationProps {
  logo?: string;
  navItems?: NavItem[];
  onBookAppointment?: () => void;
}

export default function Navigation({
  logo = "Magnolia Dental",
  navItems = [
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact", href: "#contact" },
  ],
  onBookAppointment,
}: NavigationProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-background/95 backdrop-blur-sm shadow-md"
          : "bg-transparent"
      }`}
      data-testid="navigation-header"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a
            href="#"
            className="font-heading font-bold text-xl md:text-2xl text-primary"
            data-testid="link-logo"
          >
            {logo}
          </a>

          <nav
            className="hidden md:flex items-center gap-8"
            data-testid="nav-desktop"
          >
            {navItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleNavClick(item.href)}
                className={`hover:text-primary transition-colors font-medium ${
                  isScrolled ? "text-slate-900" : "text-white"
                }`}
                data-testid={`link-nav-${item.label.toLowerCase()}`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="tel:+17344221332"
              className={`flex items-center gap-2 hover:text-foreground transition-colors ${
                isScrolled ? "text-slate-900" : "text-white"
              }`}
              data-testid="link-phone"
            >
              <Phone className="w-4 h-4" />
              <span
                className={`text-sm font-medium ${
                  isScrolled ? "text-slate-900" : "text-white"
                }`}
              >
                734-422-1332
              </span>
            </a>
            <Button
              onClick={onBookAppointment}
              data-testid="button-book-appointment-nav"
            >
              Book Appointment
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-mobile-menu"
          >
            {isMobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </Button>
        </div>
      </div>

      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-background border-b transition-all duration-300 ${
          isMobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        data-testid="nav-mobile"
      >
        <div className="px-6 py-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleNavClick(item.href)}
              className="text-white hover:text-primary transition-colors font-medium text-left py-2"
              data-testid={`link-nav-mobile-${item.label.toLowerCase()}`}
            >
              {item.label}
            </button>
          ))}
          <Button
            className="w-full mt-2"
            onClick={() => {
              setIsMobileMenuOpen(false);
              onBookAppointment?.();
            }}
            data-testid="button-book-appointment-mobile"
          >
            Book Appointment
          </Button>
        </div>
      </div>
    </header>
  );
}
