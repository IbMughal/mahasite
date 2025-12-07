import Testimonials from '../Testimonials';
import malePatient from '@assets/generated_images/male_patient_testimonial_portrait.png';
import femalePatient from '@assets/generated_images/female_patient_testimonial_portrait.png';
import seniorPatient from '@assets/generated_images/senior_patient_testimonial_portrait.png';

export default function TestimonialsExample() {
  return (
    <Testimonials 
      patientImages={{
        image1: malePatient,
        image2: femalePatient,
        image3: seniorPatient
      }}
    />
  );
}
