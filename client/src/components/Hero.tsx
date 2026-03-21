import { Button } from "@/components/ui/button";
import { Star, Check } from "lucide-react";

interface HeroProps {
  title?: string;
  subtitle?: string;
  description?: string;
  backgroundImage: string;
  onBookAppointment?: () => void;
  onViewServices?: () => void;
}

export default function Hero({
  title = "Your Smile Deserves the Best Care",
  subtitle = "Magnolia Dental",
  description = "Experience exceptional dental care in a comfortable, welcoming environment. Our team of skilled professionals is dedicated to giving you the healthy, beautiful smile you deserve.",
  backgroundImage,
  onBookAppointment,
  onViewServices,
}: HeroProps) {
  return (
    <section
      className="relative min-h-screen flex items-center"
      data-testid="section-hero"
    >
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 md:py-40">
        <div className="max-w-2xl">
          <p className="text-white/90 font-medium mb-4 tracking-wide uppercase text-sm">
            {subtitle}
          </p>

          <h1
            className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6"
            data-testid="text-hero-title"
          >
            {title}
          </h1>

          <p
            className="text-white/85 text-lg md:text-xl leading-relaxed mb-8"
            data-testid="text-hero-description"
          >
            {description}
          </p>

          <div className="flex flex-wrap items-center gap-4 mb-10">
            <Button
              size="lg"
              onClick={onBookAppointment}
              className="text-base px-8"
              data-testid="button-hero-book"
            >
              Book Appointment
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={onViewServices}
              className="text-base px-8 bg-white/10 border-white/30 text-white hover:bg-white/20 backdrop-blur-sm"
              data-testid="button-hero-services"
            >
              Our Services
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-white/90">
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-yellow-400 text-yellow-400"
                  />
                ))}
              </div>
              <span className="text-sm font-medium">5.0 Rating</span>
            </div>
            <div className="hidden sm:block w-px h-4 bg-white/30" />
            <div className="flex items-center gap-2">
              <Check className="w-4 h-4 text-primary" />
              <span className="text-sm">Trusted by 5,000+ Patients</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
