import express, { type Express } from "express";
import fs from "fs";
import { type Server } from "http";
import { nanoid } from "nanoid";
import path from "path";
import { pathToFileURL } from "url";
import { createServer as createViteServer } from "vite";
import viteConfig from "../../vite.config";
import { publicPageStatus, ROBOTS, SITEMAP, transformPublicDocument } from "../publicPages";

function registerPublicDocuments(app: Express) {
  app.get("/robots.txt", (_req, res) => res.type("text/plain").send(ROBOTS));
  app.get("/sitemap.xml", (_req, res) => res.type("application/xml").send(SITEMAP));
}

export async function setupVite(app: Express, server: Server) {
  const serverOptions = {
    middlewareMode: true,
    hmr: { server },
    allowedHosts: true as const,
  };

  const vite = await createViteServer({
    ...viteConfig,
    configFile: false,
    // Keep the file-serving limits of vite.config.ts; only the options above differ here.
    server: { ...viteConfig.server, ...serverOptions },
    appType: "custom",
  });

  registerPublicDocuments(app);
  app.use(vite.middlewares);
  app.use("*", async (req, res, next) => {
    const url = req.originalUrl;
    const pagePath = new URL(url, "http://localhost").pathname.replace(/\/$/, "") || "/";
    if (pagePath.startsWith("/api/") || /\.[a-z0-9]+$/i.test(pagePath)) {
      res.status(404).json({ ok: false, message: "Not found" });
      return;
    }

    try {
      const clientTemplate = path.resolve(
        import.meta.dirname,
        "../..",
        "client",
        "index.html"
      );

      // always reload the index.html file from disk incase it changes
      let template = await fs.promises.readFile(clientTemplate, "utf-8");
      template = template.replace(
        `src="/src/main.tsx"`,
        `src="/src/main.tsx?v=${nanoid()}"`
      );
      const renderer = await vite.ssrLoadModule("/src/entry-server.tsx");
      const body = renderer.renderPublicPage(pagePath);
      const page = await vite.transformIndexHtml(url, transformPublicDocument(template, pagePath, body));
      res.status(publicPageStatus(pagePath)).set({ "Content-Type": "text/html", "Cache-Control": pagePath === "/admin" ? "private, no-store" : "no-cache" }).end(page);
    } catch (e) {
      vite.ssrFixStacktrace(e as Error);
      next(e);
    }
  });
}

export function serveStatic(app: Express) {
  const distPath =
    process.env.NODE_ENV === "development"
      ? path.resolve(import.meta.dirname, "../..", "dist", "public")
      : path.resolve(import.meta.dirname, "public");
  if (!fs.existsSync(distPath)) {
    console.error(
      `Could not find the build directory: ${distPath}, make sure to build the client first`
    );
  }

  registerPublicDocuments(app);
  app.use(express.static(distPath, { index: false }));

  // Serve meaningful public HTML, never private enquiry data. Unknown routes retain a real 404.
  app.get("*", async (req, res, next) => {
    const pagePath = new URL(req.originalUrl, "http://localhost").pathname.replace(/\/$/, "") || "/";
    if (pagePath.startsWith("/api/") || /\.[a-z0-9]+$/i.test(pagePath)) {
      res.status(404).json({ ok: false, message: "Not found" });
      return;
    }
    try {
      const rendererUrl = pathToFileURL(path.resolve(distPath, "..", "entry-server.js")).href;
      const renderer = await import(rendererUrl);
      const template = await fs.promises.readFile(path.resolve(distPath, "index.html"), "utf-8");
      const body = renderer.renderPublicPage(pagePath);
      const document = transformPublicDocument(template, pagePath, body);
      res.status(publicPageStatus(pagePath)).set({ "Content-Type": "text/html", "Cache-Control": pagePath === "/admin" ? "private, no-store" : "no-cache" }).send(document);
    } catch (error) {
      next(error);
    }
  });
}
