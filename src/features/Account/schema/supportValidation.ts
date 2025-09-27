import * as Yup from "yup";

export const supportValidation = Yup.object({
  title: Yup.string()
    .required("العنوان مطلوب")
    .min(5, "العنوان يجب أن يكون 5 أحرف على الأقل")
    .max(100, "العنوان يجب أن لا يتجاوز 100 حرف"),

  description: Yup.string()
    .required("الوصف مطلوب")
    .min(10, "الوصف يجب أن يكون 10 أحرف على الأقل")
    .max(1000, "الوصف يجب أن لا يتجاوز 1000 حرف"),
});
