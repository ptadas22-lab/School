import { attributedHref, HOPEBUDDY } from "@/lib/outreach";
import FooterExtras from "@/components/FooterExtras";

export default function SiteFooter() {
  return (
    <footer className="hope-footer section-wrap outreach-site-footer">
      <div className="hope-footer-top">
        <div>
          <a
            className="hope-brand hope-brand-compact"
            href={attributedHref("/")}
            aria-label="HopeHeart home"
          >
            <span className="hope-logo-mascot">
              <img src={HOPEBUDDY} alt="" />
            </span>
            <span>
              Hope<span>Heart</span>
            </span>
          </a>
          <p>Five calm minutes for your whole family, every day.</p>
        </div>
        <nav aria-label="Footer links">
          <a href={attributedHref("/#daily")}>Today</a>
          <a href={attributedHref("/#grownups")}>For grown-ups</a>
          <a href={attributedHref("/schools")}>For schools</a>
          <a href={attributedHref("/#safety")}>Safety &amp; support</a>
        </nav>
      </div>
      <div className="hope-footer-bottom">
        <span>© {new Date().getFullYear()} HopeHeart</span>
        <span>No scores. No streaks. No pressure.</span>
      </div>
      <FooterExtras compact />
    </footer>
  );
}
