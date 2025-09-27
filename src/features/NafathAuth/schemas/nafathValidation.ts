import * as Yup from "yup";

export const nafathValidation = Yup.object({
    nationalId: Yup.string()
        .required("رقم الهوية مطلوب")
        .matches(/^[0-9]+$/, "يجب إدخال أرقام فقط")
        .test("length", "رقم الهوية يجب أن يكون 10 أرقام", (value) => {
            if (!value) return false;
            return value.length === 10;
        })
        .test("starts-with-1", "يجب أن يبدأ الرقم بـ 1", (value) => {
            if (!value) return false;
            return value.startsWith("1");
        }),
}); 