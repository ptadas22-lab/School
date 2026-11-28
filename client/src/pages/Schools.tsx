import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Heart,
  Moon,
  School,
  Sprout,
} from "lucide-react";
import DemoForm from "@/components/DemoForm";
import CwPage from "@/components/CwPage";
import PageMetadata from "@/components/PageMetadata";
import {
  attributedHref,
  FAMILY_ILLUSTRATION,
  trackOutreachEvent,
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
              <School size={15} aria-hidden="true" /> For schools
            </span>
            <h1 className="outreach-schools-title" id="schools-title">
              Small moments. Stronger parent trust.
            </h1>
            <p className="outreach-hero-lead">
              Three simple daily experiences bring children, families and your
              preschool closer, without adding hassle for teachers.
            </p>
            <a
              className="outreach-primary-button"
              href="#demo"
              onClick={() =>
                trackOutreachEvent("button_click", "schools_demo_hero")
              }
            >
              Book a 15-minute demo <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>
          <figure className="outreach-hero-figure">
            <img
              src="/images/hopebuddy.webp"
              alt="HopeBuddy, HopeHeart’s coral heart mascot with a little green sprout."
            />
            <figcaption className="outreach-sr-only">
              HopeBuddy welcomes children and families to share small daily
              moments.
            </figcaption>
          </figure>
        </section>

        <section
          className="outreach-section"
          aria-labelledby="outreach-steps-title"
        >
          <div className="outreach-section-heading">
            <span className="outreach-eyebrow">
              <Sprout size={15} aria-hidden="true" /> Three small steps
            </span>
            <h2 id="outreach-steps-title">Three simple daily experiences</h2>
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
                    <span>happy</span>
                    <span>calm</span>
                    <span>excited</span>
                    <span>worried</span>
                    <span>sad</span>
                  </div>
                </figure>
                <span className="outreach-step-number">01</span>
                <h3 id="express-heading">Express</h3>
                <p className="outreach-step-title">Let feelings lead.</p>
                <p className="outreach-step-description">
                  Children choose how they feel: happy, calm, excited, worried
                  or sad. Naming a feeling builds emotional awareness and can
                  open a warm conversation at home.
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
        </section>

        <section
          className="outreach-section outreach-handoff"
          aria-labelledby="handoff-title"
        >
          <div className="outreach-handoff-panel">
            <h2 id="handoff-title">A simple handoff</h2>
            <div className="outreach-handoff-columns">
              <section aria-labelledby="preschool-brings-title">
                <h3 id="preschool-brings-title">Your preschool brings:</h3>
                <ul>
                  <li>introduces HopeHeart to parents</li>
                  <li>shares what matters to families</li>
                  <li>encourages parents to join the daily routine</li>
                </ul>
              </section>
              <section aria-labelledby="hopeheart-handles-title">
                <h3 id="hopeheart-handles-title">HopeHeart handles:</h3>
                <ul>
                  <li>technology and platform upkeep</li>
                  <li>parent registration and support</li>
                  <li>daily moods, stories and activities</li>
                </ul>
              </section>
            </div>
            <ol
              className="outreach-flow"
              aria-label="Preschool introduces, HopeHeart manages, families connect"
            >
              <li>Preschool introduces</li>
              <li>HopeHeart manages</li>
              <li>Families connect</li>
            </ol>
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
              <p className="outreach-demo-note">
                This form sends a demo request; a time is not scheduled
                automatically. Please share adult contact details only.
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
