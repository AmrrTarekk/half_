import { ACCOUNT_ROUTES } from "@routes/routes";
import { useState } from "react";
import { useFormik } from "formik";
import { IoMdEye, IoMdEyeOff } from "react-icons/io";

import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import HelmetContainer from "@HOC/HelmetContainer";
import CustomDisplayBox from "@components/CustomDisplayBox";
import InputField from "@components/UI/InputField";
import Button from "@components/UI/button";
import ConfirmationModal from "@components/UI/ConfirmationModal";
import { deleteAccountValidation } from "@features/Account/schema/deleteAccountValidation";
import { catchAsync, type ErrorResponse } from "@utils/catchAsync";
import { useToast } from "@hooks/useToast";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { AUTH_API } from "@utils/apis";
import { AUTH_ROUTES } from "@routes/auth";
import { logout } from "@redux/actions/logout";

function DeleteAccount() {
  const [showPassword, setShowPassword] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { SuccessToast, ErrorToast } = useToast();

  const formik = useFormik({
    initialValues: {
      currentPassword: "",
    },
    validationSchema: deleteAccountValidation,
    onSubmit: (values) => {
      if (formik.isValid && values.currentPassword) {
        setIsModalOpen(true);
      }
    },
  });

  const handleDeleteAccount = catchAsync(
    async () => {
      setIsLoading(true);
      await axiosDefaultRow.delete(AUTH_API.deleteAccount, {
        data: {
          password: formik.values.currentPassword,
        },
      });
      logout();

      SuccessToast({
        message: "تم حذف حسابك بنجاح",
        redirect: AUTH_ROUTES.login,
        duration: 2000,
      });
    },
    (err: ErrorResponse) => {
      ErrorToast({
        error: {
          message: err?.message || "حدث خطأ أثناء حذف الحساب",
          errors: err?.errors,
        },
      });
    },
    () => {
      setIsLoading(false);
      setIsModalOpen(false);
    }
  );

  const togglePasswordVisibility = () => {
    if (!formik.values.currentPassword) return;
    setShowPassword(!showPassword);
  };

  const handleModalClose = () => {
    if (!isLoading) {
      setIsModalOpen(false);
    }
  };

  return (
    <>
      <ConfirmationModal
        isOpen={isModalOpen}
        onClose={handleModalClose}
        onConfirm={handleDeleteAccount}
        title="تأكيد حذف الحساب"
        message="هل أنت متأكد من رغبتك في حذف حسابك؟ هذا الإجراء لا يمكن التراجع عنه وسيتم فقدان جميع بياناتك نهائياً."
        confirmText="نعم، احذف حسابي"
        cancelText="إلغاء"
        isLoading={isLoading}
      />

      <HelmetContainer title={"حذف حسابي"}>
        <div className="flex flex-col w-full h-full min-h-screen gap-[3dvh]">
          <BreadCrumbUI
            path={[
              { label: "حسابي", href: ACCOUNT_ROUTES.account },
              { label: "حذف حسابي", href: ACCOUNT_ROUTES.deleteAccount },
            ]}
          />
          <CustomDisplayBox className="p-0">
            <div className="p-6">
              <h2 className="text-2xl font-bold text-[#1B1B1B] mb-6 text-center">
                حذف حسابي
              </h2>

              <div className="max-w-md mx-auto">
                <div className="bg-red-50 border border-red-200 rounded-[22px] p-4 mb-6">
                  <h3 className="text-red-800 font-semibold mb-2">تحذير مهم</h3>
                  <p className="text-red-700 text-sm leading-relaxed">
                    حذف حسابك سيؤدي إلى فقدان جميع بياناتك بشكل نهائي ولا يمكن
                    استرداد هذه العملية. يرجى التأكد من رغبتك في المتابعة.
                  </p>
                </div>

                <form
                  onSubmit={formik.handleSubmit}
                  className="flex flex-col gap-6"
                >
                  <InputField
                    label="كلمة المرور الحالية"
                    placeholder="أدخل كلمة المرور الحالية للتأكيد"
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

                  <Button
                    type="submit"
                    className="bg-red-500 hover:bg-red-600 text-white w-full pb-5 pt-3 rounded-[22px] font-medium text-[20px] md:text-[28px] leading-[100%] mt-4 transition-colors"
                    disabled={!formik.isValid || !formik.values.currentPassword}
                  >
                    حذف حسابي
                  </Button>
                </form>
              </div>
            </div>
          </CustomDisplayBox>
        </div>
      </HelmetContainer>
    </>
  );
}

export default DeleteAccount;
