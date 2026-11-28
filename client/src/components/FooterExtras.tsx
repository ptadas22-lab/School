import { attributedHref, trackOutreachEvent } from "@/lib/outreach";
import DemoForm from "@/components/DemoForm";

export default function FooterExtras({
  compact = true,
}: {
  compact?: boolean;
}) {
  return (
    <div
      className={`outreach-footer-extras${compact ? " outreach-footer-extras-compact" : ""}`}
    >
      <p className="outreach-footer-disclaimer">
        HopeHeart is a wellbeing and family-time tool, not a medical service.
      </p>
      <nav
        className="outreach-footer-legal"
        aria-label="Privacy and parent information"
      >
        <a href={attributedHref("/privacy")}>Privacy</a>
        <a href={attributedHref("/parents")}>Parents</a>
      </nav>
      <details
        className="outreach-footer-demo"
        onToggle={event => {
          if (event.currentTarget.open)
            trackOutreachEvent("button_click", "demo_footer");
        }}
      >
        <summary>Request a school demo</summary>
        <div className="outreach-footer-demo-panel">
          <h2>Request a 15-minute demo</h2>
          <p>
            Share your details and the HopeHeart team can follow up about a
            demo.
          </p>
          <DemoForm idPrefix="footer-demo" compact />
        </div>
      </details>
    </div>
  );
}
