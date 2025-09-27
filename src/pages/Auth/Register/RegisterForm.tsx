import Button from "@components/UI/button";
import InputField from "@components/UI/InputField";
import { AUTH_ROUTES } from "@routes/auth";
import { catchAsync, type ErrorResponse } from "@utils/catchAsync";
import { useFormik } from "formik";
import { useState } from "react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { IoMail } from "react-icons/io5";
import { Link, useNavigate } from "react-router-dom";
import { PiPhoneFill } from "react-icons/pi";
import { BsFillBuildingsFill } from "react-icons/bs";
import { BsFillPersonFill } from "react-icons/bs";
import { IoArrowBack } from "react-icons/io5";
import { registerValidation } from "../schemas/registerValidation";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { AUTH_API } from "@utils/apis";
import { useToast } from "@hooks/useToast";
import Spinner from "@components/UI/Spinner";
import PrivacyPolicyModal from "@components/UI/PrivacyPolicyModal";
import TermsOfUseModal from "@components/UI/TermsOfUseModal";
import CustomCheckbox from "@components/UI/CustomCheckbox";

type Props = {
  client?: boolean;
};

function RegisterForm({ client = false }: Props) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [showTermsModal, setShowTermsModal] = useState(false);
  const { SuccessToast, ErrorToast } = useToast();
  const navigate = useNavigate();

  const formik = useFormik({
    initialValues: {
      name: "",
      phoneNumber: "",
      email: "",
      password: "",
      confirmPassword: "",
      acceptTerms: false,
    },
    validationSchema: registerValidation,
    onSubmit: catchAsync(
      async (values: {
        name: string;
        phoneNumber: string;
        email: string;
        password: string;
        confirmPassword: string;
      }) => {
        setIsLoading(true);
        await axiosDefaultRow.post(AUTH_API.register, {
          name: values.name,
          phone: values.phoneNumber,
          email: values.email,
          password: values.password,
          password_confirmation: values.confirmPassword,
          account_type: client ? "user" : "company",
        });

        SuccessToast({
          message: "تم إنشاء الحساب بنجاح",
          redirect: AUTH_ROUTES.login,
          duration: 2000,
        });
        localStorage?.removeItem("nafath_verified");
        formik.resetForm();
      },
      (err: ErrorResponse) => {
        ErrorToast({
          error: {
            message: err.message,
            errors: err.errors,
          },
          duration: 3000,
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
  const toggleConfirmPasswordVisibility = () => {
    if (!formik.values.confirmPassword) return;
    setShowConfirmPassword(!showConfirmPassword);
  };
  return (
    <>
      <form
        onSubmit={formik.handleSubmit}
        className="flex flex-col gap-4 mt-5 w-full"
      >
        <InputField
          label={client ? "الاسم الثلاثي" : "اسم الشركة /المكتب"}
          placeholder={client ? "الاسم الثلاثي" : "اسم الشركة /المكتب"}
          icon={
            client ? (
              <BsFillPersonFill
                className={`${formik.values.name ? "text-[#313131]" : "text-[#C7DCD8]"
                  } text-3xl `}
              />
            ) : (
              <BsFillBuildingsFill
                className={`${formik.values.name ? "text-[#313131]" : "text-[#C7DCD8]"
                  } text-3xl `}
              />
            )
          }
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.name ? formik.errors.name : undefined}
          className="min-w-auto w-full"
        />
        <InputField
          dir="rtl"
          label="رقم الجوال"
          placeholder="رقم الجوال"
          icon={
            <PiPhoneFill
              className={`${formik.values.phoneNumber ? "text-[#313131]" : "text-[#C7DCD8]"
                } text-3xl `}
            />
          }
          type="tel"
          name="phoneNumber"
          value={formik.values.phoneNumber}
          onChange={(e) => {
            const value = e.target.value;
            if (/^\d*$/.test(value)) {
              formik.handleChange(e);
            }
          }}
          onBlur={formik.handleBlur}
          error={
            formik.touched.phoneNumber ? formik.errors.phoneNumber : undefined
          }
          className="min-w-auto w-full"
        />
        <InputField
          label="البريد الإلكتروني"
          placeholder="البريد الإلكتروني"
          icon={
            <IoMail
              className={`${formik.values.email ? "text-[#313131]" : "text-[#C7DCD8]"
                } text-3xl`}
            />
          }
          name="email"
          value={formik.values.email}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.email ? formik.errors.email : undefined}
          className="min-w-auto w-full"
        />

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
                  className={`${formik.values.password ? "text-[#313131]" : "text-[#C7DCD8]"
                    } text-3xl`}
                />
              ) : (
                <IoMdEyeOff
                  className={`${formik.values.password ? "text-[#313131]" : "text-[#C7DCD8]"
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
        <div className="flex flex-col gap-1">
          <InputField
            label="تأكيد كلمة المرور"
            placeholder="تأكيد كلمة المرور"
            type={showConfirmPassword ? "text" : "password"}
            icon={
              <button
                type="button"
                onClick={toggleConfirmPasswordVisibility}
                className="focus:outline-none"
              >
                {showConfirmPassword ? (
                  <IoMdEye
                    className={`${formik.values.confirmPassword
                      ? "text-[#313131]"
                      : "text-[#C7DCD8]"
                      } text-3xl`}
                  />
                ) : (
                  <IoMdEyeOff
                    className={`${formik.values.confirmPassword
                      ? "text-[#313131]"
                      : "text-[#C7DCD8]"
                      } text-3xl`}
                  />
                )}
              </button>
            }
            name="confirmPassword"
            value={formik.values.confirmPassword}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.confirmPassword
                ? formik.errors.confirmPassword
                : undefined
            }
            className="min-w-auto w-full"
          />
          <div className="flex items-center justify-center mt-3">
            <span className="text-[#767676] font-medium  mr-2 text-[18px] leading-[100%]">
              ملك بالفعل حساب ؟
            </span>
            <Link to={AUTH_ROUTES.login}>
              <span className="text-[#AF8C2E] font-medium   mr-2 text-[18px] leading-[100%]">
                تسجيل الدخول
              </span>
            </Link>
          </div>
        </div>

        {/* Terms and Privacy Policy Checkbox */}
        <div className="flex flex-col gap-2 mt-4">
          <div className="flex items-center gap-3">
            <CustomCheckbox
              id="acceptTerms"
              name="acceptTerms"
              checked={formik.values.acceptTerms}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              className="mt-1"
            />
            <div className="text-[#767676] text-[16px] leading-[140%] flex-1">
              أوافق على{" "}
              <button
                type="button"
                onClick={() => setShowTermsModal(true)}
                className="text-[#AF8C2E] font-medium underline hover:text-[#8B7025] transition-colors"
              >
                شروط الاستخدام
              </button>
              {" "}و{" "}
              <button
                type="button"
                onClick={() => setShowPrivacyModal(true)}
                className="text-[#AF8C2E] font-medium underline hover:text-[#8B7025] transition-colors"
              >
                سياسة الخصوصية
              </button>
            </div>
          </div>
        </div>
        {formik.touched.acceptTerms && formik.errors.acceptTerms && (
          <span className="text-red-500 text-sm mr-8 mt-[-10px]">
            {formik.errors.acceptTerms}
          </span>
        )}
        <Button
          type="submit"
          className="bg-primaryGreen text-white w-full pb-5 pt-3 rounded-[22px] font-medium text-[20px] md:text-[28px] leading-[100%]"
          disabled={isLoading}
        >
          {isLoading ? <Spinner color="white" /> : "إنشــــاء حســـاب"}
        </Button>
        <div className="flex items-center justify-center mt-6">
          <button
            type="button"
            onClick={() => navigate(AUTH_ROUTES.register)}
            className="group flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 text-[#767676] hover:text-[#313131] transition-all duration-300 ease-in-out shadow-sm hover:shadow-md border border-gray-200 hover:border-gray-300 transform hover:scale-105 active:scale-95"
          >
            <span className="font-semibold text-[16px] tracking-wide pb-1">العودة لنوع الحساب</span>
            <IoArrowBack className="text-xl group-hover:-translate-x-1 transition-transform duration-300 ease-in-out" />
          </button>
        </div>
      </form>

      {/* Privacy Policy Modal */}
      <PrivacyPolicyModal
        isOpen={showPrivacyModal}
        onClose={() => setShowPrivacyModal(false)}
      />

      {/* Terms of Use Modal */}
      <TermsOfUseModal
        isOpen={showTermsModal}
        onClose={() => setShowTermsModal(false)}
      />
    </>
  );
}

export default RegisterForm;
