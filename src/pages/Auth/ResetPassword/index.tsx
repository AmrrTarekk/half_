import Button from "@components/UI/button";
import InputField from "@components/UI/InputField";
import { AUTH_ROUTES } from "@routes/auth";
import { catchAsync, type ErrorResponse } from "@utils/catchAsync";
import { useFormik } from "formik";
import { useState } from "react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { Link } from "react-router-dom";
import { resetPasswordValidation } from "../schemas/resetPasswordSchema";
import { AUTH_API } from "@utils/apis";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { useToast } from "@hooks/useToast";
import Spinner from "@components/UI/Spinner";
import { useAppSelector } from "@redux/store";

function ResetPassword() {
  const { forgotPasswordEmail, forgotPasswordCode } = useAppSelector(
    (state) => state.Login
  );
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { SuccessToast, ErrorToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  const formik = useFormik({
    initialValues: {
      password: "",
      confirmPassword: "",
    },
    validationSchema: resetPasswordValidation,
    onSubmit: catchAsync(
      async (values: { password: string; confirmPassword: string }) => {
        setIsLoading(true);
        const { data } = await axiosDefaultRow.post(AUTH_API.resetPassword, {
          email: forgotPasswordEmail,
          code: forgotPasswordCode,
          password: values.password,
          password_confirmation: values.confirmPassword,
        });
        SuccessToast({
          message: data.message,
          redirect: AUTH_ROUTES.login,
        });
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

  return (
    <form
      onSubmit={formik.handleSubmit}
      className="flex flex-col gap-4 mt-5 w-full"
    >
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
                className={`${
                  formik.values.password ? "text-[#313131]" : "text-[#C7DCD8]"
                } text-3xl`}
              />
            ) : (
              <IoMdEyeOff
                className={`${
                  formik.values.password ? "text-[#313131]" : "text-[#C7DCD8]"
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
      />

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
                className={`${
                  formik.values.confirmPassword
                    ? "text-[#313131]"
                    : "text-[#C7DCD8]"
                } text-3xl`}
              />
            ) : (
              <IoMdEyeOff
                className={`${
                  formik.values.confirmPassword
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
      />

      <Button
        type="submit"
        className="bg-primaryGreen text-white w-full pb-5 pt-3   rounded-[22px] font-medium text-[20px] md:text-[28px] leading-[100%]"
      >
        {isLoading ? <Spinner color="white" /> : "إرسال"}
      </Button>
      <div className="flex items-center justify-center mt-3">
        <Link to={AUTH_ROUTES.login}>
          <span className="text-[#AF8C2E] font-medium   mr-2 text-[18px] leading-[100%]">
            العودة الى تسجيل الدخول
          </span>
        </Link>
      </div>
    </form>
  );
}

export default ResetPassword;
