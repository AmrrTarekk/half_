import { COMPANY_ROUTES } from "@routes/routes";
import { lazy } from "react";
import CompanyProtectedRoute from "./CompanyProtectedRoute";
import NafathProtectedRoute from "@components/ProtectedRoute/NafathProtectedRoute";

const AddAuction = lazy(() => import("@pages/Company/AddAuction"));
const MyAuctions = lazy(() => import("@pages/Company/MyAuctions"));
const CompanyLocation = lazy(() => import("@pages/Company/CompanyLocation"));

const CompanyRoutes = [
  {
    element: (
      <>
        <CompanyProtectedRoute />
      </>
    ),
    children: [
      {
        path: COMPANY_ROUTES.myAuctions,
        element: <MyAuctions />,
      },
      {
        path: COMPANY_ROUTES.addAuction,
        element: (
          <NafathProtectedRoute type="auction">
            <AddAuction />
          </NafathProtectedRoute>
        ),
      },
      {
        path: COMPANY_ROUTES.companyLocation,
        element: <CompanyLocation />,
      },
    ],
  },
];

export default CompanyRoutes;
