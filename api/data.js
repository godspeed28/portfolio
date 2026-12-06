import { list } from "@vercel/blob";
export default async function handler(req, res) {
  res.setHeader("Content-Type", "application/javascript; charset=utf-8");
  res.setHeader("Cache-Control", "public, s-maxage=60, stale-while-revalidate=300");
  try {
    const { blobs } = await list({ prefix: "portfolio/data.js" });
    if (blobs[0]) return res.status(200).send(await (await fetch(blobs[0].url + "?t=" + Date.now())).text());
  } catch {}
  res.status(200).send("/* belum ada data dari CMS */");
}