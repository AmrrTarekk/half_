import { useAppSelector } from "@redux/store";
import { AUTH_ROUTES } from "@routes/auth";
import { Navigate } from "react-router-dom";

const MainProtectedRoute = () => {
  const { isLoggedIn } = useAppSelector((state) => state.Login);

  if (!isLoggedIn) {
    return <Navigate to={AUTH_ROUTES.login} replace />;
  }

  return <></>;
};

export default MainProtectedRoute;
