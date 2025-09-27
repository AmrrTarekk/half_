import { BsFillPersonFill } from "react-icons/bs";
import InputField from "@components/UI/InputField";
import Button from "@components/UI/button";
import Spinner from "@components/UI/Spinner";
import { nafathValidation } from "../schemas/nafathValidation";
import { useToast } from "@hooks/useToast";
import { useFormik } from "formik";
import { catchAsync } from "@utils/catchAsync";
import { nafathApi } from "../api/nafathApi";
import type { ErrorResponse } from "@utils/catchAsync";

type LoginNafathProps = {
    setIsLoading: (isLoading: boolean) => void;
    setView: (view: "login" | "check") => void;
    isLoading: boolean;
    setData: (data: any) => void;
    type: "adv" | "auction";
}

function LoginNafath({ setIsLoading, setView, isLoading, setData, type }: LoginNafathProps) {
    const { SuccessToast, ErrorToast } = useToast();


    const formik = useFormik({
        initialValues: {
            nationalId: "",
        },
        validationSchema: nafathValidation,
        onSubmit: catchAsync(
            async (values: { nationalId: string }) => {
                setIsLoading(true);

                const response = await nafathApi.loginNafath({
                    nationalId: values.nationalId,
                });

                if (!response.success) {
                    ErrorToast({
                        error: {
                            message: response.message,
                            errors: {},
                        },
                    });
                    return;
                }

                if (response.success && response.data) {
                    console.log("nafath_transId", response);

                    setView("check");
                    setData(response.data);
                    SuccessToast({
                        message: "تم إرسال طلب المصادقة بنجاح، يرجى فتح تطبيق نفاذ للمتابعة",
                    });

                }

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
        <form onSubmit={formik.handleSubmit} className="flex flex-col gap-6">
            {/* Header Text */}
            <div className="text-center space-y-3">
                <h2 className="text-lg font-bold text-gray-800">
                    ادخل رقم الهوية
                </h2>
                <p className="text-sm text-gray-600 leading-relaxed">
                    من أجل اضافة {type === "adv" ? "الاعلان" : "المزاد"} يجب تأكيد هويتك عبر النفاذ الوطني
                </p>
            </div>

            {/* National ID Input */}
            <div className="space-y-2">
                <InputField
                    label="رقم بطاقة الأحوال/الإقامة"
                    placeholder="رقم بطاقة الأحوال/الإقامة"
                    type="tel"
                    icon={
                        <BsFillPersonFill
                            className={`${formik.values.nationalId ? "text-[#313131]" : "text-[#C7DCD8]"
                                } text-3xl`}
                        />
                    }
                    name="nationalId"
                    value={formik.values.nationalId}
                    onChange={(e) => {
                        const value = e.target.value;
                        // Only allow numbers
                        if (/^\d*$/.test(value)) {
                            formik.handleChange(e);
                        }
                    }}
                    onBlur={formik.handleBlur}
                    error={formik.touched.nationalId ? formik.errors.nationalId : undefined}
                    className="min-w-auto w-full"
                    dir="rtl"
                />
            </div>

            {/* Submit Button */}
            <Button
                type="submit"
                disabled={isLoading}
                className="bg-primaryGreen text-white w-full py-4 rounded-[22px] font-medium text-lg md:text-xl leading-[100%] disabled:opacity-50"
            >
                {isLoading ? <Spinner color="white" /> : "تحقق الهوية"}
            </Button>
        </form>
    )
}

export default LoginNafath