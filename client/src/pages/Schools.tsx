import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Heart,
  MessageCircle,
  Moon,
  School,
  Sprout,
} from "lucide-react";
import HeroScene from "@/components/HeroScene";
import DemoForm from "@/components/DemoForm";
import CwPage from "@/components/CwPage";
import PageMetadata from "@/components/PageMetadata";
import {
  attributedHref,
  FAMILY_ILLUSTRATION,
  trackOutreachEvent,
  WHATSAPP_URL,
} from "@/lib/outreach";

function Schools() {
  const [showStickyDemo, setShowStickyDemo] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const demoSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") {
      setShowStickyDemo(true);
      return;
    }

    const visibility = { hero: true, demo: false, footer: false };
    const updateVisibility = () => {
      setShowStickyDemo(
        !visibility.hero && !visibility.demo && !visibility.footer
      );
    };
    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.target === heroRef.current)
            visibility.hero = entry.isIntersecting;
          if (entry.target === demoSectionRef.current)
            visibility.demo = entry.isIntersecting;
          if (entry.target === footer) visibility.footer = entry.isIntersecting;
        }
        updateVisibility();
      },
      { threshold: 0.01 }
    );
    const footer = document.querySelector(".cw-footer");

    if (heroRef.current) observer.observe(heroRef.current);
    if (demoSectionRef.current) observer.observe(demoSectionRef.current);
    if (footer) observer.observe(footer);

    return () => observer.disconnect();
  }, []);

  return (
    <CwPage current="schools" className="schools-page">
      <PageMetadata
        title="HopeHeart for schools: stronger parent trust"
        description="Three simple daily experiences bring children, families and your preschool closer, without adding hassle for teachers. Book a 15-minute demo."
      />
      <main className="outreach-schools-main">
        <section
          ref={heroRef}
          className="outreach-schools-hero"
          aria-labelledby="schools-title"
        >
          <div className="outreach-hero-copy">
            <span className="outreach-eyebrow">
              <School size={15} aria-hidden="true" /> For preschools
            </span>
            <h1 className="outreach-schools-title" id="schools-title">
              Small moments. Stronger parent trust.
            </h1>
            <p className="outreach-hero-lead">
              Simple daily moments bring children, families and your preschool
              closer, without adding hassle for teachers.
            </p>
            <div className="sch-hero-actions">
              <a
                className="outreach-primary-button"
                href="#demo"
                onClick={() =>
                  trackOutreachEvent("button_click", "schools_demo_hero")
                }
              >
                Book a 15-minute demo <ArrowRight size={18} aria-hidden="true" />
              </a>
              <a className="sch-secondary-link" href={attributedHref("/#daily")}>
                See what families get <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
            <ul className="sch-hero-points" aria-label="Why preschools choose HopeHeart">
              <li>
                <Check size={16} aria-hidden="true" /> No extra work for teachers
              </li>
              <li>
                <Check size={16} aria-hidden="true" /> About five minutes a day at home
              </li>
              <li>
                <Check size={16} aria-hidden="true" /> No scores, no streaks
              </li>
            </ul>
          </div>
          <HeroScene />
        </section>

        <section
          className="outreach-section"
          aria-labelledby="outreach-steps-title"
        >
          <div className="outreach-section-heading">
            <span className="outreach-eyebrow">
              <Sprout size={15} aria-hidden="true" /> What families get
            </span>
            <h2 id="outreach-steps-title">Three simple daily experiences</h2>
            <p className="sch-section-lead">
              Families meet them as the daily five: a feelings check-in, a
              breathing pause, a little game, a short story and a weekly family
              idea. They can do one or all five, in any order.
            </p>
          </div>
          <ol className="outreach-step-list">
            <li>
              <article
                className="outreach-step-card"
                aria-labelledby="express-heading"
              >
                <figure className="outreach-step-art outreach-express-art">
                  <img
                    className="outreach-express-mascot"
                    src="/images/hopebuddy.webp"
                    alt="HopeBuddy offers a warm welcome as children find words for their feelings."
                    loading="lazy"
                  />
                  <div className="outreach-feeling-cloud" aria-hidden="true">
                    {["happy", "calm", "worried", "sad", "angry", "tired"].map(
                      feeling => (
                        <span key={feeling}>{feeling}</span>
                      )
                    )}
                  </div>
                </figure>
                <span className="outreach-step-number">01</span>
                <h3 id="express-heading">Express</h3>
                <p className="outreach-step-title">Let feelings lead.</p>
                <p className="outreach-step-description">
                  Children choose how they feel: happy, calm, worried, sad,
                  angry or tired. Naming a feeling builds emotional awareness
                  and can open a warm conversation at home.
                </p>
                <p className="outreach-step-audience">
                  <strong>For children:</strong> a safe way to express
                  themselves and feel heard.
                </p>
              </article>
            </li>
            <li>
              <article
                className="outreach-step-card"
                aria-labelledby="learn-heading"
              >
                <figure className="outreach-step-art outreach-story-art">
                  <span className="outreach-story-moon" aria-hidden="true">
                    <Moon size={43} />
                  </span>
                  <span
                    className="outreach-story-star outreach-story-star-a"
                    aria-hidden="true"
                  >
                    ✦
                  </span>
                  <span
                    className="outreach-story-star outreach-story-star-b"
                    aria-hidden="true"
                  >
                    ✧
                  </span>
                  <span className="outreach-story-book" aria-hidden="true">
                    <BookOpen size={47} strokeWidth={1.5} />
                  </span>
                  <figcaption className="outreach-sr-only">
                    An open storybook beneath a little moon and stars.
                  </figcaption>
                </figure>
                <span className="outreach-step-number">02</span>
                <h3 id="learn-heading">Learn</h3>
                <p className="outreach-step-title">
                  Let a story start the talk.
                </p>
                <p className="outreach-step-description">
                  Short, child-friendly stories explore kindness, honesty,
                  respect and courage. Parents and children can talk about the
                  lesson together.
                </p>
                <p className="outreach-step-audience">
                  <strong>For families:</strong> shared learning that nurtures
                  empathy and positive values.
                </p>
              </article>
            </li>
            <li>
              <article
                className="outreach-step-card"
                aria-labelledby="connect-heading"
              >
                <figure className="outreach-step-art outreach-family-art">
                  <img
                    src={FAMILY_ILLUSTRATION}
                    alt="A family sharing a little moment together."
                    loading="lazy"
                  />
                </figure>
                <span className="outreach-step-number">03</span>
                <h3 id="connect-heading">Connect</h3>
                <p className="outreach-step-title">Make space for together.</p>
                <p className="outreach-step-description">
                  A low-prep idea to draw together, play a game or share a
                  screen-free chat. Small invitations can become joyful shared
                  memories.
                </p>
                <p className="outreach-step-audience">
                  <strong>For your preschool:</strong> a daily, visible show of
                  care that strengthens parent trust.
                </p>
              </article>
            </li>
          </ol>
          <p className="sch-try">
            Want to see it as a parent would?{" "}
            <a href={attributedHref("/#daily")}>
              Try today’s daily five <ArrowRight size={15} aria-hidden="true" />
            </a>
          </p>
        </section>

        <section
          className="outreach-section outreach-handoff"
          aria-labelledby="handoff-title"
        >
          <div className="outreach-handoff-panel">
            <span className="outreach-eyebrow sch-eyebrow-light">
              How it works
            </span>
            <h2 id="handoff-title">A simple handoff</h2>
            <ol
              className="sch-steps"
              aria-label="Preschool introduces, HopeHeart manages, families connect"
            >
              <li>
                <span className="sch-step-num">1</span>
                <strong>Preschool introduces</strong>
                <span>Share HopeHeart with parents in your usual way.</span>
              </li>
              <li>
                <span className="sch-step-num">2</span>
                <strong>HopeHeart manages</strong>
                <span>We look after the platform and support parents.</span>
              </li>
              <li>
                <span className="sch-step-num">3</span>
                <strong>Families connect</strong>
                <span>Five small moments at home, at their own pace.</span>
              </li>
            </ol>
            <div className="outreach-handoff-columns">
              <section aria-labelledby="preschool-brings-title">
                <h3 id="preschool-brings-title">Your preschool brings</h3>
                <ul className="sch-checks">
                  <li>
                    <Check size={17} aria-hidden="true" /> Introduces HopeHeart
                    to parents
                  </li>
                  <li>
                    <Check size={17} aria-hidden="true" /> Shares what matters to
                    families
                  </li>
                  <li>
                    <Check size={17} aria-hidden="true" /> Encourages parents to
                    join the daily routine
                  </li>
                </ul>
              </section>
              <section aria-labelledby="hopeheart-handles-title">
                <h3 id="hopeheart-handles-title">HopeHeart handles</h3>
                <ul className="sch-checks">
                  <li>
                    <Check size={17} aria-hidden="true" /> Technology and platform
                    upkeep
                  </li>
                  <li>
                    <Check size={17} aria-hidden="true" /> Parent registration and
                    support
                  </li>
                  <li>
                    <Check size={17} aria-hidden="true" /> Daily moods, stories and
                    activities
                  </li>
                </ul>
              </section>
            </div>
          </div>
        </section>

        <section className="outreach-section" aria-labelledby="faq-title">
          <div className="outreach-section-heading">
            <span className="outreach-eyebrow">
              <MessageCircle size={15} aria-hidden="true" /> Questions schools ask
            </span>
            <h2 id="faq-title">Good to know</h2>
          </div>
          <div className="sch-faq">
            <details>
              <summary>
                Does this add work for teachers? <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p>
                No. Your preschool introduces HopeHeart to parents. HopeHeart
                looks after the platform, parent registration and support, and
                the daily moods, stories and activities.
              </p>
            </details>
            <details>
              <summary>
                How much time does it take families? <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p>
                Each moment takes between 30 seconds and 5 minutes. Families
                can do one, or all five, whenever it suits them. There are no
                streaks to keep up.
              </p>
            </details>
            <details>
              <summary>
                Is HopeHeart a medical or therapy service? <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p>
                No. HopeHeart is a wellbeing and family-time tool. It does not
                diagnose or treat conditions and does not replace professional
                care.
              </p>
            </details>
            <details>
              <summary>
                What information does the demo form collect? <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p>
                Only the adult contact details you enter, so we can follow up.
                Please don’t include a child’s name or health information. You
                can read more in our{" "}
                <a href={attributedHref("/privacy")}>privacy note</a>.
              </p>
            </details>
          </div>
        </section>

        <section
          ref={demoSectionRef}
          className="outreach-section outreach-demo-section"
          aria-labelledby="demo-heading"
        >
          <div className="outreach-demo-wrap">
            <div className="outreach-demo-copy">
              <span className="outreach-eyebrow">
                <Heart size={15} aria-hidden="true" /> For your preschool
              </span>
              <h2 id="demo-heading">Book a 15-minute demo</h2>
              <p>
                Tell us a little about your school and the best way to reach
                you.
              </p>
              <ol className="sch-next">
                <li>
                  <span className="sch-step-num">1</span>
                  <span>
                    <strong>Send this form.</strong> Adult contact details only.
                  </span>
                </li>
                <li>
                  <span className="sch-step-num">2</span>
                  <span>
                    <strong>We get in touch</strong> on WhatsApp or email to
                    find a time.
                  </span>
                </li>
                <li>
                  <span className="sch-step-num">3</span>
                  <span>
                    <strong>A 15-minute walkthrough</strong> of what families
                    see, plus your questions.
                  </span>
                </li>
              </ol>
              <p className="outreach-demo-note">
                A time is not booked automatically. Prefer to chat first?{" "}
                <a href={WHATSAPP_URL} target="_blank" rel="noreferrer">
                  Message us on WhatsApp
                </a>
                .
              </p>
            </div>
            <DemoForm idPrefix="demo" />
          </div>
        </section>
      </main>


      {showStickyDemo && (
        <a
          className="outreach-sticky-demo"
          href="#demo"
          onClick={() =>
            trackOutreachEvent("button_click", "schools_demo_sticky")
          }
        >
          Book a 15-minute demo <ArrowRight size={16} aria-hidden="true" />
        </a>
      )}
    </CwPage>
  );
}

export default Schools;
