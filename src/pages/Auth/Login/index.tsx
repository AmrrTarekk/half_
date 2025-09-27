import { IoMail } from "react-icons/io5";
import InputField from "@components/UI/InputField";
import { IoMdEyeOff, IoMdEye } from "react-icons/io";
import Button from "@components/UI/button";
import { useFormik } from "formik";
import { useState } from "react";
import { Link } from "react-router-dom";
import { AUTH_ROUTES } from "@routes/auth";
import { catchAsync, type ErrorResponse } from "@utils/catchAsync";
import { loginValidation } from "../schemas/loginSchema";
import { useAppDispatch } from "@redux/store";
import { registerInfoHandler } from "@redux/reducers/login";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { AUTH_API } from "@utils/apis";
import { initiateUserSession } from "@features/authentications/initiateUserSession";
import { useToast } from "@hooks/useToast";
import { HOME_ROUTES } from "@routes/routes";
import Spinner from "@components/UI/Spinner";
import PrivacyPolicyModal from "@components/UI/PrivacyPolicyModal";
import TermsOfUseModal from "@components/UI/TermsOfUseModal";

function Login() {
  const dispatch = useAppDispatch();
  const [showPassword, setShowPassword] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const { ErrorToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: loginValidation,
    onSubmit: catchAsync(
      async (values: { email: string; password: string }) => {
        setIsLoading(true);
        const { data } = await axiosDefaultRow.post(AUTH_API.login, {
          email: values.email,
          password: values.password,
        });
        initiateUserSession(data);
        window.location.href = HOME_ROUTES.home;
        // navigate(HOME_ROUTES.home);
        localStorage?.removeItem("nafath_verified");
        formik.resetForm();
      },
      (err: ErrorResponse) => {
        console.log(err);
        ErrorToast({
          error: {
            message: err.message,
            errors: err.errors,
          },
        });
      },
      () => {
        setIsLoading(false);
      }
    ),
  });

  const togglePasswordVisibility = () => {
    if (!formik.values.password) return;
    setShowPassword(!showPassword);
  };

  return (
    <div className="flex flex-col gap-4 mt-5 w-full">
      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col gap-4 mt-5 w-full"
      >
        <InputField
          label="البريد الإلكتروني"
          placeholder="البريد الإلكتروني"
          icon={
            <IoMail
              className={`${formik.values.email ? "text-[#1B1B1B]" : "text-[#C7DCD8]"
                } text-3xl`}
            />
          }
          name="email"
          value={formik.values.email.trim()}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email ? formik.errors.email : undefined}
          className="min-w-auto w-full"

        />
        <div className="flex flex-col gap-1">
          <InputField
            label="كلمة المرور"
            placeholder="كلمة المرور"
            type={showPassword ? "text" : "password"}
            icon={
              <button
                type="button"
                onClick={togglePasswordVisibility}
                className="focus:outline-none"
              >
                {showPassword ? (
                  <IoMdEye
                    className={`${formik.values.password
                      ? "text-[#1B1B1B]"
                      : "text-[#C7DCD8]"
                      } text-3xl`}
                  />
                ) : (
                  <IoMdEyeOff
                    className={`${formik.values.password
                      ? "text-[#1B1B1B]"
                      : "text-[#C7DCD8]"
                      } text-3xl`}
                  />
                )}
              </button>
            }
            name="password"
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.password ? formik.errors.password : undefined}
            className="min-w-auto w-full"
          />
          <Link to={AUTH_ROUTES.forgotPassword}>
            <span className="text-[#1B1B1B] font-medium pt-0 pb-2  mr-2 text-[16px] leading-[100%]">
              نسيت كلمة المرور ؟
            </span>
          </Link>
        </div>
        <Button
          type="submit"
          className="bg-primaryGreen text-white w-full pb-5 pt-3 rounded-[22px] font-medium text-[20px] md:text-[28px] leading-[100%]"
        >
          {isLoading ? <Spinner color="white" /> : "تسجيل الدخول"}
        </Button>
        <div className="flex items-center justify-center mt-3">
          <span className="text-[#767676] font-medium  mr-2 text-[18px] leading-[100%]">
            لا تملك حساب ؟
          </span>
          <Link
            to={AUTH_ROUTES.register}
            onClick={() => dispatch(registerInfoHandler(""))}
          >
            <span className="text-[#AF8C2E] font-medium   mr-2 text-[18px] leading-[100%]">
              إنشاء حساب
            </span>
          </Link>
        </div>
      </form>
      <div className="flex gap-0">
        <p className="text-yellow-400  font-medium  mr-2 text-[20px] leading-[100%] cursor-pointer  underline  " onClick={() => setShowPrivacyModal(true)}>سياسة الخصوصية</p>
        <p className="text-black  font-medium  mr-2 text-[20px] leading-[100%] cursor-pointer  underline  " onClick={() => setShowPrivacyModal(true)}>و</p>
        <p className="text-yellow-400 font-medium  mr-2 text-[20px] leading-[100%] cursor-pointer underline" onClick={() => setShowTermsModal(true)}>الشروط والأحكام</p>
      </div>
      {showPrivacyModal &&
        <PrivacyPolicyModal
          isOpen={showPrivacyModal}
          onClose={() => setShowPrivacyModal(false)}
        />}

      {showTermsModal &&
        <TermsOfUseModal
          isOpen={showTermsModal}
          onClose={() => setShowTermsModal(false)}
        />}
    </div>
  );
}


export default Login;