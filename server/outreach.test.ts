import express from "express";
import type { Server } from "node:http";
import {
  afterAll,
  beforeAll,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vitest";

vi.mock("./outreachDb", () => ({
  readAdminSummary: vi.fn(),
  readAllDemoRequests: vi.fn(),
  saveAnalyticsEvent: vi.fn(),
  saveDemoRequest: vi.fn(),
}));

vi.mock("./ownerBinding", () => ({
  getBoundOwnerOpenId: vi.fn(),
  claimOwner: vi.fn(),
}));

import { registerAdminRoutes, demoRequestsToCsv, isOwner } from "./admin";
import { getBoundOwnerOpenId, claimOwner } from "./ownerBinding";
import { analyticsEventSchema, registerAnalyticsRoutes } from "./analytics";
import { sdk, type AuthenticatedUser } from "./_core/sdk";
import {
  readAdminSummary,
  readAllDemoRequests,
  saveAnalyticsEvent,
} from "./outreachDb";
import { InMemoryRateLimiter } from "./requestLimits";

let server: Server;
let origin = "";

beforeAll(async () => {
  const app = express();
  registerAnalyticsRoutes(app);
  registerAdminRoutes(app);
  server = app.listen(0);
  await new Promise<void>(resolve => server.once("listening", resolve));
  const address = server.address();
  if (!address || typeof address === "string")
    throw new Error("Test server did not bind a port");
  origin = `http://127.0.0.1:${address.port}`;
});

afterAll(async () => {
  if (server)
    await new Promise<void>((resolve, reject) =>
      server.close(error => (error ? reject(error) : resolve()))
    );
});

beforeEach(() => {
  vi.clearAllMocks();
  vi.restoreAllMocks();
  vi.mocked(saveAnalyticsEvent).mockResolvedValue(undefined);
  vi.mocked(readAdminSummary).mockResolvedValue({
    totals: { pageViews: 4, buttonClicks: 2, demoRequests: 1 },
    channels: [
      { source: "linkedin", pageViews: 4, buttonClicks: 2, demoRequests: 1 },
    ],
    clicks: [{ label: "demo_hero", count: 2 }],
    recentRequests: [],
    emailEnabled: false,
  });
  vi.mocked(readAllDemoRequests).mockResolvedValue([]);
  vi.mocked(getBoundOwnerOpenId).mockResolvedValue("owner-open-id");
  vi.mocked(claimOwner).mockResolvedValue(false);
  vi.spyOn(sdk, "authenticateRequest").mockRejectedValue(
    new Error("signed out")
  );
});

async function get(path: string) {
  return fetch(`${origin}${path}`);
}

async function postEvent(body: unknown) {
  return fetch(`${origin}/api/analytics/event`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

const owner = {
  id: 1,
  openId: "owner-open-id",
  name: "HopeHeart owner",
  email: "PTADAS22@gmail.com",
  loginMethod: "google",
  role: "user",
  createdAt: new Date(),
  updatedAt: new Date(),
  lastSignedIn: new Date(),
} as AuthenticatedUser;

const otherUser = {
  ...owner,
  openId: "another-account",
  name: "Other account",
  email: "someone@example.org",
} as AuthenticatedUser;

describe("minimal analytics collection", () => {
  it("accepts only approved labels, fixed public paths, and sanitized source values", () => {
    expect(
      analyticsEventSchema.parse({
        type: "page_view",
        path: "/schools",
        source: " LinkedIn ",
      })
    ).toMatchObject({ label: "page_view", source: "linkedin" });
    expect(
      analyticsEventSchema.parse({
        type: "page_view",
        path: "/",
        source: "direct",
        label: "",
      }).label
    ).toBe("page_view");
    expect(
      analyticsEventSchema.parse({
        type: "button_click",
        path: "/schools",
        source: "direct",
        label: "schools_demo_hero",
      }).label
    ).toBe("demo_hero");
    expect(
      analyticsEventSchema.parse({
        type: "button_click",
        path: "/schools",
        source: "direct",
        label: "footer_demo_submit",
      }).label
    ).toBe("demo_submit");
    expect(
      analyticsEventSchema.parse({
        type: "button_click",
        path: "/schools",
        source: "direct",
        label: "schools_demo_sticky",
      }).label
    ).toBe("demo_sticky");
    expect(
      analyticsEventSchema.safeParse({
        type: "button_click",
        path: "/schools",
        source: "direct",
        label: "feeling_sad",
      }).success
    ).toBe(false);
    expect(
      analyticsEventSchema.safeParse({
        type: "page_view",
        path: "/schools?utm_source=email",
        source: "email",
        label: "page_view",
      }).success
    ).toBe(false);
    expect(
      analyticsEventSchema.safeParse({
        type: "button_click",
        path: "/",
        source: "direct",
        label: "page_view",
      }).success
    ).toBe(false);
  });

  it("stores the approved event payload without IP or arbitrary URL data", async () => {
    const response = await postEvent({
      type: "button_click",
      path: "/schools",
      source: "whatsapp",
      label: "demo_hero",
    });
    expect(response.status).toBe(204);
    expect(saveAnalyticsEvent).toHaveBeenCalledWith({
      type: "button_click",
      path: "/schools",
      source: "whatsapp",
      label: "demo_hero",
    });
  });

  it("keeps analytics best-effort when the database is unavailable", async () => {
    vi.mocked(saveAnalyticsEvent).mockRejectedValueOnce(
      new Error("database unavailable")
    );
    vi.spyOn(console, "warn").mockImplementation(() => undefined);
    const response = await postEvent({
      type: "page_view",
      path: "/parents",
      source: "email",
    });
    expect(response.status).toBe(204);
  });
});

describe("private admin access", () => {
  it("recognizes only the immutable bound owner id and never email alone", () => {
    expect(isOwner({ openId: "owner-open-id" }, "owner-open-id")).toBe(true);
    expect(isOwner({ openId: "unrelated" }, "owner-open-id")).toBe(false);
    expect(isOwner({ openId: "unrelated" }, "")).toBe(false);
    expect(isOwner({ openId: "cron_test" }, "cron_test")).toBe(false);
  });

  it("rejects a different authenticated id even when its email matches the earlier destination", async () => {
    vi.mocked(sdk.authenticateRequest).mockResolvedValueOnce({
      ...owner,
      openId: "unrelated",
    });
    const response = await get("/api/admin/summary");
    expect(response.status).toBe(403);
    expect(readAdminSummary).not.toHaveBeenCalled();
  });

  it("requires a real session before accepting a one-time setup key", async () => {
    const response = await fetch(`${origin}/api/admin/setup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "a".repeat(64) }),
    });
    expect(response.status).toBe(401);
    expect(claimOwner).not.toHaveBeenCalled();
  });

  it("binds a signed-in account only when the private one-time key is accepted", async () => {
    vi.mocked(sdk.authenticateRequest).mockResolvedValueOnce(owner);
    vi.mocked(claimOwner).mockResolvedValueOnce(true);
    const response = await fetch(`${origin}/api/admin/setup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "a".repeat(64) }),
    });
    expect(response.status).toBe(200);
    expect(claimOwner).toHaveBeenCalledWith(owner.openId, "a".repeat(64));
  });

  it("rejects invalid or already-used setup keys", async () => {
    vi.mocked(sdk.authenticateRequest).mockResolvedValueOnce(owner);
    const response = await fetch(`${origin}/api/admin/setup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: "b".repeat(64) }),
    });
    expect(response.status).toBe(403);
  });

  it("returns 401 for logged-out users and does not reveal private records", async () => {
    const response = await get("/api/admin/summary");
    expect(response.status).toBe(401);
    expect(await response.text()).not.toContain("ptadas22@gmail.com");
    expect(readAdminSummary).not.toHaveBeenCalled();
  });

  it("returns 403 for authenticated non-owners", async () => {
    vi.mocked(sdk.authenticateRequest).mockResolvedValueOnce(otherUser);
    const response = await get("/api/admin/session");
    expect(response.status).toBe(403);
    expect(readAdminSummary).not.toHaveBeenCalled();
  });

  it("returns the owner session and no-store summary without exposing owner email", async () => {
    vi.mocked(sdk.authenticateRequest).mockResolvedValue(owner);
    const session = await get("/api/admin/session");
    expect(session.status).toBe(200);
    expect(await session.json()).toEqual({ ok: true, name: "HopeHeart owner" });

    vi.mocked(sdk.authenticateRequest).mockResolvedValue(owner);
    const summary = await get("/api/admin/summary");
    expect(summary.status).toBe(200);
    expect(summary.headers.get("cache-control")).toBe("no-store");
    const body = await summary.text();
    expect(body).toContain('"pageViews":4');
    expect(body).toContain('"emailEnabled":false');
    expect(body).not.toContain("ptadas22@gmail.com");
  });

  it("neutralizes spreadsheet formula prefixes in every CSV cell", () => {
    const csv = demoRequestsToCsv([
      {
        id: 7,
        createdAt: new Date("2026-11-28T00:00:00.000Z"),
        contactName: '=HYPERLINK("https://example.invalid")',
        schoolName: "Example School",
        role: "Founder",
        phone: "+91 99999 00000",
        workEmail: "-formula@example.org",
        note: "@SUM(1,2)",
        source: "linkedin",
        path: "/schools",
        consent: true,
      },
    ]);
    expect(csv).toContain('"\'=HYPERLINK(""https://example.invalid"")"');
    expect(csv).toContain('"\'+91 99999 00000"');
    expect(csv).toContain('"\'-formula@example.org"');
    expect(csv).toContain('"\'@SUM(1,2)"');
  });

  it("requires owner access for the private CSV export", async () => {
    const response = await get("/api/admin/export.csv");
    expect(response.status).toBe(401);
    expect(readAllDemoRequests).not.toHaveBeenCalled();
  });
});

describe("bounded in-memory IP rate limiter", () => {
  it("limits a key and permits it again after expiry", () => {
    const limiter = new InMemoryRateLimiter(2);
    expect(limiter.allow("ephemeral-test-key", 2, 10, 100)).toBe(true);
    expect(limiter.allow("ephemeral-test-key", 2, 10, 101)).toBe(true);
    expect(limiter.allow("ephemeral-test-key", 2, 10, 102)).toBe(false);
    expect(limiter.allow("ephemeral-test-key", 2, 10, 111)).toBe(true);
  });
});
