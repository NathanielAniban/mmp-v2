/* eslint-disable react-hooks/set-state-in-effect */
import { useCallback, useEffect, useRef, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { pingServer, type PingResult, type PingServerOptions } from '../services/api';

type PingStatus = 'checking' | 'connected' | 'disconnected';

interface ServerPingBadgeProps {
  /** Custom ping function; defaults to `pingServer` from pingService. */
  checkConnection?: (options?: PingServerOptions) => Promise<PingResult>;
  /** Options forwarded to `pingServer` (timeoutMs, path, signal). */
  options?: Omit<PingServerOptions, 'signal'>;
  /** Polling interval in ms (default: 30s). Set to 0 to disable auto-polling. */
  intervalMs?: number;
  /** Optional label shown next to the status. */
  label?: string;
}

export default function ServerPingBadge({
  checkConnection = pingServer,
  options,
  intervalMs = 30000,
  label = 'Server',
}: ServerPingBadgeProps) {
  const [status, setStatus] = useState<PingStatus>('checking');
  const [latencyMs, setLatencyMs] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const runIdRef = useRef(0);
  const abortRef = useRef<AbortController | null>(null);

  const runPing = useCallback(async () => {
    const runId = ++runIdRef.current;
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    setIsRefreshing(true);
    setStatus((prev) => (prev === 'connected' ? 'connected' : 'checking'));

    try {
      const result = await checkConnection({
        ...options,
        signal: controller.signal,
      });

      if (runId !== runIdRef.current || controller.signal.aborted) return;

      setLatencyMs(result.latencyMs);
      setErrorMsg(result.connected ? null : result.error ?? 'Connection failed');
      setStatus(result.connected ? 'connected' : 'disconnected');
    } catch (err) {
      if (runId !== runIdRef.current || controller.signal.aborted) return;

      setLatencyMs(null);
      setErrorMsg(err instanceof Error ? err.message : 'Network error');
      setStatus('disconnected');
    } finally {
      if (runId === runIdRef.current) {
        setIsRefreshing(false);
      }
    }
  }, [checkConnection, options]);

  useEffect(() => {
    runPing();

    if (!intervalMs || intervalMs <= 0) {
      return () => abortRef.current?.abort();
    }

    const timer = window.setInterval(runPing, intervalMs);
    return () => {
      window.clearInterval(timer);
      abortRef.current?.abort();
    };
  }, [runPing, intervalMs]);

  const styles = {
    connected: {
      pill: 'border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400',
      dot: 'bg-emerald-500',
      text: latencyMs !== null ? `Online · ${latencyMs}ms` : 'Online',
    },
    disconnected: {
      pill: 'border-red-500/25 bg-red-500/10 text-red-700 dark:text-red-400',
      dot: 'bg-red-500',
      text: 'Offline',
    },
    checking: {
      pill: 'border-slate-300/80 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300',
      dot: 'bg-amber-400 animate-pulse',
      text: 'Checking...',
    },
  }[status];

  const tooltip =
    status === 'disconnected' && errorMsg
      ? `${errorMsg} — Click to retry`
      : 'Click to re-check backend connection';

    return (
        <div className="inline-flex flex-col items-end gap-1">
        <button
            type="button"
            onClick={runPing}
            title={tooltip}
            aria-busy={isRefreshing}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition hover:brightness-95 dark:hover:brightness-110 ${styles.pill}`}
        >
            <span className="relative flex h-2 w-2" aria-hidden="true">
            {status === 'connected' && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            )}
            <span className={`relative inline-flex h-2 w-2 rounded-full ${styles.dot}`} />
            </span>
            <span className="block tabular-nums max-[400px]:hidden sm:hidden lg:block">
            {label}: {styles.text}
            </span>
            {status === 'disconnected' && errorMsg && (
            <span className="hidden max-w-[160px] truncate text-[11px] opacity-85 md:inline">
                {errorMsg}
            </span>
            )}
            <RefreshCw
            className={`h-3 w-3 opacity-75 ${isRefreshing ? 'animate-spin' : ''}`}
            aria-hidden="true"
            />
        </button>

        {status === 'disconnected' && errorMsg && (
            <span className="max-w-[220px] truncate text-[11px] text-red-600 md:hidden dark:text-red-400">
            {errorMsg}
            </span>
        )}
        </div>
    );
}