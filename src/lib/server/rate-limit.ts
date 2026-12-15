import 'server-only';

// Small in-memory limiter for the login form (per server process, which is enough for one pm2 instance).
const attempts = new Map<string, number[]>();

function recent(key: string, windowMs: number) {
  const now = Date.now();
  const list = (attempts.get(key) ?? []).filter((t) => now - t < windowMs);
  if (list.length) attempts.set(key, list);
  else attempts.delete(key);
  return list;
}

export function isLimited(key: string, max = 5, windowMs = 15 * 60_000) {
  return recent(key, windowMs).length >= max;
}

export function recordFailure(key: string, windowMs = 15 * 60_000) {
  if (attempts.size > 5000) attempts.clear(); // never let the map grow without bound
  attempts.set(key, [...recent(key, windowMs), Date.now()]);
}

export function clearFailures(key: string) {
  attempts.delete(key);
}
