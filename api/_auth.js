import { createHmac, timingSafeEqual } from "node:crypto";
const DAYS = 7;
const sign = v => createHmac("sha256", process.env.SESSION_SECRET || "").update(v).digest("base64url");
export const safeEq = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && timingSafeEqual(x, y); };
export function makeCookie() {
  const v = "admin." + (Date.now() + DAYS * 864e5);
  return `sid=${v}.${sign(v)}; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=${DAYS * 86400}`;
}
export const clearCookie = "sid=; HttpOnly; Secure; SameSite=Strict; Path=/; Max-Age=0";
export function isAuthed(req) {
  if (!process.env.SESSION_SECRET) return false;
  const m = /(?:^|;\s*)sid=([^;]+)/.exec(req.headers.cookie || "");
  const p = m ? m[1].split(".") : [];
  return p.length === 3 && safeEq(p[2], sign(p[0] + "." + p[1])) && +p[1] > Date.now();
}