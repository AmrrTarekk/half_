import * as Yup from "yup";

export const resetPasswordValidation = Yup.object().shape({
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
});
