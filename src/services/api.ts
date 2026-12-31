export async function pingServer(timeoutMs = 5000): Promise<{
  ok: boolean;
  latencyMs: number;
  mode: 'static-origin';
  error?: string;
}> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  const startedAt = performance.now();

  try {
    const res = await fetch('/favicon.ico', {
      method: 'HEAD',
      cache: 'no-store',
      signal: controller.signal,
    });

    return {
      ok: res.ok,
      latencyMs: Math.round(performance.now() - startedAt),
      mode: 'static-origin',
      error: res.ok ? undefined : `HTTP ${res.status}`,
    };
  } catch (err) {
    const isAbort = err instanceof DOMException && err.name === 'AbortError';
    return {
      ok: false,
      latencyMs: Math.round(performance.now() - startedAt),
      mode: 'static-origin',
      error: isAbort ? 'Timed out' : 'Offline or unreachable',
    };
  } finally {
    window.clearTimeout(timer);
  }
}