import { describe, expect, it } from "vitest";
import {
  escapeHtml,
  publicPageStatus,
  PUBLIC_ORIGIN,
  ROBOTS,
  SITEMAP,
  transformPublicDocument,
} from "./publicPages";

const template =
  '<html><head><title>HopeHeart</title><meta name="description" content="original" /><link rel="canonical" href="https://example.invalid/" /><meta property="og:url" content="https://example.invalid/" /></head><body><div id="root"></div></body></html>';

describe("public HopeHeart documents", () => {
  it("includes meaningful schools content and the actual schools canonical", () => {
    const result = transformPublicDocument(
      template,
      "/schools",
      "<main><h1>Small moments. Stronger parent trust.</h1></main>"
    );
    expect(result).toContain("Small moments. Stronger parent trust.");
    expect(result).toContain(`${PUBLIC_ORIGIN}/schools`);
    expect(result).toContain("HopeHeart for schools: stronger parent trust");
    expect(result).not.toContain("example.invalid");
    expect(publicPageStatus("/schools")).toBe(200);
  });

  it("keeps private admin documents no-index without a public canonical", () => {
    const result = transformPublicDocument(template, "/admin", "");
    expect(result).toContain('content="noindex,nofollow"');
    expect(result).not.toContain('rel="canonical"');
    expect(result).not.toContain('property="og:url"');
    expect(publicPageStatus("/admin")).toBe(200);
  });

  it("returns true not-found statuses and no-index markup", () => {
    expect(publicPageStatus("/unknown")).toBe(404);
    expect(transformPublicDocument(template, "/unknown", "")).toContain(
      "noindex,nofollow"
    );
  });

  it("escapes dynamic head text and attributes", () => {
    expect(escapeHtml("<\"&' test>")).toBe("&lt;&quot;&amp;&#39; test&gt;");
  });

  it("excludes the private admin from the public sitemap and robots", () => {
    expect(SITEMAP).toContain(`${PUBLIC_ORIGIN}/schools`);
    expect(SITEMAP).not.toContain("/admin");
    expect(ROBOTS).toContain("Disallow: /admin");
  });
});
