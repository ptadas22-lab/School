import { useMemo, useState } from "react";
import SafetySection from "@/components/SafetySection";
import CwHeader from "@/components/CwHeader";
import CwFooter from "@/components/CwFooter";
import HeroScene from "@/components/HeroScene";
import DailyFlow, { type FlowMoment } from "@/components/DailyFlow";
import { activities } from "@/data/activities";
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Clock3,
  Flower2,
  Heart,
  HeartHandshake,
  ShieldCheck,
  Sparkles,
  Sprout,
  Sun,
  Users,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import "@/camp.css";

const mascot = "/images/hopebuddy.webp";
const familyArt = "/images/hopeheart-family.webp";
const feelings = [
  {
    id: "happy",
    label: "Happy",
    message:
      "Your happy feeling has room to shine. What’s one little thing you’d love to enjoy today?",
    tip: "Notice the joy without asking it to last.",
  },
  {
    id: "calm",
    label: "Calm",
    message: "Take a moment to notice one thing that feels peaceful right now.",
    tip: "Share the quiet; there’s no need to turn calm into a task.",
  },
  {
    id: "worried",
    label: "Worried",
    message:
      "Worries can feel big. You can tell someone you trust—you don’t have to figure it out alone.",
    tip: "Listen first and ask what kind of support would help.",
  },
  {
    id: "sad",
    label: "Sad",
    message:
      "It’s okay to feel sad. You deserve kindness and company, just as you are.",
    tip: "Stay close, and let your child set the pace.",
  },
  {
    id: "angry",
    label: "Angry",
    message:
      "Anger is a feeling, not a bad thing. Let’s find a safe way to pause together.",
    tip: "Name the feeling calmly, then offer space and a safe adult.",
  },
  {
    id: "tired",
    label: "Tired",
    message:
      "Rest is a good thing. It’s okay to slow down and find a cozy moment.",
    tip: "Offer a quiet choice without asking them to perk up.",
  },
] as const;
type Feeling = (typeof feelings)[number];
const games = [
  {
    title: "The little noticing game",
    prompt:
      "Find one thing that’s soft, one thing that’s round, and one thing that makes a sound. What did you discover?",
  },
  {
    title: "Color explorer",
    prompt:
      "Pick a color together. How many little things can your family spot in that color?",
  },
  {
    title: "Silly story starter",
    prompt:
      "Choose an everyday object nearby. What would it say if it could talk? Take turns adding one sentence.",
  },
  {
    title: "Kindness detective",
    prompt:
      "Notice one small helpful thing someone did today. Can you tell them you saw it?",
  },
];
const stories = [
  {
    title: "The Smallest Star",
    text: "At bedtime, a tiny star worried its light was too small to matter. The moon looked down and said, “I can see you.” Below, a child looked up and whispered, “I can see you, too.” The tiny star kept glowing—just as it was. And far below, a family found their way home by the soft light above.",
  },
  {
    title: "A Very Good Pause",
    text: "Pip the little cloud hurried all morning. Then a bird landed beside it. “What if we sit for one minute?” asked the bird. So they watched the garden sway, listened to the leaves, and let the breeze pass by. The day kept going. Pip did, too—just a little softer.",
  },
  {
    title: "The Pocket of Brave",
    text: "Mina couldn’t find her brave before school. Her grandad helped her look: in the warm squeeze of a hand, in the joke that made her laugh, in the slow breath they took together. “Maybe brave isn’t a thing we lose,” he said. “Maybe it’s a thing we can borrow from each other.”",
  },
  {
    title: "The Family Moon",
    text: "Every evening, the moon saw a different family wave goodnight: one waved from a kitchen, one from a tent, one over a video call. The moon didn’t mind how they said hello. It shone for all of them, and they each found their own small way to feel close.",
  },
];
const familyIdeas = [
  {
    title: "Our family’s little high-five",
    prompt:
      "Take turns sharing one small thing you appreciated about each other this week. A smile, a helping hand, or just being there all count.",
  },
  {
    title: "A slow family walk",
    prompt:
      "Take a short walk or look outside together. Each person can point out one thing they’d like everyone else to notice.",
  },
  {
    title: "Make a cozy corner",
    prompt:
      "Choose a cushion, book, or favorite soft thing and make a shared spot for a few quiet minutes.",
  },
  {
    title: "The thank-you note",
    prompt:
      "Together, make a little thank-you note for someone who helped your family this week. Drawing counts as a note.",
  },
];
const reassurance = [
  { icon: Sprout, text: "Small steps, every day" },
  { icon: Heart, text: "Every feeling belongs" },
  { icon: Users, text: "Better when we grow together" },
];
const currentDateSeed = Math.floor(Date.now() / 86_400_000);
function feelingIcon(id: string) {
  return (
    <span className={`mood-face mood-${id}`} aria-hidden="true">
      <span>
        {id === "happy"
          ? "☺"
          : id === "calm"
            ? "◡"
            : id === "worried"
              ? "〰"
              : id === "sad"
                ? "⌢"
                : id === "angry"
                  ? "⌁"
                  : "z"}
      </span>
    </span>
  );
}
function Doodles({ side }: { side: "left" | "right" }) {
  return (
    <span className={`cw-doodle cw-doodle-${side}`} aria-hidden="true">
      <svg viewBox="0 0 60 50" width="60" height="50">
        <path
          className="cw-doodle-star"
          d="M30 6l4 10 10 1-8 7 3 10-9-6-9 6 3-10-8-7 10-1z"
        />
        <path
          className="cw-doodle-leaf"
          d={
            side === "left"
              ? "M14 44c-8-6-6-14 2-16 4 6 4 12-2 16z"
              : "M48 44c8-6 6-14-2-16-4 6-4 12 2 16z"
          }
        />
        <path
          className="cw-doodle-spark"
          d={side === "left" ? "M6 20v8M2 24h8" : "M54 20v8M50 24h8"}
        />
      </svg>
    </span>
  );
}

