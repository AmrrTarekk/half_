import { useAppSelector } from "@redux/store";
import { AUTH_ROUTES } from "@routes/auth";
import { HOME_ROUTES } from "@routes/routes";
import { Navigate, useLocation } from "react-router-dom";

function CheckAuthRegister() {
  const { isLoggedIn, registerInfo } = useAppSelector((state) => state.Login);
  const { pathname } = useLocation();

  if (isLoggedIn) {
    return <Navigate to={HOME_ROUTES.home} replace />;
  }

  if (registerInfo.type === "") {
    return <Navigate to={AUTH_ROUTES.register} replace />;
  }

  if (registerInfo.type === "client") {
    return <Navigate to={AUTH_ROUTES.registerClient} replace />;
  }

  if (registerInfo.type === "company") {
    return <Navigate to={AUTH_ROUTES.registerCompany} replace />;
  }

  if (!isLoggedIn && pathname === AUTH_ROUTES.register) {
    return null;
  }

  return null;
}

export default CheckAuthRegister;
