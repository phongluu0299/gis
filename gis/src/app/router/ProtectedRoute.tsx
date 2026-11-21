import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";

import { authService } from "@/features/auth/services/authservice";
import { LoaderCircle } from "lucide-react";
import { useAuthStore } from "@/stores/useAuthStore";
import { useEffect } from "react";
import { isAxiosError } from "axios";
export default function ProtectedRoute() {
  const location = useLocation();
const setUser = useAuthStore((state) => state.setUser);
  const user = useAuthStore((state) => state.user);

  const { data,isLoading, isError, error, refetch } = useQuery({
    queryKey: ["auth", "me"],
    queryFn: authService.me,
    retry: false,
  });

useEffect(() => {
  if (data) {
    setUser(data);
  }
}, [data, setUser]);

  // Wait for the store update before mounting PermissionGuard children.
  if (isLoading || (!isError && data && user !== data)) {
    return (
      <div
      className="
        fixed inset-0 z-[9999]
        flex items-center justify-center
        bg-white/60 backdrop-blur-sm
      "
    >
      <div
        className="
          flex items-center gap-3 rounded-2xl
          bg-white px-5 py-4
          shadow-[0_16px_40px_rgba(15,23,42,0.12)]
        "
      >
        <LoaderCircle
          className="
            h-5 w-5 animate-spin
            text-(--color-primary)
          "
        />

        <span className="text-sm font-medium text-slate-700">
          Loading...
        </span>
      </div>
    </div>
    );
  }

  if (isError) {
    if (isAxiosError(error) && [401, 403].includes(error.response?.status ?? 0)) {
      return <Navigate to="/login" replace state={{ from: location }} />;
    }

    return (
      <div role="alert" className="flex min-h-screen flex-col items-center justify-center gap-4">
        <p>Không thể kiểm tra phiên đăng nhập. Vui lòng thử lại.</p>
        <button type="button" onClick={() => void refetch()}>Thử lại</button>
      </div>
    );
  }

  return <Outlet />;
}
