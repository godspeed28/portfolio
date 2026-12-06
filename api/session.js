import { isAuthed } from "./_auth.js";
export default function handler(req, res) { res.setHeader("Cache-Control", "no-store"); res.status(isAuthed(req) ? 200 : 401).end(); }