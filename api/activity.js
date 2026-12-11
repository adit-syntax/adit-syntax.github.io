const sources = ["GitHub", "Codeforces", "LeetCode", "CodeChef"];
const isoDay = (date) => date.toISOString().slice(0, 10);

const portfolioOrigins = new Set([
  "https://aditsyntax.me",
  "https://www.aditsyntax.me",
  "https://aditsyntax.tech",
  "https://www.aditsyntax.tech",
  "https://aditsyntax.dev",
  "https://www.aditsyntax.dev"
]);

async function readUpstream(url, format = "json") {
  const response = await fetch(url, {
    headers: {
      "User-Agent": "adit-syntax-portfolio/1.0",
      "Accept": format === "html" ? "text/html" : "application/json"
    },
    signal: AbortSignal.timeout(12000)
  });
  if (!response.ok) throw new Error("Activity source unavailable");
  return format === "html" ? response.text() : response.json();
}

async function githubDays(start, end) {
  const html = await readUpstream(`https://github.com/users/adit-syntax/contributions?from=${start}&to=${end}`, "html");
  const counts = new Map();
  for (const tip of html.matchAll(/<tool-tip\b[^>]*\bfor="([^"]+)"[^>]*>\s*(No|[\d,]+) contributions?\b/gi)) {
    counts.set(tip[1], tip[2].toLowerCase() === "no" ? 0 : Number(tip[2].replaceAll(",", "")));
  }
  const days = {};
  for (const [tag] of html.matchAll(/<td\b[^>]*\bdata-date="[^"]+"[^>]*>/g)) {
    const date = /\bdata-date="([^"]+)"/.exec(tag)[1];
    const id = /\bid="([^"]+)"/.exec(tag)?.[1];
    if (date >= start && date <= end && counts.has(id)) days[date] = counts.get(id);
  }
  const expected = Math.round((Date.parse(end) - Date.parse(start)) / 86400000) + 1;
  if (Object.keys(days).length !== expected) throw new Error("Incomplete GitHub calendar");
  return days;
}

async function codeforcesDays(start, end) {
  const days = {};
  const seen = new Set();
  const size = 1000;
  for (let page = 0; page < 35; page++) {
    const payload = await readUpstream(`https://codeforces.com/api/user.status?handle=aditsyntax&from=${1 + page * size}&count=${size}`);
    if (payload.status !== "OK" || !Array.isArray(payload.result)) throw new Error("Invalid Codeforces response");
    for (const row of payload.result) {
      const day = isoDay(new Date(row.creationTimeSeconds * 1000));
      if (day < start) return days;
      if (day <= end && !seen.has(row.id)) {
        days[day] = (days[day] || 0) + 1;
        seen.add(row.id);
      }
    }
    if (payload.result.length < size) return days;
  }
  throw new Error("Incomplete Codeforces history");
}

async function leetcodeDays(start, end) {
  const year = Number(start.slice(0, 4));
  let calendar;
  try {
    const response = await fetch("https://leetcode.com/graphql/", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Referer": "https://leetcode.com/u/aditsyntax/" },
      body: JSON.stringify({
        query: "query Calendar($username:String!,$year:Int!){matchedUser(username:$username){userCalendar(year:$year){submissionCalendar}}}",
        variables: { username: "aditsyntax", year }
      }),
      signal: AbortSignal.timeout(10000)
    });
    if (!response.ok) throw new Error("LeetCode calendar unavailable");
    const payload = await response.json();
    calendar = JSON.parse(payload.data.matchedUser.userCalendar.submissionCalendar);
    if (!calendar || typeof calendar !== "object" || Array.isArray(calendar)) throw new Error("Missing calendar");
  } catch {
    const data = await readUpstream(`https://alfa-leetcode-api.onrender.com/aditsyntax/calendar?year=${year}`);
    calendar = JSON.parse(data.submissionCalendar);
  }
  if (!calendar || typeof calendar !== "object" || Array.isArray(calendar)) throw new Error("Invalid LeetCode calendar");
  const days = {};
  for (const [timestamp, count] of Object.entries(calendar)) {
    if (!Number.isSafeInteger(count) || count < 0) throw new Error("Invalid submission count");
    const day = isoDay(new Date(Number(timestamp) * 1000));
    if (day >= start && day <= end) days[day] = count;
  }
  return days;
}

async function codechefDays(start, end) {
  const result = await readUpstream("https://codechef-api.vercel.app/handle/aditsyntax");
  if (!result.success || !Array.isArray(result.heatMap)) throw new Error("Invalid CodeChef calendar");
  const days = {};
  for (const { date, value } of result.heatMap) {
    if (!/^\d{4}-\d{1,2}-\d{1,2}$/.test(date) || !Number.isSafeInteger(value) || value < 0) {
      throw new Error("Invalid CodeChef activity");
    }
    const day = date.split("-").map((part) => part.padStart(2, "0")).join("-");
    if (day >= start && day <= end) days[day] = value;
  }
  return days;
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return res.status(405).end();
  }
  const origin = req.headers.origin;
  if (origin && portfolioOrigins.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }

  const now = Date.now();
  const end = isoDay(new Date(now));
  const start = `${end.slice(0, 4)}-01-01`;

  const loaders = [githubDays, codeforcesDays, leetcodeDays, codechefDays];
  const feeds = await Promise.all(
    loaders.map(async (load, index) => {
      const source = sources[index];
      try {
        const days = await load(start, end);
        return { source, days, synced: Date.now(), stale: false };
      } catch {
        return { source, days: null, synced: null, stale: true };
      }
    })
  );

  const anyFresh = feeds.some((f) => f.days !== null);
  res.setHeader("Cache-Control", anyFresh ? "public, s-maxage=1800, stale-while-revalidate=86400" : "no-store");
  return res.status(anyFresh ? 200 : 503).json({ start, end, feeds });
}
