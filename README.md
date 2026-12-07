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

The Cloudflare Worker entrypoint at `worker.ts` routes `/api/contact` and `/api/apply` to the
backend handlers while serving the built site assets. Resend is used when these environment
variables are configured:

- `RESEND_API_KEY`
- `CONTACT_TO` — one or more comma-separated recipient addresses
- `CONTACT_FROM` — a verified sender address
- `CONTACT_SUBJECT_PREFIX` — optional
- `ALLOWED_ORIGIN` — optional; defaults to the request origin

Until the first three required variables are configured, the site intentionally displays that form
delivery is inactive and returns a clear `503` response. No credentials are stored in the frontend.

## Careers applications

The Careers page is available at `/careers`. Applications are submitted as multipart form data to
`/api/apply`. The endpoint validates all fields and file types, stores application metadata in a
private Cloudflare D1 database, stores CVs and supporting documents in a private R2 bucket, and
sends a notification through Resend. Documents are never written to `public/` or served as public
assets.

Create a D1 database and an R2 bucket in Cloudflare, then apply
`migrations/0001_applications.sql` to the D1 database. Bind them to the Worker project using:

- D1 binding name: `DB`
- R2 bucket binding name: `APPLICATIONS_BUCKET`

Add these optional application-specific variables if preferred; otherwise the existing contact
delivery values are reused:

- `APPLICATION_TO`
- `APPLICATION_FROM`

The application endpoint requires the D1 binding, R2 binding, Resend configuration, and an allowed
origin before it accepts submissions.

## Cloudflare Pages

1. Create a Pages project connected to this repository.
2. Set the build command to `npm run build`.
3. Set the output directory to `dist`.
4. Add the contact-form variables as encrypted Pages Function environment variables.
5. Add `https://www.radev.online` as the custom domain.
6. Test `/api/contact` and a real enquiry after configuring email delivery.
7. Test `/api/apply` with a non-sensitive test application after configuring D1, R2 and Resend.

The legal pages are drafts and are explicitly marked as pending legal review. Confirm the legal
entity details, contact details and provider-specific privacy information before publication.

## Content and brand notes

- The supplied logo artwork is retained as an intact grey-background logo plate.
- Only the supplied, locally stored photography is used by the application.
- No client names, testimonials, certifications, statistics or unverified contact details are
  presented.
- Subscription prices and inclusions are maintained in `src/data/plans.ts`.
