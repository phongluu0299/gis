import type { ComponentType } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import MainLayout from "@/app/layouts/MainLayout";
import ErrorPage from "@/features/errors/pages/ErrorPage";
import LoginPage from "@/features/auth/pages/LoginPage";
import ProtectedRoute from "./ProtectedRoute";
import PermissionGuard from "./PermissionGuard";
import Blank from "@/Blank";
import RouteProgress from "./RouteProgress";

// Route lazy loading is tracked by the router's navigation state.
function lazyPage(load: () => Promise<{ default: ComponentType }>, role?: string) {
  return async () => {
    const { default: Page } = await load();
    return {
      Component: function RoutePage() {
        return role ? (
          <PermissionGuard requiredRoles={role}><Page /></PermissionGuard>
        ) : <Page />;
      },
    };
  };
}
const router = createBrowserRouter([
 
  {
    element: <ProtectedRoute />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <MainLayout />,
        children: [
          {
            index: true,
            element: <Blank />,
          },
          {
            path: "/permission-user",
            lazy: lazyPage(() => import("@/features/permission-user/pages/PermissionUser"), "PermissionUser"),
          },
          {
            path: "/permission-page",
            lazy: lazyPage(() => import("@/features/permission-page/pages/PermissionPage"), "PermissionPage"),
          },
          {
            path: "/permission-group",
            lazy: lazyPage(() => import("@/features/permission/pages/Permission")),
          },
          {
            path: "/permission",
            lazy: lazyPage(() => import("@/features/permission/pages/Permission"), "Permission"),
          },
          {
            path: "/user",
            lazy: lazyPage(() => import("@/features/user/pages/User"), "User"),
          },
          {
            path: "/map",
            lazy: lazyPage(() => import("@/features/map/pages/MapPage"), "Map"),
          }
        ],
      
      },

    ],
    
  },
  {
    path: "*",
    element: <ErrorPage status={404} />,
  },
  {
    path: "/unauthorized",
    element: <ErrorPage status={403} />,
  },
  {
    path: "/login",
    element: <LoginPage />,
  }
]);

export default function AppRouter() {
  return (
    <>
      <RouteProgress router={router} />
      <RouterProvider router={router} />
    </>
  );
}
