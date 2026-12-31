import type { ReactNode } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

interface ProtectedRouteProps {
  isAuthenticated: boolean;
  isLoading?: boolean;
  userRole?: string | null;
  requiredRole?: string;
  redirectTo?: string;
  unauthorizedTo?: string;
  children?: ReactNode;
}

const ProtectedRoute = ({
  isAuthenticated,
  isLoading = false,
  userRole,
  requiredRole,
  redirectTo = '/login',
  unauthorizedTo = '/',
  children,
}: ProtectedRouteProps) => {
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50 text-sm text-gray-600 dark:bg-gray-950 dark:text-gray-400">
        Checking access...
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={redirectTo} state={{ from: location }} replace />;
  }

  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to={unauthorizedTo} replace />;
  }

  return children ? <>{children}</> : <Outlet />;
};

export default ProtectedRoute;