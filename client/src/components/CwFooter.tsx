import FooterExtras from "@/components/FooterExtras";
import { CwLogo } from "@/components/CwHeader";
import { attributedHref } from "@/lib/outreach";

export default function CwFooter() {
  return (
    <footer className="cw-footer">
      <div className="cw-footer-top">
        <div className="cw-footer-brand">
          <CwLogo />
          <p>Five calm minutes for your whole family, every day.</p>
        </div>
        <nav aria-label="Footer links">
          <a href={attributedHref("/#daily")}>Today</a>
          <a href={attributedHref("/parents")}>For grown-ups</a>
          <a href={attributedHref("/schools")}>For schools</a>
          <a href={attributedHref("/#safety")}>Safety &amp; support</a>
        </nav>
      </div>
      <FooterExtras compact />
      <div className="cw-footer-bottom">
        <span>© {new Date().getFullYear()} HopeHeart</span>
        <span>No scores. No streaks. No pressure.</span>
      </div>
    </footer>
  );
}
