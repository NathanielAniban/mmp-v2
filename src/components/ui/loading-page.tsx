import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingPageProps {
  label?: string;
  description?: string;
  fullscreen?: boolean;
  brandName?: string;
}

export const LoadingPage: React.FC<LoadingPageProps> = ({
  label = 'Loading...',
  description,
  fullscreen = true,
  brandName,
}) => {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex flex-col items-center justify-center bg-gray-50 px-4 text-center text-gray-900 dark:bg-gray-950 dark:text-gray-100 ${
        fullscreen ? 'min-h-screen w-full' : 'min-h-[320px] w-full rounded-xl'
      }`}
    >
      <div className="flex flex-col items-center gap-3">
        {brandName && (
          <span className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            {brandName}
          </span>
        )}

        <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <Loader2 className="h-6 w-6 animate-spin text-indigo-600 dark:text-indigo-400" />
        </div>

        <div className="space-y-1">
          <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
            {label}
          </p>
          {description && (
            <p className="max-w-xs text-xs text-gray-500 dark:text-gray-400">
              {description}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};