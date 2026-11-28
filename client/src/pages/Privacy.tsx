import { ArrowRight } from "lucide-react";
import PublicPageShell from "@/components/PublicPageShell";
import { WHATSAPP_URL } from "@/lib/outreach";

export default function Privacy() {
  return (
    <PublicPageShell
      title="Privacy draft | HopeHeart"
      description="A plain-language draft explaining what the HopeHeart website collects and how demo requests are stored."
      current="privacy"
    >
      <article
        className="outreach-info-content"
        aria-labelledby="privacy-title"
      >
        <p className="hope-eyebrow">A NOTE FOR FAMILIES AND SCHOOLS</p>
        <span className="outreach-draft-badge">Draft for legal review</span>
        <h1 id="privacy-title">Privacy, in plain language</h1>
        <p className="outreach-info-lead">
          This is a working draft, not final legal advice. It explains what this
          HopeHeart website currently collects when an adult asks about a school
          demo.
        </p>

        <section className="outreach-info-section">
          <h2>What we collect</h2>
          <p>
            If you send a demo request, we collect the adult contact details you
            enter: your name, school or academy, role, phone or WhatsApp number,
            email address, and any optional message. We also save when the
            request was made and the page and source used to reach us.
          </p>
          <p>
            The website records simple usage events such as a page view or a
            button click, with the page path, a short button label, time, and
            referral source (for example LinkedIn, WhatsApp, email, or call).
            The homepage mood demo runs in your browser; it does not send a
            child’s feeling choice to our demo-request database.
          </p>
          <p>
            A referral source is kept in your browser’s local storage for up to
            90 days so a later demo request can be attributed to the link that
            brought you here. You can clear it by clearing this website’s
            browser data. Technical hosting or security logs may be handled by
            the hosting service separately from this small activity summary.
          </p>
        </section>

        <section className="outreach-info-section">
          <h2>How we use it</h2>
          <p>
            We use demo-request details to review your enquiry and follow up
            about HopeHeart for your school. We use the small amount of website
            activity data to understand which pages and outreach links are
            useful.
          </p>
          <p>
            Please keep children’s names, contact details, health details, or
            other identifying information out of the optional message. The demo
            form is for an adult.
          </p>
        </section>

        <section className="outreach-info-section">
          <h2>Where requests are kept</h2>
          <p>
            Requests are stored in the website’s managed database and can be
            reviewed only in the owner’s private admin area. They are stored
            only for now; automatic email delivery is not active. This draft
            does not yet set a retention period, so that must be decided and
            reviewed before the privacy terms are finalized.
          </p>
        </section>

        <section className="outreach-info-section">
          <h2>Children’s information</h2>
          <p>
            This marketing website does not ask children to create an account or
            submit personal information. It does not send mood selections from
            the homepage demo to the server. Separate product account and
            information practices should be reviewed before any family account
            is offered.
          </p>
        </section>

        <section className="outreach-info-section">
          <h2>Your choices and questions</h2>
          <p>
            You can choose not to submit the form. If you have a question about
            a demo request, or want to ask about correcting or deleting
            information you sent, message the HopeHeart team on WhatsApp. The
            final process and response contact should be confirmed as part of
            legal review.
          </p>
          <a
            className="hope-button outreach-inline-cta"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
          >
            Message HopeHeart <ArrowRight size={16} aria-hidden="true" />
          </a>
        </section>
      </article>
    </PublicPageShell>
  );
}
