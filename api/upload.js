import { put } from "@vercel/blob";
import { isAuthed } from "./_auth.js";
export const config = { api: { bodyParser: false } };
const OK = { "image/webp": "webp", "image/png": "png", "image/jpeg": "jpg", "application/pdf": "pdf" };
export default async function handler(req, res) {
  if (!isAuthed(req)) return res.status(401).end();
  if (req.method !== "POST") return res.status(405).end();
  const type = (req.headers["content-type"] || "").split(";")[0], ext = OK[type];
  if (!ext) return res.status(415).end();
  const base = String(req.query.name || "file").replace(/\.[^.]+$/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 40) || "file";
  const b = await put(`uploads/${base}.${ext}`, req, { access: "public", addRandomSuffix: true, contentType: type });
  res.json({ url: b.url });
}