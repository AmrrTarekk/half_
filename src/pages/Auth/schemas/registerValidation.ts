import * as Yup from "yup";

export const registerValidation = Yup.object({
  name: Yup.string()
    .required("الاسم مطلوب")
    .min(3, "الاسم يجب أن يكون 3 أحرف على الأقل")
    .max(50, "الاسم يجب أن لا يتجاوز 50 حرف"),

  phoneNumber: Yup.string()
    .required("رقم الجوال مطلوب")
    .matches(/^[0-9]+$/, "يجب إدخال أرقام فقط")
    .test("length", "رقم الجوال يجب أن يكون 10 أرقام", (value) => {
      if (!value) return false;
      // Remove 966 if present to check the actual length
      const cleanNumber = value.startsWith("966") ? value.slice(3) : value;
      return cleanNumber.length === 10;
    }),

  email: Yup.string()
    .email("البريد الإلكتروني غير صالح")
    .required("البريد الإلكتروني مطلوب"),

  password: Yup.string()
    .required("الرقم السري مطلوب")
    .min(8, "يجب أن تكون كلمة المرور 8 أحرف أو أكثر")
    .matches(/[a-z]/, "يجب أن تحتوي كلمة المرور على حرف صغير واحد على الأقل")
    .matches(/[A-Z]/, "يجب أن تحتوي كلمة المرور على حرف كبير واحد على الأقل")
    .matches(/\d/, "يجب أن تحتوي كلمة المرور على رقم واحد على الأقل")
    .matches(
      /[!@#$&*~]/,
      "يجب أن تحتوي كلمة المرور على رمز خاص مثل ! أو @ أو #"
    ),

  confirmPassword: Yup.string()
    .required("تأكيد كلمة المرور مطلوب")
    .oneOf([Yup.ref("password")], "كلمة المرور غير متطابقة"),

  acceptTerms: Yup.boolean()
    .oneOf([true], "يجب الموافقة على شروط الاستخدام وسياسة الخصوصية")
    .required("يجب الموافقة على شروط الاستخدام وسياسة الخصوصية"),
});
