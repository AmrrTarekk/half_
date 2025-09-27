import { useState } from "react";
import NavbarLinks from "./NavbarLinks";
import NesfSa3yLogo from "@assets/SVG/nesf_sa3y_logo.svg";
import Image from "@components/UI/image";
import { HOME_ROUTES } from "@routes/routes";
import { FiMenu, FiX } from "react-icons/fi";
import Button from "@components/UI/button";
import Search from "@components/Search";
import NavbarDrawer from "./NavbarDrawer";

function NavbarMobile() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
    // Prevent body scroll when menu is open
    document.body.style.overflow = !isMenuOpen ? "hidden" : "unset";
  };

  return (
    <>
      <div className="flex items-center justify-between gap-4 w-full px-5 py-3 md:hidden">
        <NavbarLinks to={HOME_ROUTES.home} className="shrink-0 ">
          <Image
            src={NesfSa3yLogo}
            alt="NesfSa3yLogo"
            className="!h-[40px] w-[50px] sm:!w-[100px] hover:opacity-90 transition-opacity"
          />
        </NavbarLinks>
        <div className="flex-1 ">
          <Search placeholder="البحث ..." className="py-2.5" />
        </div>
        <div className="shrink-0">
          <Button
            onClick={toggleMenu}
            className="flex items-center justify-center px-3 rounded-[12px] bg-primaryGreen hover:bg-primaryGreen/90 active:scale-95 transition-all h-10 w-10"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <FiX className="text-white" size={24} />
            ) : (
              <FiMenu className="text-white" size={24} />
            )}
          </Button>
        </div>
      </div>
      <NavbarDrawer isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} />
    </>
  );
}

export default NavbarMobile;
