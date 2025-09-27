import { Navigate } from "react-router-dom";
import { NAFATH_ROUTES } from "@routes/routes";
import type { ReactNode } from "react";

interface NafathProtectedRouteProps {
    children: ReactNode;
    type: "adv" | "auction";
}

const NafathProtectedRoute = ({ children, type }: NafathProtectedRouteProps) => {
    const nafathVerified = localStorage?.getItem("nafath_verified");

    if (!nafathVerified) {
        return <Navigate to={type === "adv" ? NAFATH_ROUTES.nafathAds : NAFATH_ROUTES.nafathAuctions} replace />;
    }

    return <>{children}</>;
};

export default NafathProtectedRoute; 