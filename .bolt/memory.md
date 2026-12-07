# Project memory

## Product intent & audience

- Single-page portfolio for **Darshan Sonawane** (vite-react), whose sole purpose is landing entry-level Data Analyst / Python Developer roles.
- Target audience: recruiters, HR, hiring managers at IT/analytics companies in India + remote roles; mobile-heavy, LinkedIn-referred, fast skimming.
- Profile facts: Parola, Maharashtra, India; MCA candidate (RCPET's IMRD, Shirpur, 2025–2027), B.Sc. CS (2022–2025); roles at Hruta Solutions (intern, Jun 2026–present, "Best Performance of the Month" award) and Aptiv (Jan–Jun 2026). LinkedIn/GitHub/email/phone in data file.

## Brand personality & voice

- "Data professional" premium-minimal identity; confident, achievement-focused, first-person in About.
- No clichés ("passionate", "ninja"); short scannable paragraphs; concise recruiter-scan copy ("who/what/contact within 10 seconds").
- Hero headline: "I turn raw data into clear business insights." with green "Open to work" badge.

## Visual design & UX direction

- Dark theme default with light/dark toggle; electric blue/teal accent used sparingly.
- Fonts: Inter body + Poppins/Space Grotesk headings; 8px spacing grid, generous whitespace.
- Subtle scroll-reveal (Framer Motion), smooth hover states, no heavy effects; mobile-first responsive, WCAG AA, keyboard navigation, semantic HTML.
- Single-page layout with sticky navbar (active-section highlight): Hero → About (Quick facts card) → Experience timeline → Projects (case-study cards + modals, filter tabs All/Power BI/Python/Web) → Skills grouped cards (no percentage bars) → Certifications badges → Achievements → Education → Contact → Footer with back-to-top.
- Official profile photo: tightly cropped professional treatment, visible from anywhere in the site's hero; photo framing/badge treatment was recently refined to keep face as focus.
- Recruiter extras: sticky Download Resume button, click-to-copy email/call phone, JSON-LD Person schema, OG tags, print-friendly styles, smooth scrolling.

## Decisions, constraints & rationale

- Tech: React + Vite + Tailwind + Framer Motion + lucide-react; `@/` path alias per `.bolt/prompt` (not restated).
- All content centralized in a single `data.js` for easy editing; component-per-section structure (Navbar, Hero, About, Experience, Projects, Skills, Certifications, Achievements, Contact, Footer).
- No fabricated metrics: use `[ADD SCREENSHOT]`, `[ADD KEY INSIGHT]` style placeholders where real content is missing; 4 projects and stats (2 roles, 4 projects, 6 certifications) come from user-provided facts.
- Contact form via Formspree with a clearly marked placeholder key; resume served at `/public/Darshan_Sonawane_Resume.pdf`; optional Plausible/GA analytics placeholder.
- Deliverable includes README covering content edits, screenshots, resume swap, Vercel/Netlify deploy.
- Prior fix retained: icon-map platform keys are case-sensitive and must match data exactly (e.g. "Linkedin" vs "LinkedIn").
- Photo handling: portrait framing was adjusted to remove excess empty background; added profile label/overlay treatment — preserve these when touching the hero.

## Open questions & assumptions

- Real Formspree endpoint URL/ID still missing — blocks actual contact-form delivery (user must supply it).
- Resume PDF not yet confirmed present at `/public/Darshan_Sonawane_Resume.pdf`; screenshots and certificate links remain placeholders pending user assets.
- Assumption: Formspree (not EmailJS) is the form backend; no alternative without request.
- Assumption: contact form needs only name/email/message fields; confirm if more are wanted.
- Experience dates (2026 "Present"/completed) taken as given; not verified.