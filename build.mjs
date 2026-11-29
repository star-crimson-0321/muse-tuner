// index.html と scales.html から worker.js を生成するビルドスクリプト。
// Cloudflare Workers Builds のビルドコマンドとして実行される（手元でも `node build.mjs` で実行可）。
import { readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const dir = dirname(fileURLToPath(import.meta.url));
const tunerHtml = readFileSync(dir + "/index.html", "utf8");
const scalesHtml = readFileSync(dir + "/scales.html", "utf8");

const worker =
  "const TUNER_HTML = " + JSON.stringify(tunerHtml) + ";\n" +
  "const SCALES_HTML = " + JSON.stringify(scalesHtml) + ";\n" +
  "function page(html) {\n" +
  "  return new Response(html, { headers: { \"content-type\": \"text/html; charset=utf-8\", \"cache-control\": \"public, max-age=300\" } });\n" +
  "}\n" +
  "export default {\n" +
  "  async fetch(request) {\n" +
  "    const url = new URL(request.url);\n" +
  "    if (url.pathname === \"/health\") return Response.json({ ok: true, service: \"muse-tuner\" });\n" +
  "    if (url.pathname === \"/scales\" || url.pathname === \"/scales/\") return page(SCALES_HTML);\n" +
  "    return page(TUNER_HTML);\n" +
  "  }\n" +
  "};\n";

writeFileSync(dir + "/worker.js", worker);
console.log("worker.js generated (tuner " + tunerHtml.length + " chars, scales " + scalesHtml.length + " chars)");
