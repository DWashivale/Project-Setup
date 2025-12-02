import { Navigate } from "react-router-dom";
import ROUTES from "@/constants/routes";
import type { JSX } from "react";

const isAuthenticated = () => !!localStorage.getItem("token");

export const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  if (!isAuthenticated())
    return <Navigate to={`${ROUTES.AUTH.ROOT}/${ROUTES.AUTH.LOGIN}`} replace />;
  return children;
};

export const PublicRoute = ({ children }: { children: JSX.Element }) => {
  if (isAuthenticated())
    return <Navigate to={`${ROUTES.ROOT}/${ROUTES.DASHBOARD}`} replace />;
  return children;
};
