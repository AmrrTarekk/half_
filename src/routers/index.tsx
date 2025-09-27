import { createBrowserRouter } from "react-router-dom";
import HomeRoutes from "./Home";
import AuthLoginRoutes from "./AuthLoginRoutes";
import AuthRegisterRoutes from "./AuthRegisterRoutes";
import { RootLayout } from "./RootLayout";

export const routers = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [...HomeRoutes, ...AuthLoginRoutes, ...AuthRegisterRoutes],
  },
]);
