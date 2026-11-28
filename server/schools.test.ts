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

vi.mock("./outreachDb", () => ({ saveDemoRequest: vi.fn() }));

import { saveDemoRequest } from "./outreachDb";
import { registerSchoolsRoutes, schoolEnquirySchema } from "./schools";

const enquiry = {
  contactName: "Example Teacher",
  schoolName: "Example School",
  role: "Principal",
  phone: "+91 (22) 1234-5678",
  workEmail: "teacher@example.org",
  note: "Please tell us about a short demo.",
  consent: true,
  website: "",
  startedAt: Date.now() - 2_500,
  source: "LinkedIn",
  path: "/schools",
};

let server: Server;
let origin = "";

beforeAll(async () => {
  const app = express();
  registerSchoolsRoutes(app);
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
  vi.mocked(saveDemoRequest).mockResolvedValue(undefined);
});

async function post(body: Record<string, unknown>) {
  return fetch(`${origin}/api/schools/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("HopeHeart school enquiry validation", () => {
  it("accepts an ordinary enquiry, trims input and normalizes a channel source", () => {
    const result = schoolEnquirySchema.parse({
      ...enquiry,
      contactName: " Example Teacher ",
      source: " LinkedIn ",
    });
    expect(result.contactName).toBe("Example Teacher");
    expect(result.source).toBe("linkedin");
  });

  it("requires a name, school, role, valid phone, email, consent and an allowed path", () => {
    for (const value of [
      { contactName: "  " },
      { schoolName: "  " },
      { role: "  " },
      { phone: "123-abc-4567" },
      { phone: "+1 23" },
      { workEmail: "not-an-email" },
      { consent: false },
      { path: "/schools?utm_source=linkedin" },
    ]) {
      expect(
        schoolEnquirySchema.safeParse({ ...enquiry, ...value }).success
      ).toBe(false);
    }
  });

  it("rejects filled honeypots, oversized notes, and invalid source values", () => {
    expect(
      schoolEnquirySchema.safeParse({ ...enquiry, website: "spam" }).success
    ).toBe(false);
    expect(
      schoolEnquirySchema.safeParse({ ...enquiry, note: "a".repeat(2501) })
        .success
    ).toBe(false);
    expect(
      schoolEnquirySchema.safeParse({
        ...enquiry,
        source: "linkedin?utm_source=x",
      }).success
    ).toBe(false);
  });

  it("does not accept absent role or phone fields", () => {
    const { role: _role, phone: _phone, ...missing } = enquiry;
    expect(schoolEnquirySchema.safeParse(missing).success).toBe(false);
  });
});

describe("POST /api/schools/contact", () => {
  it("returns a friendly acknowledgement only after the database save succeeds", async () => {
    const response = await post({ ...enquiry, startedAt: Date.now() - 2_500 });
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({
      ok: true,
      message: expect.stringContaining("received"),
    });
    expect(saveDemoRequest).toHaveBeenCalledWith({
      contactName: "Example Teacher",
      schoolName: "Example School",
      role: "Principal",
      phone: "+91 (22) 1234-5678",
      workEmail: "teacher@example.org",
      note: "Please tell us about a short demo.",
      consent: true,
      source: "linkedin",
      path: "/schools",
    });
  });

  it("rejects submissions completed in less than two seconds", async () => {
    const response = await post({ ...enquiry, startedAt: Date.now() - 500 });
    expect(response.status).toBe(400);
    expect((await response.json()).message).toContain("take a moment");
    expect(saveDemoRequest).not.toHaveBeenCalled();
  });

  it("reports database failures honestly rather than claiming success", async () => {
    vi.mocked(saveDemoRequest).mockRejectedValueOnce(
      new Error("database unavailable")
    );
    const response = await post({ ...enquiry, startedAt: Date.now() - 2_500 });
    expect(response.status).toBe(503);
    expect(await response.json()).toMatchObject({
      message: expect.stringContaining("couldn’t save"),
    });
  });

  it("rejects JSON bodies over 16 KB", async () => {
    const response = await post({
      ...enquiry,
      note: "a".repeat(17_000),
      startedAt: Date.now() - 2_500,
    });
    expect(response.status).toBe(413);
    expect(saveDemoRequest).not.toHaveBeenCalled();
  });
});
