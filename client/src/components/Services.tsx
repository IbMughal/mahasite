import { Card } from "@/components/ui/card";
import { 
  Stethoscope, 
  Sparkles, 
  Smile, 
  Baby, 
  Clock, 
  Sun,
  ArrowRight,
  type LucideIcon
} from "lucide-react";

interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

interface ServicesProps {
  title?: string;
  subtitle?: string;
  services?: Service[];
}

// todo: remove mock data
const defaultServices: Service[] = [
  {
    id: "general",
    title: "General Dentistry",
    description: "Comprehensive care including cleanings, exams, fillings, and preventive treatments to maintain your oral health.",
    icon: Stethoscope
  },
  {
    id: "cosmetic",
    title: "Cosmetic Dentistry",
    description: "Transform your smile with veneers, bonding, and smile makeovers tailored to enhance your natural beauty.",
    icon: Sparkles
  },
  {
    id: "orthodontics",
    title: "Orthodontics",
    description: "Straighten your teeth with traditional braces or clear aligners for a perfectly aligned, confident smile.",
    icon: Smile
  },
  {
    id: "pediatric",
    title: "Pediatric Dentistry",
    description: "Gentle, child-friendly dental care designed to make your little one's visit comfortable and fun.",
    icon: Baby
  },
  {
    id: "emergency",
    title: "Emergency Care",
    description: "Same-day appointments available for dental emergencies. We're here when you need us most.",
    icon: Clock
  },
  {
    id: "whitening",
    title: "Teeth Whitening",
    description: "Professional whitening treatments that deliver dramatic, long-lasting results safely and effectively.",
    icon: Sun
  }
];

export default function Services({
  title = "Our Dental Services",
  subtitle = "Comprehensive care for your entire family",
  services = defaultServices
}: ServicesProps) {
  return (
    <section 
      id="services" 
      className="py-20 md:py-28 bg-muted/50"
      data-testid="section-services"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className="font-heading font-semibold text-3xl md:text-4xl text-foreground mb-4"
            data-testid="text-services-title"
          >
            {title}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card 
              key={service.id}
              className="p-6 hover-elevate group cursor-pointer transition-all duration-300"
              data-testid={`card-service-${service.id}`}
            >
              <div className="w-12 h-12 rounded-md bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <service.icon className="w-6 h-6 text-primary" />
              </div>
              
              <h3 className="font-heading font-semibold text-xl text-foreground mb-3">
                {service.title}
              </h3>
              
              <p className="text-muted-foreground leading-relaxed mb-4">
                {service.description}
              </p>
              
              <button 
                className="flex items-center gap-2 text-accent font-medium text-sm group-hover:gap-3 transition-all"
                onClick={() => console.log(`Learn more about ${service.title}`)}
                data-testid={`link-service-${service.id}`}
              >
                Learn More
                <ArrowRight className="w-4 h-4" />
              </button>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
