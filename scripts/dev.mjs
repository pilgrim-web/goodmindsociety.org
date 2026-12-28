import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { extname } from "node:path";
const types = {
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".html": "text/html",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
};
createServer(async (req, res) => {
  let path =
    new URL(req.url, "http://localhost").pathname.replace(
      /^\/(ko|es|zh|en)(?=\/|$)/,
      "",
    ) || "/";
  if (path === "/blog/") path = "/blog/index.html";
  else if (path.endsWith("/"))
    path = path === "/" ? "/index.html" : path.slice(0, -1) + ".html";
  try {
    const data = await readFile("public" + path);
    res.setHeader(
      "Content-Type",
      (types[extname(path)] || "application/octet-stream") + "; charset=utf-8",
    );
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end();
  }
}).listen(4173, "127.0.0.1", () => console.log("http://127.0.0.1:4173/"));
