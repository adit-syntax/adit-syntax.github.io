import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const frontendDir = path.join(root, "frontend");
const preferredPort = Number(process.env.PORT) || 4173;

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf"
};

const server = http.createServer((req, res) => {
  const url = new URL(req.url || "/", "http://localhost");
  if (url.pathname.startsWith("/api/")) {
    res.writeHead(503, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Local preview mode (no D1 database)" }));
    return;
  }
  const rel = url.pathname === "/" ? "index.html" : url.pathname === "/resume.pdf" ? "assets/resume.pdf" : url.pathname.slice(1);
  const filePath = path.resolve(frontendDir, rel);
  if (!filePath.startsWith(frontendDir + path.sep) && filePath !== frontendDir) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Page not found");
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      "Content-Type": mimeTypes[ext] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff",
      "Cache-Control": "no-store"
    });
    res.end(req.method === "HEAD" ? undefined : data);
  });
});

server.on("error", (err) => {
  if (err.code === "EADDRINUSE") {
    server.listen(0, "127.0.0.1");
  } else {
    throw err;
  }
});

server.listen(preferredPort, "127.0.0.1", () => {
  const { port } = server.address();
  console.log(`Portfolio live at http://localhost:${port}`);
});
