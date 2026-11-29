// index.html から worker.js を生成するビルドスクリプト。
// Cloudflare Workers Builds のビルドコマンドとして実行される（手元でも `node build.mjs` で実行可）。
import { readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const html = readFileSync(dir + "/index.html", "utf8");

const worker =
  "const HTML = " + JSON.stringify(html) + ";\n" +
  "export default {\n" +
  "  async fetch(request) {\n" +
  "    const url = new URL(request.url);\n" +
  "    if (url.pathname === \"/health\") return Response.json({ ok: true, service: \"muse-tuner\" });\n" +
  "    return new Response(HTML, { headers: { \"content-type\": \"text/html; charset=utf-8\", \"cache-control\": \"public, max-age=300\" } });\n" +
  "  }\n" +
  "};\n";

writeFileSync(dir + "/worker.js", worker);
console.log("worker.js generated from index.html (" + html.length + " chars)");
