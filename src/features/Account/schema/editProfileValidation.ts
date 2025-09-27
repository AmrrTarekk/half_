import * as Yup from "yup";

export const editProfileValidation = Yup.object({
  name: Yup.string()
    .required("الاسم مطلوب")
    .min(3, "الاسم يجب أن يكون 3 أحرف على الأقل")
    .max(50, "الاسم يجب أن لا يتجاوز 50 حرف"),

  phoneNumber: Yup.string()
    .required("رقم الجوال مطلوب")
    .matches(/^[0-9]+$/, "يجب إدخال أرقام فقط")
    .test("length", "رقم الجوال يجب أن يكون 10 أرقام", (value) => {
      if (!value) return false;
      const cleanNumber = value.startsWith("966") ? value.slice(3) : value;
      return cleanNumber.length === 10;
    }),

  email: Yup.string()
    .email("البريد الإلكتروني غير صالح")
    .required("البريد الإلكتروني مطلوب"),
});
