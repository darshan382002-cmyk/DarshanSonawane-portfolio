# Darshan Sonawane Portfolio

A recruiter-focused React + Vite + Tailwind portfolio for Darshan Sonawane, built as a static site.

## Update content

Edit `src/lib/data.ts` to update profile details, resume path, experience, projects, skills, certifications, achievements, education, and links.

## Add project screenshots

Replace each project's `screenshot` placeholder in `src/lib/data.ts` with an image path, then update the project visual in `src/components/Projects.tsx` to render the image. Keep screenshots compressed and add meaningful alt text.

## Update the resume

Replace `public/Final_Resume_-_Copy.pdf` with the latest PDF and update `profile.resume` in `src/lib/data.ts` if the filename changes.

## Connect the contact form

Create a Formspree form, then replace `REPLACE_WITH_FORM_ID` in `src/components/Contact.tsx` with the form endpoint. The form currently validates locally and shows a clear setup message until the endpoint is connected.

## Deploy

Build the site with `npm run build`, then deploy the generated `dist` folder to Vercel, Netlify, or another static hosting provider. Both platforms can also build from the repository using the default Vite build command.
