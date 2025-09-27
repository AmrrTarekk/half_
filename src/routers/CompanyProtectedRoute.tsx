import { useAppSelector } from "@redux/store";
import { AUTH_ROUTES } from "@routes/auth";
import { HOME_ROUTES } from "@routes/routes";
import { Navigate, Outlet } from "react-router-dom";

const CompanyProtectedRoute = () => {
  const { isLoggedIn } = useAppSelector((state) => state.Login);
  const { user_info } = useAppSelector((state) => state.Login);

  if (!isLoggedIn) {
    return <Navigate to={AUTH_ROUTES.login} replace />;
  }

  if (user_info.account_type !== "company") {
    return <Navigate to={HOME_ROUTES.home} replace />;
  }

  return (
    <>
      <Outlet />
    </>
  );
};

export default CompanyProtectedRoute;
