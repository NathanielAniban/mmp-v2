const RAW_API_URL = import.meta.env.VITE_API_URL?.trim() ?? "";

export interface PingResult {
  connected: boolean;
  latencyMs: number | null;
  url?: string;
  error?: string;
}

export interface PingServerOptions {
  timeoutMs?: number;
  path?: string;
  signal?: AbortSignal;
  useProxy?: boolean; // default true in dev so /api/ping stays same-origin
}

function normalizePath(path: string): string {
  return path.startsWith("/") ? path : `/${path}`;
}

function getCandidateUrls(path: string, useProxy: boolean): string[] {
  const normalizedPath = normalizePath(path);

  if (useProxy) {
    // Same-origin request through Vite server.proxy -> no CORS or PNA check
    return [normalizedPath];
  }

  const seen = new Set<string>();
  const urls: string[] = [];

  for (const part of RAW_API_URL.split(",")) {
    const base = part.trim().replace(/\/+$/, "");
    if (!base) continue;
    const target =
      base.endsWith("/api") && normalizedPath.startsWith("/api/")
        ? `${base}${normalizedPath.slice(4)}`
        : `${base}${normalizedPath}`;
    if (!seen.has(target)) {
      seen.add(target);
      urls.push(target);
    }
  }

  return urls.length > 0 ? urls : [normalizedPath];
}

export async function pingServer(
  optionsOrTimeout: number | PingServerOptions = 5000
): Promise<PingResult> {
  const {
    timeoutMs = 5000,
    path = "/api/ping",
    signal: externalSignal,
    useProxy = import.meta.env.DEV,
  } =
    typeof optionsOrTimeout === "number"
      ? { timeoutMs: optionsOrTimeout }
      : optionsOrTimeout;

  const candidates = getCandidateUrls(path, useProxy);
  const perAttemptMs = Math.max(800, Math.floor(timeoutMs / candidates.length));

  let lastFailure: PingResult = {
    connected: false,
    latencyMs: null,
    error: "No ping target configured",
  };

  for (const url of candidates) {
    const controller = new AbortController();
    let timedOut = false;

    const onAbort = () => controller.abort();
    externalSignal?.addEventListener("abort", onAbort, { once: true });
    const timer = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, perAttemptMs);

    const start = performance.now();
    try {
      const res = await fetch(url, {
        method: "GET",
        cache: "no-store",
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });
      const latencyMs = Math.round(performance.now() - start);

      if (!res.ok) {
        lastFailure = { connected: false, latencyMs, url, error: `HTTP ${res.status}` };
        continue;
      }

      const contentType = res.headers.get("content-type") ?? "";
      if (!contentType.toLowerCase().includes("application/json")) {
        lastFailure = {
          connected: false,
          latencyMs,
          url,
          error: `Non-JSON response from ${url}`,
        };
        continue;
      }

      const data = (await res.json().catch(() => null)) as { ok?: unknown } | null;
      if (!data || data.ok !== true) {
        lastFailure = {
          connected: false,
          latencyMs,
          url,
          error: `Unexpected ping payload from ${url}`,
        };
        continue;
      }

      return { connected: true, latencyMs, url };
    } catch (err) {
      const isAbort = err instanceof DOMException && err.name === "AbortError";
      lastFailure = {
        connected: false,
        latencyMs: null,
        url,
        error: timedOut
          ? `Timed out after ${perAttemptMs}ms (${url})`
          : isAbort
            ? `Aborted (${url})`
            : err instanceof Error
              ? `${err.message} (${url})`
              : `Network error (${url})`,
      };
    } finally {
      window.clearTimeout(timer);
      externalSignal?.removeEventListener("abort", onAbort);
    }
  }

  return lastFailure;
}