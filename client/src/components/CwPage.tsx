import type { ReactNode } from "react";
import CwHeader from "@/components/CwHeader";
import CwFooter from "@/components/CwFooter";
import "@/camp.css";

/** Page frame in the illustrated style: decorative background, header, footer. */
export default function CwPage({
  current,
  className = "",
  children,
}: {
  current: "home" | "parents" | "schools" | "privacy" | "other";
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`hope-site cw-site ${className}`}>
      <span className="cw-bg-blob cw-bg-blob-a" aria-hidden="true" />
      <span className="cw-bg-blob cw-bg-blob-b" aria-hidden="true" />
      <span className="cw-bg-dots cw-bg-dots-a" aria-hidden="true" />
      <div className="cw-page cw-page-full">
        <CwHeader current={current} />
        {children}
        <CwFooter />
      </div>
    </div>
  );
}
