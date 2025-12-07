import { Card } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Star, Quote } from "lucide-react";

interface Testimonial {
  id: string;
  name: string;
  treatment: string;
  quote: string;
  image?: string;
  rating: number;
}

interface TestimonialsProps {
  title?: string;
  subtitle?: string;
  testimonials?: Testimonial[];
}

// todo: remove mock data - images will be replaced with actual patient photos
const defaultTestimonials: Testimonial[] = [
  {
    id: "1",
    name: "Michael Thompson",
    treatment: "Dental Implants",
    quote: "Dr. Mitchell and her team made my implant procedure completely stress-free. The results are amazing - I can smile with confidence again!",
    rating: 5
  },
  {
    id: "2",
    name: "Jennifer Adams",
    treatment: "Invisalign Treatment",
    quote: "I was nervous about straightening my teeth as an adult, but the Invisalign process was seamless. Best decision I've ever made for my smile!",
    rating: 5
  },
  {
    id: "3",
    name: "Eleanor Martinez",
    treatment: "General Dentistry",
    quote: "After years of dental anxiety, I finally found a practice where I feel comfortable. The entire staff is warm, caring, and truly professional.",
    rating: 5
  }
];

interface TestimonialsComponentProps extends TestimonialsProps {
  patientImages?: {
    image1?: string;
    image2?: string;
    image3?: string;
  };
}

export default function Testimonials({
  title = "What Our Patients Say",
  subtitle = "Real experiences from real patients",
  testimonials = defaultTestimonials,
  patientImages
}: TestimonialsComponentProps) {
  const testimonialsWithImages = testimonials.map((t, i) => ({
    ...t,
    image: i === 0 ? patientImages?.image1 : i === 1 ? patientImages?.image2 : patientImages?.image3
  }));

  return (
    <section 
      id="testimonials" 
      className="py-20 md:py-28 bg-muted/50"
      data-testid="section-testimonials"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className="font-heading font-semibold text-3xl md:text-4xl text-foreground mb-4"
            data-testid="text-testimonials-title"
          >
            {title}
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonialsWithImages.map((testimonial) => (
            <Card 
              key={testimonial.id}
              className="p-6 relative"
              data-testid={`card-testimonial-${testimonial.id}`}
            >
              <Quote className="absolute top-4 right-4 w-8 h-8 text-primary/10" />
              
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star 
                    key={i} 
                    className="w-4 h-4 fill-yellow-400 text-yellow-400" 
                  />
                ))}
              </div>

              <p className="text-foreground leading-relaxed mb-6 italic">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-3">
                <Avatar>
                  {testimonial.image && (
                    <AvatarImage src={testimonial.image} alt={testimonial.name} />
                  )}
                  <AvatarFallback className="bg-primary/10 text-primary">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <div className="font-medium text-foreground">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {testimonial.treatment}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
