import { put, list, del } from "@vercel/blob";
import { isAuthed } from "./_auth.js";
const P = "portfolio/";
const STALE_MS = 60 * 60 * 1000; /* file unggahan yang tidak dipakai & lebih tua dari 1 jam ikut dibersihkan */
const URL_RE = /https:\/\/[a-z0-9-]+\.public\.blob\.vercel-storage\.com\/uploads\/[^"\s\\]+/g;
const refs = obj => new Set(JSON.stringify(obj || {}).match(URL_RE) || []);

async function readState() {
  const { blobs } = await list({ prefix: P + "state.json" });
  if (!blobs[0]) return null;
  return (await fetch(blobs[0].url + "?t=" + Date.now())).json();
}

/* hapus file Blob yang tidak lagi dipakai; gagal menghapus tidak boleh menggagalkan penyimpanan */
async function cleanup(oldState, newState) {
  try {
    const now = refs(newState), gone = new Set([...refs(oldState)].filter(u => !now.has(u)));
    const { blobs } = await list({ prefix: "uploads/", limit: 1000 });
    for (const b of blobs) if (!now.has(b.url) && Date.now() - new Date(b.uploadedAt).getTime() > STALE_MS) gone.add(b.url);
    if (gone.size) await del([...gone]);
    return gone.size;
  } catch (e) { console.error("cleanup error:", e); return 0; }
}

export default async function handler(req, res) {
  if (!isAuthed(req)) return res.status(401).end();
  res.setHeader("Cache-Control", "no-store");
  try {
    if (req.method === "GET") {
      const s = await readState();
      return s ? res.json(s) : res.status(404).end();
    }
    if (req.method === "PUT") {
      const { state, js } = req.body || {};
      if (!state || typeof js !== "string") return res.status(400).json({ error: "Body kosong" });
      const old = await readState().catch(() => null);
      const o = { access: "public", addRandomSuffix: false, allowOverwrite: true, cacheControlMaxAge: 60 };
      await put(P + "state.json", JSON.stringify(state), { ...o, contentType: "application/json" });
      await put(P + "data.js", js, { ...o, contentType: "application/javascript" });
      const deleted = await cleanup(old, state); /* hanya setelah data baru berhasil tersimpan */
      return res.json({ ok: true, deleted });
    }
    res.status(405).end();
  } catch (e) {
    console.error("content error:", e);
    res.status(500).json({ error: String((e && e.message) || e).slice(0, 200) });
  }
}