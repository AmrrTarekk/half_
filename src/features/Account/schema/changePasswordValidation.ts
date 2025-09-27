import * as Yup from "yup";

export const changePasswordValidation = Yup.object({
  currentPassword: Yup.string().required("كلمة المرور الحالية مطلوبة"),

  newPassword: Yup.string()
    .required("كلمة المرور الجديدة مطلوبة")
    .min(8, "يجب أن تكون كلمة المرور 8 أحرف أو أكثر")
    .matches(/[a-z]/, "يجب أن تحتوي كلمة المرور على حرف صغير واحد على الأقل")
    .matches(/[A-Z]/, "يجب أن تحتوي كلمة المرور على حرف كبير واحد على الأقل")
    .matches(/\d/, "يجب أن تحتوي كلمة المرور على رقم واحد على الأقل")
    .matches(
      /[!@#$&*~]/,
      "يجب أن تحتوي كلمة المرور على رمز خاص مثل ! أو @ أو #"
    ),

  confirmNewPassword: Yup.string()
    .required("تأكيد كلمة المرور الجديدة مطلوب")
    .oneOf([Yup.ref("newPassword")], "كلمة المرور غير متطابقة"),
});
