import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { MemberSidebar, type NavItem } from '../components/member/sidebar';
import { ThemeToggle } from '../components/ui/darkmode';
import ServerPingBadge from '../components/server-ping-badge';
import PageTransition from '../components/ui/page-transition';
import { pingServer } from '../services/api';
import { WatermarkOverlay } from '../components/ui/watermark-overlay';
import { BRAND } from '../config/brands';
interface MemberLayoutProps {
  navItems: NavItem[];
  brandName?: string;
  memberName?: string;
  memberTier?: string;
  title?: string;
  onCheckIn?: () => void;
  onSignOut?: () => void;
}

export const MemberLayout = ({
  navItems,
  brandName,
  memberName,
  memberTier,
  title,
  onCheckIn,
  onSignOut,
}: MemberLayoutProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const { pathname } = useLocation();
  const navigate = useNavigate();

  const activeItem = navItems.find((item) => item.id === pathname);
  const activeId = activeItem?.id ?? pathname;
  const pageTitle = title ?? activeItem?.label ?? 'Member Dashboard';

  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 text-gray-900 dark:bg-gray-950 dark:text-gray-100">
        <WatermarkOverlay
        text={brandName ?? BRAND.shortName}
        subtext="MEMBER · PREVIEW // SAMPLE DATA"
        density="normal"
      />
      <MemberSidebar
        items={navItems}
        activeId={activeId}
        onSelect={navigate}
        isCollapsed={isCollapsed}
        onToggleCollapse={() => setIsCollapsed((prev) => !prev)}
        isMobileOpen={isMobileOpen}
        onCloseMobile={() => setIsMobileOpen(false)}
        brandName={brandName}
        memberName={memberName}
        memberTier={memberTier}
        onCheckIn={onCheckIn}
        onSignOut={onSignOut}
      />

      {/* Main Content Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top Header */}
        <header className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4 dark:border-gray-800 dark:bg-gray-900 sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-lg font-semibold">{pageTitle}</h1>
          </div>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <ServerPingBadge checkConnection={pingServer} intervalMs={30000} />
          </div>
        </header>

        {/* Page Slot */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">
            <PageTransition key={location.pathname}>
                <Outlet />
            </PageTransition>
        </main>
      </div>
    </div>
  );
};