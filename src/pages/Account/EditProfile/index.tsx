import CustomDisplayBox from "@components/CustomDisplayBox";
import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import HelmetContainer from "@HOC/HelmetContainer";
import { ACCOUNT_ROUTES } from "@routes/routes";
import InputField from "@components/UI/InputField";
import Button from "@components/UI/button";
import { useFormik } from "formik";
import { useState } from "react";
import { IoMail } from "react-icons/io5";
import { PiPhoneFill } from "react-icons/pi";
import { BsFillPersonFill } from "react-icons/bs";
import { catchAsync, type ErrorResponse } from "@utils/catchAsync";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { useToast } from "@hooks/useToast";
import Spinner from "@components/UI/Spinner";
import { useAppSelector } from "@redux/store";
import { AUTH_API } from "@utils/apis";
import { editProfileValidation } from "@features/Account/schema/editProfileValidation";

function EditProfile() {
  const { user_info } = useAppSelector((state) => state.Login);
  const [isLoading, setIsLoading] = useState(false);
  const { SuccessToast, ErrorToast } = useToast();

  const formik = useFormik({
    initialValues: {
      name: user_info?.name,
      phoneNumber: user_info?.phone,
      email: user_info?.email,
    },
    validationSchema: editProfileValidation,
    onSubmit: catchAsync(
      async (values: { name: string; phoneNumber: string; email: string }) => {
        setIsLoading(true);
        await axiosDefaultRow.post(AUTH_API.editProfile, {
          name: values.name,
          phone: values.phoneNumber,
          email: values.email,
        });

        SuccessToast({
          message: "تم تحديث البيانات الشخصية بنجاح",
          redirect: ACCOUNT_ROUTES.account,
          duration: 1500,
        });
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

  return (
    <HelmetContainer title={"تعديل حسابي"}>
      <div className="flex flex-col w-full h-full min-h-screen gap-[3dvh]">
        <BreadCrumbUI
          path={[
            { label: "حسابي", href: ACCOUNT_ROUTES.account },
            { label: "تعديل حسابي", href: ACCOUNT_ROUTES.editProfile },
          ]}
        />
        <CustomDisplayBox className="p-0">
          <div className="p-6">
            <h2 className="text-2xl font-bold text-[#1B1B1B] mb-6 text-center">
              تعديل حسابي
            </h2>

            <form
              onSubmit={formik.handleSubmit}
              className="flex flex-col gap-4 mt-5 w-full max-w-md mx-auto"
            >
              <InputField
                label="الاسم الثلاثي"
                placeholder="الاسم الثلاثي"
                icon={
                  <BsFillPersonFill
                    className={`${
                      formik.values.name ? "text-[#313131]" : "text-[#C7DCD8]"
                    } text-3xl`}
                  />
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
                    className={`${
                      formik.values.phoneNumber
                        ? "text-[#313131]"
                        : "text-[#C7DCD8]"
                    } text-3xl`}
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
                  formik.touched.phoneNumber
                    ? formik.errors.phoneNumber
                    : undefined
                }
                className="min-w-auto w-full"
              />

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
                className="min-w-auto w-full"
              />

              <Button
                type="submit"
                className="bg-primaryGreen text-white w-full pb-5 pt-3 rounded-[22px] font-medium text-[20px] md:text-[28px] leading-[100%] mt-4"
                disabled={isLoading}
              >
                {isLoading ? <Spinner color="white" /> : "حفظ التغييرات"}
              </Button>
            </form>
          </div>
        </CustomDisplayBox>
      </div>
    </HelmetContainer>
  );
}

export default EditProfile;
