import { Navigate, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useUserStore } from '../store';

interface ProtectedRouteProps {
  children: ReactNode;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isLogin } = useUserStore();
  const location = useLocation();

  if (!isLogin) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  return <>{children}</>;
};
