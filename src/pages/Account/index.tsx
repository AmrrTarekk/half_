import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import HelmetContainer from "@HOC/HelmetContainer";
import { ACCOUNT_ROUTES, COMPANY_ROUTES, HOME_ROUTES } from "@routes/routes";
import { Link } from "react-router-dom";
import {
  FiLock,
  FiHeart,
  FiMessageCircle,
  FiFileText,
  FiPhone,
  FiTrash2,
  FiLogOut,
  FiUser,
  FiMapPin,
} from "react-icons/fi";

import ProfileCard from "../../features/Account/components/ProfileCard";
import CustomDisplayBox from "@components/CustomDisplayBox";
import { IoIosArrowBack } from "react-icons/io";
import { LiaCertificateSolid } from "react-icons/lia";
import { logout } from "@redux/actions/logout";
import { useGetUserInfo } from "@features/Account/hooks/useGetUserInfo";
import PlaceholderPages from "@HOC/PlaceholderPages";
import isCompanyUser from "@helpers/isCompanyUser";

const menuItems = [
  {
    id: 0,
    label: "تعديل حسابي",
    icon: <FiUser className="w-5 h-5" />,
    href: ACCOUNT_ROUTES.editProfile,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },
  {
    id: 1,
    label: "موقع الشركة",
    icon: <FiMapPin className="w-5 h-5" />,
    href: COMPANY_ROUTES.companyLocation,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
  {
    id: 2,
    label: "سندات العربون",
    icon: <LiaCertificateSolid className="w-5 h-5" />,
    href: HOME_ROUTES.bonds,
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
  },
  {
    id: 3,
    label: "تغير كلمة المرور",
    icon: <FiLock className="w-5 h-5" />,
    href: ACCOUNT_ROUTES.changePassword,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
  },

  {
    id: 4,
    label: "سياسة الخصوصية",
    icon: <FiFileText className="w-5 h-5" />,
    href: HOME_ROUTES.privacy_policy,
    color: "text-gray-600",
    bgColor: "bg-gray-50",
  },
  {
    id: 5,
    label: "المفضلة",
    icon: <FiHeart className="w-5 h-5" />,
    href: HOME_ROUTES.favourites,
    color: "text-red-600",
    bgColor: "bg-red-50",
  },
  {
    id: 6,
    label: "الشكاوى",
    icon: <FiMessageCircle className="w-5 h-5" />,
    href: ACCOUNT_ROUTES.support,
    color: "text-teal-600",
    bgColor: "bg-teal-50",
  },
  {
    id: 7,
    label: "تواصل معنا",
    icon: <FiPhone className="w-5 h-5" />,
    href: ACCOUNT_ROUTES.contactUs,
    color: "text-green-600",
    bgColor: "bg-green-50",
  },
];

function Account() {
  const { isLoading, error } = useGetUserInfo();

  return (
    <HelmetContainer title={"حسابي"}>
      <PlaceholderPages loading={isLoading} error={error}>
        <div className="flex flex-col w-full h-full min-h-screen">
          <BreadCrumbUI
            path={[{ label: "حسابي", href: ACCOUNT_ROUTES.account }]}
          />

          <div className="flex flex-col gap-[3dvh]">
            <ProfileCard />

            <CustomDisplayBox>
              <div className="grid grid-cols-1 md:grid-cols-2  gap-6">
                {menuItems.filter((item) => !isCompanyUser() ? item.href !== COMPANY_ROUTES.companyLocation : true).map((item) => (
                  <Link key={item.id} to={item.href} className="group">
                    <div
                      className={`p-3 transition-all duration-300 group-hover:scale-105 shadow-md rounded-md`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-3 ${item.color}`}>{item.icon}</div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-800 group-hover:text-primaryGreen transition-colors">
                            {item.label}
                          </h3>
                        </div>
                        <div className="text-gray-400 group-hover:text-primaryGreen transition-colors">
                          <IoIosArrowBack className="w-6 h-6" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </CustomDisplayBox>

            <CustomDisplayBox>
              <div className="grid grid-cols-1 md:grid-cols-2  gap-6">
                {/* Logout Button */}
                <Link to={ACCOUNT_ROUTES.deleteAccount} className="group">
                  <div className="p-3 rounded-md shadow-md transition-all duration-300 group-hover:scale-105">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white text-red-600">
                        <FiTrash2 className="w-5 h-5" />
                      </div>
                      <div className="flex justify-between w-full">
                        <h3 className="font-semibold text-gray-800 group-hover:text-red-600 transition-colors">
                          حذف الحساب
                        </h3>
                      </div>
                      <div className="text-gray-400 group-hover:text-red-600 transition-colors">
                        <IoIosArrowBack className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </Link>
                <button onClick={logout} className="group">
                  <div className="p-3 rounded-md shadow-md transition-all duration-300 group-hover:scale-105">
                    <div className="flex items-center gap-4">
                      <div className="p-3 bg-white text-red-600">
                        <FiLogOut className="w-5 h-5" />
                      </div>
                      <div className="flex justify-between w-full">
                        <h3 className="font-semibold text-gray-800 group-hover:text-red-600 transition-colors">
                          تسجيل الخروج
                        </h3>
                      </div>
                      <div className="text-gray-400 group-hover:text-red-600 transition-colors">
                        <IoIosArrowBack className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            </CustomDisplayBox>
          </div>
        </div>
      </PlaceholderPages>
    </HelmetContainer>
  );
}

export default Account;