type Moment = FlowMoment & {
  title: string;
  subtitle: string;
  action: string;
};

function App() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [flowStep, setFlowStep] = useState<number | null>(null);
  const [done, setDone] = useState<Set<string>>(() => new Set());
  const [guideOpen, setGuideOpen] = useState(false);
  const game = useMemo(() => games[currentDateSeed % games.length], []);
  const story = useMemo(() => stories[currentDateSeed % stories.length], []);
  const weeklyIdea = useMemo(
    () => familyIdeas[Math.floor(currentDateSeed / 7) % familyIdeas.length],
    []
  );
  const breathing = activities.find(activity => activity.id === "breathe")!;

  const moments: Moment[] = [
    {
      id: "mood",
      label: "Check in",
      minutes: "30 sec",
      title: "How are you feeling?",
      subtitle: "Name a feeling",
      action: "Check in",
      icon: Sun,
      tone: "sun",
    },
    {
      id: "breathe",
      label: "Breathe",
      minutes: "2 min",
      title: breathing.title,
      subtitle: "A gentle pause",
      action: "Take a breath",
      icon: Flower2,
      tone: "leaf",
    },
    {
      id: "game",
      label: "Play",
      minutes: "2 min",
      title: "The daily little game",
      subtitle: "Notice & laugh",
      action: "Let’s play",
      icon: Sparkles,
      tone: "ember",
    },
    {
      id: "story",
      label: "Read together",
      minutes: "3 min",
      title: story.title,
      subtitle: "Today’s little story",
      action: "Read together",
      icon: BookOpen,
      tone: "sky",
    },
    {
      id: "family",
      label: "This week",
      minutes: "5 min",
      title: weeklyIdea.title,
      subtitle: "A family activity",
      action: "See the idea",
      icon: HeartHandshake,
      tone: "night",
    },
  ];

  return (
    <div id="top" className="hope-site cw-site">
      <span className="cw-bg-blob cw-bg-blob-a" aria-hidden="true" />
      <span className="cw-bg-blob cw-bg-blob-b" aria-hidden="true" />
      <span className="cw-bg-blob cw-bg-blob-c" aria-hidden="true" />
      <span className="cw-bg-dots cw-bg-dots-a" aria-hidden="true" />
      <span className="cw-bg-dots cw-bg-dots-b" aria-hidden="true" />

      <div className="cw-page">
        <CwHeader current="home" />

        <main>
          <section className="cw-hero" aria-labelledby="hope-title">
            <div className="cw-hero-copy">
              <span className="cw-chip-tilt">
                <span>A softer moment, together</span>
                <svg viewBox="0 0 40 30" width="40" height="30" aria-hidden="true">
                  <path
                    className="cw-doodle-star"
                    d="M14 4l3 7 7 1-5 5 2 7-7-4-7 4 2-7-5-5 7-1z"
                  />
                  <path className="cw-doodle-spark" d="M32 18v8M28 22h8" />
                </svg>
              </span>
              <h1 id="hope-title">
                Five calm minutes for your <em>whole family.</em>
              </h1>
              <p>
                Little daily moments to help you pause, play, and
                connect—wherever your family is.
              </p>
              <button
                type="button"
                className="cw-btn cw-btn-green cw-btn-lg"
                onClick={() => setFlowStep(0)}
              >
                Find your five minutes <ArrowRight size={20} />
              </button>
              <span className="cw-trust">
                <ShieldCheck size={16} />
                No scores <i aria-hidden="true">•</i> No pressure{" "}
                <i aria-hidden="true">•</i> Just 5 mins a day
              </span>
            </div>
            <HeroScene />
          </section>

          <section id="daily" className="cw-daily" aria-labelledby="daily-title">
            <div className="cw-section-head">
              <span className="cw-eyebrow">Your daily five</span>
              <h2 id="daily-title">
                <Doodles side="left" />
                One small moment at a time
                <Doodles side="right" />
              </h2>
              <p>
                Go through all five together, or pick just one. There’s no need
                to do them all.
              </p>
              <button
                type="button"
                className="cw-btn cw-btn-green cw-start-all"
                onClick={() => setFlowStep(done.size > 0 && done.size < moments.length ? moments.findIndex(m => !done.has(m.id)) : 0)}
              >
                {done.size === 0
                  ? "Start all five"
                  : done.size === moments.length
                    ? "Start again"
                    : `Continue · ${done.size} of ${moments.length} done`}{" "}
                <ArrowRight size={18} />
              </button>
            </div>
            <div className="cw-moments">
              {moments.map((moment, index) => {
                const Icon = moment.icon;
                return (
                  <article
                    key={moment.id}
                    className={`cw-moment cw-tone-${moment.tone}${done.has(moment.id) ? " is-done" : ""}`}
                    aria-labelledby={`moment-${moment.id}`}
                  >
                    <div className="cw-moment-top">
                      <span>{moment.label}</span>
                      <span className="cw-moment-time">
                        <Clock3 size={13} /> {moment.minutes}
                      </span>
                    </div>
                    <span className="cw-moment-icon" aria-hidden="true">
                      <Icon size={40} strokeWidth={1.6} />
                    </span>
                    <h3 id={`moment-${moment.id}`}>{moment.title}</h3>
                    <p>{moment.subtitle}</p>
                    {done.has(moment.id) && (
                      <span className="cw-moment-done">
                        <Check size={14} /> Done today
                      </span>
                    )}
                    <button
                      type="button"
                      className="cw-moment-btn"
                      onClick={() => setFlowStep(index)}
                    >
                      {done.has(moment.id) ? "Do it again" : moment.action}{" "}
                      <ArrowRight size={16} />
                    </button>
                  </article>
                );
              })}
            </div>
            <p className="cw-privacy-note">
              <ShieldCheck size={15} /> Check-ins stay on this device. They
              aren’t saved or shared.
            </p>
          </section>
        </main>
      </div>

      <section className="cw-strip" aria-label="Our three promises">
        <div className="cw-strip-inner">
          <span className="cw-strip-spark" aria-hidden="true">
            ✦
          </span>
          {reassurance.map(({ icon: Icon, text }, index) => (
            <span className="cw-strip-item" key={text}>
              {index > 0 && (
                <i className="cw-strip-dot" aria-hidden="true">
                  •
                </i>
              )}
              <Icon size={18} /> {text}
            </span>
          ))}
          <span className="cw-strip-spark" aria-hidden="true">
            ✦
          </span>
        </div>
      </section>

      <div className="cw-page cw-page-lower">
        <section
          id="grownups"
          className="cw-hub"
          aria-labelledby="grownups-title"
        >
          <div className="cw-hub-art">
            <svg
              className="cw-hub-trees"
              viewBox="0 0 400 320"
              aria-hidden="true"
              preserveAspectRatio="xMidYMax slice"
            >
              <path d="M60 320V120L20 220h28L10 300h100L72 220h28L60 120" />
              <path d="M330 320V90l-44 110h30l-40 100h108l-40-100h30L330 90" />
              <path className="cw-hub-hill" d="M0 300c90-30 210-36 400-6v26H0Z" />
            </svg>
            <img
              src={familyArt}
              alt="A parent hugging a laughing child beside HopeBuddy, the coral heart mascot"
              loading="lazy"
            />
            <span className="cw-hub-spark s1" aria-hidden="true">
              ✦
            </span>
            <span className="cw-hub-spark s2" aria-hidden="true">
              ✦
            </span>
          </div>
          <div className="cw-hub-copy">
            <span className="cw-eyebrow">For the grown-ups</span>
            <h2 id="grownups-title">
              Small moments count. So does showing up.
            </h2>
            <p>
              There’s no perfect way to do this. Pick one small moment, follow
              your child’s lead, and let the rest wait.
            </p>
            <button
              type="button"
              className="cw-btn cw-btn-white"
              onClick={() => setGuideOpen(true)}
            >
              A little guide for grown-ups <ArrowRight size={18} />
            </button>
          </div>
        </section>

        <SafetySection />

        <CwFooter />
      </div>

      <DailyFlow
        step={flowStep}
        onStepChange={setFlowStep}
        moments={moments}
        done={done}
        onDone={id => setDone(prev => new Set(prev).add(id))}
        onRestart={() => setDone(new Set())}
        mascot={mascot}
        feelings={feelings}
        feelingIcon={feelingIcon}
        selectedMood={selectedMood}
        onSelectMood={setSelectedMood}
        game={game}
        story={story}
        weeklyIdea={weeklyIdea}
        breathing={breathing}
      />

      {/* Guide for grown-ups */}
      <Dialog open={guideOpen} onOpenChange={setGuideOpen}>
        <DialogContent className="hope-dialog guide-dialog cw-dialog">
          <DialogHeader>
            <span className="cw-eyebrow">A note for grown-ups</span>
            <DialogTitle className="dialog-title">
              Small, kind, and together.
            </DialogTitle>
            <DialogDescription className="dialog-description">
              You don’t have to make a big moment out of it. Five calm minutes
              can simply be five minutes together.
            </DialogDescription>
          </DialogHeader>
          <div className="guide-list">
            <details open>
              <summary>
                Let the child lead <ChevronDown size={16} />
              </summary>
              <p>
                Offer a choice, then follow their curiosity. Skipping a game or
                story is always okay.
              </p>
            </details>
            <details>
              <summary>
                Make room for every feeling <ChevronDown size={16} />
              </summary>
              <p>
                Listen without trying to fix it right away. “I’m here with you”
                can be enough.
              </p>
            </details>
            <details>
              <summary>
                Keep the pressure low <ChevronDown size={16} />
              </summary>
              <p>
                There are no streaks to maintain and no perfect way to use
                HopeHeart. Come back when it feels right.
              </p>
            </details>
            <details>
              <summary>
                Get more support when you need it <ChevronDown size={16} />
              </summary>
              <p>
                HopeHeart is a wellbeing tool, not medical advice. If you have a
                concern about a child’s wellbeing, contact a trusted
                professional or the appropriate helpline in your area.
              </p>
            </details>
          </div>
          <a
            className="text-link"
            href="#safety"
            onClick={() => setGuideOpen(false)}
          >
            See our safety note <ArrowRight size={16} />
          </a>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default App;
