# Project memory

## Product intent & audience

- Single-page portfolio for **Darshan Sonawane** (vite-react), whose sole purpose is landing entry-level Data Analyst / Python Developer roles.
- Target audience: recruiters, HR, hiring managers at IT/analytics companies in India + remote roles; mobile-heavy, LinkedIn-referred, fast skimming.
- Profile facts: Parola, Maharashtra, India; MCA candidate (RCPET's IMRD, Shirpur, 2025–2027), B.Sc. CS (2022–2025); roles at Hruta Solutions (intern, "Best Performance of the Month" award) and Aptiv. LinkedIn/GitHub/email/phone in data file.
- Positioning copy themes from user: "Insight focused, Industry experience, Always building — where I can contribute from day one"; skill mix framed as analytics + programming + AI/ML foundations + web app development; "a toolkit built for analysis and action."

## Brand personality & voice

- "Data professional" premium-minimal identity; confident, achievement-focused, first-person in About.
- No clichés ("passionate", "ninja"); short scannable paragraphs; recruiter-scan copy ("who/what/contact within 10 seconds").
- Hero headline: "I turn raw data into clear business insights." with green "Open to work" badge.

## Visual design & UX direction

- Dark theme default with light/dark toggle; electric blue/teal accent used sparingly.
- Fonts: Inter body + Poppins/Space Grotesk headings; 8px spacing grid, generous whitespace.
- Subtle scroll-reveal (Framer Motion), smooth hover states; mobile-first responsive, WCAG AA, keyboard navigation, semantic HTML.
- Single-page layout with sticky navbar (active-section highlight): Hero → About (Quick facts card) → Experience timeline → Projects (case-study cards + modals, filter tabs) → Skills grouped cards (no percentage bars) → Certifications badges → Achievements → Education → Contact → Footer with back-to-top.
- Recruiter extras: sticky Download Resume button, click-to-copy email/phone, JSON-LD Person schema, OG tags, print-friendly styles, smooth scrolling.
- Hero has four KPI cards (Industry roles, Featured projects, Certifications, Internship award). They are **computed dynamically from `data`** (not hardcoded) so numbers auto-update with content changes.
- KPI cards are **draggable to reorder** via cursor: clear drag affordance, drag cursor, smooth Framer Motion animation, mobile-friendly layout. Preserve this behavior when touching Hero.
- **Images must be shown fully, never cropped** (supersedes earlier "fill/crop container" preference): dashboard screenshots display at full original aspect ratio, edge-to-edge in cards/modals, no leftover padding or cropping; official portrait shown whole, face clearly visible.

## Decisions, constraints & rationale

- Tech: React + Vite + Tailwind + Framer Motion + lucide-react; `@/` path alias per `.bolt/prompt` (not restated).
- All content centralized in a single `data.js`; component-per-section structure (Navbar, Hero, About, Experience, Projects, Skills, Certifications, Achievements, Contact, Footer).
- No fabricated metrics: `[ADD SCREENSHOT]` / `[ADD KEY INSIGHT]` placeholders where content is missing; stats (2 roles, 4 projects, 6 certifications) come from user-provided facts.
- Contact form via Formspree with clearly marked placeholder key; resume served at `/public/Darshan_Sonawane_Resume.pdf`; optional Plausible/GA analytics placeholder.
- README covers content edits, screenshots, resume swap, Vercel/Netlify deploy.
- Icon-map platform keys are case-sensitive and must match data exactly (e.g. "Linkedin" vs "LinkedIn").
- **3 real dashboard screenshots** in Power BI projects ("Work that shows how I think"): RetailPulse Analytics, Global Superstore Sales & Profit, Data Professionals Survey — in cards + modals with alt text, lazy loading, full original-ratio display. Blood Donor project still has `[ADD SCREENSHOT]` placeholder.
- Asset paths must match filenames exactly; verify builds after asset changes (type check, lint, production build all pass — currently passing).

## Open questions & assumptions

- Real Formspree endpoint URL/ID still missing — blocks contact-form delivery (user must supply it).
- Resume PDF not yet confirmed present at `/public/Darshan_Sonawane_Resume.pdf`; certificate links and Blood Donor project screenshot remain placeholders pending user assets.
- Assumption: Formspree (not EmailJS) is the form backend; name/email/message fields only — confirm if more are wanted.
- Experience dates (2026 "Present"/completed) taken as given; not verified.
- Note: user has responded in Marathi at least once; assistant matched Marathi there. Default to the language of each new user message.