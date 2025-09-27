import HelmetContainer from "@HOC/HelmetContainer";
import CustomDisplayBox from "@components/CustomDisplayBox";
import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import { ACCOUNT_ROUTES } from "@routes/routes";
import InputField from "@components/UI/InputField";
import Button from "@components/UI/button";
import { useFormik } from "formik";
import { useState } from "react";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";
import { changePasswordValidation } from "../../../features/Account/schema/changePasswordValidation";
import { catchAsync, type ErrorResponse } from "@utils/catchAsync";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { AUTH_API } from "@utils/apis";
import { useToast } from "@hooks/useToast";
import Spinner from "@components/UI/Spinner";

function ChangePassword() {
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { SuccessToast, ErrorToast } = useToast();

  const formik = useFormik({
    initialValues: {
      currentPassword: "",
      newPassword: "",
      confirmNewPassword: "",
    },
    validationSchema: changePasswordValidation,
    onSubmit: catchAsync(
      async (values: {
        currentPassword: string;
        newPassword: string;
        confirmNewPassword: string;
      }) => {
        setIsLoading(true);
        await axiosDefaultRow.post(AUTH_API.changePassword, {
          old_password: values.currentPassword,
          password: values.newPassword,
          password_confirmation: values.confirmNewPassword,
        });

        SuccessToast({
          message: "تم تغيير كلمة المرور بنجاح",
          redirect: ACCOUNT_ROUTES.account,
          duration: 1500,
        });
        formik.resetForm();
      },
      (err: ErrorResponse) => {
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

  const toggleCurrentPasswordVisibility = () => {
    if (!formik.values.currentPassword) return;
    setShowCurrentPassword(!showCurrentPassword);
  };

  const toggleNewPasswordVisibility = () => {
    if (!formik.values.newPassword) return;
    setShowNewPassword(!showNewPassword);
  };

  const toggleConfirmNewPasswordVisibility = () => {
    if (!formik.values.confirmNewPassword) return;
    setShowConfirmNewPassword(!showConfirmNewPassword);
  };

  return (
    <HelmetContainer title={"تغيير كلمة المرور"}>
      <div className="flex flex-col w-full h-full min-h-screen gap-[3dvh]">
        <BreadCrumbUI
          path={[
            { label: "حسابي", href: ACCOUNT_ROUTES.account },
            { label: "تغيير كلمة المرور", href: ACCOUNT_ROUTES.changePassword },
          ]}
        />
        <CustomDisplayBox className="p-0">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-[#1B1B1B] mb-6 text-center">
              تغيير كلمة المرور
            </h2>

            <form
              onSubmit={formik.handleSubmit}
              className="flex flex-col gap-6 max-w-md mx-auto"
            >
              <InputField
                label="كلمة المرور الحالية"
                placeholder="أدخل كلمة المرور الحالية"
                type={showCurrentPassword ? "text" : "password"}
                icon={
                  <button
                    type="button"
                    onClick={toggleCurrentPasswordVisibility}
                    className="focus:outline-none"
                  >
                    {showCurrentPassword ? (
                      <IoMdEye
                        className={`${
                          formik.values.currentPassword
                            ? "text-[#313131]"
                            : "text-[#C7DCD8]"
                        } text-3xl`}
                      />
                    ) : (
                      <IoMdEyeOff
                        className={`${
                          formik.values.currentPassword
                            ? "text-[#313131]"
                            : "text-[#C7DCD8]"
                        } text-3xl`}
                      />
                    )}
                  </button>
                }
                name="currentPassword"
                value={formik.values.currentPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.currentPassword
                    ? formik.errors.currentPassword
                    : undefined
                }
                className="min-w-auto w-full"
              />

              <InputField
                label="كلمة المرور الجديدة"
                placeholder="أدخل كلمة المرور الجديدة"
                type={showNewPassword ? "text" : "password"}
                icon={
                  <button
                    type="button"
                    onClick={toggleNewPasswordVisibility}
                    className="focus:outline-none"
                  >
                    {showNewPassword ? (
                      <IoMdEye
                        className={`${
                          formik.values.newPassword
                            ? "text-[#313131]"
                            : "text-[#C7DCD8]"
                        } text-3xl`}
                      />
                    ) : (
                      <IoMdEyeOff
                        className={`${
                          formik.values.newPassword
                            ? "text-[#313131]"
                            : "text-[#C7DCD8]"
                        } text-3xl`}
                      />
                    )}
                  </button>
                }
                name="newPassword"
                value={formik.values.newPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.newPassword
                    ? formik.errors.newPassword
                    : undefined
                }
                className="min-w-auto w-full"
              />

              <InputField
                label="تأكيد كلمة المرور الجديدة"
                placeholder="أعد إدخال كلمة المرور الجديدة"
                type={showConfirmNewPassword ? "text" : "password"}
                icon={
                  <button
                    type="button"
                    onClick={toggleConfirmNewPasswordVisibility}
                    className="focus:outline-none"
                  >
                    {showConfirmNewPassword ? (
                      <IoMdEye
                        className={`${
                          formik.values.confirmNewPassword
                            ? "text-[#313131]"
                            : "text-[#C7DCD8]"
                        } text-3xl`}
                      />
                    ) : (
                      <IoMdEyeOff
                        className={`${
                          formik.values.confirmNewPassword
                            ? "text-[#313131]"
                            : "text-[#C7DCD8]"
                        } text-3xl`}
                      />
                    )}
                  </button>
                }
                name="confirmNewPassword"
                value={formik.values.confirmNewPassword}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={
                  formik.touched.confirmNewPassword
                    ? formik.errors.confirmNewPassword
                    : undefined
                }
                className="min-w-auto w-full"
              />

              <Button
                type="submit"
                className="bg-primaryGreen text-white w-full pb-5 pt-3 rounded-[22px] font-medium text-[20px] md:text-[28px] leading-[100%] mt-4"
                disabled={isLoading}
              >
                {isLoading ? <Spinner color="white" /> : "تغيير كلمة المرور"}
              </Button>
            </form>
          </div>
        </CustomDisplayBox>
      </div>
    </HelmetContainer>
  );
}

export default ChangePassword;
