import { useEffect } from "react";
import { useLocation } from "wouter";
import { trackOutreachEvent } from "@/lib/outreach";

export default function AnalyticsTracker() {
  const [location] = useLocation();
  useEffect(() => {
    trackOutreachEvent("page_view");
  }, [location]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || window.location.pathname !== "/")
        return;
      if (target.closest(".hope-hero-copy > .hope-button")) {
        trackOutreachEvent("button_click", "parent_cta");
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
