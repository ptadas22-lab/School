export const PUBLIC_ORIGIN = "https://littlebloom-q2rxhtda.manus.space";

const pages: Record<string, { title: string; description: string }> = {
  "/": {
    title: "HopeHeart: small moments, stronger family trust",
    description:
      "Daily feelings, stories and small family moments help children feel heard and families grow closer—without adding hassle for teachers.",
  },
  "/schools": {
    title: "HopeHeart for schools: stronger parent trust",
    description:
      "Three simple daily experiences bring children, families and your preschool closer, without adding hassle for teachers. Book a 15-minute demo.",
  },
  "/parents": {
    title: "For parents | HopeHeart",
    description:
      "A gentle introduction for parents: small daily feelings, stories and shared moments, with parents and guardians in charge.",
  },
  "/privacy": {
    title: "Privacy draft | HopeHeart",
    description:
      "A plain-language draft explaining what the HopeHeart website collects and how demo requests are stored.",
  },
};

export function escapeHtml(value: string): string {
  return value.replace(
    /[&<>"']/g,
    character =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ]!
  );
}

export function publicPageStatus(path: string): number {
  return pages[path] || path === "/admin" ? 200 : 404;
}

export function transformPublicDocument(
  template: string,
  path: string,
  body: string
): string {
  const page = pages[path];
  const isAdmin = path === "/admin";
  const title =
    page?.title ||
    (isAdmin ? "Private admin | HopeHeart" : "Page not found | HopeHeart");
  const description =
    page?.description ||
    (isAdmin
      ? "Private HopeHeart owner summary."
      : "The requested HopeHeart page could not be found.");
  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(title)}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${escapeHtml(description)}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/?>/,
      page ? `<link rel="canonical" href="${PUBLIC_ORIGIN}${path}" />` : ""
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/?>/,
      page ? `<meta property="og:url" content="${PUBLIC_ORIGIN}${path}" />` : ""
    )
    .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  if (!page)
    html = html.replace(
      "</head>",
      '<meta name="robots" content="noindex,nofollow" /></head>'
    );
  return html;
}

export const ROBOTS = `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api/\nSitemap: ${PUBLIC_ORIGIN}/sitemap.xml\n`;
export const SITEMAP = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(
  pages
)
  .map(path => `<url><loc>${PUBLIC_ORIGIN}${path}</loc></url>`)
  .join("")}</urlset>\n`;
