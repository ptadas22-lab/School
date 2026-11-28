import { useEffect, useRef, useState, type ComponentType } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Heart,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { BreathingGuide } from "@/components/ActivityDialog";

export type FlowMoment = {
  id: "mood" | "breathe" | "game" | "story" | "family";
  label: string;
  minutes: string;
  icon: ComponentType<{ size?: number; strokeWidth?: number }>;
  tone: string;
};

type Feeling = {
  id: string;
  label: string;
  message: string;
  tip: string;
};

type Props = {
  /** Step to show, or null when closed. moments.length = finish screen. */
  step: number | null;
  onStepChange: (step: number | null) => void;
  moments: FlowMoment[];
  done: Set<string>;
  onDone: (id: string) => void;
  onRestart: () => void;
  mascot: string;
  feelings: readonly Feeling[];
  feelingIcon: (id: string) => React.ReactNode;
  selectedMood: string | null;
  onSelectMood: (id: string) => void;
  game: { title: string; prompt: string };
  story: { title: string; text: string };
  weeklyIdea: { title: string; prompt: string };
  breathing: {
    title: string;
    description: string;
    steps: string[];
    caregiverNote: string;
  };
};

const gameFollowUps = [
  "Can you make it even sillier? Invite someone else to add their own idea.",
  "Pick one thing you noticed and tell your family why you chose it.",
];

