import { ReactNode } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '@/lib/auth';

interface ProtectedRouteProps {
  children: ReactNode;
  requireAdmin?: boolean;
  requireShopkeeper?: boolean;
}

export const ProtectedRoute = ({ children, requireAdmin, requireShopkeeper }: ProtectedRouteProps) => {
  const { user, isLoading, isAdmin, isShopkeeper } = useAuth();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (requireAdmin && !isAdmin) {
    return <Navigate to="/shop" replace />;
  }

  if (requireShopkeeper && !isShopkeeper) {
    return <Navigate to="/admin/dashboard" replace />;
  }

  return <>{children}</>;
};
