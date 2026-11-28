import type { ReactNode } from "react";
import PageMetadata from "@/components/PageMetadata";
import CwPage from "@/components/CwPage";

type PublicPageShellProps = {
  children: ReactNode;
  title: string;
  description: string;
  noindex?: boolean;
  current?: "parents" | "privacy" | "other";
};

export default function PublicPageShell({
  children,
  title,
  description,
  noindex = false,
  current = "parents",
}: PublicPageShellProps) {
  return (
    <CwPage current={current} className="outreach-info-page">
      <PageMetadata title={title} description={description} noindex={noindex} />
      <main className="outreach-info-main">{children}</main>
    </CwPage>
  );
}
