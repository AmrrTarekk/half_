import CustomDisplayBox from "@components/CustomDisplayBox";
import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import HelmetContainer from "@HOC/HelmetContainer";
import { ACCOUNT_ROUTES } from "@routes/routes";
import InputField from "@components/UI/InputField";
import Button from "@components/UI/button";
import { useFormik } from "formik";
import { useState } from "react";
import { BiSupport } from "react-icons/bi";
import { MdTitle, MdDescription } from "react-icons/md";
import { catchAsync, type ErrorResponse } from "@utils/catchAsync";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { ACCOUNT_API } from "@utils/apis";
import { useToast } from "@hooks/useToast";
import Spinner from "@components/UI/Spinner";
import { supportValidation } from "@features/Account/schema/supportValidation";

function Support() {
  const [isLoading, setIsLoading] = useState(false);
  const { SuccessToast, ErrorToast } = useToast();

  const formik = useFormik({
    initialValues: {
      title: "",
      description: "",
    },
    validationSchema: supportValidation,
    onSubmit: catchAsync(
      async (values: { title: string; description: string }) => {
        setIsLoading(true);
        await axiosDefaultRow.post(ACCOUNT_API.supportStore, {
          title: values.title,
          description: values.description,
        });

        SuccessToast({
          message: "تم إرسال طلب الدعم بنجاح",
          redirect: ACCOUNT_ROUTES.account,
          duration: 1000,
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

  return (
    <HelmetContainer title={"الدعم الفني"}>
      <div className="flex flex-col w-full h-full min-h-screen gap-[3dvh]">
        <BreadCrumbUI
          path={[
            { label: "حسابي", href: ACCOUNT_ROUTES.account },
            { label: "الدعم الفني", href: ACCOUNT_ROUTES.support },
          ]}
        />
        <CustomDisplayBox>
          <div className="p-6">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-primaryGreen/10 rounded-full mb-4">
                <BiSupport className="w-8 h-8 text-primaryGreen" />
              </div>
              <h2 className="text-2xl font-bold text-[#1B1B1B] mb-2">
                الدعم الفني
              </h2>
              <p className="text-gray-600 text-lg">
                نحن هنا لمساعدتك. يرجى ملء النموذج أدناه وسنتواصل معك قريباً
              </p>
            </div>

            <form
              onSubmit={formik.handleSubmit}
              className="flex flex-col gap-6 max-w-2xl mx-auto"
            >
              <InputField
                label="العنوان"
                placeholder="اكتب عنوان طلب الدعم"
                icon={
                  <MdTitle
                    className={`${
                      formik.values.title ? "text-[#313131]" : "text-[#C7DCD8]"
                    } text-3xl`}
                  />
                }
                name="title"
                value={formik.values.title}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.title ? formik.errors.title : undefined}
              />

              <div className="flex flex-col gap-2">
                <div
                  className={`flex justify-between items-start border border-primaryGreen rounded-[22px] px-3 py-2 relative ${
                    formik.touched.description && formik.errors.description
                      ? "!border-red-500"
                      : ""
                  }`}
                >
                  <span className="absolute right-5 top-0 -translate-y-1/2 text-[#1B1B1B] font-medium bg-white px-1 pb-2 rounded-full">
                    الوصف
                  </span>
                  <textarea
                    placeholder="اكتب وصف تفصيلي لطلب الدعم"
                    className="border-none outline-none w-full py-2 rounded-[22px] px-3 min-h-[120px] resize-vertical resize-none "
                    name="description"
                    value={formik.values.description}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    rows={5}
                  />
                  <div className="flex-shrink-0 mt-2">
                    <MdDescription
                      className={`${
                        formik.values.description
                          ? "text-[#313131]"
                          : "text-[#C7DCD8]"
                      } text-3xl`}
                    />
                  </div>
                </div>
                <p className="text-sm text-red-500 px-3">
                  {formik.touched.description ? formik.errors.description : ""}
                </p>
              </div>

              <div className="flex justify-center mt-4">
                <Button
                  type="submit"
                  disabled={isLoading || !formik.isValid}
                  className="min-w-[200px] flex items-center justify-center gap-2 bg-primaryGreen pb-5 pt-3 rounded-[22px] text-white leading-[100%]  hover:bg-primaryGreen/90"
                >
                  {isLoading ? (
                    <>
                      <Spinner color="white" />
                      جاري الإرسال...
                    </>
                  ) : (
                    "إرسال طلب الدعم"
                  )}
                </Button>
              </div>
            </form>

            <div className="mt-8 p-6 bg-gray-50 rounded-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
                نصائح لطلب دعم أفضل
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3 space-x-reverse">
                  <div className="w-6 h-6 bg-primaryGreen/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primaryGreen text-sm font-bold">
                      1
                    </span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">
                      كن واضحاً ومحدداً
                    </h4>
                    <p className="text-sm text-gray-600">
                      اكتب عنوان واضح يلخص مشكلتك أو استفسارك
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 space-x-reverse">
                  <div className="w-6 h-6 bg-primaryGreen/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-primaryGreen text-sm font-bold">
                      2
                    </span>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-800 mb-1">
                      قدم تفاصيل كافية
                    </h4>
                    <p className="text-sm text-gray-600">
                      اشرح المشكلة بالتفصيل مع ذكر الخطوات المتبعة
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CustomDisplayBox>
      </div>
    </HelmetContainer>
  );
}

export default Support;
