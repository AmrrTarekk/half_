import LoginLayout from "@layouts/authLayout/loginLayout";
import { AUTH_ROUTES } from "@routes/auth";
import { lazy } from "react";
import CheckAuthLogin from "./CheckAuthLogin";
import { Navigate } from "react-router-dom";

const Login = lazy(() => import("@pages/Auth/Login"));
const ForgetPassword = lazy(() => import("@pages/Auth/ForgetPassword"));
const OTP = lazy(() => import("@pages/Auth/OTP"));
const ResetPassword = lazy(() => import("@pages/Auth/ResetPassword"));

const AuthLoginRoutes = [
  {
    path: AUTH_ROUTES.auth,
    element: (
      <>
        <CheckAuthLogin />
        <LoginLayout />
      </>
    ),
    children: [
      {
        index: true,
        element: <Navigate to={AUTH_ROUTES.login} />,
      },
      {
        path: AUTH_ROUTES.login,
        element: <Login />,
      },
      {
        path: AUTH_ROUTES.forgotPassword,
        element: <ForgetPassword />,
      },
      {
        path: AUTH_ROUTES.forgotPasswordOTP,
        element: <OTP />,
      },
      {
        path: AUTH_ROUTES.resetPassword,
        element: <ResetPassword />,
      },
    ],
  },
];

export default AuthLoginRoutes;
