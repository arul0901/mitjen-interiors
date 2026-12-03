interface RateEntry {
  count: number;
  resetAt: number;
}

const WINDOW_SECONDS = 600;
const MAX_ATTEMPTS = 5;
const memoryStore = new Map<string, RateEntry>();

function getClientIp(headers: Record<string, string | string[] | undefined>): string {
  const forwarded = headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.trim().length > 0) {
    return forwarded.split(",")[0].trim();
  }
  const realIp = headers["x-real-ip"];
  if (typeof realIp === "string" && realIp.trim().length > 0) {
    return realIp.trim();
  }
  return "unknown";
}

async function checkRateLimit(ip: string): Promise<{
  allowed: boolean;
  remaining: number;
  retryAfterSeconds: number;
}> {
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (redisUrl && redisToken) {
    try {
      const key = `ratelimit:contact:${ip}`;
      const resp = await fetch(`${redisUrl}/pipeline`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${redisToken}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify([
          ["INCR", key],
          ["EXPIRE", key, WINDOW_SECONDS, "NX"],
          ["TTL", key],
        ]),
      });

      if (resp.ok) {
        const results = (await resp.json()) as Array<{ result: number }>;
        const count = Number(results?.[0]?.result ?? 1);
        const ttl = Math.max(1, Number(results?.[2]?.result ?? WINDOW_SECONDS));
        return {
          allowed: count <= MAX_ATTEMPTS,
          remaining: Math.max(0, MAX_ATTEMPTS - count),
          retryAfterSeconds: ttl,
        };
      }
    } catch {
      // Fall through to in-memory limiter if Upstash is unreachable.
    }
  }

  const now = Date.now();
  const existing = memoryStore.get(ip);

  if (!existing || now >= existing.resetAt) {
    memoryStore.set(ip, { count: 1, resetAt: now + WINDOW_SECONDS * 1000 });
    return {
      allowed: true,
      remaining: MAX_ATTEMPTS - 1,
      retryAfterSeconds: WINDOW_SECONDS,
    };
  }

  existing.count += 1;
  const retryAfterSeconds = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
  return {
    allowed: existing.count <= MAX_ATTEMPTS,
    remaining: Math.max(0, MAX_ATTEMPTS - existing.count),
    retryAfterSeconds,
  };
}

export default async function handler(req: any, res: any): Promise<void> {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    res.status(405).json({ success: false, message: "Method not allowed" });
    return;
  }

  const clientIp = getClientIp(req.headers ?? {});
  const limit = await checkRateLimit(clientIp);

  res.setHeader("X-RateLimit-Limit", String(MAX_ATTEMPTS));
  res.setHeader("X-RateLimit-Remaining", String(limit.remaining));

  if (!limit.allowed) {
    res.setHeader("Retry-After", String(limit.retryAfterSeconds));
    res.status(429).json({
      success: false,
      message: "Too many enquiries sent from this connection. Please wait a few minutes and try again.",
    });
    return;
  }

  const payload = typeof req.body === "string" ? JSON.parse(req.body) : (req.body ?? {});

  if (payload.botcheck) {
    res.status(200).json({ success: true });
    return;
  }

  const web3formsResp = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await web3formsResp.json();
  res.status(web3formsResp.ok ? 200 : web3formsResp.status).json(data);
}
