import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { LogOut } from 'lucide-react';
import { LoadingPage } from '../ui/loading-page'; // adjust path if needed

interface LogoutButtonProps {
  isCollapsed?: boolean;
  onLogout?: () => void;
  className?: string;
}

export function LogoutButton({
  isCollapsed = false,
  onLogout,
  className = '',
}: LogoutButtonProps) {
  const [isLoading, setIsLoading] = useState(false);
  const timeoutRef = useRef<number | undefined>(undefined);
  const navigate = useNavigate();

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== undefined) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleLogout = () => {
    if (isLoading) return;
    setIsLoading(true);

    // Clear login session data while keeping dark-mode theme preference if present
    const savedTheme = localStorage.getItem('theme');
    localStorage.clear();
    sessionStorage.clear();
    if (savedTheme) {
      localStorage.setItem('theme', savedTheme);
    }

    onLogout?.();

    timeoutRef.current = window.setTimeout(() => {
      navigate('/', { replace: true });
    }, 3000);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleLogout}
        disabled={isLoading}
        aria-label="Log out"
        title={isCollapsed ? 'Log out' : undefined}
        className={`inline-flex items-center rounded-lg px-3 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-rose-50 hover:text-rose-600 disabled:cursor-not-allowed disabled:opacity-60 dark:text-gray-300 dark:hover:bg-rose-950/50 dark:hover:text-rose-400 ${
          isCollapsed ? 'justify-center px-0' : 'gap-2'
        } ${className}`}
      >
        <LogOut className="h-4 w-4 shrink-0" />
        {!isCollapsed && <span>Log out</span>}
      </button>

      {isLoading &&
        createPortal(
          <div className="fixed inset-0 z-[100]">
            <LoadingPage
              fullscreen
              label="Logging out..."
              description="Clearing your session and returning to the homepage."
            />
          </div>,
          document.body
        )}
    </>
  );
}