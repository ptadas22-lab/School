import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
import { matchesSetupHash } from "./ownerBinding";

describe("one-time owner setup hash", () => {
  it("accepts only the exact high-entropy key whose hash is stored", () => {
    const key = "a".repeat(64);
    const hash = createHash("sha256").update(key).digest("hex");
    expect(matchesSetupHash(key, hash)).toBe(true);
    expect(matchesSetupHash("b".repeat(64), hash)).toBe(false);
  });
  it("rejects missing, short, or malformed keys and hashes", () => {
    expect(matchesSetupHash("", "a".repeat(64))).toBe(false);
    expect(matchesSetupHash("a".repeat(63), "b".repeat(64))).toBe(false);
    expect(matchesSetupHash("z".repeat(64), "b".repeat(64))).toBe(false);
    expect(matchesSetupHash("a".repeat(64), "")).toBe(false);
  });
});
