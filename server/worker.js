const sources = ["GitHub", "Codeforces", "LeetCode", "CodeChef"];
const hour = 3600000;
const pending = new Map();
const isoDay = date => date.toISOString().slice(0, 10);

async function readUpstream(url, format) {
  const response = await fetch(url, {
    headers: { "User-Agent": "adit-syntax-portfolio/1.0", "Accept": format === "html" ? "text/html" : "application/json" },
    signal: AbortSignal.timeout(12000)
  });
  if (!response.ok) throw new Error("Activity source unavailable");
  return format === "html" ? response.text() : response.json();
}

async function githubDays(start, end) {
  const html = await readUpstream("https://github.com/users/adit-syntax/contributions?from=" + start + "&to=" + end, "html");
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
  const days = {}, seen = new Set(), size = 1000;
  for (let page = 0; page < 35; page++) {
    const payload = await readUpstream("https://codeforces.com/api/user.status?handle=aditsyntax&from=" + (1 + page * size) + "&count=" + size);
    if (payload.status !== "OK" || !Array.isArray(payload.result)) throw new Error("Invalid Codeforces response");
    for (const row of payload.result) {
      const day = isoDay(new Date(row.creationTimeSeconds * 1000));
      if (day < start) return days;
      if (day <= end && !seen.has(row.id)) { days[day] = (days[day] || 0) + 1; seen.add(row.id); }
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
    const data = await readUpstream("https://alfa-leetcode-api.onrender.com/aditsyntax/calendar?year=" + year);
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
    if (!/^\d{4}-\d{1,2}-\d{1,2}$/.test(date) || !Number.isSafeInteger(value) || value < 0) throw new Error("Invalid CodeChef activity");
    const day = date.split("-").map(part => part.padStart(2, "0")).join("-");
    if (day >= start && day <= end) days[day] = value;
  }
  return days;
}

async function activityFeed(db) {
  const now = Date.now(), end = isoDay(new Date(now)), year = end.slice(0, 4), start = year + "-01-01";
  await db.prepare("CREATE TABLE IF NOT EXISTS activity_feed (source TEXT, year TEXT, data TEXT, synced INTEGER, checked INTEGER NOT NULL, PRIMARY KEY(source,year))").run();
  const cached = await db.prepare("SELECT * FROM activity_feed WHERE year=?").bind(year).all();
  const feeds = await Promise.all([githubDays, codeforcesDays, leetcodeDays, codechefDays].map(async (load, index) => {
    const source = sources[index], prev = cached.results.find(row => row.source === source);
    let data = prev?.data ?? null, synced = prev?.synced ?? null, checked = prev?.checked ?? 0;
    if (now - checked >= (checked === synced ? hour : hour / 4)) {
      checked = now;
      try { data = JSON.stringify(await load(start, end)); synced = now; } catch { /* Keep the last successful calendar. */ }
      await db.prepare("INSERT INTO activity_feed(source,year,data,synced,checked) VALUES(?,?,?,?,?) ON CONFLICT(source,year) DO UPDATE SET data=COALESCE(excluded.data,activity_feed.data), synced=COALESCE(excluded.synced,activity_feed.synced), checked=excluded.checked WHERE excluded.checked>=activity_feed.checked AND COALESCE(excluded.synced,0)>=COALESCE(activity_feed.synced,0)").bind(source, year, data, synced, checked).run();
    }
    return { source, days: data === null ? null : JSON.parse(data), synced, stale: checked !== synced };
  }));
  return { start, end, feeds };
}

const portfolioOrigins = new Set([
  "https://aditya-singh-engineering.sablesardine8.chatgpt.site",
  "https://aditsyntax.me", "https://www.aditsyntax.me",
  "https://aditsyntax.tech", "https://www.aditsyntax.tech"
]);

async function readGithubViews(db) {
  await db.prepare("CREATE TABLE IF NOT EXISTS github_views (id INTEGER PRIMARY KEY, total INTEGER NOT NULL, checked INTEGER NOT NULL)").run();
  const saved = await db.prepare("SELECT total, checked FROM github_views WHERE id=1").first();
  if (saved && Date.now() - saved.checked < 60000) return saved.total;
  try {
    const response = await fetch("https://komarev.com/ghpvc/?username=adit-syntax&style=flat", {
      headers: { "User-Agent": "adit-syntax-portfolio" }, signal: AbortSignal.timeout(5000)
    });
    if (!response.ok) throw new Error("GitHub count unavailable");
    const badge = await response.text();
    const values = Array.from(badge.matchAll(/<text\b[^>]*>\s*([0-9][0-9,]*)\s*<\/text>/gi));
    const total = Number(values.at(-1)?.[1].replaceAll(",", ""));
    if (!Number.isSafeInteger(total)) throw new Error("Invalid GitHub count");
    const row = await db.prepare("INSERT INTO github_views VALUES(1,?,?) ON CONFLICT(id) DO UPDATE SET total=MAX(total,excluded.total),checked=MAX(checked,excluded.checked) RETURNING total").bind(total, Date.now()).first();
    return row.total;
  } catch (error) {
    if (saved) return saved.total;
    throw error;
  }
}

async function recordVisit(request, db) {
  if (request.method !== "POST") return new Response(null, { status: 405, headers: { Allow: "POST" } });
  const origin = request.headers.get("Origin");
  if (!origin || !(portfolioOrigins.has(origin) || origin === new URL(request.url).origin)) return new Response(null, { status: 403 });
  const headers = { "Access-Control-Allow-Origin": origin, "Cache-Control": "no-store", Vary: "Origin" };
  const visitId = await request.text();
  if (!/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(visitId)) return new Response(null, { status: 400, headers });
  try {
    if (!db) return new Response(null, { status: 503, headers });
    // One ID per page load. Retrying the same load cannot add another visitor.
    await db.prepare("INSERT INTO visitors(browser_id) VALUES(?) ON CONFLICT(browser_id) DO NOTHING").bind(visitId).run();
    const github = await readGithubViews(db);
    const website = await db.prepare("SELECT COUNT(*) AS total FROM visitors").first();
    return Response.json({ total: github + website.total }, { headers });
  } catch {
    return new Response(null, { status: 503, headers });
  }
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/api/visitors") return recordVisit(request, env.DB);
    if (url.pathname === "/api/activity") {
      if (request.method !== "GET") return new Response(null, { status: 405 });
      const origin = request.headers.get("Origin");
      const cors = origin && portfolioOrigins.has(origin) ? { "Access-Control-Allow-Origin": origin, Vary: "Origin" } : {};
      if (!env.DB) return Response.json({ error: "Activity database not configured" }, { status: 503, headers: cors });
      const key = isoDay(new Date());
      if (!pending.has(key)) pending.set(key, activityFeed(env.DB).finally(() => pending.delete(key)));
      try {
        const payload = await pending.get(key);
        return Response.json(payload, { headers: { "Cache-Control": "private, max-age=300", ...cors } });
      } catch {
        return Response.json({ error: "Activity temporarily unavailable" }, { status: 503, headers: cors });
      }
    }
    if (url.pathname === "/resume.pdf") {
      return env.ASSETS.fetch(new Request(new URL("/assets/resume.pdf", url), request));
    }
    return env.ASSETS.fetch(request);
  }
};
