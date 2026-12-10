# AKAM Physiotherapy Centre Website

Modern, responsive five-page healthcare website for **AKAM Physiotherapy Centre** (Sundarapuram, Coimbatore, Tamil Nadu | Phone: `9488505059`, `9487720977`).

**Brand Statement:** *Healing Starts At Home. Healing Starts At AKAM.*  
**Treatment Philosophy:** *Fix Appointment → Fix Problem → Fit Better Life*

## Pages

1. `/` — Home (Interactive 3D Movement Map, GSAP ScrollTrigger 4-Scene Storytelling, Introduction, Why Choose AKAM, 4-Step Process, Featured Services, Movement Journal, Meet Our Doctors, Our Promise)
2. `/about` — About Us (Clinic story, Philosophy banner, 4 Editorial Approach sections, Founders & Doctors, Educational Insights)
3. `/services` — Services (Scroll-linked 3D Hero, Interactive 4-Step Process Timeline, All 6 Service Cards with 3D Detail Modal, Doctors, Our Promise)
4. `/doctors` — Our Doctors (Dr. V.C. Agathian PT & Dr. Karthika Moorthy PT profiles and combined clinical statement)
5. `/contact` — Contact & Appointment (Clickable phones `tel:9488505059` & `tel:9487720977`, WhatsApp integration, Validated Appointment Form, Area & Directions)

## Local Development & Production Build

```bash
npm install
npm run typecheck
npm run lint
npm run build
npm run start
```

## Replacing Brand Logo & Doctor Portraits

- **Logo:** Place the official AKAM logo in `public/brand/` and update `src/components/brand/AkamLogo.tsx` if using a raster/SVG mark directly.
- **Doctor Portraits:** Place real clinical portraits in `public/images/doctors/` and add `photoSrc` to the doctor entries in `src/data/akam.ts`. Never use fabricated AI portraits.

## Appointment Form Backend Integration

`POST /api/appointments` validates patient inputs server-side:
- If `APPOINTMENT_WEBHOOK_URL` (and optional `APPOINTMENT_WEBHOOK_SECRET`) is set in `.env`, the API forwards the validated request to your clinic backend/CRM.
- When no backend webhook is configured, the form validates inputs and provides a direct **Send Appointment via WhatsApp** button (`https://wa.me/919488505059?text=...`) pre-filled only when the user clicks to send.

## SSL / HTTPS Production Deployment

- Deploy behind a production host or reverse proxy (Vercel, Cloudflare, or Nginx + Let's Encrypt) with automatic HTTP → HTTPS redirect.
- Set `NEXT_PUBLIC_SITE_URL` to your canonical `https://` domain so `sitemap.xml`, `robots.txt`, and Open Graph URLs resolve accurately.
