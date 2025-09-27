import { Navigate, Outlet } from "react-router-dom";
import cookie from "js-cookie";

const ProtectedRoute = () => {
  const isAuthenticated =
    cookie.get("__Secure_K_0UCFHAU50TH") || localStorage?.getItem("fcm-ta");

  if (!isAuthenticated) {
    // Redirect to login or show unauthorized message
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default ProtectedRoute;
