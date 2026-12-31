// src/config/member-nav.ts
import { Calendar, CreditCard, History, LayoutDashboard, User } from 'lucide-react';
import { type NavItem } from '../components/member/sidebar';

export const MEMBER_NAV_ITEMS: NavItem[] = [
  { id: '/member', label: 'Overview', icon: LayoutDashboard },
  { id: '/member/classes', label: 'Classes', icon: Calendar, badge: 3 },
  { id: '/member/attendance', label: 'Attendance', icon: History },
  { id: '/member/billing', label: 'Billing', icon: CreditCard },
  { id: '/member/profile', label: 'Profile', icon: User },
];