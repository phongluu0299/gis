import { Navigate, useLocation } from "react-router-dom";
import { useAuthStore } from "@/stores/useAuthStore";

interface PermissionGuardProps {
  requiredRoles: string;
  children: React.ReactNode;
}

export default function PermissionGuard({ requiredRoles, children }: PermissionGuardProps) {
  const location = useLocation();
  const user = useAuthStore((state) => state.user);

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  const hasPermission = user.roles.includes(requiredRoles);
  if (!hasPermission) {
    return <Navigate to="/unauthorized" replace state={{ from: location }} />;
  }

  return <>{children}</>;
}