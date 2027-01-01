import "server-only";

export const fail = (message: string, status = 400, extra: object = {}) => Response.json({ message, ...extra }, { status });

/** Blocks other websites from posting to the order API through a visitor's browser. */
export function sameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  try {
    return Boolean(origin) && new URL(origin!).host === (request.headers.get("x-forwarded-host") ?? request.headers.get("host"));
  } catch {
    return false;
  }
}

const hits = new Map<string, number[]>();

/** Light protection against repeat submissions. Counts are per server instance, so this slows abuse rather than stopping it. */
export function tooMany(request: Request, limit = 20, windowMs = 10 * 60 * 1000, scope = "orders") {
  const ip = `${scope}:${request.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local"}`;
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  if (hits.size > 5000) hits.clear();
  hits.set(ip, recent);
  return recent.length > limit;
}

export const bearer = (request: Request) => request.headers.get("authorization")?.match(/^Bearer ([\w.-]+)$/)?.[1];
