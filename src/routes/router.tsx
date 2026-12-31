import { createBrowserRouter, Navigate } from "react-router-dom";
import RootLayout from "../layouts/root-layout";
import { BRAND } from "../config/brands";

import Home from "../pages/home";
import About from "../pages/about";
import FAQ from "../pages/faq";
import AuthPage from "../pages/auth-page";

import { AdminLayout } from "../layouts/admin-layout";
import { ADMIN_NAV_ITEMS } from "../config/admin-nav";
// // import your admin pages here
 import AdminDashboard from "../pages/admin/dashboard";
 import AdminUsers from "../pages/admin/users";
 import AdminAnalytics from "../pages/admin/analytics";
 import AdminSettings from "../pages/admin/settings";


import { MEMBER_NAV_ITEMS } from "../config/member-nav";
import { MemberLayout } from "../layouts/member-layout";
// // import your member pages here
import MemberOverview from "../pages/member/overview";
import MemberClasses from "../pages/member/classes";
import MemberAttendance from "../pages/member/attendance";
import MemberBilling from "../pages/member/billing";
import MemberProfile from "../pages/member/profile";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "faq", element: <FAQ /> },
      { path: "sign-in", element: <AuthPage /> },
    ],
  },
  {
    path: "/admin",
    element:<AdminLayout navItems={ADMIN_NAV_ITEMS} brandName={BRAND.portalNames.admin} />,
    children: [
      { index: true, element: <AdminDashboard /> },
      { path: 'users', element: <AdminUsers /> },
      { path: 'analytics', element: <AdminAnalytics /> },
      { path: 'settings', element: <AdminSettings /> },
    ],
  },
  {
  path: '/member',
  element: <MemberLayout navItems={MEMBER_NAV_ITEMS} brandName={BRAND.portalNames.member} />,
  children: [
    { index: true, element: <MemberOverview /> },
    { path: 'classes', element: <MemberClasses /> },
    { path: 'attendance', element: <MemberAttendance /> },
    { path: 'billing', element: <MemberBilling /> },
    { path: 'profile', element: <MemberProfile /> },
  ],
},

  {
    path: "*",
    element: <Navigate to="/" replace />,
  },
]);