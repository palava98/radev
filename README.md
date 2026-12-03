# RADEVSEC website

Corporate website for RADEVSEC, built with React, TypeScript, Vite, Tailwind CSS and Lucide.

## Requirements

- Node.js 20 or newer
- npm

## Commands

```bash
npm install
npm run dev
npm run typecheck
npm run build
npm run preview
```

The production build is written to `dist`. The post-build script creates static route documents,
`404.html` and `sitemap.xml` for clean URL hosting.

## Contact form configuration

The Cloudflare Pages Function at `functions/api/contact.ts` uses Resend when these Pages
environment variables are configured:

- `RESEND_API_KEY`
- `CONTACT_TO` — one or more comma-separated recipient addresses
- `CONTACT_FROM` — a verified sender address
- `CONTACT_SUBJECT_PREFIX` — optional
- `ALLOWED_ORIGIN` — optional; defaults to the request origin

Until the first three required variables are configured, the site intentionally displays that form
delivery is inactive and returns a clear `503` response. No credentials are stored in the frontend.

## Cloudflare Pages

1. Create a Pages project connected to this repository.
2. Set the build command to `npm run build`.
3. Set the output directory to `dist`.
4. Add the contact-form variables as encrypted Pages Function environment variables.
5. Add `https://www.radev.online` as the custom domain.
6. Test `/api/contact` and a real enquiry after configuring email delivery.

The legal pages are drafts and are explicitly marked as pending legal review. Confirm the legal
entity details, contact details and provider-specific privacy information before publication.

## Content and brand notes

- The supplied logo artwork is retained as an intact grey-background logo plate.
- Only the supplied, locally stored photography is used by the application.
- No client names, testimonials, certifications, statistics or unverified contact details are
  presented.
- Subscription prices and inclusions are maintained in `src/data/plans.ts`.
