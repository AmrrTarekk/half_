import { Outlet, useLocation } from "react-router-dom";
import RegisterImage from "@assets/image/auth/register_img.png";
import { AUTH_ROUTES } from "@routes/auth";
import Image from "@components/UI/image";

function RegisterLayout() {
  const { pathname } = useLocation();
  const isRegister = pathname === AUTH_ROUTES.register;

  return (
    <div
      className={`flex items-center justify-center min-h-screen p-5 flex-wrap md:flex-nowrap gap-5 ${isRegister ? "flex-col" : "flex-row"
        } bgColor-white`}
    >
      <div className="flex items-start justify-center w-[80%] sm:w-[50%] lg:w-auto">
        <Image src={RegisterImage} alt="register" />
      </div>
      <div className="flex items-center justify-center w-full sm:w-[80%] md:w-[50%] lg:w-[40%]">
        <Outlet />
      </div>
    </div>
  );
}

export default RegisterLayout;
