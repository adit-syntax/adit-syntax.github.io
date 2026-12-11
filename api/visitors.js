const portfolioOrigins = new Set([
  "https://aditsyntax.me",
  "https://www.aditsyntax.me",
  "https://aditsyntax.tech",
  "https://www.aditsyntax.tech"
]);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).end();
  }

  const origin = req.headers.origin;
  const hostOrigin = req.headers.host ? `https://${req.headers.host}` : null;
  if (!origin || !(portfolioOrigins.has(origin) || origin === hostOrigin || origin.endsWith(".vercel.app"))) {
    return res.status(403).end();
  }

  res.setHeader("Access-Control-Allow-Origin", origin);
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Vary", "Origin");

  let rawBody = typeof req.body === "string" ? req.body : "";
  if (!rawBody && req.readable) {
    for await (const chunk of req) rawBody += chunk;
  }
  const visitId = rawBody.trim();
  if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(visitId)) {
    return res.status(400).end();
  }

  try {
    const response = await fetch("https://komarev.com/ghpvc/?username=adit-syntax&style=flat", {
      headers: { "User-Agent": "adit-syntax-portfolio" },
      signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) throw new Error("Visitor count unavailable");
    const badge = await response.text();
    const values = Array.from(badge.matchAll(/<text\b[^>]*>\s*([0-9][0-9,]*)\s*<\/text>/gi));
    const total = Number(values.at(-1)?.[1].replaceAll(",", ""));
    if (!Number.isSafeInteger(total)) throw new Error("Invalid visitor count");
    return res.status(200).json({ total });
  } catch {
    return res.status(503).end();
  }
}
