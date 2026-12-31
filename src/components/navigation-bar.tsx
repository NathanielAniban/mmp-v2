import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "./ui/darkmode";
import { pingServer } from "../services/api";
import ServerPingBadge from "./server-ping-badge";

import { BRAND } from "../config/brands";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "FAQ", to: "/faq" },
  { label: "Sign in", to: "/sign-in" },

];

export default function NavigationBar() {
  const [openNavigation, setOpenNavigation] = useState(false);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block px-3 py-2.5 md:py-2 rounded-md text-left transition-colors ${
      isActive
        ? "bg-gray-300 dark:bg-gray-700 font-semibold"
        : "hover:bg-gray-300/60 dark:hover:bg-gray-700/70"
    }`;

  return (
    <header className="sticky top-0 z-50 px-4 py-3 sm:px-6 sm:py-4 bg-gray-200 dark:bg-gray-800 dark:text-gray-200 font-[arial] border-b border-gray-300/60 dark:border-gray-700/60 transition-colors duration-150">
      <nav className="max-w-screen-xl mx-auto flex items-center justify-between gap-3">
        <Link
          to="/"
          onClick={() => setOpenNavigation(false)}
          className="flex flex-col cursor-pointer mx-1 sm:mx-3 min-w-0"
        >
          <span className="text-xs sm:text-sm leading-tight font-medium truncate">
            {BRAND.descriptions}
          </span>
          <h1 className="text-base sm:text-lg leading-tight font-bold">
            {BRAND.shortName}
          </h1>
        </Link>

        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          <button
            type="button"
            aria-label={openNavigation ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={openNavigation}
            onClick={() => setOpenNavigation((prev) => !prev)}
            className="text-gray-700 dark:text-gray-200 p-2 cursor-pointer hover:bg-gray-300/60 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            {openNavigation ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <ThemeToggle />
          <ServerPingBadge checkConnection={pingServer} intervalMs={30000} />
        </div>

        {/* Mobile backdrop */}
        <div
          onClick={() => setOpenNavigation(false)}
          aria-hidden="true"
          className={`
            fixed inset-0 z-40 bg-black/40 md:hidden transition-opacity duration-200
            ${openNavigation ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}
          `}
        />

        {/* Right-side pop-up drawer on mobile; inline bar on md+ */}
        <section
          className={`
            fixed top-0 left-0 z-50 h-dvh w-72 max-w-[80vw] p-6 flex flex-col justify-between gap-6
            bg-gray-200 dark:bg-gray-800 shadow-2xl border-l border-gray-300/70 dark:border-gray-700/70
            transition-transform duration-300 ease-out
            ${openNavigation ? "translate-x-0" : "-translate-x-full pointer-events-none md:pointer-events-auto"}
            md:static md:z-auto md:h-auto md:w-auto md:max-w-none md:p-0 md:flex-row md:items-center md:gap-4
            md:bg-transparent md:dark:bg-transparent md:shadow-none md:border-0 md:translate-x-0
          `}
        >
          <div className="space-y-6 w-full md:w-auto">
            <div className="flex items-center justify-between md:hidden pb-3 border-b border-gray-300/70 dark:border-gray-700/70">
              <span className="font-bold text-sm uppercase tracking-wide">Menu</span>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setOpenNavigation(false)}
                className="p-1.5 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-300/60 dark:hover:bg-gray-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ul className="flex flex-col md:flex-row md:gap-5 w-full md:w-auto">
              {navItems.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    onClick={() => setOpenNavigation(false)}
                    className={navLinkClass}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden md:flex items-center">
              <ThemeToggle />
              <ServerPingBadge checkConnection={pingServer} intervalMs={30000} />
          </div>
        </section>
      </nav>
    </header>
  );
}