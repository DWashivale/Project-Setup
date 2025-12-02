import { Suspense } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import AppRoutes from "@/routes";

const router = createBrowserRouter(AppRoutes);

const AppRouter = () => (
  <Suspense fallback={<div>Loading...</div>}>
    <RouterProvider router={router} />
  </Suspense>
);

export default AppRouter;
