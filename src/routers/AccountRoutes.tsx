import { ACCOUNT_ROUTES } from "@routes/routes";
import { lazy } from "react";

const Account = lazy(() => import("@pages/Account"));
const ChangePassword = lazy(() => import("@pages/Account/ChangePassword"));
const EditProfile = lazy(() => import("@pages/Account/EditProfile"));
const DeleteAccount = lazy(() => import("@pages/Account/DeleteAccount"));
const ContactUs = lazy(() => import("@pages/Account/ContactUs"));
const Support = lazy(() => import("@pages/Account/Support"));
const Chat = lazy(() => import("@pages/Account/Chat"));

const AccountRoutes = [
  {
    path: ACCOUNT_ROUTES.account,
    element: <Account />,
  },
  {
    path: ACCOUNT_ROUTES.changePassword,
    element: <ChangePassword />,
  },
  {
    path: ACCOUNT_ROUTES.editProfile,
    element: <EditProfile />,
  },
  {
    path: ACCOUNT_ROUTES.deleteAccount,
    element: <DeleteAccount />,
  },
  {
    path: ACCOUNT_ROUTES.contactUs,
    element: <ContactUs />,
  },
  {
    path: ACCOUNT_ROUTES.support,
    element: <Support />,
  },
  {
    path: ACCOUNT_ROUTES.chat,
    element: <Chat />,
  },
];

export default AccountRoutes;
