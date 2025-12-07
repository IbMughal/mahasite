# Professional Dentistry Landing Page - Design Guidelines

## Design Approach
Reference-based approach inspired by the Klaas dentist template (https://klaas-dentist-template.webflow.io/) and modern healthcare platforms like SmileDirectClub. Focus on building trust through clean professionalism, generous white space, and credibility signals.

## Color Palette (User-Specified)
- **Primary**: #2C5F2D (medical green) - CTAs, key highlights
- **Secondary**: #4A90E2 (calming blue) - section accents, links
- **Accent**: #FF6B6B (warm coral) - secondary CTAs, highlights
- **Background**: #FFFFFF (clean white) - main backgrounds
- **Text**: #2C3E50 (professional dark) - body text
- **Neutral**: #F8F9FA (light grey) - section alternates, subtle backgrounds

## Typography
- **Primary Font**: Poppins (headings, navigation) - weights 400, 600, 700
- **Secondary Font**: Inter (body text, buttons) - weights 400, 500, 600
- **Hierarchy**:
  - H1: 3.5rem/4rem (desktop/mobile), Poppins 700
  - H2: 2.5rem/3rem, Poppins 600
  - H3: 1.75rem/2rem, Poppins 600
  - Body: 1.125rem, Inter 400
  - Small: 0.875rem, Inter 400

## Layout System
- **Container**: max-w-7xl with px-6
- **Spacing Units**: Use Tailwind units 4, 8, 12, 16, 20, 24, 32 for consistent rhythm
- **Section Padding**: py-16 (mobile), py-24 (desktop)
- **Grid System**: 12-column grid, 2-column layouts for services/features, 3-column for testimonials

## Page Sections & Components

### Navigation
Sticky header with white background, shadow on scroll. Logo left, navigation center (Services, About, Testimonials, Contact), appointment button right in primary green. Mobile: hamburger menu.

### Hero Section
Full-width with professional dental practice image showing modern, welcoming office or smiling dentist. Overlay with semi-transparent gradient (white to transparent). Left-aligned content with:
- Practice name (H1)
- Compelling tagline
- 2-3 line description
- Dual CTAs: Primary "Book Appointment" (green with blur background), Secondary "Our Services" (outlined)
- Trust indicator: "Trusted by 5,000+ patients" with star rating

### Services Section
Neutral #F8F9FA background. Grid of 6 service cards (3 columns desktop, 2 tablet, 1 mobile):
- Icon (Heroicons medical/dental themed)
- Service name (H3)
- Brief description
- "Learn More" link in secondary blue

Services: General Dentistry, Cosmetic Dentistry, Orthodontics, Pediatric Dentistry, Emergency Care, Teeth Whitening

### About Section
White background, 2-column layout (image left, content right):
- Professional photo of dentist in clinical setting
- "Meet Dr. [Name]" heading
- Credentials and certifications (bullet list with checkmarks)
- Practice philosophy paragraph
- Years of experience highlight
- Professional associations logos/badges

### Testimonials Section
Light grey background, 3-column card layout:
- Patient photo placeholder
- 5-star rating
- Quote in italics
- Patient name and treatment type
- Rotating carousel on mobile

### Contact/Appointment Section
Gradient background (primary to secondary), 2-column layout:
- **Left**: Appointment request form
  - Fields: Name, Email, Phone, Preferred Date, Message
  - Large submit button in coral accent
  - Privacy assurance text
- **Right**: Practice information
  - Address with map icon
  - Phone with click-to-call
  - Hours of operation
  - Embedded map (placeholder div)

### Footer
Dark background (#2C3E50), 4-column layout:
- Logo and tagline
- Quick links (Services, About, Privacy)
- Contact information
- Social media icons
- Bottom bar: Copyright, designed by credit

## Images

### Hero Image
Large, professional photograph showing:
- Modern dental office interior with natural light, OR
- Friendly dentist with patient interaction showing trust and comfort
- High-quality, bright, clean aesthetic
- Positioned as full-width background with overlay

### About Section Image
Professional headshot or action shot of dentist:
- Clinical setting showing expertise
- Approachable, confident expression
- Professional attire
- High-resolution portrait

### Service Section Icons
Use Heroicons outline style for consistency:
- tooth, shield-check, sparkles, face-smile, clock, beaker

## Trust Elements
- Certification badges (ADA, state dental board)
- Insurance logos accepted
- "Accepting new patients" banner
- Emergency contact prominently displayed
- Security/privacy assurance on form

## Interactions
- Smooth scroll to sections
- Form validation with inline error states
- Hover states on service cards (subtle lift shadow)
- Mobile menu slide-in animation
- Buttons: blur background when over images, standard states otherwise

## Responsive Behavior
- Hero: Stack content vertically on mobile, reduce heading sizes
- Services: 3→2→1 column progression
- About: Stack image above content on mobile
- Contact: Stack form above information on mobile
- Navigation: Collapse to hamburger menu below 768px