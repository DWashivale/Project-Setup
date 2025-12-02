const ROUTES = {
  AUTH: {
    ROOT: "/auth", // parent path
    LOGIN: "login", // relative to /auth
    REGISTER: "register", // relative to /auth
    LOGOUT: "logout",
  },

  USERS: {
    ROOT: "/users",
    USERSCREEN1: "/users/screen1",
    USERSCREEN2: "/users/screen2",
    USERSCREEN3: "/users/screen3",
    DASHBOARD: "dashboard",
  },

  DRIVER: {
    DRIVERROOT: "/driver",
    DRIVERSCREEN1: "/driver/screen1",
    DRIVERSCREEN2: "/driver/screen2",
    DRIVERSCREEN3: "/driver/screen3",
  },

  VEHICLES: {
    VEHICLESROOT: "/vehicles",
    VEHICLESSCREEN1: "/vehicles/screen1",
    VEHICLESSCREEN2: "/vehicles/screen2",
    VEHICLESSCREEN3: "/vehicles/screen3",
  },

  // main app layout base path
  LANDINGPAGE: "/landing-page",
};

export default ROUTES;
