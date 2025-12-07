import { Check, Award, GraduationCap, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface AboutProps {
  doctorName?: string;
  doctorTitle?: string;
  doctorImage: string;
  bio?: string;
  credentials?: string[];
  yearsExperience?: number;
}

// todo: remove mock data
export default function About({
  doctorName = "Dr. Sarah Mitchell",
  doctorTitle = "DDS, FAGD",
  doctorImage,
  bio = "With over 15 years of experience in comprehensive dental care, Dr. Mitchell is passionate about creating beautiful, healthy smiles. She believes in taking the time to understand each patient's unique needs and providing personalized treatment plans that prioritize comfort and long-term oral health.",
  credentials = [
    "Doctor of Dental Surgery, UCLA School of Dentistry",
    "Fellow, Academy of General Dentistry",
    "Member, American Dental Association",
    "Certified in Advanced Cosmetic Procedures",
    "Invisalign Preferred Provider"
  ],
  yearsExperience = 15
}: AboutProps) {
  return (
    <section 
      id="about" 
      className="py-20 md:py-28 bg-background"
      data-testid="section-about"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="relative">
            <div className="aspect-[3/4] rounded-md overflow-hidden">
              <img 
                src={doctorImage}
                alt={doctorName}
                className="w-full h-full object-cover"
                data-testid="img-doctor"
              />
            </div>
            
            <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-md shadow-lg hidden md:block">
              <div className="text-4xl font-heading font-bold">{yearsExperience}+</div>
              <div className="text-sm opacity-90">Years Experience</div>
            </div>
          </div>

          <div>
            <Badge variant="secondary" className="mb-4">
              About Us
            </Badge>
            
            <h2 
              className="font-heading font-semibold text-3xl md:text-4xl text-foreground mb-2"
              data-testid="text-doctor-name"
            >
              Meet {doctorName}
            </h2>
            
            <p className="text-accent font-medium text-lg mb-6">
              {doctorTitle}
            </p>
            
            <p 
              className="text-muted-foreground leading-relaxed mb-8"
              data-testid="text-doctor-bio"
            >
              {bio}
            </p>

            <div className="space-y-3 mb-8">
              {credentials.map((credential, index) => (
                <div 
                  key={index}
                  className="flex items-start gap-3"
                  data-testid={`text-credential-${index}`}
                >
                  <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{credential}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Award className="w-5 h-5 text-primary" />
                <span className="text-sm">Board Certified</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <GraduationCap className="w-5 h-5 text-primary" />
                <span className="text-sm">Continuing Education</span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <Heart className="w-5 h-5 text-primary" />
                <span className="text-sm">Patient-Centered Care</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
