import { makeCookie, safeEq } from "./_auth.js";
export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const { ADMIN_EMAIL, ADMIN_PASSWORD, SESSION_SECRET } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD || !SESSION_SECRET) return res.status(500).json({ error: "Env belum diatur" });
  const { email = "", password = "" } = req.body || {};
  const a = safeEq(String(email).trim().toLowerCase(), ADMIN_EMAIL.toLowerCase()), b = safeEq(password, ADMIN_PASSWORD);
  if (!(a && b)) { await new Promise(r => setTimeout(r, 800)); return res.status(401).json({ error: "Salah" }); }
  res.setHeader("Set-Cookie", makeCookie());
  res.json({ ok: true });
}