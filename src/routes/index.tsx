import ROUTES from "@/constants/routes";
import AppLayout from "@/layout/AppLayout";
import AuthLayout from "@/layout/AuthLayout";
import DriveScree1 from "@/pages/masters/driver/screen1";
import DriveScree2 from "@/pages/masters/driver/screen2";
import DriveScree3 from "@/pages/masters/driver/screen3";
import UserScreenOne from "@/pages/masters/users/screen1";
import UserScreenTwo from "@/pages/masters/users/screen2";
import UserScreenThree from "@/pages/masters/users/screen3";
import VehicleScreen1 from "@/pages/masters/vehicles/screen1";
import VehicleScreen2 from "@/pages/masters/vehicles/screen2";
import VehicleScreen3 from "@/pages/masters/vehicles/screen3";
import NotFoundPage from "@/pages/NotFound";
import { PublicRoute } from "@/router/guards";
import { lazy } from "react";

// Lazy load pages
const LoginPage = lazy(() => import("@/pages/LoginPage"));
const RegisterPage = lazy(() => import("@/pages/RegisterPage"));
const DashboardPage = lazy(() => import("@/pages/DashboardPage"));
const LandingPage = lazy(() => import("@/pages/LandingPage"));

const AppRoutes = [
  {
    path: ROUTES.LANDINGPAGE,
    element: <LandingPage />,
  },
  // Auth routes
  {
    path: ROUTES.AUTH.ROOT, // "/auth"
    element: <AuthLayout />,
    children: [
      {
        path: ROUTES.AUTH.LOGIN, // "login"
        element: (
          <PublicRoute>
            <LoginPage />
          </PublicRoute>
        ),
      },
      {
        path: ROUTES.AUTH.REGISTER, // "register"
        element: (
          <PublicRoute>
            <RegisterPage />
          </PublicRoute>
        ),
      },
    ],
  },

  // App routes
  {
    path: ROUTES.USERS.ROOT, // "/user"
    element: <AppLayout />,
    children: [
      {
        path: ROUTES.USERS.DASHBOARD,
        element: (
          // <ProtectedRoute>
          <DashboardPage />
          // </ProtectedRoute>
        ),
      },
      {
        path: ROUTES.USERS.USERSCREEN1,
        element: <UserScreenOne />,
      },
      {
        path: ROUTES.USERS.USERSCREEN2,
        element: <UserScreenTwo />,
      },
      {
        path: ROUTES.USERS.USERSCREEN3,
        element: <UserScreenThree />,
      },
    ],
  },

  {
    path: ROUTES.DRIVER.DRIVERROOT,
    element: <AppLayout />,
    children: [
      {
        path: ROUTES.DRIVER.DRIVERSCREEN1,
        element: <DriveScree1 />,
      },
      {
        path: ROUTES.DRIVER.DRIVERSCREEN2,
        element: <DriveScree2 />,
      },
      {
        path: ROUTES.DRIVER.DRIVERSCREEN3,
        element: <DriveScree3 />,
      },
    ],
  },

  {
    path: ROUTES.VEHICLES.VEHICLESROOT,
    element: <AppLayout />,
    children: [
      {
        path: ROUTES.VEHICLES.VEHICLESSCREEN1,
        element: <VehicleScreen1 />,
      },
      {
        path: ROUTES.VEHICLES.VEHICLESSCREEN2,
        element: <VehicleScreen2 />,
      },
      {
        path: ROUTES.VEHICLES.VEHICLESSCREEN3,
        element: <VehicleScreen3 />,
      },
    ],
  },

  {
    path: "*",
    element: <NotFoundPage />,
  },
];

export default AppRoutes;
