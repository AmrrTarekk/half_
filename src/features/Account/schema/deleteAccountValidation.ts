import * as Yup from "yup";

export const deleteAccountValidation = Yup.object({
  currentPassword: Yup.string().required("كلمة المرور الحالية مطلوبة"),
});
