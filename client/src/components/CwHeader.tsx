import { useState } from "react";
import { Menu, X } from "lucide-react";
import { attributedHref } from "@/lib/outreach";

export const CW_MASCOT = "/images/hopebuddy.webp";

type Page = "home" | "parents" | "schools" | "privacy" | "other";

const links: { page: Page | "safety"; href: string; label: string }[] = [
  { page: "home", href: "/#daily", label: "Today" },
  { page: "parents", href: "/parents", label: "For grown-ups" },
  { page: "schools", href: "/schools", label: "For schools" },
  { page: "safety", href: "/#safety", label: "Safety" },
];

export function CwLogo() {
  return (
    <a className="cw-logo" href={attributedHref("/")} aria-label="HopeHeart home">
      <span className="cw-logo-mark" aria-hidden="true">
        <img src={CW_MASCOT} alt="" />
      </span>
      <span className="cw-logo-word">
        Hope<span>Heart</span>
      </span>
    </a>
  );
}

export default function CwHeader({ current }: { current: Page }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const close = () => setMenuOpen(false);
  return (
    <header className="cw-header">
      <CwLogo />
      <nav className="cw-nav" aria-label="Main navigation">
        {links.map(link => (
          <a
            key={link.href}
            href={attributedHref(link.href)}
            aria-current={link.page === current ? "page" : undefined}
          >
            {link.label}
          </a>
        ))}
      </nav>
      <a
        className="cw-btn cw-btn-orange cw-header-cta"
        href={attributedHref("/schools#demo")}
      >
        Book a school demo
      </a>
      <button
        type="button"
        className="cw-menu-toggle"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
      {menuOpen && (
        <nav className="cw-mobile-nav" aria-label="Mobile navigation">
          {links.map(link => (
            <a
              key={link.href}
              href={attributedHref(link.href)}
              aria-current={link.page === current ? "page" : undefined}
              onClick={close}
            >
              {link.label === "Safety" ? "Safety & support" : link.label}
            </a>
          ))}
          <a
            className="cw-btn cw-btn-orange"
            href={attributedHref("/schools#demo")}
            onClick={close}
          >
            Book a school demo
          </a>
        </nav>
      )}
    </header>
  );
}
