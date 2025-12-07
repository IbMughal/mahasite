import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

import heroImage from '@assets/generated_images/modern_dental_office_interior.png';
import doctorImage from '@assets/generated_images/professional_dentist_portrait.png';
import malePatient from '@assets/generated_images/male_patient_testimonial_portrait.png';
import femalePatient from '@assets/generated_images/female_patient_testimonial_portrait.png';
import seniorPatient from '@assets/generated_images/senior_patient_testimonial_portrait.png';

import generalImg from '@assets/generated_images/general_dentistry_procedure.png';
import cosmeticImg from '@assets/generated_images/cosmetic_dentistry_treatment.png';
import orthodonticsImg from '@assets/generated_images/orthodontics_clear_aligners.png';
import pediatricImg from '@assets/generated_images/pediatric_dental_care.png';
import emergencyImg from '@assets/generated_images/dental_x-ray_emergency.png';
import whiteningImg from '@assets/generated_images/teeth_whitening_procedure.png';

export default function Home() {
  const scrollToContact = () => {
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const element = document.querySelector('#services');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen" data-testid="page-home">
      <Navigation onBookAppointment={scrollToContact} />
      
      <Hero 
        backgroundImage={heroImage}
        onBookAppointment={scrollToContact}
        onViewServices={scrollToServices}
      />
      
      <Services 
        serviceImages={{
          general: generalImg,
          cosmetic: cosmeticImg,
          orthodontics: orthodonticsImg,
          pediatric: pediatricImg,
          emergency: emergencyImg,
          whitening: whiteningImg
        }}
      />
      
      <About doctorImage={doctorImage} />
      
      <Testimonials 
        patientImages={{
          image1: malePatient,
          image2: femalePatient,
          image3: seniorPatient
        }}
      />
      
      <Contact />
      
      <Footer />
    </div>
  );
}
