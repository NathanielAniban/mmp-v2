import React from 'react';
import { ChevronLeft, ChevronRight, LogOut, QrCode, X, type LucideIcon } from 'lucide-react';
import { LogoutButton } from '../auth/logout-button';
export interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  badge?: string | number;
  // Optional: add `path?: string` here when wiring up React Router
}


interface MemberSidebarProps {
  items: NavItem[];
  activeId: string;
  onSelect: (id: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
  isMobileOpen: boolean;
  onCloseMobile: () => void;
  brandName?: string;
  memberName?: string;
  memberTier?: string;
  onCheckIn?: () => void;
  onSignOut?: () => void;
}

export const MemberSidebar: React.FC<MemberSidebarProps> = ({
  items,
  activeId,
  onSelect,
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile,
  brandName = 'MemberPortal',
  memberName = 'Alex Rivera',
  memberTier = 'Pro Member',
  onCheckIn,
  onSignOut,
}) => {
  const handleSelect = (id: string) => {
    onSelect(id);
    onCloseMobile();
  };

  const renderContent = (mobile = false) => (
    <div className="flex h-full flex-col">
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between border-b border-gray-200 px-4 dark:border-gray-800">
        {(!isCollapsed || mobile) && (
          <span className="truncate text-lg font-bold tracking-tight text-gray-900 dark:text-white">
            {brandName}
          </span>
        )}
        {mobile ? (
          <button
            onClick={onCloseMobile}
            className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
            aria-label="Close member menu"
          >
            <X className="h-5 w-5" />
          </button>
        ) : (
          <button
            onClick={onToggleCollapse}
            className="hidden rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800 lg:block"
            aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {isCollapsed ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <ChevronLeft className="h-5 w-5" />
            )}
          </button>
        )}
      </div>

      {/* Primary Member Action */}
      {onCheckIn && (
        <div className="px-3 pt-3">
          <button
            onClick={() => {
              onCheckIn();
              onCloseMobile();
            }}
            title={isCollapsed && !mobile ? 'Quick Check-In' : undefined}
            className={`flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-indigo-700 ${
              isCollapsed && !mobile ? 'px-0' : ''
            }`}
          >
            <QrCode className="h-4 w-4 shrink-0" />
            {(!isCollapsed || mobile) && <span>Quick Check-In</span>}
          </button>
        </div>
      )}

      {/* Navigation Links */}
      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeId === item.id;

          return (
            <button
              key={item.id}
              onClick={() => handleSelect(item.id)}
              title={isCollapsed && !mobile ? item.label : undefined}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                  : 'text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800'
              } ${isCollapsed && !mobile ? 'justify-center' : ''}`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              {(!isCollapsed || mobile) && (
                <>
                  <span className="flex-1 truncate text-left">{item.label}</span>
                  {item.badge !== undefined && (
                    <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </button>
          );
        })}
        <LogoutButton 
        className='flex w-full items-center justify-left gap-3 
        rounded-lg px-4 py-2.5 text-sm font-medium transition-colors'
        isCollapsed={isCollapsed}
        />
      </nav>

      {/* Member Footer */}
      <div className="border-t border-gray-200 p-3 dark:border-gray-800">
        <div
          className={`flex items-center gap-3 rounded-lg px-2 py-1.5 ${
            isCollapsed && !mobile ? 'justify-center' : ''
          }`}
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-indigo-600 text-xs font-semibold text-white">
            {memberName
              .split(' ')
              .map((part) => part[0])
              .join('')
              .slice(0, 2)
              .toUpperCase()}
          </div>
          {(!isCollapsed || mobile) && (
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-gray-900 dark:text-gray-100">
                {memberName}
              </p>
              <p className="truncate text-xs text-gray-500 dark:text-gray-400">
                {memberTier}
              </p>
            </div>
          )}
          {onSignOut && (!isCollapsed || mobile) && (
            <button
              onClick={onSignOut}
              className="rounded-lg p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
              aria-label="Sign out"
              title="Sign out"
            >
              <LogOut className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-gray-200 bg-white transition-transform duration-200 ease-in-out dark:border-gray-800 dark:bg-gray-900 lg:hidden ${
          isMobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {renderContent(true)}
      </aside>

      <aside
        className={`hidden shrink-0 border-r border-gray-200 bg-white transition-all duration-200 ease-in-out dark:border-gray-800 dark:bg-gray-900 lg:flex lg:flex-col ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {renderContent(false)}
      </aside>
    </>
  );
};