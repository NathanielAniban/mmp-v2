export interface ServerHealthResult {
  ok: boolean;
  status: number | null;
  latencyMs: number;
  environment?: string;
  region?: string;
  timestamp?: string;
  error?: string;
}

const DEFAULT_API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '');

function buildHealthUrl(baseUrl?: string): string {
  const root = (baseUrl ?? DEFAULT_API_BASE_URL).replace(/\/+$/, '');
  return root ? `${root}/api/health` : '/api/health';
}

/**
 * Pings the Vercel deployment's own /api/health endpoint to verify server status.
 */
export async function pingServer(options?: {
  baseUrl?: string;
  timeoutMs?: number;
}): Promise<ServerHealthResult> {
  const timeoutMs = options?.timeoutMs ?? 5000;
  const url = buildHealthUrl(options?.baseUrl);
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  const startedAt = performance.now();

  try {
    const response = await fetch(url, {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
      headers: {
        Accept: 'application/json',
      },
    });

    const latencyMs = Math.round(performance.now() - startedAt);
    let payload: Record<string, unknown> | null = null;

    try {
      payload = (await response.json()) as Record<string, unknown>;
    } catch {
      payload = null;
    }

    if (!response.ok) {
      return {
        ok: false,
        status: response.status,
        latencyMs,
        error:
          typeof payload?.error === 'string'
            ? payload.error
            : `HTTP ${response.status}`,
      };
    }

    return {
      ok: payload?.ok !== false,
      status: response.status,
      latencyMs,
      environment:
        typeof payload?.environment === 'string' ? payload.environment : undefined,
      region: typeof payload?.region === 'string' ? payload.region : undefined,
      timestamp:
        typeof payload?.timestamp === 'string' ? payload.timestamp : undefined,
    };
  } catch (err) {
    const latencyMs = Math.round(performance.now() - startedAt);
    const isAbort = err instanceof DOMException && err.name === 'AbortError';

    return {
      ok: false,
      status: null,
      latencyMs,
      error: isAbort
        ? `Request timed out after ${timeoutMs}ms`
        : err instanceof Error
          ? err.message
          : 'Network error',
    };
  } finally {
    window.clearTimeout(timer);
  }
}