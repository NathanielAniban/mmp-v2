import { useDarkMode } from "../../hooks/useDarkMode";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const { isDark, toggle } = useDarkMode();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isDark}
      aria-label="Toggle dark mode"
      className="rounded-lg p-2 
      dark:text-gray-100
      transition-all duration-300 ease-in-out cursor-pointer"
    >
      {isDark ? <Sun className="scale-80"/> : <Moon className="scale-80"/> }
    </button>
  );
}