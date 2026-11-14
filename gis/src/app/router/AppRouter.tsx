import { lazy } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import MainLayout from "@/app/layouts/MainLayout";
import ErrorPage from "@/features/errors/pages/ErrorPage";
import LoginPage from "@/features/auth/pages/LoginPage";
import ProtectedRoute from "./ProtectedRoute";
import PermissionGuard from "./PermissionGuard";
import Blank from "@/Blank";

const PermissionUser = lazy(
  () => import("@/features/permission-user/pages/PermissionUser")
);
const PermissionPage = lazy(
  () => import("@/features/permission-page/pages/PermissionPage")
);
const Permission = lazy(
  () => import("@/features/permission/pages/Permission")
);
const User = lazy(
  () => import("@/features/user/pages/User")
);
const MapPage = lazy(
  () => import("@/features/map/pages/MapPage")
);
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
            element: (
              <PermissionGuard requiredRoles="PermissionUser">
                <PermissionUser />
              </PermissionGuard>
            ), 
          },
          {
            path: "/permission-page",
            element: (
              <PermissionGuard requiredRoles="PermissionPage">
                <PermissionPage />
              </PermissionGuard>
            ), 
          },
          {
            path: "/permission-group",
            element: <Permission />,
          },
          {
            path: "/permission",
            element: (
              <PermissionGuard requiredRoles="Permission">
                <Permission />
              </PermissionGuard>
            ), 
          },
          {
            path: "/user",
            element: (
              <PermissionGuard requiredRoles="User">
                <User />
              </PermissionGuard>
            ), 
          },
          {
            path: "/map",
            element: (
              <PermissionGuard requiredRoles="Map">
                <MapPage />
              </PermissionGuard>
            ), 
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
  return <RouterProvider router={router} />;
}
