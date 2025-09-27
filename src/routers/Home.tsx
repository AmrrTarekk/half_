import MainLayout from "@layouts/main";
import MainProtectedRoute from "@routers/MainProtectedRoute";
import { COMPANY_ROUTES, HOME_ROUTES, NAFATH_ROUTES } from "@routes/routes";
import { lazy } from "react";
import AccountRoutes from "./AccountRoutes";
import CompanyRoutes from "./CompanyRoutes";
import NafathProtectedRoute from "@components/ProtectedRoute/NafathProtectedRoute";

const Home = lazy(() => import("@pages/Home"));
const SearchPage = lazy(() => import("@pages/SearchPage"));
const Cities = lazy(() => import("@pages/Cities"));
const CityById = lazy(() => import("@pages/CityById"));
const Favourites = lazy(() => import("@pages/Favourites"));
const Auctions = lazy(() => import("@pages/Auctions"));
const NotFound = lazy(() => import("@pages/NotFound"));
const CompaniesOffices = lazy(() => import("@pages/CompaniesOffices"));
const Notifications = lazy(() => import("@pages/Notifications"));
const Map = lazy(() => import("@pages/Map"));
const ViewAdvertisement = lazy(() => import("@pages/ViewAdvertisement"));
const MyAdvertisements = lazy(() => import("@pages/Company/MyAdvertisements"));
const AddAdvertisement = lazy(() => import("@pages/Company/AddAdvertisement"));
const PrivacyPolicy = lazy(() => import("@pages/PrivacyPolicy"));
const Bonds = lazy(() => import("@pages/Bonds"));
const NafathAuth = lazy(() => import("@features/NafathAuth"));


const HomeRoutes = [
  {
    path: HOME_ROUTES.home,
    element: (
      <>
        <MainProtectedRoute />
        <MainLayout />
      </>
    ),
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: HOME_ROUTES.search,
        element: <SearchPage />,
      },
      {
        path: HOME_ROUTES.cities,
        element: <Cities />,
      },
      {
        path: HOME_ROUTES.cityById,
        element: <CityById />,
      },
      {
        path: HOME_ROUTES.favourites,
        element: <Favourites />,
      },
      {
        path: HOME_ROUTES.auctions,
        element: <Auctions />,
      },
      {
        path: HOME_ROUTES.companies_offices,
        element: <CompaniesOffices />,
      },
      {
        path: HOME_ROUTES.notifications,
        element: <Notifications />,
      },
      {
        path: HOME_ROUTES.map,
        element: <Map />,
      },
      {
        path: `${HOME_ROUTES.view_advertisement}/:id`,
        element: <ViewAdvertisement />,
      },
      {
        path: COMPANY_ROUTES.myAdvertisements,
        element: <MyAdvertisements />,
      },
      {
        path: COMPANY_ROUTES.addAdvertisement,
        element: (
          <NafathProtectedRoute type="adv">
            <AddAdvertisement />
          </NafathProtectedRoute>
        ),
      },
      {
        path: HOME_ROUTES.privacy_policy,
        element: <PrivacyPolicy />,
      },
      {
        path: HOME_ROUTES.bonds,
        element: <Bonds />,
      },
      {
        path: NAFATH_ROUTES.nafathAuctions,
        element: <NafathAuth type="auction" />,
      },
      {
        path: NAFATH_ROUTES.nafathAds,
        element: <NafathAuth type="adv" />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
      ...AccountRoutes,
      ...CompanyRoutes,
    ],
  },
];

export default HomeRoutes;
