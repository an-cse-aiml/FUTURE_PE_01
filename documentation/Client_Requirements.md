# Client Requirements — Premium Hair Salon Website

**Project:** Lumière Atelier — Salon Homepage & Booking System
**Document type:** Content & Development Brief
**Date:** July 2026

---

## 1. Project Overview

A premium hair salon website targeting women aged 20–45, positioned as an elegant, high-end beauty destination. The site combines brand storytelling with a functional online booking flow.

---

## 2. Target Audience

| Attribute | Detail |
|---|---|
| Gender | Women |
| Age range | 20–45 |
| Segments | Two tones requested: (1) Elegant/premium — general premium clientele, (2) Energetic/modern — young urban professionals |
| Location focus | Chennai (for SEO/service page) |

---

## 3. Brand Tone & Voice

- **Primary tone:** Elegant, friendly, premium
- **Alternate tone:** Energetic, modern, fast-paced (for young professional audience)
- Voice should feel like a boutique studio, not a chain — warm, personal, indulgent, never generic or corporate

---

## 4. Required Pages / Sections

### 4.1 Homepage
- [x] Hero headline + subheadline
- [x] About section (brand story)
- [x] "Why Choose Us" (differentiators)
- [x] Three signature services
- [x] Primary CTA banner
- [x] Footer (contact/location/hours)

### 4.2 Alternate Homepage Version
- [x] Same structure, rewritten in energetic/modern tone
- [x] Focused on young professionals (time-saving, trend-forward messaging)
- [x] Stronger, higher-urgency CTA

### 4.3 SEO Service Page
- [x] ~250 words
- [x] Primary keyword: **"Best Hair Salon in Chennai"** (naturally repeated)
- [x] FAQ section (5 Q&As)

### 4.4 Booking Functionality
- [x] On-site booking form (not just a CTA link)
- [x] Fields:
  - Full Name
  - Email
  - Phone Number
  - Choose Service (dropdown: Haircut, Hair Coloring, Hair Spa)
  - Preferred Date
  - Preferred Time
  - Special Requests (optional)
- [x] Submit button: "Book Appointment"
- [x] Success confirmation state:
  - "✓ Appointment Request Sent Successfully!"
  - "We'll contact you within 30 minutes to confirm your booking."
- [ ] **Pending:** Backend/API connection to actually deliver form submissions (currently front-end only — see Open Items below)

---

## 5. CTA Requirements

Five distinct CTA buttons, each targeting a different customer emotion:

| Emotion | CTA Copy |
|---|---|
| Urgency | "Only a Few Slots Left — Book Now!" |
| Trust | "Trusted by 10,000+ Happy Clients — Reserve Your Visit" |
| Luxury | "Indulge in the Ultimate Hair Experience" |
| Savings | "Grab Your Exclusive Discount Today" |
| Convenience | "Book in 30 Seconds — Anytime, Anywhere" |

---

## 6. Visual & Design Direction

- **Palette:** Warm espresso brown, ivory/cream background, caramel-gold accent, wine/burgundy accent
- **Typography:** Cormorant Garamond (display/serif) paired with Jost (body/sans-serif)
- **Signature visual motif:** A flowing line/curve motif (evoking a hair strand), used as a recurring design element across hero, service cards, and dividers
- **Layout style:** Editorial, boutique-studio feel — not templated or generic AI-style design
- **Responsiveness:** Fully responsive down to mobile
- **Motion:** Scroll-reveal animations, hover micro-interactions; respects reduced-motion accessibility settings

---

## 7. Deliverables Provided So Far

1. `salon-homepage.html` — Elegant/premium homepage (hero, about, why us, services, CTA, footer)
2. Copywriting drafts:
   - Premium tone homepage copy (500 words)
   - Energetic/modern tone homepage copy (rewrite)
   - SEO service page copy (250 words + FAQs)
   - 5 emotion-targeted CTA buttons
3. Functional booking form embedded in the homepage, with client-side validation and success confirmation UI

---

## 8. Open Items / Decisions Needed From Client

- [ ] Confirm actual salon name, logo, and brand assets (currently placeholder: "Lumière Atelier")
- [ ] Provide real address, phone number, email, and business hours
- [ ] Provide real photography (hero, service cards currently use placeholder gradients/illustrations)
- [ ] Decide how booking form submissions should be delivered/stored:
  - Email notification (e.g., via Formspree/EmailJS), and/or
  - Booking calendar/CRM integration, and/or
  - Custom backend/database
- [ ] Confirm whether the energetic/modern homepage should be a **separate page** (e.g., for a younger sub-brand or campaign landing page) or an alternate version of the same homepage
- [ ] Confirm domain and hosting details for deployment
- [ ] Provide pricing list per service (not yet included on site)
- [ ] Confirm social media links for footer

---

## 9. Out of Scope (Unless Requested)

- Payment processing / deposit collection at booking
- Multi-location support
- Customer login/account system
- Online gift card sales
- Multi-language support

---

*This document should be updated as requirements evolve or are confirmed with the client.*