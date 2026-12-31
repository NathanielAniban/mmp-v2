import { useEffect, useState } from 'react';

interface PingResult {
  ok: boolean;
  latencyMs?: number;
}

interface ServerPingBadgeProps {
  checkConnection?: () => Promise<PingResult | boolean>;
  intervalMs?: number;
  className?: string;
}

async function defaultStaticCheck(): Promise<PingResult> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return { ok: false };
  }

  const startedAt = performance.now();
  try {
    const res = await fetch('/favicon.ico', {
      method: 'HEAD',
      cache: 'no-store',
    });
    return {
      ok: res.ok,
      latencyMs: Math.round(performance.now() - startedAt),
    };
  } catch {
    return { ok: false };
  }
}

export default function ServerPingBadge({
  checkConnection = defaultStaticCheck,
  intervalMs = 30000,
  className = '',
}: ServerPingBadgeProps) {
  const [status, setStatus] = useState<'checking' | 'online' | 'offline'>('checking');
  const [latencyMs, setLatencyMs] = useState<number | undefined>(undefined);

  useEffect(() => {
    let active = true;

    const runCheck = async () => {
      try {
        const result = await checkConnection();
        if (!active) return;

        if (typeof result === 'boolean') {
          setStatus(result ? 'online' : 'offline');
          setLatencyMs(undefined);
        } else {
          setStatus(result.ok ? 'online' : 'offline');
          setLatencyMs(result.latencyMs);
        }
      } catch {
        if (active) {
          setStatus('offline');
          setLatencyMs(undefined);
        }
      }
    };

    runCheck();
    const timer = window.setInterval(runCheck, intervalMs);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [checkConnection, intervalMs]);

  const dotClass =
    status === 'online'
      ? 'bg-emerald-500'
      : status === 'offline'
        ? 'bg-rose-500'
        : 'animate-pulse bg-amber-400';

  const label =
    status === 'online'
      ? latencyMs !== undefined
        ? `${latencyMs}ms`
        : 'Online'
      : status === 'offline'
        ? 'Offline'
        : 'Checking';

  return (
    <div
      title={`Host status: ${status}`}
      className={`inline-flex items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-700 dark:border-gray-800 dark:bg-gray-900 dark:text-gray-300 ${className}`}
    >
      <span className={`h-2 w-2 rounded-full ${dotClass}`} />
      <span>{label}</span>
    </div>
  );
}