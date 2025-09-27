import NesfSa3yLogo from "@assets/SVG/nesf_sa3y_logo.svg?react";
import { FiBell, FiMapPin } from "react-icons/fi";
import Button from "@components/UI/button";
import Search from "@components/Search";
import { Link } from "react-router-dom";
import { ACCOUNT_ROUTES, HOME_ROUTES } from "@routes/routes";
import { MdOutlineFavorite } from "react-icons/md";
import { Tooltip } from "flowbite-react";
import AccountMenu from "@layouts/main/components/AccountMenu";
import { NavbarLinks } from "@features/Navbar";
import CompanyActionsMenu from "@layouts/main/components/CompanyActionsMenu";

function NavbarDesktop() {
  return (
    <>
      <div className="hidden md:flex flex-row justify-between items-center gap-4 w-full px-[5vw] lg:px-[10vw] py-3 3xl:py-3">
        <NavbarLinks to={HOME_ROUTES.home}>
          <NesfSa3yLogo className="h-[55px] 3xl:h-[50px] w-fit" />
        </NavbarLinks>
        <Search
          className="max-w-xs  lg:max-w-md xl:max-w-xl"
          placeholder="البحث ..."
        />
        <div className="flex items-center gap-2 h-full">
          <Link to={HOME_ROUTES.companies_offices} className="flex items-center justify-center  flex-nowrap gap-2 text-[#999999] px-3 rounded-[18px] border border-[#EBEBEB] w-full  h-full">
            <FiMapPin className="text-[#BD9833]" size={18} />
            <span className="whitespace-nowrap pb-1">أقرب موقع</span>
          </Link>

          <Button className="flex items-center px-3 rounded-[18px] bg-gray-100 shadow-inner h-full">
            <Tooltip content="المفضلة" placement="bottom">
              <Link to={HOME_ROUTES.favourites}>
                <MdOutlineFavorite size={45} className="text-[#F41F52]" />
              </Link>
            </Tooltip>
          </Button>

          <Button className="flex items-center px-3  rounded-[18px] bg-primaryGreen h-full">
            <Tooltip content="الإشعارات" placement="bottom">
              <Link to={HOME_ROUTES.notifications}>
                <FiBell size={45} className="text-white" />
              </Link>
            </Tooltip>
          </Button>
        </div>
      </div>

      <hr className="border-primaryGreenLight mt-1 hidden md:block" />

      <div className="hidden md:flex flex-row items-center justify-between bg-white w-full h-full px-[5vw] lg:px-[10.2vw] py-2 3xl:py-3 shadow-lg rounded-b-mdr">
        <div className="flex flex-row items-center justify-between gap-4 lg:gap-[2vw] xl:gap-[4vw]">
          <NavbarLinks to={HOME_ROUTES.home} >الرئيسية</NavbarLinks>
          {/* <NavbarLinks to={HOME_ROUTES.cities}>المدن</NavbarLinks> */}
          <NavbarLinks to={HOME_ROUTES.map}>الخريطة</NavbarLinks>
          <NavbarLinks to={`${HOME_ROUTES.cities}/1?view=table`} className="hidden 900:block text-yellow-400">الجداول</NavbarLinks>
          <NavbarLinks to={HOME_ROUTES.auctions}>المزادات</NavbarLinks>
          <NavbarLinks to={HOME_ROUTES.privacy_policy} className="whitespace-nowrap" >سياسة الخصوصية</NavbarLinks>
          <NavbarLinks to={ACCOUNT_ROUTES.support} className="whitespace-nowrap" >الدعم و الشكاوى</NavbarLinks>
          <div className="flex items-center gap-2">
            <AccountMenu />
          </div>
        </div>
        <div className="flex flex-row items-center gap-2">
          <CompanyActionsMenu />
          <Link
            to={"https://play.google.com/store/apps/details?id=sa.half.app&pli=1"}
            className="bg-white text-center text-primaryGreen font-bold px-4 py-1 3xl:py-2 rounded-[16px] border-2 border-primaryYellow shadow-sm hover:bg-gray-100 transition-colors"
            style={{ minWidth: "110px" }}
          >
            حمل التطبيق
          </Link>
        </div>
      </div>
    </>
  );
}

export default NavbarDesktop;
