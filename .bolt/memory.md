# Project memory

## Product intent & audience

- Personal portfolio site (vite-react) featuring a contact form intended to deliver messages directly to the owner's email via Formspree.
- Owner expects production-ready, fully functional pages (per `.bolt/prompt`).

## Brand personality & voice

- Personal-brand tone; portfolio presenting the owner's work and contact channels (social links included).

## Visual design & UX direction

- Tech stack conventions: JSX + Tailwind CSS + lucide-react icons; `@/` path alias for modules (see `.bolt/prompt` — not restated here).
- Contact page includes social links rendered through an icon-map keyed by platform name.

## Decisions, constraints & rationale

- Formspree endpoint is currently a placeholder; no real endpoint ID/key exists in the project yet. Awaiting the user to supply the Formspree endpoint URL/ID (e.g. `https://formspree.io/f/<id>`) before wiring delivery.
- Avoid exposing secret values in code/UI; the endpoint should be connected without leaking sensitive data.
- Fixed a runtime crash: social platform data used "LinkedIn" while the icon map expected "Linkedin" — platform names in data and icon-map keys must match exactly (case-sensitive).
- Project passes type checking, linting, and production build as of last change.

## Open questions & assumptions

- What is the user's actual Formspree endpoint URL/ID? (Blocking contact-form delivery.)
- Assumption: Formspree is the desired form backend (user-initiated); no alternative service should be added without request.
- Assumption: form submissions should include typical contact fields (name, email, message) — confirm if more fields are wanted.