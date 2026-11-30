import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Clock3,
  Flower2,
  Heart,
  HeartHandshake,
  MessageCircle,
  School,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sun,
  Users,
} from "lucide-react";
import DemoForm from "@/components/DemoForm";
import CwPage from "@/components/CwPage";
import PageMetadata from "@/components/PageMetadata";
import {
  attributedHref,
  trackOutreachEvent,
  WHATSAPP_URL,
} from "@/lib/outreach";

const moments = [
  {
    label: "Check in",
    time: "30 sec",
    icon: Sun,
    tone: "sun",
    done: true,
    text: "The child picks one of six feelings. A kind message and a tip for the grown-up follow.",
  },
  {
    label: "Breathe",
    time: "2 min",
    icon: Flower2,
    tone: "leaf",
    done: true,
    text: "A gentle flower-breathing pause, at the child’s own pace.",
  },
  {
    label: "Play",
    time: "2 min",
    icon: Sparkles,
    tone: "ember",
    done: false,
    text: "A tiny game to notice, imagine and laugh together.",
  },
  {
    label: "Read together",
    time: "3 min",
    icon: BookOpen,
    tone: "sky",
    done: false,
    text: "A short story about kindness, honesty, respect or courage.",
  },
  {
    label: "This week",
    time: "5 min",
    icon: HeartHandshake,
    tone: "night",
    done: false,
    text: "A no-prep family idea, like a slow walk or a thank-you note.",
  },
] as const;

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
              Small moments. <em>Stronger parent trust.</em>
            </h1>
            <p className="outreach-hero-lead">
              HopeHeart gives your families five short moments to share at home
              each day. Your preschool introduces it. We handle everything
              else.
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
                Try it as a parent <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <figure className="sch-phone-wrap" aria-labelledby="sch-phone-caption">
            <div className="sch-phone">
              <div className="sch-phone-top">
                <img src="/images/hopebuddy.webp" alt="" />
                <div>
                  <span>Today from</span>
                  <strong>Your preschool</strong>
                </div>
              </div>
              <ul className="sch-phone-list">
                {moments.map(moment => {
                  const Icon = moment.icon;
                  return (
                    <li key={moment.label} className={`sch-tint-${moment.tone}`}>
                      <span className="sch-phone-icon" aria-hidden="true">
                        <Icon size={18} />
                      </span>
                      <span className="sch-phone-text">
                        <strong>{moment.label}</strong>
                        <small>{moment.time}</small>
                      </span>
                      {moment.done && (
                        <Check className="sch-phone-done" size={18} aria-label="done" />
                      )}
                    </li>
                  );
                })}
              </ul>
              <p className="sch-phone-foot">No scores. No streaks. Just time together.</p>
            </div>
            <figcaption id="sch-phone-caption" className="sch-phone-caption">
              What parents see each day
            </figcaption>
          </figure>
        </section>

        <section className="outreach-section" aria-labelledby="why-title">
          <div className="outreach-section-heading">
            <span className="outreach-eyebrow">
              <Heart size={15} aria-hidden="true" /> Why preschools use HopeHeart
            </span>
            <h2 id="why-title">Care that families can feel at home</h2>
          </div>
          <div className="sch-why">
            <article>
              <span className="sch-why-icon sch-tint-sun" aria-hidden="true">
                <HeartHandshake size={24} />
              </span>
              <h3>Closer to parents</h3>
              <p>
                A small, daily sign of care from your preschool that families
                share at home.
              </p>
            </article>
            <article>
              <span className="sch-why-icon sch-tint-leaf" aria-hidden="true">
                <Clock3 size={24} />
              </span>
              <h3>No extra work for teachers</h3>
              <p>
                You introduce HopeHeart once. We look after the platform,
                parent sign-up and support.
              </p>
            </article>
            <article>
              <span className="sch-why-icon sch-tint-sky" aria-hidden="true">
                <ShieldCheck size={24} />
              </span>
              <h3>Gentle and safe</h3>
              <p>
                No scores, no streaks, no pressure. A wellbeing tool, not a
                medical service.
              </p>
            </article>
          </div>
        </section>

        <section className="outreach-section" aria-labelledby="outreach-steps-title">
          <div className="outreach-section-heading">
            <span className="outreach-eyebrow">
              <Sprout size={15} aria-hidden="true" /> What families get
            </span>
            <h2 id="outreach-steps-title">The daily five</h2>
            <p className="sch-section-lead">
              Five short moments for a child and a grown-up. Families can do
              one, or all five, in any order.
            </p>
          </div>
          <ol className="sch-five">
            {moments.map(moment => {
              const Icon = moment.icon;
              return (
                <li key={moment.label} className={`sch-tint-${moment.tone}`}>
                  <span className="sch-five-icon" aria-hidden="true">
                    <Icon size={22} />
                  </span>
                  <span className="sch-five-time">{moment.time}</span>
                  <h3>{moment.label}</h3>
                  <p>{moment.text}</p>
                </li>
              );
            })}
          </ol>
          <p className="sch-try">
            Want to see it the way parents do?{" "}
            <a href={attributedHref("/#daily")}>
              Try today’s daily five <ArrowRight size={15} aria-hidden="true" />
            </a>
          </p>
        </section>

        <section className="outreach-section" aria-labelledby="handoff-title">
          <div className="outreach-section-heading">
            <span className="outreach-eyebrow">
              <Users size={15} aria-hidden="true" /> How it works
            </span>
            <h2 id="handoff-title">Three simple steps</h2>
          </div>
          <ol className="sch-flow">
            <li>
              <span className="sch-step-num">1</span>
              <h3>Your preschool introduces it</h3>
              <p>Share HopeHeart with parents in your usual way and say why it matters to you.</p>
            </li>
            <li>
              <span className="sch-step-num">2</span>
              <h3>HopeHeart takes care of it</h3>
              <p>We handle the technology, parent registration, support and every day’s content.</p>
            </li>
            <li>
              <span className="sch-step-num">3</span>
              <h3>Families connect</h3>
              <p>Parents and children share a few calm minutes at home, at their own pace.</p>
            </li>
          </ol>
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
                the daily feelings check-ins, stories and activities.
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
                What does the demo form collect? <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p>
                Only the adult contact details you enter, so we can follow up.
                Please don’t include a child’s name or health information. See
                our <a href={attributedHref("/privacy")}>privacy note</a>.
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
              <h2 id="demo-heading">See HopeHeart in 15 minutes</h2>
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
                Prefer to chat first?{" "}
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
