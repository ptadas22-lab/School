import { ArrowRight, Heart, BookOpen, Users } from "lucide-react";
import PublicPageShell from "@/components/PublicPageShell";
import { WHATSAPP_URL } from "@/lib/outreach";

export default function Parents() {
  return (
    <PublicPageShell
      title="For parents | HopeHeart"
      description="A gentle introduction for parents: small daily feelings, stories and shared moments, with parents and guardians in charge."
    >
      <article
        className="outreach-info-content"
        aria-labelledby="parents-title"
      >
        <p className="hope-eyebrow">A GENTLE NOTE FOR GROWN-UPS</p>
        <span className="outreach-draft-badge">Draft for legal review</span>
        <h1 id="parents-title">Small moments, shared at your family’s pace.</h1>
        <p className="outreach-info-lead">
          HopeHeart is a calm family-time and wellbeing tool. It offers little
          ways to notice a feeling, enjoy a story, play together, and make room
          for a screen-free family moment.
        </p>

        <div
          className="outreach-parent-cards"
          aria-label="A few gentle reminders"
        >
          <section className="outreach-parent-card">
            <Heart aria-hidden="true" />
            <h2>Feelings can be named</h2>
            <p>
              A child can choose a feeling without needing to explain it
              perfectly. The goal is a warm conversation, not a score or a test.
            </p>
          </section>
          <section className="outreach-parent-card">
            <BookOpen aria-hidden="true" />
            <h2>Stories can start a talk</h2>
            <p>
              Short, child-friendly stories can open a simple conversation about
              kindness, honesty, respect, or courage.
            </p>
          </section>
          <section className="outreach-parent-card">
            <Users aria-hidden="true" />
            <h2>Together is enough</h2>
            <p>
              A little drawing, a game, or a screen-free chat can be a lovely
              shared moment. There is no pressure to do it perfectly.
            </p>
          </section>
        </div>

        <section className="outreach-info-section">
          <h2>Parents and guardians stay in charge</h2>
          <p>
            The school-demo form on this website is for adults and does not ask
            for a child’s name, contact details, or mood information. Please
            leave children’s identifying details out of the optional message.
          </p>
          <p>
            A parent or guardian should be the account holder and decide whether
            a child participates and what information is shared. The exact
            account controls and information practices for any family product
            need to be confirmed before families register; this draft does not
            claim controls that have not yet been verified.
          </p>
        </section>

        <section className="outreach-info-section">
          <h2>A wellbeing tool, not medical care</h2>
          <p>
            HopeHeart is not a medical service, diagnosis, or replacement for
            professional care. If you are worried about a child’s wellbeing or
            safety, contact a qualified professional or the appropriate local
            support service.
          </p>
        </section>

        <section className="outreach-info-section outreach-parent-contact">
          <div>
            <h2>Questions before you begin?</h2>
            <p>
              Message the HopeHeart team on WhatsApp. We’re happy to talk
              through the experience and what is currently available.
            </p>
          </div>
          <a
            className="hope-button"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
          >
            Ask a question <ArrowRight size={16} aria-hidden="true" />
          </a>
        </section>
      </article>
    </PublicPageShell>
  );
}
