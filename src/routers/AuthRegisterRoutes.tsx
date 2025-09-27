import { AUTH_ROUTES } from "@routes/auth";
import { lazy } from "react";
import CheckAuthRegister from "./CheckAuthRegister";
import RegisterLayout from "@layouts/authLayout/registerLayout";
import { Navigate } from "react-router-dom";

const Register = lazy(() => import("@pages/Auth/Register"));
const RegisterForm = lazy(() => import("@pages/Auth/Register/RegisterForm"));

const AuthRegisterRoutes = [
  {
    path: AUTH_ROUTES.auth,
    element: (
      <>
        <CheckAuthRegister />
        <RegisterLayout />
      </>
    ),
    children: [
      {
        index: true,
        element: <Navigate to={AUTH_ROUTES.login} replace />,
      },
      {
        path: AUTH_ROUTES.register,
        element: <Register />,
      },
      {
        path: AUTH_ROUTES.registerClient,
        element: <RegisterForm client />,
      },
      {
        path: AUTH_ROUTES.registerCompany,
        element: <RegisterForm />,
      },
    ],
  },
];

export default AuthRegisterRoutes;
