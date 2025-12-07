import Hero from '../Hero';
import heroImage from '@assets/generated_images/modern_dental_office_interior.png';

export default function HeroExample() {
  return (
    <Hero 
      backgroundImage={heroImage}
      onBookAppointment={() => console.log('Book appointment clicked')}
      onViewServices={() => console.log('View services clicked')}
    />
  );
}
