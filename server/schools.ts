import express, { type Express, type Request, type Response } from "express";
import { z } from "zod";
import { saveDemoRequest } from "./outreachDb";
import { InMemoryRateLimiter } from "./requestLimits";

export const publicPathSchema = z.enum([
  "/",
  "/schools",
  "/parents",
  "/privacy",
]);
export const sourceSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1)
  .max(80)
  .regex(/^[a-z0-9_-]+$/, "Please check the source value.")
  .default("direct");

const phoneSchema = z
  .string()
  .trim()
  .min(6, "Please enter a phone number.")
  .max(30, "Please enter a phone number.")
  .regex(/^[0-9+() -]+$/, "Please enter a valid phone number.")
  .refine(value => (value.match(/[0-9]/g) ?? []).length >= 7, {
    message: "Please enter a phone number with at least 7 digits.",
  });

export const schoolEnquirySchema = z.object({
  contactName: z.string().trim().min(1, "Please enter your name.").max(120),
  schoolName: z
    .string()
    .trim()
    .min(1, "Please enter your school or academy name.")
    .max(200),
  role: z.string().trim().min(1, "Please enter your role.").max(120),
  phone: phoneSchema,
  workEmail: z.string().trim().email("Please enter a valid email.").max(254),
  note: z.string().trim().max(2500).default(""),
  consent: z.literal(true),
  website: z.string().trim().max(0).default(""),
  startedAt: z.number().int().positive().finite(),
  source: sourceSchema,
  path: publicPathSchema,
});

export type SchoolEnquiry = z.infer<typeof schoolEnquirySchema>;

const requestLimits = new InMemoryRateLimiter(5_000);
const jsonParser = express.json({ limit: "16kb" });
const MIN_FORM_TIME_MS = 2_000;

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
    if (type === "entity.too.large") {
      res
        .status(413)
        .json({
          message: "That message is too long. Please shorten it and try again.",
        });
      return;
    }
    res.status(400).json({ message: "Please submit valid form details." });
  });
}

export function registerSchoolsRoutes(app: Express) {
  app.post("/api/schools/contact", parseJsonBody, async (req, res) => {
    if (!req.is("application/json")) {
      res.status(415).json({ message: "Please submit the form as JSON." });
      return;
    }

    const parsed = schoolEnquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res
        .status(400)
        .json({
          message: "Please check the form details and consent to be contacted.",
        });
      return;
    }

    const details = parsed.data;
    const now = Date.now();
    if (details.startedAt > now || now - details.startedAt < MIN_FORM_TIME_MS) {
      res
        .status(400)
        .json({
          message:
            "Please take a moment to review your details, then try again.",
        });
      return;
    }

    // The address is used only as an ephemeral rate-limit key. It is never persisted or logged.
    if (!requestLimits.allow(req.ip || "unknown", 3, 10 * 60 * 1000, now)) {
      res
        .status(429)
        .json({
          message: "Please wait a few minutes before sending another enquiry.",
        });
      return;
    }

    try {
      await saveDemoRequest({
        contactName: details.contactName,
        schoolName: details.schoolName,
        role: details.role,
        phone: details.phone,
        workEmail: details.workEmail,
        note: details.note,
        consent: details.consent,
        source: details.source,
        path: details.path,
      });
      res.status(200).json({
        ok: true,
        message:
          "Thank you for reaching out. Your enquiry has been received, and the HopeHeart team will be in touch.",
      });
    } catch (error) {
      console.error(
        "[Schools] Could not save demo request:",
        error instanceof Error ? error.message : "unknown error"
      );
      res.status(503).json({
        message:
          "We couldn’t save your enquiry just now. Your details are still here in the form; please try again shortly.",
      });
    }
  });
}
