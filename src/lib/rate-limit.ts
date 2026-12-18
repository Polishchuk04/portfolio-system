import "server-only";

/**
 * Limits how many enquiries are delivered. Runs only on the server.
 *
 * Best effort: counters live in the memory of one server instance, so on serverless hosting each
 * instance counts on its own and a restart or cold start resets them. It stops a single visitor or a
 * simple script from flooding the inbox, but it is an extra, non-guaranteed layer. The main limit is
 * a Vercel Firewall rate limit rule (set in the Vercel dashboard, not in code); no shared store is used.
 */

const PER_VISITOR = { max: 3, windowMs: 10 * 60 * 1000 };
const IN_TOTAL = { max: 30, windowMs: 60 * 60 * 1000 };
const MAX_TRACKED_VISITORS = 1000;

const byVisitor = new Map<string, number[]>();
let total: number[] = [];

function recent(times: number[], windowMs: number, now: number): number[] {
  return times.filter((time) => now - time < windowMs);
}

/** True when this visitor may send now; the attempt is counted. `visitor` is the client address. */
export function allowEnquiry(visitor: string, now: number = Date.now()): boolean {
  total = recent(total, IN_TOTAL.windowMs, now);
  const own = recent(byVisitor.get(visitor) ?? [], PER_VISITOR.windowMs, now);

  if (total.length >= IN_TOTAL.max || own.length >= PER_VISITOR.max) {
    byVisitor.set(visitor, own);
    return false;
  }

  total.push(now);
  own.push(now);
  byVisitor.set(visitor, own);

  // Keep memory bounded: drop visitors with no recent attempts, then the oldest ones.
  if (byVisitor.size > MAX_TRACKED_VISITORS) {
    for (const [key, times] of byVisitor) {
      if (recent(times, PER_VISITOR.windowMs, now).length === 0) byVisitor.delete(key);
    }
    while (byVisitor.size > MAX_TRACKED_VISITORS) {
      const oldest = byVisitor.keys().next().value;
      if (oldest === undefined) break;
      byVisitor.delete(oldest);
    }
  }

  return true;
}
