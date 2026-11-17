/**
 * fetch wrapper for server-side Supabase calls.
 *
 * - Times out a hung request (default 20s) instead of letting it hang for minutes.
 * - Retries read-only requests (GET/HEAD) on transient network errors such as
 *   "fetch failed" / UND_ERR_SOCKET / ECONNRESET / ECONNABORTED. Writes are never
 *   retried, since the first attempt may have reached the server.
 */
const TIMEOUT_MS = 20_000;
const MAX_READ_RETRIES = 2;

const TRANSIENT_CODES = new Set([
  "UND_ERR_SOCKET",
  "UND_ERR_CONNECT_TIMEOUT",
  "ECONNRESET",
  "ECONNABORTED",
  "ECONNREFUSED",
  "ETIMEDOUT",
  "EPIPE",
  "ENOTFOUND",
  "EAI_AGAIN",
]);

export function isTransientNetworkError(err: unknown): boolean {
  if (!(err instanceof Error)) return false;
  if (err.name === "AbortError" || err.name === "TimeoutError") return true;
  const code =
    (err as { code?: string }).code ??
    ((err as { cause?: { code?: string } }).cause?.code);
  if (code && TRANSIENT_CODES.has(code)) return true;
  return err instanceof TypeError && /fetch failed/i.test(err.message);
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const resilientFetch: typeof fetch = async (input, init) => {
  const method = (
    init?.method ?? (input instanceof Request ? input.method : "GET")
  ).toUpperCase();
  const retries = method === "GET" || method === "HEAD" ? MAX_READ_RETRIES : 0;

  for (let attempt = 0; ; attempt++) {
    const timeout = AbortSignal.timeout(TIMEOUT_MS);
    const signal = init?.signal ? AbortSignal.any([init.signal, timeout]) : timeout;
    try {
      return await fetch(input, { ...init, signal });
    } catch (err) {
      // Caller cancelled on purpose — don't retry.
      if (init?.signal?.aborted) throw err;
      if (attempt >= retries || !isTransientNetworkError(err)) throw err;
      await sleep(300 * (attempt + 1));
    }
  }
};
