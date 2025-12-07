import Services from '../Services';
import generalImg from '@assets/generated_images/general_dentistry_procedure.png';
import cosmeticImg from '@assets/generated_images/cosmetic_dentistry_treatment.png';
import orthodonticsImg from '@assets/generated_images/orthodontics_clear_aligners.png';
import pediatricImg from '@assets/generated_images/pediatric_dental_care.png';
import emergencyImg from '@assets/generated_images/dental_x-ray_emergency.png';
import whiteningImg from '@assets/generated_images/teeth_whitening_procedure.png';

export default function ServicesExample() {
  return (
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
  );
}
