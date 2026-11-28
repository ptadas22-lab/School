import { useEffect, useState } from "react";
import {
  ArrowRight,
  Bookmark,
  Check,
  Heart,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { Activity } from "@/data/activities";

interface Props {
  activity: Activity | null;
  onClose: () => void;
  saved: boolean;
  onSave: () => void;
}

export function BreathingGuide() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const finished = elapsed >= 48;
  const inhale = elapsed % 8 < 4;

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(
      () => setElapsed(value => Math.min(value + 1, 48)),
      1000
    );
    return () => window.clearInterval(timer);
  }, [running]);

  useEffect(() => {
    if (finished) setRunning(false);
  }, [finished]);

  return (
    <div className="breathing-guide">
      <div
        className={`breath-orb ${running ? (inhale ? "inhale" : "exhale") : ""}`}
      >
        <span>{finished ? <Check size={30} /> : <Heart size={27} />}</span>
      </div>
      <h3 aria-live="polite">
        {finished
          ? "A lovely little pause."
          : running
            ? inhale
              ? "Smell the flower…"
              : "Gently blow the breeze…"
            : elapsed > 0
              ? "Take your time."
              : "A moment just for you."}
      </h3>
      <p>
        Follow the circle only if it feels comfortable. Breathe gently at your
        own pace, without holding your breath.
      </p>
      <div className="breath-actions">
        <button
          className="button button-green button-small"
          onClick={() => {
            if (finished) setElapsed(0);
            setRunning(!running);
          }}
        >
          {running ? <Pause size={16} /> : <Play size={16} />}
          {running
            ? "Pause"
            : finished
              ? "Try again"
              : elapsed
                ? "Continue"
                : "Start breathing"}
        </button>
        {elapsed > 0 && !finished && (
          <button
            className="icon-button"
            aria-label="Reset breathing guide"
            onClick={() => {
              setElapsed(0);
              setRunning(false);
            }}
          >
            <RotateCcw size={18} />
          </button>
        )}
      </div>
      <small>
        {finished
          ? "You can carry on with your day whenever you’re ready."
          : `About one minute · ${Math.min(Math.floor(elapsed / 8), 6)} of 6 gentle rounds`}
      </small>
    </div>
  );
}

export default function ActivityDialog({
  activity,
  onClose,
  saved,
  onSave,
}: Props) {
  return (
    <Dialog
      open={!!activity}
      onOpenChange={open => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="wellness-dialog">
        {activity && (
          <>
            <DialogHeader>
              <span className={`category-label ${activity.color}`}>
                {activity.category} · {activity.minutes} min · Ages{" "}
                {activity.age}
              </span>
              <DialogTitle className="dialog-title">
                {activity.title}
              </DialogTitle>
              <DialogDescription className="dialog-description">
                {activity.description}
              </DialogDescription>
            </DialogHeader>
            {activity.id === "breathe" && <BreathingGuide />}
            <ol className="activity-steps">
              {activity.steps.map((step, index) => (
                <li key={step}>
                  <span>{index + 1}</span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
            <div className="caregiver-note">
              <Heart size={18} />
              <div>
                <strong>A little note for grown-ups</strong>
                <p>{activity.caregiverNote}</p>
              </div>
            </div>
            <div className="dialog-bottom">
              <button
                className="button button-green button-small"
                onClick={onSave}
              >
                <Bookmark size={16} fill={saved ? "currentColor" : "none"} />
                {saved
                  ? "Saved to your little collection"
                  : "Save this activity"}
              </button>
              <button className="text-link" onClick={onClose}>
                All done <ArrowRight size={17} />
              </button>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
