import React from "react";
import { Link, useMatch } from "react-router-dom";

type Props = {
  children: React.ReactNode;
  to: string;
  className?: string;
  onClick?: () => void;
};

function NavbarLinks({ children, to, className, onClick }: Props) {
  const isActive = useMatch(to);
  return (
    <Link
      to={to}
      className={`text-primaryGreenDark text-[20px] font-medium hover:text-yellow-400 transition-colors ${className} ${isActive ? "text-yellow-400" : "text-primaryGreenDark"
        }`}
      onClick={onClick}
    >
      {children}
    </Link>
  );
}

export default NavbarLinks;
