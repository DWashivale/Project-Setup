import ROUTES from "@/constants/routes";
import {
  LayoutDashboard,
  User,
  Wallpaper,
  type LucideIcon,
} from "lucide-react";

interface LinkItem {
  name: string;
  path: string;
  icon: LucideIcon;
  children?: LinkItem[];
}

import { NavLink } from "react-router-dom";

const MenuItem = ({ item }: { item: LinkItem }) => {
  return (
    <div className="mb-2">
      <NavLink
        to={item.path}
        className={({ isActive }) =>
          `flex items-center gap-2 p-2 rounded cursor-pointer
          ${isActive ? "bg-gray-700" : "hover:bg-gray-700"}`
        }
      >
        <item.icon size={20} />
        {item.name}
      </NavLink>

      {/* Render children */}
      {item.children && (
        <div className="ml-6 mt-1 space-y-1">
          {item.children.map((child) => (
            <NavLink
              key={child.path}
              to={child.path}
              className={({ isActive }) =>
                `flex items-center gap-2 p-1 rounded text-sm 
                ${isActive ? "bg-gray-700" : "hover:bg-gray-700"}`
              }
            >
              <child.icon size={16} />
              {child.name}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
};

const SideBar = () => {
  const userLinks: LinkItem[] = [
    {
      name: "Dashboard",
      path: ROUTES.USERS.DASHBOARD,
      icon: LayoutDashboard,
    },
    {
      name: "User Master",
      path: ROUTES.USERS.ROOT,
      icon: User,
      children: [
        {
          name: "User screen 1",
          path: ROUTES.USERS.USERSCREEN1,
          icon: Wallpaper,
        },
        {
          name: "User screen 2",
          path: ROUTES.USERS.USERSCREEN2,
          icon: Wallpaper,
        },
        {
          name: "User screen 3",
          path: ROUTES.USERS.USERSCREEN3,
          icon: Wallpaper,
        },
      ],
    },

    {
      name: "Driver Master",
      path: ROUTES.DRIVER.DRIVERROOT,
      icon: User,
      children: [
        {
          name: "Driver screen 1",
          path: ROUTES.DRIVER.DRIVERSCREEN1,
          icon: Wallpaper,
        },
        {
          name: "Driver screen 2",
          path: ROUTES.DRIVER.DRIVERSCREEN2,
          icon: Wallpaper,
        },
        {
          name: "Driver screen 3",
          path: ROUTES.DRIVER.DRIVERSCREEN3,
          icon: Wallpaper,
        },
      ],
    },

    {
      name: "Vehicle Master",
      path: ROUTES.VEHICLES.VEHICLESROOT,
      icon: User,
      children: [
        {
          name: "Vehicle screen 1",
          path: ROUTES.VEHICLES.VEHICLESSCREEN1,
          icon: Wallpaper,
        },
        {
          name: "Vehicle screen 2",
          path: ROUTES.VEHICLES.VEHICLESSCREEN2,
          icon: Wallpaper,
        },
        {
          name: "Vehicle screen 3",
          path: ROUTES.VEHICLES.VEHICLESSCREEN3,
          icon: Wallpaper,
        },
      ],
    },
  ];

  return (
    <div className="justify-center text-2xl text-white bg-gray-800 font-bold w-[15%]">
      <h1>Side Bar</h1>
      <p className=" mt-3 border-b-2 text-white" />
      <div className="p-3 ">
        {userLinks.map((link) => (
          <MenuItem key={link.name} item={link} />
        ))}
      </div>
    </div>
  );
};

export default SideBar;
