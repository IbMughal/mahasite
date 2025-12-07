import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { 
  MapPin, 
  Phone, 
  Clock, 
  Mail,
  Send,
  Shield
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface ContactInfo {
  address?: string;
  phone?: string;
  email?: string;
  hours?: { day: string; time: string }[];
}

interface ContactProps {
  title?: string;
  subtitle?: string;
  contactInfo?: ContactInfo;
}

// todo: remove mock data
const defaultContactInfo: ContactInfo = {
  address: "123 Dental Way, Suite 100, San Francisco, CA 94102",
  phone: "(555) 123-4567",
  email: "info@brightsmile.com",
  hours: [
    { day: "Monday - Thursday", time: "8:00 AM - 6:00 PM" },
    { day: "Friday", time: "8:00 AM - 4:00 PM" },
    { day: "Saturday", time: "9:00 AM - 2:00 PM" },
    { day: "Sunday", time: "Closed" }
  ]
};

export default function Contact({
  title = "Schedule Your Appointment",
  subtitle = "We're here to help you achieve your best smile",
  contactInfo = defaultContactInfo
}: ContactProps) {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    date: "",
    message: ""
  });

  const submitMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      const response = await apiRequest("POST", "/api/appointments", {
        name: data.name,
        email: data.email,
        phone: data.phone,
        preferredDate: data.date,
        message: data.message || null
      });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Request Submitted!",
        description: "We'll contact you shortly to confirm your appointment."
      });
      setFormData({ name: "", email: "", phone: "", date: "", message: "" });
    },
    onError: () => {
      toast({
        title: "Submission Failed",
        description: "Please try again or call us directly.",
        variant: "destructive"
      });
    }
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    submitMutation.mutate(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section 
      id="contact" 
      className="py-20 md:py-28 bg-gradient-to-br from-primary/90 to-accent/80"
      data-testid="section-contact"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 
            className="font-heading font-semibold text-3xl md:text-4xl text-white mb-4"
            data-testid="text-contact-title"
          >
            {title}
          </h2>
          <p className="text-white/85 text-lg max-w-2xl mx-auto">
            {subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <Card className="p-6 md:p-8" data-testid="form-appointment">
            <h3 className="font-heading font-semibold text-xl text-foreground mb-6">
              Request an Appointment
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    data-testid="input-name"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    data-testid="input-email"
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="(555) 123-4567"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    data-testid="input-phone"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date">Preferred Date</Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    data-testid="input-date"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message (Optional)</Label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your dental needs..."
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  data-testid="input-message"
                />
              </div>

              <Button 
                type="submit" 
                size="lg"
                className="w-full bg-[#FF6B6B] hover:bg-[#FF6B6B]/90 text-white border-[#FF6B6B]"
                disabled={submitMutation.isPending}
                data-testid="button-submit-appointment"
              >
                {submitMutation.isPending ? (
                  "Submitting..."
                ) : (
                  <>
                    <Send className="w-4 h-4 mr-2" />
                    Request Appointment
                  </>
                )}
              </Button>

              <p className="text-xs text-muted-foreground text-center flex items-center justify-center gap-1">
                <Shield className="w-3 h-3" />
                Your information is secure and will never be shared.
              </p>
            </form>
          </Card>

          <div className="text-white space-y-8">
            <div>
              <h3 className="font-heading font-semibold text-xl mb-6">
                Contact Information
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-md bg-white/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-medium mb-1">Address</div>
                    <p className="text-white/80" data-testid="text-address">
                      {contactInfo.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-md bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-medium mb-1">Phone</div>
                    <a 
                      href={`tel:${contactInfo.phone?.replace(/\D/g, '')}`}
                      className="text-white/80 hover:text-white transition-colors"
                      data-testid="link-contact-phone"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-md bg-white/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-medium mb-1">Email</div>
                    <a 
                      href={`mailto:${contactInfo.email}`}
                      className="text-white/80 hover:text-white transition-colors"
                      data-testid="link-contact-email"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5" />
                <h4 className="font-medium">Office Hours</h4>
              </div>
              
              <div className="space-y-2">
                {contactInfo.hours?.map((item, index) => (
                  <div 
                    key={index}
                    className="flex justify-between text-white/80"
                    data-testid={`text-hours-${index}`}
                  >
                    <span>{item.day}</span>
                    <span>{item.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white/10 rounded-md p-4 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-2">
                <Phone className="w-4 h-4 text-[#FF6B6B]" />
                <span className="font-medium">Emergency?</span>
              </div>
              <p className="text-white/80 text-sm">
                For dental emergencies, call us immediately. Same-day appointments available.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
