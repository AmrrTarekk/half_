import { Outlet, useLocation } from "react-router-dom";
import LoginImage from "@assets/image/auth/login_img.png";
import ForgotPasswordImage from "@assets/image/auth/forgot_password_img.png";
import OTPImage from "@assets/image/auth/otp_img.png";
import ResetPasswordImage from "@assets/image/auth/reset_password_img.png";
import { AUTH_ROUTES } from "@routes/auth";
import Image from "@components/UI/image";

function LoginLayout() {
  const { pathname } = useLocation();
  const isLogin = pathname === AUTH_ROUTES.login;
  const isForgotPassword = pathname === AUTH_ROUTES.forgotPassword;
  const isResetPassword = pathname === AUTH_ROUTES.resetPassword;
  const isOTP = pathname === AUTH_ROUTES.forgotPasswordOTP;
  return (
    <div className="flex items-center justify-center min-h-screen p-5 flex-wrap md:flex-nowrap gap-5 bgColor-white">
      <div className="flex items-start justify-center  sm:w-[50%] md:w-[55%] lg:w-[50%] xl:w-auto">
        {isForgotPassword && (
          <Image src={ForgotPasswordImage} alt="forgot password" />
        )}
        {isResetPassword && (
          <Image src={ResetPasswordImage} alt="reset password" />
        )}
        {isOTP && <Image src={OTPImage} alt="otp" />}
        {isLogin && <Image src={LoginImage} alt="login" />}
      </div>
      <div className="flex items-center justify-center w-full sm:w-[80%] md:w-[50%] lg:w-[40%]">
        <Outlet />
      </div>
      <div className="absolute bottom-3 md:bottom-5 left-0 w-full text-center text-gray-600 text-sm md:text-lg">
        <p>كافة الحقوق محفوظة لدي منصة نصف السعي © {new Date().getFullYear()}</p>
      </div>
    </div>
  );
}

export default LoginLayout;
