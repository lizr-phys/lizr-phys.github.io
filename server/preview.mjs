import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, join } from "node:path";
import { newChat, localReply, rememberReply } from "../chat/conversation.js";
import { deepseek, researchInterests } from "./deepseek.mjs";

const root = join(import.meta.dirname, "..");
const settings = join(process.env.LOCALAPPDATA || process.env.HOME, "ZhuoranHomepage", "chat.env");
try {
  process.loadEnvFile(settings);
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
if (!process.env.DEEPSEEK_API_KEY) console.warn("Set DEEPSEEK_API_KEY to enable general replies.");

// One temporary conversation per open dialog. No transcript is written to disk.
const sessions = new Map();
const idleTime = 30 * 60_000;
setInterval(() => {
  for (const [id, chat] of sessions) {
    if (Date.now() - chat.updated > idleTime) sessions.delete(id);
  }
}, 60_000).unref();

async function chatRequest(req, res) {
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "no-store");
  const id = req.headers["x-chat-id"];
  if (req.headers.origin !== "http://" + req.headers.host || !/^[\da-f-]{36}$/i.test(id)) {
    return res.writeHead(403).end();
  }
  if (req.method === "DELETE") {
    sessions.get(id)?.pending?.abort();
    sessions.delete(id);
    return res.writeHead(204).end();
  }
  if (req.method !== "POST") return res.writeHead(405).end();
  let input = "";
  req.setEncoding("utf8");
  for await (const chunk of req) {
    input += chunk;
    if (input.length > 600) return res.writeHead(413).end();
  }
  const question = input.trim();
  if (!question) return res.writeHead(400).end();

  const chat = sessions.get(id) || newChat({ researchInterests });
  if (chat.pending) return res.writeHead(409).end();
  chat.updated = Date.now();
  sessions.set(id, chat);
  const local = localReply(chat, question, process.env.CHAT_WECHAT);
  if (local) {
    if (local.action) res.setHeader("X-Chat-Action", local.action);
    return res.end(local.reply);
  }

  if (!process.env.DEEPSEEK_API_KEY) return res.writeHead(503).end();
  const controller = new AbortController();
  chat.pending = controller;
  res.on("close", () => {
    if (!res.writableEnded) controller.abort();
  });
  const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(15_000)]);
  try {
    let answer = "";
    for await (const text of deepseek(chat.history, question, signal)) {
      answer += text;
      res.write(text);
    }
    if (!answer.trim()) throw new Error("Empty answer");
    if (!signal.aborted) rememberReply(chat, question, answer);
    res.end();
  } finally {
    delete chat.pending;
  }
}

const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript",
  ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml", ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf",
  ".pdf": "application/pdf", ".zip": "application/zip"
};

async function staticPage(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") return res.writeHead(405).end();
  const path = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  const file = path.endsWith("/") ? path + "index.html" : path;
  const type = types[extname(file)];
  if (!type || /[\\:\0]|\/\./.test(file) ||
      !/^\/(?:index\.html$|(?:navigation|theme)\.js$|style\.css$|(?:assets|blog|chat|materials|plan|resources)\/)/.test(file)) {
    return res.writeHead(404).end();
  }
  const fullPath = join(root, file);
  const info = await stat(fullPath).catch(() => null);
  if (!info?.isFile()) return res.writeHead(404).end();
  res.setHeader("Content-Type", type);
  res.setHeader("Content-Length", info.size);
  if (req.method === "HEAD") return res.end();
  createReadStream(fullPath).on("error", () => res.destroy()).pipe(res);
}

const server = createServer(async (req, res) => {
  const { port } = server.address();
  if (!["127.0.0.1:" + port, "localhost:" + port].includes(req.headers.host)) return res.writeHead(403).end();
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  try {
    if (req.url === "/api/chat") await chatRequest(req, res);
    else await staticPage(req, res);
  } catch (error) {
    if (res.destroyed || error.name === "AbortError") return res.destroy();
    if (res.headersSent) return res.destroy();
    if (error instanceof URIError) return res.writeHead(400).end();
    // Never forward provider error bodies or log visitor text.
    console.warn("Chat unavailable", error.name);
    res.writeHead(502).end();
  }
});
server.listen(Number(process.env.PORT || 0), "127.0.0.1", () => {
  console.log("http://127.0.0.1:" + server.address().port + "/");
});
