// server/index.ts
import express, { type Request, type Response, type NextFunction } from "express";
import path from "path";
import { fileURLToPath } from "url";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic as serveStaticDev, log } from "./vite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// env
const nodeEnv = (process.env.NODE_ENV ?? "").toLowerCase();
const isDev = nodeEnv === "development";
log(`[express] env=${nodeEnv || "(unset)"} isDev=${isDev}`);

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// tiny API log
app.use((req, res, next) => {
  const start = Date.now();
  let payload: unknown;

  const originalJson = res.json.bind(res);
  (res as any).json = function (body: any, ...args: any[]) {
    payload = body;
    return originalJson(body, ...args);
  };

  res.on("finish", () => {
    if (req.path.startsWith("/api")) {
      const ms = Date.now() - start;
      let line = `${req.method} ${req.path} ${res.statusCode} in ${ms}ms`;
      try {
        if (payload) line += ` :: ${JSON.stringify(payload)}`;
      } catch {}
      if (line.length > 80) line = line.slice(0, 79) + "…";
      log(line);
    }
  });
  next();
});

(async () => {
  const server = await registerRoutes(app);

  // central error handler
  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err?.status || err?.statusCode || 500;
    const message = err?.message || "Internal Server Error";
    if (isDev) console.error("[ERROR]", err);
    else console.error(`[ERROR] ${status}: ${message}`);
    if (!res.headersSent) res.status(status).json({ message });
  });

  if (isDev) {
    // Vite middleware in dev only
    await setupVite(app, server);
  } else {
    // ---- PRODUCTION STATIC SERVE ----
    // This file runs from dist/server/index.mjs at runtime.
    // Client build is at dist/public relative to repo root,
    // which from here is ../public
    const publicDir = path.resolve(__dirname, "../public");

    // static assets
    app.use(express.static(publicDir, { index: "index.html", fallthrough: true }));

    // SPA fallback
    app.get("*", (_req, res) => {
      res.sendFile(path.join(publicDir, "index.html"));
    });
  }

  const port = Number.parseInt(process.env.PORT ?? "5000", 10);
  server.listen(port, "0.0.0.0", () => log(`serving on port ${port}`));
})().catch((e) => {
  console.error("[FATAL BOOT ERROR]", e);
  process.exit(1);
});







// import express, { type Request, Response, NextFunction } from "express";


// import { registerRoutes } from "./routes";
// import { setupVite, serveStatic, log } from "./vite";

// const app = express();
// app.use(express.json());
// app.use(express.urlencoded({ extended: false }));

// app.use((req, res, next) => {
//   const start = Date.now();
//   const path = req.path;
//   let capturedJsonResponse: Record<string, any> | undefined = undefined;

//   const originalResJson = res.json;
//   res.json = function (bodyJson, ...args) {
//     capturedJsonResponse = bodyJson;
//     return originalResJson.apply(res, [bodyJson, ...args]);
//   };

//   res.on("finish", () => {
//     const duration = Date.now() - start;
//     if (path.startsWith("/api")) {
//       let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
//       if (capturedJsonResponse) {
//         logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
//       }

//       if (logLine.length > 80) {
//         logLine = logLine.slice(0, 79) + "…";
//       }

//       log(logLine);
//     }
//   });

//   next();
// });

// (async () => {
//   const server = await registerRoutes(app);

//   app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
//     const status = err.status || err.statusCode || 500;
//     const message = err.message || "Internal Server Error";

//     res.status(status).json({ message });
//     throw err;
//   });

//   // importantly only setup vite in development and after
//   // setting up all the other routes so the catch-all route
//   // doesn't interfere with the other routes
//   if (app.get("env") === "development") {
//     await setupVite(app, server);
//   } else {
//     serveStatic(app);
//   }

//   // ALWAYS serve the app on the port specified in the environment variable PORT
//   // Other ports are firewalled. Default to 5000 if not specified.
//   // this serves both the API and the client.
//   // It is the only port that is not firewalled.
//   const port = parseInt(process.env.PORT || '5000', 10);
//   server.listen({
//     port,
//     host: "0.0.0.0",
//     reusePort: true,
//   }, () => {
//     log(`serving on port ${port}`);
//   });
// })();
