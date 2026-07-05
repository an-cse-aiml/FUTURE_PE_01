# Prompt Iterations — Premium Hair Salon Website Project

**Project:** Lumière Atelier — Salon Homepage & Booking System
**Document type:** Prompt Engineering / Iteration Log
**Date:** July 2026

This document tracks each prompt used during the project, what it produced, and why the next iteration was needed. Useful for repeating this workflow on future client projects.

---

## Iteration 1 — Base Homepage Copy

**Prompt:**
> You are a professional website copywriter. Write homepage content for a premium hair salon. Target audience: Women aged 20-45. Tone: Elegant, friendly and premium. Include: Hero headline, Subheadline, About, Why Choose Us, Three services, CTA. Word count: 500 words

**Output:** Full elegant-tone homepage copy — headline, subheadline, About, 4-point Why Choose Us, 3 services, single CTA.

**Purpose:** Establish the baseline brand voice and content structure before any visual design work began.

---

## Iteration 2 — Tonal Rewrite for a Different Segment

**Prompt:**
> Rewrite the homepage using an energetic and modern tone. Focus on young professionals. Make the CTA stronger.

**Output:** Second homepage copy variant — same structural sections, rewritten with faster pacing, casual/confident language, and a higher-urgency CTA.

**Purpose:** Test how far the brand voice can flex for a different audience segment without changing the underlying page structure. Established that structure and tone can be decoupled.

---

## Iteration 3 — SEO-Specific Content Request

**Prompt:**
> Generate SEO-friendly service page content. Keyword: Best Hair Salon in Chennai. Length: 250 words. Include FAQs.

**Output:** Keyword-optimized service page copy with natural keyword repetition + 5-question FAQ block.

**Purpose:** Separate SEO/discovery content from brand/emotional content — different word count, different goal (search ranking + conversion clarity vs. brand storytelling).

---

## Iteration 4 — CTA Variant Set

**Prompt:**
> Create five different CTA buttons. Each should target a different customer emotion. Examples: Urgency, Trust, Luxury, Savings, Convenience.

**Output:** Table of 5 CTA button copy options, one per emotional trigger.

**Purpose:** Give the client interchangeable CTA copy for A/B testing across different placements (hero, banner, exit-intent, etc.) rather than a single fixed CTA.

---

## Iteration 5 — From Copy to Functional Website

**Prompt:**
> make a website for this

**Output:** Full coded `salon-homepage.html` — translated the Iteration 1 (elegant/premium) copy into a real, responsive, animated webpage with a custom design system (palette, typography, "flowing strand" signature motif).

**Purpose:** Convert approved copy into a tangible, buildable deliverable. This is where design direction (frontend-design principles) was applied: distinctive palette/type choices instead of generic AI-template defaults, a signature visual motif tied to the subject (hair), and scroll/hover motion.

**Note:** Only the Iteration 1 (elegant) version was built as the live site; Iteration 2 (energetic/modern) was offered as an optional second version but not yet built.

---

## Iteration 6 — Adding Functional Booking Form

**Prompt:**
> BOOK YOUR APPOINTMENT
> Full Name / Email / Phone Number / Choose Service (▼ Haircut / ▼ Hair Coloring / ▼ Hair Spa) / Preferred Date / Preferred Time / Special Requests / [ Book Appointment ]
> ✓ Appointment Request Sent Successfully! We'll contact you within 30 minutes to confirm your booking.

**Output:** A fully coded booking form section added to the site — matching visual style, client-side validation, and a success-state UI matching the exact wording provided.

**Purpose:** Move the CTA from a placeholder link to an actual functional form. Flagged clearly that the form is front-end only and needs backend/API integration to actually deliver bookings — this became an open item in requirements.

---

## Iteration 7 — Documentation Request

**Prompt:**
>Client_Requirements.md

**Output:** A structured requirements document consolidating every spec given across Iterations 1–6 (audience, tone, page structure, form fields, CTA set, design direction) plus a running list of open decisions needed from the client (branding, photography, backend choice, pricing, etc.).

**Purpose:** Create a single source of truth so future iterations and handoffs (e.g., to a developer or another team member) don't require re-reading the full conversation.

---

## Iteration 8 — This Document

**Prompt:**
> Prompt_Iterations.md

**Output:** This file — a chronological log of every prompt used, what it produced, and why it was needed.

**Purpose:** Preserve the prompt-engineering process itself as a reusable template for future client projects (e.g., "copy → tonal variant → SEO variant → CTA variants → build → add functionality → document requirements → document process").

---

## Reusable Prompt Pattern (Summary)

For future premium service-business website projects, this sequence worked well:

1. **Base copy** — full tone + word count + section list specified up front
2. **Tonal variant** — same structure, different voice, for a different audience segment
3. **SEO variant** — separate shorter piece, keyword-focused, includes FAQs
4. **CTA variants** — multiple emotion-targeted options for testing
5. **Build request** — turn approved copy into a real coded page
6. **Feature addition** — specific functional component (e.g., booking form) with exact field list and exact success-state copy
7. **Requirements doc** — consolidate everything into one reference file
8. **Prompt iteration log** — document the process itself for reuse

---

*This log should be updated each time a new prompt materially changes scope, content, or functionality.*