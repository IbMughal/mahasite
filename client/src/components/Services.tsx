import { useState } from "react";
import { ArrowRight } from "lucide-react";

interface Service {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
}

interface ServicesProps {
  title?: string;
  subtitle?: string;
  services?: Service[];
  serviceImages?: {
    general?: string;
    cosmetic?: string;
    orthodontics?: string;
    pediatric?: string;
    emergency?: string;
    whitening?: string;
  };
}

export default function Services({
  title = "Our Dental Services",
  subtitle = "Comprehensive care for your entire family",
  serviceImages
}: ServicesProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // todo: remove mock data
  const services: Service[] = [
    {
      id: "general",
      title: "General Dentistry",
      category: "PREVENTIVE CARE",
      description: "Comprehensive care including cleanings, exams, fillings, and preventive treatments to maintain your oral health.",
      image: serviceImages?.general || ""
    },
    {
      id: "cosmetic",
      title: "Cosmetic Dentistry",
      category: "SMILE ENHANCEMENT",
      description: "Transform your smile with veneers, bonding, and smile makeovers tailored to enhance your natural beauty.",
      image: serviceImages?.cosmetic || ""
    },
    {
      id: "orthodontics",
      title: "Orthodontics",
      category: "TEETH ALIGNMENT",
      description: "Straighten your teeth with traditional braces or clear aligners for a perfectly aligned, confident smile.",
      image: serviceImages?.orthodontics || ""
    },
    {
      id: "pediatric",
      title: "Pediatric Dentistry",
      category: "CHILDREN'S CARE",
      description: "Gentle, child-friendly dental care designed to make your little one's visit comfortable and fun.",
      image: serviceImages?.pediatric || ""
    },
    {
      id: "emergency",
      title: "Emergency Care",
      category: "URGENT TREATMENT",
      description: "Same-day appointments available for dental emergencies. We're here when you need us most.",
      image: serviceImages?.emergency || ""
    },
    {
      id: "whitening",
      title: "Teeth Whitening",
      category: "COSMETIC",
      description: "Professional whitening treatments that deliver dramatic, long-lasting results safely and effectively.",
      image: serviceImages?.whitening || ""
    }
  ];

  return (
    <section 
      id="services" 
      className="py-20 md:py-28 bg-[#1a2a3a]"
      data-testid="section-services"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className="font-heading font-semibold text-3xl md:text-4xl text-white mb-4"
            data-testid="text-services-title"
          >
            {title}
          </h2>
          <p className="text-white/70 text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const isHovered = hoveredId === service.id;
            
            return (
              <div
                key={service.id}
                className="relative aspect-[4/3] rounded-md overflow-hidden cursor-pointer group"
                onMouseEnter={() => setHoveredId(service.id)}
                onMouseLeave={() => setHoveredId(null)}
                data-testid={`card-service-${service.id}`}
              >
                {service.image && (
                  <img 
                    src={service.image}
                    alt={service.title}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                )}
                
                <div className={`absolute inset-0 transition-all duration-300 ${
                  isHovered 
                    ? "bg-gradient-to-t from-black/90 via-black/70 to-black/40" 
                    : "bg-gradient-to-t from-black/70 via-black/30 to-transparent"
                }`} />

                <div className="absolute inset-0 p-6 flex flex-col justify-between">
                  <p className="text-white/60 text-xs tracking-widest font-medium">
                    {service.category}
                  </p>

                  <div className={`transition-all duration-300 ${isHovered ? "transform -translate-y-4" : ""}`}>
                    <h3 className="font-heading font-semibold text-2xl text-white mb-3">
                      {service.title}
                    </h3>
                    
                    <div className={`transition-all duration-300 overflow-hidden ${
                      isHovered ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                    }`}>
                      <p className="text-white/80 text-sm leading-relaxed mb-4">
                        {service.description}
                      </p>
                      
                      <button 
                        className="flex items-center gap-3 text-white group/btn"
                        onClick={() => console.log(`Learn more about ${service.title}`)}
                        data-testid={`link-service-${service.id}`}
                      >
                        <span className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center group-hover/btn:bg-white/10 transition-colors">
                          <ArrowRight className="w-4 h-4" />
                        </span>
                        <span className="font-medium">Treatment</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
