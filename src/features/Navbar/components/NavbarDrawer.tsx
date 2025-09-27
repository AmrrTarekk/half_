import { HOME_ROUTES, ACCOUNT_ROUTES, COMPANY_ROUTES } from "@routes/routes";
import LogoDrawer from "@assets/SVG/logo_drawer.svg";
import Image from "@components/UI/image";
import Button from "@components/UI/button";
import NavbarLinks from "./NavbarLinks";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiX,
  FiHome,
  FiUser,
  FiMap,
  FiHeart,
  FiDollarSign,
  FiBell,
  FiMapPin,
  FiPhone,
  FiHeadphones,
  FiLogOut,
  FiFileText,
  FiMessageSquare,
} from "react-icons/fi";
import { logout } from "@redux/actions/logout";
import { RiAuctionLine } from "react-icons/ri";
import { TbBuildingBank, TbBuildingEstate, TbReportMoney } from "react-icons/tb";
import isCompanyUser from "@helpers/isCompanyUser";

const getAllNavigationItems = () => {
  ;

  const baseItems = [
    {
      to: HOME_ROUTES.home,
      label: "الرئيسية",
      icon: <FiHome className="w-5 h-5" />,
    },
    {
      to: ACCOUNT_ROUTES.account,
      label: "حسابي",
      icon: <FiUser className="w-5 h-5" />,
    },
    {
      to: COMPANY_ROUTES.myAuctions,
      label: "مزاداتي",
      icon: <RiAuctionLine className="w-5 h-5" />,
      companyOnly: true,
    },
    {
      to: COMPANY_ROUTES.myAdvertisements,
      label: "إعلاناتي",
      icon: <TbBuildingEstate className="w-5 h-5" />,
    },
    {
      to: COMPANY_ROUTES.addAuction,
      label: "إضافة مزاد",
      icon: <TbReportMoney className="w-5 h-5" />,
      companyOnly: true,
    },
    {
      to: COMPANY_ROUTES.addAdvertisement,
      label: "إضافة إعلان",
      icon: <TbBuildingBank className="w-5 h-5" />,
    },

    {
      to: HOME_ROUTES.cities,
      label: "المدن",
      icon: <FiMap className="w-5 h-5" />,
    },
    {
      to: HOME_ROUTES.favourites,
      label: "المفضلة",
      icon: <FiHeart className="w-5 h-5" />,
    },
    {
      to: HOME_ROUTES.auctions,
      label: "المزادات",
      icon: <FiDollarSign className="w-5 h-5" />,
    },
    {
      to: HOME_ROUTES.notifications,
      label: "الإشعارات",
      icon: <FiBell className="w-5 h-5" />,
    },
    {
      to: HOME_ROUTES.map,
      label: "الخريطة",
      icon: <FiMapPin className="w-5 h-5" />,
    },
    {
      to: ACCOUNT_ROUTES.chat,
      label: "الدردشة",
      icon: <FiMessageSquare className="w-5 h-5" />,
    },
    {
      to: HOME_ROUTES.privacy_policy,
      label: "سياسة الخصوصية",
      icon: <FiFileText className="w-5 h-5" />,
    },
    {
      to: ACCOUNT_ROUTES.contactUs,
      label: "اتصل بنا",
      icon: <FiPhone className="w-5 h-5" />,
    },
    {
      to: ACCOUNT_ROUTES.support,
      label: "الدعم الفني",
      icon: <FiHeadphones className="w-5 h-5" />,
    },
  ];

  // Filter out company-only items for regular users
  return isCompanyUser()
    ? baseItems
    : baseItems.filter(item => !item.companyOnly);
};

const navigationItems = getAllNavigationItems();

type Props = { isMenuOpen: boolean; toggleMenu: () => void };

function NavbarDrawer({ isMenuOpen, toggleMenu }: Props) {
  return (
    <AnimatePresence>
      {isMenuOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={toggleMenu}
          />

          {/* Mobile Menu */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 15 }}
            className="fixed top-0 right-0 h-full w-[80%] max-w-sm bg-white shadow-xl z-50 md:hidden"
          >
            <div className="flex flex-col gap-4 h-full  bg-primaryGreen overflow-hidden relative">
              <div className="flex justify-center items-center bg-white rounded-b-[50px] h-[20dvh]">
                <NavbarLinks to={HOME_ROUTES.home}>
                  <Image src={LogoDrawer} alt="LogoDrawer" />
                </NavbarLinks>
                <div className="flex justify-end mb-8 absolute top-0 left-0">
                  <Button
                    onClick={toggleMenu}
                    className="p-2 rounded-full hover:bg-gray-100 transition-colors"
                    aria-label="Close menu"
                  >
                    <FiX size={24} />
                  </Button>
                </div>
              </div>

              <div className="flex flex-col gap-4 overflow-y-auto h-[90dvh] px-[10dvw] pb-10 drawer-scrollbar">
                {navigationItems.map((item, index) => (
                  <NavbarLinks
                    key={index}
                    onClick={toggleMenu}
                    to={item.to}
                    className="text-xl font-medium transition-colors flex items-center gap-2 text-white"
                  >
                    {item.icon}
                    {item.label}
                  </NavbarLinks>
                ))}
                <NavbarLinks
                  onClick={() => {
                    toggleMenu()
                    logout()
                  }
                  }
                  to={"/login"}
                  className="text-xl font-medium transition-colors flex items-center gap-2 text-white"
                >
                  <FiLogOut className="w-5 h-5" />
                  تسجيل الخروج
                </NavbarLinks>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default NavbarDrawer;
