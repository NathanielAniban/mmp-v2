// src/config/admin-nav.ts
import { LayoutDashboard, Users, BarChart3, Settings } from 'lucide-react';
import { type NavItem } from '../components/admin/sidebar';

export const ADMIN_NAV_ITEMS: NavItem[] = [
  { id: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { id: '/admin/users', label: 'Users', icon: Users },
  { id: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  { id: '/admin/settings', label: 'Settings', icon: Settings },
];