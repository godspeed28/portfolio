import { put, list } from "@vercel/blob";
import { isAuthed } from "./_auth.js";
const P = "portfolio/";
export default async function handler(req, res) {
  if (!isAuthed(req)) return res.status(401).end();
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "GET") {
    const { blobs } = await list({ prefix: P + "state.json" });
    if (!blobs[0]) return res.status(404).end();
    const r = await fetch(blobs[0].url + "?t=" + Date.now());
    return res.json(await r.json());
  }
  if (req.method === "PUT") {
    const { state, js } = req.body || {};
    if (!state || typeof js !== "string") return res.status(400).end();
    const o = { access: "public", addRandomSuffix: false, allowOverwrite: true, cacheControlMaxAge: 60 };
    await put(P + "state.json", JSON.stringify(state), { ...o, contentType: "application/json" });
    await put(P + "data.js", js, { ...o, contentType: "application/javascript" });
    return res.json({ ok: true });
  }
  res.status(405).end();
}