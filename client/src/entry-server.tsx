import { renderToString } from "react-dom/server";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import Schools from "@/pages/Schools";
import Parents from "@/pages/Parents";
import Privacy from "@/pages/Privacy";

export function renderPublicPage(path: string): string {
  const Page =
    path === "/"
      ? Home
      : path === "/schools"
        ? Schools
        : path === "/parents"
          ? Parents
          : path === "/privacy"
            ? Privacy
            : null;
  // Private dashboard data is never rendered into the public document.
  if (!Page) return "";
  return renderToString(
    <TooltipProvider>
      <Page />
    </TooltipProvider>
  );
}
