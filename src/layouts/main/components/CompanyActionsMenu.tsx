import { COMPANY_ROUTES } from "@routes/routes";
import { MegaMenu, MegaMenuDropdown } from "flowbite-react";
import { FaPlus } from "react-icons/fa";
import { LuCircleFadingPlus } from "react-icons/lu";
import { TbBuildingEstate, TbReportMoney } from "react-icons/tb";
import { Link } from "react-router-dom";
import { RiAuctionLine } from "react-icons/ri";
import isCompanyUser from "@helpers/isCompanyUser";

function CompanyActionsMenu() {
  const handleMenuItemClick = () => {
    setTimeout(() => {
      const escapeEvent = new KeyboardEvent("keydown", {
        key: "Escape",
        code: "Escape",
        keyCode: 27,
        bubbles: true,
        cancelable: true,
      });
      document.dispatchEvent(escapeEvent);
    }, 50);
  };
  return (
    <>
      <MegaMenu className="!bg-transparent text-white font-medium [&_.ml-2.h-4.w-4]:hidden">
        <MegaMenuDropdown
          toggle={
            <div className="bg-[#E9BA3D] rounded-[8px] p-1.5">
              <FaPlus className="text-white text-xl" />
            </div>
          }
          className="!bg-white [&_ul]:!py-0 rounded-[16px] "
        >
          <div className="flex flex-col gap-0 bg-white !rounded-[16px] ">
            <ul
              className=" w-full px-2 gap-4 sm:grid-cols-2 md:grid-cols-3"
              onClick={handleMenuItemClick}
            >
              <div className="space-y-4 p-4">
                {isCompanyUser() && <li>
                  <Link
                    to={COMPANY_ROUTES.myAuctions}
                    className="group flex items-center gap-3 text-[#000] hover:text-primaryGreenLight"
                  >
                    <div className="bg-[#FDF8EC] rounded-full p-1.5 border border-[#E9BA3D]">
                      <RiAuctionLine className="text-[#E9BA3D] text-lg" />
                    </div>
                    <span className="text-lg pb-1.5">مزاداتي</span>
                  </Link>
                </li>}
                <li>
                  <Link
                    to={COMPANY_ROUTES.myAdvertisements}
                    className="group flex items-center gap-3 text-[#000] hover:text-primaryGreenLight"
                  >
                    <div className="bg-[#FDF8EC] rounded-full p-1.5 border border-[#E9BA3D]">
                      <TbBuildingEstate className="text-[#E9BA3D] text-lg" />
                    </div>
                    <span className="text-lg pb-1.5">إعلاناتي</span>
                  </Link>
                </li>

                {isCompanyUser() && <li>
                  <Link
                    to={COMPANY_ROUTES.addAuction}
                    className="group flex items-center gap-3 text-[#000] hover:text-primaryGreenLight"
                  >
                    <div className="bg-[#FDF8EC] rounded-full p-1.5 border border-[#E9BA3D]">
                      <TbReportMoney className="text-[#E9BA3D] text-lg" />
                    </div>
                    <span className="text-lg pb-1.5">إضافة مزاد</span>
                  </Link>
                </li>}
                <li>
                  <Link
                    to={COMPANY_ROUTES.addAdvertisement}
                    className="group flex items-center gap-3 text-[#000] hover:text-primaryGreenLight"
                  >
                    <div className="bg-[#FDF8EC] rounded-full p-1.5 border border-[#E9BA3D]">
                      <LuCircleFadingPlus className="text-[#E9BA3D] text-lg" />
                    </div>
                    <span className="text-lg pb-1.5">إضافة إعلان</span>
                  </Link>
                </li>
              </div>
            </ul>
          </div>
        </MegaMenuDropdown>
      </MegaMenu>
    </>
  );
}

export default CompanyActionsMenu;
