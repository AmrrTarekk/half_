import { useAppSelector } from "@redux/store";
import { AUTH_ROUTES } from "@routes/auth";
import { HOME_ROUTES } from "@routes/routes";
import { Navigate, useLocation } from "react-router-dom";

function CheckAuthLogin() {
  const { isLoggedIn, forgotPasswordEmail } = useAppSelector(
    (state) => state.Login
  );
  const { pathname } = useLocation();

  if (isLoggedIn) {
    return <Navigate to={HOME_ROUTES.home} replace />;
  }

  if (
    !isLoggedIn &&
    forgotPasswordEmail === "" &&
    (pathname === AUTH_ROUTES.forgotPasswordOTP ||
      pathname === AUTH_ROUTES.resetPassword)
  ) {
    return <Navigate to={AUTH_ROUTES.forgotPassword} replace />;
  }

  if (
    !isLoggedIn &&
    (pathname === AUTH_ROUTES.register ||
      pathname === AUTH_ROUTES.forgotPassword ||
      pathname === AUTH_ROUTES.forgotPasswordOTP ||
      pathname === AUTH_ROUTES.resetPassword)
  ) {
    return null;
  }

  if (!isLoggedIn && pathname !== AUTH_ROUTES.login) {
    return <Navigate to={AUTH_ROUTES.login} replace />;
  }
  return null;
}

export default CheckAuthLogin;
