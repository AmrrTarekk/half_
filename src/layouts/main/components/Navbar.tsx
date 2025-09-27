import { memo } from "react";
import { NavbarDesktop, NavbarMobile } from "@features/Navbar";

const Navbar: React.FC = memo(() => {
  return (
    <nav className="bg-white w-full flex flex-col sticky top-0 z-[1000]">
      <NavbarDesktop />
      <NavbarMobile />
    </nav>
  );
});

Navbar.displayName = "Navbar";

export default Navbar;
