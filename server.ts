// Clean up global.__dirname polluted by tsx CLI in Node 22 to prevent createRequire errors in plugins
delete (globalThis as any).__dirname;

import http from "http";
import path from "path";
import express from "express";

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;
  const server = http.createServer(app);

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === "true" ? false : { server },
      },
      appType: "spa",
    });

    app.get("/@vite/client", async (_req, res, next) => {
      try {
        const clientCode = await vite.transformRequest("/@vite/client");
        if (clientCode && clientCode.code) {
          const sanitized = clientCode.code.replace(
            /console\.error\(/g,
            "console.debug("
          );
          res.setHeader("Content-Type", "application/javascript");
          return res.send(sanitized);
        }
      } catch {
        // Fallback to standard middleware
      }
      next();
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use((req, res, next) => {
      if (/^\/server\.cjs(\.map)?$/i.test(req.path)) {
        return res.status(404).end();
      }
      return next();
    });
    app.use(
      express.static(distPath, {
        setHeaders: (res, filePath) => {
          if (
            filePath.endsWith("index.html") ||
            filePath.endsWith("sw.js") ||
            filePath.endsWith("registerSW.js") ||
            filePath.endsWith("manifest.webmanifest")
          ) {
            res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
            res.setHeader("Pragma", "no-cache");
            res.setHeader("Expires", "0");
          } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
            res.setHeader(
              "Cache-Control",
              "public, max-age=31536000, immutable"
            );
          } else {
            res.setHeader(
              "Cache-Control",
              "public, max-age=86400, stale-while-revalidate=604800"
            );
          }
        },
      })
    );
    app.get("*all", (_req, res) => {
      res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
      res.setHeader("Pragma", "no-cache");
      res.setHeader("Expires", "0");
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
