import { clientKey, isRateLimited, isSameOrigin, json, redisCommand } from "./_security.js";

const VISITOR_TOTAL_KEY = "portfolio:visitors:total";
const VISITOR_TTL_SECONDS = 60 * 60 * 24 * 365;
const UUID_PATTERN = /^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/i;

async function readTotal() {
  return Number((await redisCommand<string | number | null>(["GET", VISITOR_TOTAL_KEY])) ?? 0);
}

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return json(res, { error: "Method not allowed" }, 405);
  }

  if (!isSameOrigin(req)) {
    return json(res, { error: "Forbidden" }, 403);
  }

  const visitorId = String(req.headers["x-visitor-id"] ?? "").trim();
  if (!UUID_PATTERN.test(visitorId)) {
    return json(res, { error: "Invalid visitor identifier" }, 400);
  }

  if (await isRateLimited(`visit:${clientKey(req)}`, 60, 60 * 10)) {
    res.setHeader("Retry-After", "600");
    return json(res, { error: "Too many requests" }, 429);
  }

  try {
    const visitorKey = `portfolio:visitor:${visitorId}`;
    const known = await redisCommand<string | null>(["GET", visitorKey]);

    // One address can only add so many "new visitors" a day, so the total is harder to inflate.
    if (known || (await isRateLimited(`visit-new:${clientKey(req)}`, 20, 60 * 60 * 24))) {
      return json(res, { count: await readTotal() });
    }

    const isNewVisitor = await redisCommand<string | null>([
      "SET",
      visitorKey,
      "1",
      "NX",
      "EX",
      VISITOR_TTL_SECONDS,
    ]);

    const count = isNewVisitor
      ? await redisCommand<number>(["INCR", VISITOR_TOTAL_KEY])
      : await readTotal();

    return json(res, { count });
  } catch (error) {
    console.error("Visitor counter error", error);
    return json(res, { error: "Visitor count is temporarily unavailable" }, 503);
  }
}
