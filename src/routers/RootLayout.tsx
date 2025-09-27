import ToastPortal from "@components/UI/toast/ToastPortal";
import { Outlet } from "react-router-dom";
import { useScrollToTop } from "@hooks/useScrollToTop";
import { useGeolocation } from "@hooks/useGeolocation";

export function RootLayout() {
  useScrollToTop();

  useGeolocation({
    enableHighAccuracy: true,
    timeout: 10000,
    maximumAge: 300000,
    autoFetch: true,
  });

  return (
    <>
      <Outlet />
      <ToastPortal />
    </>
  );
}
