# HopeHeart — website outcomes

## Previously delivered base website

- [x] Replace Little Bloom identity with HopeHeart and the supplied main line “Five calm minutes for your whole family, every day.” Preserve the calm, warm look, three-point reassurance strip, and For grown-ups section.
- [x] Add an original HopeBuddy coral heart mascot with a green sprout, rosy cheeks, and little arms across the site. The generated asset is rendering in the hero, logo, daily cards, caregiver section, story, and schools page.
- [x] Immediately below the hero, show four daily-use experiences: mood check-in, daily game, daily story, and weekly family activity, in that order.
- [x] Make the mood check-in offer happy, calm, worried, sad, angry, and tired, show a short kind message for the selected feeling, and include a one-line tip for the grown-up. Do not store or transmit a child’s feeling.
- [x] Create a simple interactive daily game, a readable daily story, and a weekly family activity. Daily and weekly content rotates with the date, without child profiles or streaks.
- [x] Keep the For grown-ups section and preserve the three-point reassurance strip.
- [x] Add the original For schools navigation item and a four-week pilot outline with an enquiry form.
- [x] Add a wellbeing-not-medical-advice safety statement plus verified emergency and child helpline numbers. Because no target country was supplied, show India, United Kingdom, and United States with a country selector, clear country labels, provider links, and an international child helpline directory for other locations.
- [x] Ensure the existing navigation and sections work well on phones, especially when opened from WhatsApp.
- [x] Keep page routes, diagnostics, and the production backend/frontend build in sync with the delivered base update.

## New requested update

- [x] Rebuild the `/schools` pitch without changing the site’s current design, colours, fonts, mascot, or tone, and without rewriting unrelated existing wording. Use this exact content in order:
  - Hero: “Small moments. Stronger parent trust.” Sub: “Three simple daily experiences bring children, families and your preschool closer, without adding hassle for teachers.” Primary button: “Book a 15-minute demo” (scrolls to the form).
  - Step 01 Express, “Let feelings lead.” Children choose how they feel: happy, calm, excited, worried or sad. Naming a feeling builds emotional awareness and can open a warm conversation at home. For children: a safe way to express themselves and feel heard.
  - Step 02 Learn, “Let a story start the talk.” Short, child-friendly stories explore kindness, honesty, respect and courage. Parents and children can talk about the lesson together. For families: shared learning that nurtures empathy and positive values.
  - Step 03 Connect, “Make space for together.” A low-prep idea to draw together, play a game or share a screen-free chat. Small invitations can become joyful shared memories. For your preschool: a daily, visible show of care that strengthens parent trust.
  - “A simple handoff”: Your preschool brings: introduces HopeHeart to parents, shares what matters to families, encourages parents to join the daily routine. HopeHeart handles: technology and platform upkeep, parent registration and support, daily moods, stories and activities. Flow: Preschool introduces > HopeHeart manages > Families connect.
- [x] Add a demo booking form on the schools page and in the footer. It collects: your name, school or academy name, your role, WhatsApp or phone number, email, and optional message. On submit, show a friendly thank-you message and add a new row to an exportable database table. Add basic spam protection and validation. Do not show the owner email address publicly. The original requested email delivery to the owner is intentionally deferred by the user's later choice to store submissions only; neither email nor Manus owner notifications are sent.
- [x] Add a sticky “Book a 15-minute demo” button on the schools page and on mobile. Keep the parent button “Find your five minutes” on the home page.
- [x] Add a floating WhatsApp chat button linking to a `wa.me` URL, using a `WHATSAPP_NUMBER` variable set to the supplied number `918356984678` (+91 83569 84678). Do not invent or alter the number.
- [x] In every page footer add: “HopeHeart is a wellbeing and family-time tool, not a medical service.” Add simple Privacy and Parents pages in plain language explaining what information is collected, that the minimum is collected from children, that parents control the account, and how to contact HopeHeart. Mark both pages as drafts for legal review. Do not claim certifications or compliance not provided by the user. The draft distinguishes parent-control principles from currently unverified future family-account features.
- [x] Add Open Graph and Twitter metadata with title “HopeHeart: small moments, stronger family trust”, a one-line description, and a 1200×630 preview image showing the mascot with the family illustration on the cream background. Add a mascot favicon. Keep pages fast and mobile-friendly.
- [x] Add simple page-view and button-click analytics, preserve incoming `utm_source` parameters (including linkedin, whatsapp, email, and call) so channel attribution is available for visits and demo requests, and show a private admin summary. Admin data and CSV export must require authenticated owner access.
- [x] Keep everything accessible: good contrast, readable text sizes, alt text on images, and keyboard navigation.
- [x] Check in the accepted user-supplied WhatsApp number (done: `918356984678`). Keep the site’s sender API key protected; never ask for it in chat.
- [x] Per the user’s choice, store submissions only for now; do not send outgoing email. Do not claim email delivery. Provider/sender setup is deferred until the user asks to configure it.
- [ ] Run relevant checks, save the completed site as a Manus checkpoint, publish the requested live site, and provide the confirmed live link, the schools-page link, a concise change list, and any remaining placeholders.

## Prior base-update evidence (before this new request)

`pnpm check` and the full `pnpm build` passed. Six school enquiry validation regression tests passed. The health endpoint returned success. An invalid school enquiry returned HTTP 400. A single clearly labeled setup-test enquiry, containing no real school or child information, was accepted by the actual private site-owner notification service with HTTP 200. The home and school routes were declared in `/manus-routes.json`; the served manifest matched the router. A scan found no old Little Bloom branding in visible frontend content. These checks predate the new work and must not be treated as final verification for it.

## Privacy and safety baseline

Mood choices remain in local React state only. School contact details are adult-provided and require consent to reply; the form asks not to include children’s personal or health information. The previous owner-notification submission behavior has been replaced by store-only durable enquiries. Helpline source notes remain in `SAFETY_SOURCES.md`. The managed database is enabled and its additive migration has been applied; it contains `users`, `demo_requests`, and `analytics_events`.

## Current implementation evidence

`pnpm check`, all 36 automated tests, and the production build pass. The production public-renderer bundle was executed directly for all four public pages and returned meaningful content with the exact footer disclaimer. The private admin renderer returns no public data. Initial localhost responses contain route-specific titles/descriptions/canonical addresses and exact requested sharing title; the schools response contains the complete supplied pitch and all requested form fields with unique IDs. `/manus-routes.json` matches the five declared application routes. Unknown paths return HTTP 404. Anonymous requests to admin session, summary, CSV, and setup are protected. The owner email and private setup key are absent from public source and built assets. The 1200×630 sharing JPG is approximately 184 KiB; the full-composition Connect illustration is approximately 132 KiB. One managed screenshot verified the narrow-phone schools layout after the WhatsApp/sticky spacing correction. No real test enquiries or emails were sent.

The read-only audit's two findings were resolved: new small-text colors now measure 5.24–5.59:1 on their unchanged backgrounds, and admin authorization now uses only a bound immutable OpenID. Email-only identities are rejected. A private, one-time setup key has been provisioned with only its hash stored in `owner_binding`; it expires after seven days and is atomically consumed on successful binding. The user must sign in at `/admin` and use the private setup file once to activate their own account. The setup file is outside the repository and never served by the website. Final checkpoint/publication are pending.
