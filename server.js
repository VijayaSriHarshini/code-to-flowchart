const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = Number(process.env.PORT) || 8080;
const HOST = process.env.K_SERVICE ? "0.0.0.0" : "127.0.0.1";
const INDEX_PATH = path.join(__dirname, "index.html");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon"
};

const server = http.createServer((req, res) => {
  const urlPath = (req.url || "/").split("?")[0];

  if (urlPath === "/healthz") {
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("ok");
    return;
  }

  const target = urlPath === "/" ? INDEX_PATH : path.join(__dirname, path.normalize(urlPath));
  if (!target.startsWith(__dirname) || !fs.existsSync(target) || fs.statSync(target).isDirectory()) {
    // Serve index.html for unknown routes (clean static app fallback)
    fs.readFile(INDEX_PATH, (err, data) => {
      if (err) {
        res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
        res.end("Internal Server Error");
        return;
      }
      res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8",
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "no-cache"
      });
      res.end(data);
    });
    return;
  }

  const ext = path.extname(target).toLowerCase();
  if (ext !== ".html" && ext !== ".js" && ext !== ".css" && ext !== ".svg" && ext !== ".png" && ext !== ".ico") {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not Found");
    return;
  }

  fs.readFile(target, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Internal Server Error");
      return;
    }
    res.writeHead(200, {
      "Content-Type": MIME[ext] || "application/octet-stream",
      "X-Content-Type-Options": "nosniff"
    });
    res.end(data);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Code to Flowchart running at http://localhost:${PORT}`);
});
