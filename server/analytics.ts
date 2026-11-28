import express, { type Express, type Request, type Response } from "express";
import { z } from "zod";
import { saveAnalyticsEvent } from "./outreachDb";
import { InMemoryRateLimiter } from "./requestLimits";
import { publicPathSchema, sourceSchema } from "./schools";

export const ANALYTICS_LABELS = [
  "page_view",
  "demo_hero",
  "demo_sticky",
  "demo_footer",
  "demo_submit",
  "whatsapp",
  "parent_cta",
  "grownups",
  "story_open",
  "game_start",
] as const;

const FRONTEND_LABEL_ALIASES = [
  "",
  "footer_demo_submit",
  "schools_demo_submit",
  "schools_demo_hero",
  "schools_demo_sticky",
] as const;
const analyticsInputLabelSchema = z
  .enum([...ANALYTICS_LABELS, ...FRONTEND_LABEL_ALIASES])
  .default("page_view")
  .transform(label => {
    if (label === "") return "page_view" as const;
    if (label === "footer_demo_submit" || label === "schools_demo_submit")
      return "demo_submit" as const;
    if (label === "schools_demo_hero") return "demo_hero" as const;
    if (label === "schools_demo_sticky") return "demo_sticky" as const;
    return label;
  });

export const analyticsEventSchema = z
  .object({
    type: z.enum(["page_view", "button_click"]),
    path: publicPathSchema,
    source: sourceSchema,
    label: analyticsInputLabelSchema,
  })
  .superRefine((event, ctx) => {
    if (event.type === "page_view" && event.label !== "page_view") {
      ctx.addIssue({
        code: "custom",
        path: ["label"],
        message: "Page views use the page_view label.",
      });
    }
    if (event.type === "button_click" && event.label === "page_view") {
      ctx.addIssue({
        code: "custom",
        path: ["label"],
        message: "Choose an approved button label.",
      });
    }
  });

const eventLimits = new InMemoryRateLimiter(5_000);
const jsonParser = express.json({ limit: "8kb" });

function parseJsonBody(
  req: Request,
  res: Response,
  next: (error?: unknown) => void
) {
  res.set("Cache-Control", "no-store");
  jsonParser(req, res, error => {
    if (!error) {
      next();
      return;
    }
    const type = (error as { type?: string }).type;
    res
      .status(type === "entity.too.large" ? 413 : 400)
      .json({ message: "Event was not accepted." });
  });
}

export function registerAnalyticsRoutes(app: Express) {
  app.post("/api/analytics/event", parseJsonBody, async (req, res) => {
    if (!req.is("application/json")) {
      res.status(415).json({ message: "Event must be JSON." });
      return;
    }

    const parsed = analyticsEventSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ message: "Event was not accepted." });
      return;
    }

    // The address is an ephemeral limiter key only; analytics rows never contain it.
    if (!eventLimits.allow(req.ip || "unknown", 90, 60_000)) {
      res.status(429).end();
      return;
    }

    try {
      await saveAnalyticsEvent(parsed.data);
    } catch (error) {
      // Tracking is best-effort and must not interrupt the public site.
      console.warn(
        "[Analytics] Event was not saved:",
        error instanceof Error ? error.message : "unknown error"
      );
    }
    res.status(204).end();
  });
}
