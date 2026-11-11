import PermissionUser from "@/features/permission-user/pages/PermissionUser";
import PermissionPage from "@/features/permission-page/pages/PermissionPage";
import { RouterProvider, createBrowserRouter } from "react-router-dom";

import MainLayout from "@/app/layouts/MainLayout";

import ErrorPage from "@/features/errors/pages/ErrorPage";
import LoginPage from "@/features/auth/pages/LoginPage";
import ProtectedRoute from "./ProtectedRoute";
import ReportPage from "@/features/report/pages/ReportPage";
import MapPage from "@/features/map/pages/MapPage"; 
import Permission from "@/features/permission/pages/Permission";
import User from "@/features/user/pages/User";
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
            element: <ReportPage />,
          },
          {
            path: "/permission-user",
            element: <PermissionUser />,
          },
          {
            path: "/permission-page",
            element: <PermissionPage />,
          },
          {
            path: "/permission-group",
            element: <Permission />,
          },
          {
            path: "/permission",
            element: <Permission />,
          },
          {
            path: "/user",
            element: <User />,
          },
          {
            path: "/map",
            element: <MapPage />,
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
    path: "/login",
    element: <LoginPage />,
  }
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
