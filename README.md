# FUTURE_PE_01 — AI Website Copy Generator for Local Businesses

**Future Interns — Prompt Engineering Internship**
**Task 1:** AI Website Copy Generator for Local Businesses

This project demonstrates an end-to-end prompt engineering workflow: taking a local business brief (a premium hair salon), iterating on AI prompts to generate and refine website copy, and shipping that copy as a live, responsive website with a functional booking form.

---

## 📌 Project Overview

**Business:** Lumière Atelier — Premium Hair Salon
**Target audience:** Women aged 20–45
**Goal:** Use structured prompt engineering to generate elegant, conversion-focused website copy, then translate it into a fully built website.

---


## 🔄 Prompt Engineering Workflow

```
Client Requirements
        ↓
    Prompt V1
        ↓
    AI Output
        ↓
 Prompt Refinement
        ↓
    Prompt V2
        ↓
  Improved Output
        ↓
    Prompt V3
        ↓
 Final Website Copy
        ↓
Website Development
```

| Stage | What Happened |
|---|---|
| **Client Requirements** | Defined audience (women 20–45), tone (elegant/premium), and required sections (hero, about, why us, services, CTA) |
| **Prompt V1** | Requested baseline homepage copy in an elegant, premium tone (500 words) |
| **AI Output** | Full homepage copy: hero headline, subheadline, about, why choose us, 3 services, CTA |
| **Prompt Refinement** | Identified need for a second audience angle and stronger conversion language |
| **Prompt V2** | Requested an energetic/modern rewrite targeted at young professionals with a stronger CTA |
| **Improved Output** | Tonal variant of the homepage copy, same structure, new voice |
| **Prompt V3** | Requested SEO-optimized service page copy (250 words, target keyword, FAQs) + 5 emotion-targeted CTA buttons |
| **Final Website Copy** | Consolidated, approved copy across all sections and variants |
| **Website Development** | Copy translated into a coded, responsive homepage with custom design system and a working booking form |

Full prompt-by-prompt history is documented in [`documentation/Prompt_Iterations.md`](documentation/Prompt_Iterations.md) and the raw prompt versions in the `prompts/` folder.

---

## 📁 Folder Structure

```
FUTURE_PE_01/
│
├── assets/
│   └── images/
│       ├── about.jpg
│       ├── hero1.jpg
│       ├── hero2.jpg
│       ├── service1.jpg
│       ├── service2.jpg
│       └── service3.png
│
├── documentation/
│   ├── Client_Requirements.md      # Full project brief & open items
│   ├── Final_Report.pdf            # Client-facing summary report
│   └── Prompt_Iterations.md        # Prompt-by-prompt development log
│
├── prompts/
│   ├── AI_Outputs.md               # Raw AI-generated outputs per prompt
│   ├── Prompt_V1.md                # Baseline elegant/premium copy prompt
│   ├── Prompt_V2.md                # Energetic/modern rewrite prompt
│   └── Prompt_V3.md                # SEO copy + CTA variants prompt
│
├── screenshots/
│   ├── 01_hero_section.png
│   ├── 02_about_section.png
│   ├── 03_services_section.png
│   ├── 04_booking_form.png
│   └── 05_footer_section.png
│
├── index.html                      # Live website
├── script.js                       # Booking form logic & scroll interactions
├── style.css                       # Design system (colors, type, layout)
└── README.md                       # This file
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| Espresso (primary/dark) | `#241a16` |
| Ivory (background) | `#f6efe4` |
| Caramel (accent) | `#b8895a` |
| Wine (accent/CTA) | `#722f37` |
| Display font | Cormorant Garamond |
| Body font | Jost |
| Signature motif | Flowing "hair strand" line used across hero, service cards, and dividers |

---

## ✨ Features

- Fully responsive, single-page website
- Elegant, boutique-studio visual identity (not a generic template)
- Scroll-reveal animations and hover micro-interactions, with `prefers-reduced-motion` support
- Functional appointment booking form:
  - Full Name, Email, Phone Number
  - Service dropdown (Haircut / Hair Coloring / Hair Spa)
  - Preferred Date & Time
  - Special Requests
  - Client-side validation + success confirmation message

---

## 🚀 Running the Project

No build tools required.

1. Clone or download this folder
2. Open `index.html` in any modern browser
3. Done — fonts load via CDN, everything else is self-contained

To deploy: upload the folder to any static host (GitHub Pages, Netlify, Vercel).

---

## ⚠️ Known Limitation

The booking form is currently **front-end only** — it validates input and displays a success message, but does not yet send data anywhere. Connecting it to an email service (e.g. Formspree, EmailJS), calendar, or custom backend is the main next step. Full details in `documentation/Client_Requirements.md`.

---

## 🎓 Learning Outcomes

- Prompt Engineering
- Website Copywriting
- UX Content Strategy
- Responsive Website Development
- AI-assisted Content Creation

---

## 📄 License

This project was created for educational purposes as part of the **Future Interns — Prompt Engineering Internship**.