import { useFormik } from "formik";
import { forgetPasswordValidation } from "../schemas/forgetPasswordSchema";
import { catchAsync, type ErrorResponse } from "@utils/catchAsync";
import InputField from "@components/UI/InputField";
import { IoMail } from "react-icons/io5";
import Button from "@components/UI/button";
import { Link, useNavigate } from "react-router-dom";
import { AUTH_ROUTES } from "@routes/auth";
import { useAppDispatch } from "@redux/store";
import { forgotPasswordEmailHandler } from "@redux/reducers/login";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { AUTH_API } from "@utils/apis";
import { useToast } from "@hooks/useToast";
import Spinner from "@components/UI/Spinner";
import { useState } from "react";

function ForgetPassword() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { SuccessToast, ErrorToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const formik = useFormik({
    initialValues: {
      email: "",
    },
    validationSchema: forgetPasswordValidation,
    onSubmit: catchAsync(
      async (values: { email: string }) => {
        setIsLoading(true);
        const { data } = await axiosDefaultRow.post(AUTH_API.forgotPassword, {
          email: values.email,
        });
        SuccessToast({
          message: data.message,
        });
        dispatch(forgotPasswordEmailHandler({ email: values.email }));
        navigate(AUTH_ROUTES.forgotPasswordOTP);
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
      className="flex flex-col gap-4 md:mt-5 w-full"
    >
      <InputField
        label="البريد الإلكتروني"
        placeholder="البريد الإلكتروني"
        icon={
          <IoMail
            className={`${
              formik.values.email ? "text-[#313131]" : "text-[#C7DCD8]"
            } text-3xl`}
          />
        }
        name="email"
        value={formik.values.email}
        onChange={formik.handleChange}
        onBlur={formik.handleBlur}
        error={formik.touched.email ? formik.errors.email : undefined}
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

export default ForgetPassword;
