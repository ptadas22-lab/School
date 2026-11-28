# HopeHeart website update plan

## Objective and design direction

Update the existing HopeHeart website for school founders and principals in Mumbai, preserving the current warm cream/green/coral palette, Fredoka and DM Sans typography, HopeBuddy assets, layout language, and existing home-page wording. Make only the explicitly requested content and functional additions. Keep the parent CTA “Find your five minutes”.

## Implementation approach

- Keep the current React, Wouter, Express, tRPC, Drizzle/MySQL stack and extend `/schools`; add `/privacy`, `/parents`, and a private `/admin` route. Reuse existing site components, typography, spacing, logo, and colors.
- Replace only the schools-page placeholder pitch with the exact supplied hero, the three Express/Learn/Connect steps, and the “A simple handoff” content. Add an accessible demo form in the schools page and a compact form entry point in the shared footer.
- Store adult demo enquiries in an additive Drizzle/MySQL table and provide a protected CSV export. Store limited page-view/button-click events with paths, labels, timestamp, and retained `utm_source`; do not collect child mood data or event IP addresses. The project’s development and published app share this database.
- Protect `/admin` and its APIs with the existing Manus OAuth session and an immutable owner OpenID. Use a private one-time setup key to bind the owner's actual signed-in account; persist only the setup-key hash, expire it after seven days, and consume it atomically when the owner is bound. Email claims never grant admin access. Deliver the setup file privately in this task, not in public site assets.
- Add validation, honeypot and request-rate limits to the form. Per the user’s choice, submissions are stored only for now; do not send or claim outbound email. Provider/sender setup is deferred until the user asks to configure it.
- Add one reusable floating WhatsApp button with `WHATSAPP_NUMBER` set to the user-provided India number `918356984678`; use the official `wa.me` format and track the click.
- Add the exact wellbeing disclaimer in every footer, and draft-only Privacy and Parents pages with plain-language data practices and WhatsApp contact. Do not assert certifications, legal compliance, or unprovided practices.
- Add Open Graph/Twitter tags with the requested title and one-line description, create a 1200×630 cream-background family-and-mascot image and a mascot favicon, optimize assets, and keep the mobile layouts accessible and readable. Use only an actual public origin for absolute canonical/share URLs; omit unknown ones rather than guessing.
- Serve meaningful public page HTML and route-specific titles/descriptions on initial responses, with the confirmed public origin for canonical/share tags. Keep admin response content private/no-store and out of the public sitemap.
- Update the route manifest and acceptance checklist, run TypeScript/tests/build, inspect any concrete mobile rendering issues, then save a Manus checkpoint and publish the authorized store-only version. Provide the confirmed live URL and `/schools` URL; email setup remains deferred.

## Project structure

- `client/src/pages/Schools.tsx`: school pitch, handoff, sticky demo CTA, full form.
- `client/src/pages/Privacy.tsx`, `Parents.tsx`, `Admin.tsx`: draft legal-information pages and owner-only summary/export.
- `client/src/components/DemoForm.tsx`, `SiteFooter.tsx`, `WhatsAppButton.tsx`, `AnalyticsTracker.tsx`: shared forms, footer, chat entry point, and first-party event tracking.
- `client/src/App.tsx`, scoped `client/src/outreach.css` and `outreach-info.css`, `client/index.html`, `client/public/manus-routes.json`, `client/public/`: routes, added styles, route manifest, page metadata, favicon, and social image. The existing `index.css` is preserved.
- `client/src/entry-server.tsx`, `server/publicPages.ts`, `server/_core/vite.ts`: initial public HTML and route-specific head metadata in development and production.
- `server/schools.ts`, `server/analytics.ts`, `server/admin.ts`, `server/ownerBinding.ts`, `server/outreachDb.ts`, `server/requestLimits.ts`, `drizzle/schema.ts`, `drizzle/*.sql`: validated APIs, persistence, immutable owner binding, secure admin checks, summaries, and additive schema migrations.
- `TODO.md`: exact acceptance outcomes and final publication status.

## Known dependency

Managed database enablement was explicitly approved by the user. Outbound email is intentionally disabled per the user’s direction; retain that as a future setup item and do not substitute the owner-only Manus notification channel.
