import express, { type Express, type Request, type Response } from "express";
import { z } from "zod";
import { sdk, type AuthenticatedUser } from "./_core/sdk";
import { readAdminSummary, readAllDemoRequests } from "./outreachDb";
import { claimOwner, getBoundOwnerOpenId } from "./ownerBinding";
import { InMemoryRateLimiter } from "./requestLimits";

export function isOwner(
  identity: Pick<AuthenticatedUser, "openId">,
  ownerOpenId: string | null
): boolean {
  return (
    Boolean(ownerOpenId) &&
    identity.openId === ownerOpenId &&
    !identity.openId.startsWith("cron_")
  );
}

async function requireOwner(
  req: Request,
  res: Response
): Promise<AuthenticatedUser | null> {
  let identity: AuthenticatedUser;
  try {
    identity = await sdk.authenticateRequest(req);
  } catch {
    res.status(401).json({ message: "Please sign in to continue." });
    return null;
  }
  try {
    const ownerOpenId = await getBoundOwnerOpenId();
    if (!isOwner(identity, ownerOpenId)) {
      res
        .status(403)
        .json({
          message: "Owner access is required.",
          setupRequired: !ownerOpenId,
        });
      return null;
    }
    return identity;
  } catch {
    res
      .status(503)
      .json({ message: "Owner authorization is temporarily unavailable." });
    return null;
  }
}

function csvCell(value: unknown): string {
  const text =
    value instanceof Date ? value.toISOString() : String(value ?? "");
  const protectedText = /^[\u0000-\u0020]*[=+\-@]/.test(text)
    ? `'${text}`
    : text;
  return `"${protectedText.replaceAll('"', '""')}"`;
}

export function demoRequestsToCsv(
  rows: Array<Record<string, unknown>>
): string {
  const columns = [
    "id",
    "createdAt",
    "contactName",
    "schoolName",
    "role",
    "phone",
    "workEmail",
    "note",
    "source",
    "path",
    "consent",
  ] as const;
  return [
    columns.map(csvCell).join(","),
    ...rows.map(row => columns.map(column => csvCell(row[column])).join(",")),
  ].join("\r\n");
}

function noStore(res: Response) {
  res.set("Cache-Control", "no-store");
  res.set("Pragma", "no-cache");
}

const setupLimits = new InMemoryRateLimiter(5000);
const setupBody = z.object({
  key: z
    .string()
    .trim()
    .regex(/^[a-f0-9]{64}$/),
});

export function registerAdminRoutes(app: Express) {
  app.post(
    "/api/admin/setup",
    express.json({ limit: "2kb" }),
    async (req, res) => {
      noStore(res);
      let identity: AuthenticatedUser;
      try {
        identity = await sdk.authenticateRequest(req);
      } catch {
        res.status(401).json({ message: "Please sign in to continue." });
        return;
      }
      if (!setupLimits.allow(identity.openId, 5, 10 * 60 * 1000)) {
        res
          .status(429)
          .json({
            message: "Please wait a few minutes before trying setup again.",
          });
        return;
      }
      const parsed = setupBody.safeParse(req.body);
      if (!parsed.success) {
        res
          .status(400)
          .json({ message: "Please enter the private one-time setup key." });
        return;
      }
      try {
        const claimed = await claimOwner(identity.openId, parsed.data.key);
        if (!claimed) {
          res
            .status(403)
            .json({
              message: "The setup key is invalid, expired, or already used.",
            });
          return;
        }
        res.json({
          ok: true,
          message:
            "This signed-in account is now the HopeHeart owner. The setup key has been consumed.",
        });
      } catch {
        res
          .status(503)
          .json({
            message:
              "Owner setup is temporarily unavailable. Please try again.",
          });
      }
    }
  );

  app.get("/api/admin/session", async (req, res) => {
    noStore(res);
    const owner = await requireOwner(req, res);
    if (!owner) return;
    res.status(200).json({ ok: true, name: owner.name || "HopeHeart owner" });
  });

  app.get("/api/admin/summary", async (req, res) => {
    noStore(res);
    const owner = await requireOwner(req, res);
    if (!owner) return;
    try {
      res.status(200).json(await readAdminSummary());
    } catch (error) {
      console.error(
        "[Admin] Could not load summary:",
        error instanceof Error ? error.message : "unknown error"
      );
      res
        .status(503)
        .json({ message: "The private summary is temporarily unavailable." });
    }
  });

  app.get("/api/admin/export.csv", async (req, res) => {
    noStore(res);
    const owner = await requireOwner(req, res);
    if (!owner) return;
    try {
      const rows = await readAllDemoRequests();
      res
        .status(200)
        .type("text/csv")
        .set(
          "Content-Disposition",
          'attachment; filename="hopeheart-demo-requests.csv"'
        )
        .send(demoRequestsToCsv(rows as Array<Record<string, unknown>>));
    } catch (error) {
      console.error(
        "[Admin] Could not export demo requests:",
        error instanceof Error ? error.message : "unknown error"
      );
      res
        .status(503)
        .json({ message: "The private export is temporarily unavailable." });
    }
  });
}
