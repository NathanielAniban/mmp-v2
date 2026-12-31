import { useMemo } from 'react';
import { BRAND } from '../../config/brands';

interface WatermarkOverlayProps {
  text?: string;
  subtext?: string;
  /** Number of tiled rows/columns for full-screen coverage */
  density?: 'sparse' | 'normal' | 'dense';
  /** Keep very subtle so code blocks and buttons stay readable */
  opacityClass?: string;
  angleDeg?: number;
}

export function WatermarkOverlay({
  text = BRAND.shortName,
  subtext = 'DRAFT · PREVIEW',
  density = 'normal',
  opacityClass = 'opacity-[0.06] dark:opacity-[0.08]',
  angleDeg = -28,
}: WatermarkOverlayProps) {
  const count = useMemo(() => {
    if (density === 'sparse') return 18;
    if (density === 'dense') return 48;
    return 30;
  }, [density]);

  const tiles = useMemo(() => Array.from({ length: count }, (_, i) => i), [count]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-40 overflow-hidden select-none ${opacityClass}`}
    >
      <div
        className="grid h-[160%] w-[160%] -translate-x-[18%] -translate-y-[18%] grid-cols-3 gap-12 sm:grid-cols-4 lg:grid-cols-6"
        style={{ transform: `translate(-18%, -18%) rotate(${angleDeg}deg)` }}
      >
        {tiles.map((idx) => (
          <div
            key={idx}
            className="flex flex-col items-center justify-center text-center"
          >
            <span className="whitespace-nowrap text-lg font-bold tracking-[0.22em] text-gray-900 dark:text-gray-100">
              {text}
            </span>
            {subtext && (
              <span className="mt-0.5 whitespace-nowrap font-mono text-[10px] tracking-[0.28em] text-gray-700 dark:text-gray-300">
                {subtext}
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}