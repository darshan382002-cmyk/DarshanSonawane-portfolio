# Project memory

## Product intent & audience

- Single-page portfolio for **Darshan Sonawane** (vite-react), aimed at landing Data Analyst / Python Developer / AI/ML Engineer / Software Engineer roles.
- Target audience: recruiters, HR, hiring managers at IT/analytics companies in India + remote roles; mobile-heavy, LinkedIn-referred, fast skimming.
- Profile facts: Parola, Maharashtra, India; MCA candidate (RCPET's IMRD, Shirpur, 2025–2027), B.Sc. CS (2022–2025); roles at Hruta Solutions (intern, "Best Performance of the Month" award) and Aptiv. LinkedIn/GitHub/email/phone in data file.
- Positioning copy themes: "Insight focused, Industry experience, Always building — where I can contribute from day one"; analytics + programming + AI/ML foundations + web app development; "a toolkit built for analysis and action."
- User explicitly removed "entry-level" wording: full "Open to work" line lists all four target roles.

## Brand personality & voice

- "Data professional" premium-minimal identity; confident, achievement-focused, first-person in About.
- No clichés ("passionate", "ninja"); short scannable paragraphs; recruiter-scan copy ("who/what/contact within 10 seconds").
- Hero headline: "I turn raw data into clear business insights."

## Visual design & UX direction

- Dark theme default with light/dark toggle; electric blue/teal accent used sparingly.
- Fonts: Inter body + Poppins/Space Grotesk headings; 8px spacing grid, generous whitespace.
- Subtle scroll-reveal (Framer Motion), smooth hover states; mobile-first responsive, WCAG AA, keyboard navigation, semantic HTML.
- Single-page layout with sticky navbar (active-section highlight): Hero → About (Quick facts card) → Experience timeline → Projects (case-study cards + modals, filter tabs) → Skills grouped cards (no percentage bars) → Certifications badges → Achievements → Education → Contact → Footer with back-to-top.
- Recruiter extras: sticky Download Resume button, click-to-copy email/phone, JSON-LD Person schema, OG tags, print-friendly styles, smooth scrolling.
- **Open To Work line**: full-width bold badge at the very top of Hero (above name/title), centered, text driven from data file. No "entry-level" wording — reads "Open to work: Data Analyst / Python Developer / AI/ML Engineer and Software Engineer".
- Hero has four KPI cards (Industry roles, Featured projects, Certifications, Internship award), **computed dynamically from `data`**, plus an "Open roles" row of four chips (Data Analyst, Python Developer, AI/ML Engineer, Software Engineer) sourced from data.
- **KPI cards + Open roles chips are draggable to reorder** via cursor: clear drag affordance, drag cursor, smooth Framer Motion animation, mobile-friendly layout. Preserve when touching Hero.
- **Images must be shown fully, never cropped**: dashboard screenshots at full original aspect ratio, edge-to-edge in cards/modals; portrait shown whole, face clearly visible.

## Decisions, constraints & rationale

- Tech: React + Vite + Tailwind + Framer Motion + lucide-react; `@/` path alias per `.bolt/prompt` (not restated).
- All content centralized in a single `data.js`; component-per-section structure (Navbar, Hero, About, Experience, Projects, Skills, Certifications, Achievements, Contact, Footer). Role list / badge text live in data file for easy edits.
- No fabricated metrics: `[ADD SCREENSHOT]` / `[ADD KEY INSIGHT]` placeholders where content is missing; stats (2 roles, 4 projects, 6 certifications) from user-provided facts.
- Contact form via Formspree with clearly marked placeholder key; resume served at `/public/Darshan_Sonawane_Resume.pdf`; optional Plausible/GA analytics placeholder.
- README covers content edits, screenshots, resume swap, Vercel/Netlify deploy.
- Icon-map platform keys are case-sensitive and must match data exactly (e.g. "Linkedin" vs "LinkedIn").
- **3 real dashboard screenshots** in Power BI projects ("Work that shows how I think"): RetailPulse Analytics, Global Superstore Sales & Profit, Data Professionals Survey — in cards + modals with alt text, lazy loading, full-ratio display. Blood Donor project still has `[ADD SCREENSHOT]` placeholder.
- Asset paths must match filenames exactly; verify builds after asset changes (type check, lint, production build all pass — currently passing).

## Open questions & assumptions

- Real Formspree endpoint URL/ID still missing — blocks contact-form delivery (user must supply it).
- Resume PDF not yet confirmed present at `/public/Darshan_Sonawane_Resume.pdf`; certificate links and Blood Donor screenshot remain placeholders pending user assets.
- Assumption: Formspree (not EmailJS) is the form backend; name/email/message fields only — confirm if more are wanted.
- Experience dates (2026 "Present"/completed) taken as given; not verified.
- User responds in Marathi and English; default to the language of each new user message (user request in English, assistant replied in Marathi last turn).