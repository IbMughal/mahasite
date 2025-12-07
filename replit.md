# Bright Smile Dental - Landing Page

## Overview
A professional dentistry landing page that showcases dental services and builds trust with potential patients. Inspired by the Klaas dentist template with a clean, trustworthy design.

## Project Architecture

### Frontend (React + Vite)
- **client/src/pages/Home.tsx** - Main landing page assembling all sections
- **client/src/components/** - Reusable components:
  - Navigation.tsx - Sticky header with smooth scroll navigation
  - Hero.tsx - Full-width hero with background image and CTAs
  - Services.tsx - Image-based service cards with hover effects (Klaas-inspired)
  - About.tsx - Doctor profile with credentials
  - Testimonials.tsx - Patient reviews with avatars
  - Contact.tsx - Appointment request form with API integration
  - Footer.tsx - 4-column footer with contact info

### Backend (Express)
- **server/routes.ts** - API endpoints:
  - POST /api/appointments - Create appointment request
  - GET /api/appointments - List all requests (admin)
- **server/storage.ts** - In-memory storage for appointment requests

### Shared
- **shared/schema.ts** - Drizzle schema + Zod validation for:
  - users (base template)
  - appointmentRequests (name, email, phone, preferredDate, message)

## Design System
- **Primary**: #2C5F2D (medical green) - CTAs, highlights
- **Secondary**: #4A90E2 (calming blue) - Section accents
- **Accent**: #FF6B6B (warm coral) - Submit buttons
- **Typography**: Poppins (headings), Inter (body)
- **Dark theme support** via CSS variables in index.css

## Key Features
- Responsive design (mobile, tablet, desktop)
- Smooth scroll navigation
- Image-based service cards with hover reveal
- Working appointment request form with validation
- Toast notifications for form feedback
- Professional photography throughout

## Running the Project
```bash
npm run dev
```
Starts Express server with Vite dev middleware on port 5000.

## Recent Changes
- 2024-12: Initial landing page implementation
- 2024-12: Updated Services section to Klaas-style image cards
- 2024-12: Added appointment request API with in-memory storage
