import { Outlet } from "react-router-dom";
import SideBar from "@/components/common/sidebar";

const AppLayout = () => (
  <div className="flex min-h-screen bg-gray-50">
    <SideBar />
    <div className="flex flex-col flex-1">
      <main className="flex-1 p-4 overflow-y-auto">
        <Outlet />
      </main>
    </div>
  </div>
);

export default AppLayout;