export default function DailyFlow(props: Props) {
  const {
    step,
    onStepChange,
    moments,
    done,
    onDone,
    onRestart,
    mascot,
  } = props;
  const [gameRound, setGameRound] = useState(0);
  const bodyRef = useRef<HTMLDivElement>(null);
  const total = moments.length;
  const isFinish = step === total;
  const moment = step !== null && step < total ? moments[step] : null;

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
    if (moment?.id === "game") setGameRound(0);
  }, [step, moment?.id]);

  const goNext = () => {
    if (moment) onDone(moment.id);
    onStepChange(Math.min((step ?? 0) + 1, total));
  };
  const skip = () => onStepChange(Math.min((step ?? 0) + 1, total));
  const back = () => onStepChange(Math.max((step ?? 0) - 1, 0));
  const nextMoment = step !== null && step + 1 < total ? moments[step + 1] : null;

  return (
    <Dialog
      open={step !== null}
      onOpenChange={value => {
        if (!value) onStepChange(null);
      }}
    >
      <DialogContent
        className={`hope-dialog cw-dialog cw-flow ${moment ? `cw-flow-${moment.tone}` : "cw-flow-finish"}`}
      >
        <nav className="cw-flow-progress" aria-label="Your daily five">
          {moments.map((item, index) => {
            const Icon = item.icon;
            const state =
              index === step
                ? "current"
                : done.has(item.id)
                  ? "done"
                  : "todo";
            return (
              <button
                key={item.id}
                type="button"
                className={`cw-flow-dot is-${state} cw-dot-${item.tone}`}
                aria-current={index === step ? "step" : undefined}
                aria-label={`${index + 1}. ${item.label}${done.has(item.id) ? ", done" : ""}`}
                onClick={() => onStepChange(index)}
              >
                <span className="cw-flow-dot-icon">
                  {state === "done" ? <Check size={16} /> : <Icon size={16} />}
                </span>
                <span className="cw-flow-dot-label">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {moment && (
          <>
            <DialogHeader>
              <span className="cw-eyebrow">
                Moment {step! + 1} of {total} · {moment.minutes}
              </span>
              <DialogTitle className="dialog-title">
                {moment.id === "mood" && "How are you feeling today?"}
                {moment.id === "breathe" && props.breathing.title}
                {moment.id === "game" && props.game.title}
                {moment.id === "story" && props.story.title}
                {moment.id === "family" && props.weeklyIdea.title}
              </DialogTitle>
              <DialogDescription className="dialog-description">
                {moment.id === "mood" &&
                  "Every feeling is welcome. Tap the one that feels closest."}
                {moment.id === "breathe" && props.breathing.description}
                {moment.id === "game" &&
                  "A tiny invitation to notice, imagine, and laugh together."}
                {moment.id === "story" &&
                  "A quiet moment to share, just as you are."}
                {moment.id === "family" && "No prep, just time together this week."}
              </DialogDescription>
            </DialogHeader>

            <div className="cw-flow-body" ref={bodyRef}>
              {moment.id === "mood" && <MoodStep {...props} />}
              {moment.id === "breathe" && (
                <>
                  <BreathingGuide />
                  <p className="cw-flow-note">
                    <Heart size={16} /> {props.breathing.caregiverNote}
                  </p>
                </>
              )}
              {moment.id === "game" && (
                <div className="cw-flow-panel" aria-live="polite">
                  <p className="cw-dialog-body">
                    {gameRound === 0
                      ? props.game.prompt
                      : gameFollowUps[(gameRound - 1) % gameFollowUps.length]}
                  </p>
                  {gameRound < 2 && (
                    <button
                      type="button"
                      className="cw-btn cw-btn-white cw-btn-sm"
                      onClick={() => setGameRound(round => round + 1)}
                    >
                      One more little prompt <RotateCcw size={15} />
                    </button>
                  )}
                </div>
              )}
              {moment.id === "story" && (
                <div className="cw-story cw-story-panel">
                  <img src={mascot} alt="" />
                  <p>{props.story.text}</p>
                  <span>The end · and a little goodnight</span>
                </div>
              )}
              {moment.id === "family" && (
                <div className="cw-flow-panel">
                  <p className="cw-dialog-body">{props.weeklyIdea.prompt}</p>
                </div>
              )}
            </div>

            <div className="cw-flow-actions">
              <button
                type="button"
                className="cw-flow-back"
                onClick={back}
                disabled={step === 0}
              >
                <ArrowLeft size={16} /> Back
              </button>
              <button type="button" className="cw-flow-skip" onClick={skip}>
                Skip for today
              </button>
              <button
                type="button"
                className="cw-btn cw-btn-green"
                onClick={goNext}
              >
                {nextMoment ? (
                  <>
                    Next: {nextMoment.label} <ArrowRight size={17} />
                  </>
                ) : (
                  <>
                    Finish <Check size={17} />
                  </>
                )}
              </button>
            </div>
          </>
        )}

        {isFinish && (
          <div className="cw-flow-finish-body">
            <img src={mascot} alt="HopeBuddy waving goodbye" />
            <DialogHeader>
              <span className="cw-eyebrow">All done for today</span>
              <DialogTitle className="dialog-title">
                {done.size === 0
                  ? "That’s okay. Some days are just for resting."
                  : done.size === total
                    ? "You shared all five little moments."
                    : `You shared ${done.size} little moment${done.size > 1 ? "s" : ""} today.`}
              </DialogTitle>
              <DialogDescription className="dialog-description">
                No streaks, no scores. Come back whenever it feels right.
              </DialogDescription>
            </DialogHeader>
            <ul className="cw-flow-summary">
              {moments.map((item, index) => (
                <li key={item.id} className={done.has(item.id) ? "is-done" : ""}>
                  <span aria-hidden="true">
                    {done.has(item.id) ? <Check size={14} /> : "·"}
                  </span>
                  {item.label}
                  {!done.has(item.id) && (
                    <button type="button" onClick={() => onStepChange(index)}>
                      Try it
                    </button>
                  )}
                </li>
              ))}
            </ul>
            <div className="cw-flow-actions">
              <button
                type="button"
                className="cw-flow-back"
                onClick={() => {
                  onRestart();
                  onStepChange(0);
                }}
              >
                <RotateCcw size={16} /> Start again
              </button>
              <a
                className="cw-btn cw-btn-white cw-btn-outline"
                href="/parents"
                onClick={() => onStepChange(null)}
              >
                Tips for grown-ups
              </a>
              <button
                type="button"
                className="cw-btn cw-btn-green"
                onClick={() => onStepChange(null)}
              >
                Back to the site <Heart size={16} />
              </button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

function MoodStep({
  feelings,
  feelingIcon,
  selectedMood,
  onSelectMood,
  mascot,
}: Props) {
  const active = feelings.find(feeling => feeling.id === selectedMood);
  return (
    <>
      <div
        className="cw-moods"
        role="group"
        aria-label="Choose how you are feeling today"
      >
        {feelings.map(feeling => (
          <button
            type="button"
            key={feeling.id}
            className={`cw-mood ${selectedMood === feeling.id ? "is-selected" : ""}`}
            aria-pressed={selectedMood === feeling.id}
            onClick={() => onSelectMood(feeling.id)}
          >
            {feelingIcon(feeling.id)}
            <span>{feeling.label}</span>
          </button>
        ))}
      </div>
      {active && (
        <div className="cw-mood-response" aria-live="polite">
          <img src={mascot} alt="" />
          <div>
            <p>{active.message}</p>
            <p className="cw-tip">
              <strong>A little tip for grown-ups:</strong> {active.tip}
            </p>
          </div>
        </div>
      )}
      <p className="cw-privacy-note">
        <ShieldCheck size={14} /> Your check-in stays right here. It isn’t saved
        or shared.
      </p>
    </>
  );
}
