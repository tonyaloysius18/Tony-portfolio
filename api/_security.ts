// Shared helpers for the API functions. Vercel does not route files that start with "_".
import { createHash } from "node:crypto";

export function json(res: any, data: unknown, status = 200) {
  res.status(status);
  res.setHeader("Cache-Control", "no-store, max-age=0");
  return res.json(data);
}

/** Browsers send Origin on every POST, so this rejects forms and scripts on other websites. */
export function isSameOrigin(req: any) {
  try {
    return new URL(String(req.headers.origin)).host === req.headers.host;
  } catch {
    return false;
  }
}

/** A non-reversible stand-in for the caller's IP. Vercel sets x-forwarded-for itself. */
export function clientKey(req: any) {
  const ip = String(req.headers["x-forwarded-for"] ?? "").split(",")[0].trim() || "unknown";
  return createHash("sha256").update(ip).digest("hex").slice(0, 32);
}

type RedisResponse<T> = {
  result?: T;
  error?: string;
};

export async function redisCommand<T>(command: Array<string | number>): Promise<T> {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    throw new Error("Redis storage is not configured.");
  }

  const response = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(command),
  });

  const payload = (await response.json()) as RedisResponse<T>;
  if (!response.ok || payload.error) {
    throw new Error(payload.error ?? "Redis storage request failed.");
  }

  return payload.result as T;
}

/**
 * Counts one hit against `key` and says whether it is over `limit` for the window.
 * If Redis is unavailable the request is allowed, so an outage never blocks visitors.
 */
export async function isRateLimited(key: string, limit: number, windowSeconds: number) {
  try {
    const redisKey = `portfolio:limit:${key}`;
    // Creating the key with its expiry first means a counter can never be left without one.
    await redisCommand(["SET", redisKey, 0, "EX", windowSeconds, "NX"]);
    return (await redisCommand<number>(["INCR", redisKey])) > limit;
  } catch (error) {
    console.warn("Rate limit unavailable", error);
    return false;
  }
}
