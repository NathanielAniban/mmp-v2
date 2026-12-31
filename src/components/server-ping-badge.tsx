import { useCallback, useEffect, useState } from 'react';
import { RefreshCw } from 'lucide-react';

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
  const [isRefreshing, setIsRefreshing] = useState(false);

  const runCheck = useCallback(
    async (manual = false) => {
      if (manual) {
        setIsRefreshing(true);
        setStatus('checking');
      }

      try {
        const result = await checkConnection();
        if (typeof result === 'boolean') {
          setStatus(result ? 'online' : 'offline');
          setLatencyMs(undefined);
        } else {
          setStatus(result.ok ? 'online' : 'offline');
          setLatencyMs(result.latencyMs);
        }
      } catch {
        setStatus('offline');
        setLatencyMs(undefined);
      } finally {
        if (manual) {
          setIsRefreshing(false);
        }
      }
    },
    [checkConnection]
  );

  useEffect(() => {
    let active = true;

    const tick = async () => {
      if (!active) return;
      await runCheck(false);
    };

    tick();
    const timer = window.setInterval(tick, intervalMs);

    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [runCheck, intervalMs]);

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
      <button
        type="button"
        onClick={() => runCheck(true)}
        disabled={isRefreshing}
        aria-label="Refresh connection status"
        title="Refresh status"
        className="ml-0.5 rounded-full p-0.5 text-gray-500 transition-colors hover:bg-gray-200 hover:text-gray-800 disabled:opacity-50 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100"
      >
        <RefreshCw className={`h-3 w-3 ${isRefreshing ? 'animate-spin' : ''}`} />
      </button>
    </div>
  );
}