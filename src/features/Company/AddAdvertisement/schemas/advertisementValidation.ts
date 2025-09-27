import * as Yup from "yup";

export const advertisementValidation = Yup.object({
  type: Yup.string().required("نوع العقار مطلوب"),

  category_id: Yup.number()
    .required("فئة العقار مطلوبة")
    .positive("يجب اختيار فئة صحيحة"),

  city_id: Yup.number()
    .required("المدينة مطلوبة")
    .positive("يجب اختيار مدينة صحيحة"),

  neighbourhood_id: Yup.number()
    .required("الحي مطلوب")
    .positive("يجب اختيار حي صحيح"),

  price: Yup.number()
    .required("السعر مطلوب")
    .positive("السعر يجب أن يكون أكبر من صفر")
    .min(1000, "السعر يجب أن يكون 1000 ريال على الأقل"),

  total_area: Yup.string()
    .required("المساحة الإجمالية مطلوبة")
    .matches(/^\d+(\.\d+)?$/, "يجب إدخال رقم صحيح للمساحة"),

  real_estate_age: Yup.string().required("عمر العقار مطلوب"),

  real_estate_property: Yup.string().required("نوع الملكية مطلوب"),

  description: Yup.string()
    .required("الوصف مطلوب")
    .min(10, "الوصف يجب أن يكون 10 أحرف على الأقل")
    .max(1000, "الوصف يجب أن لا يتجاوز 1000 حرف"),

  bedrooms_number: Yup.number()
    .min(0, "عدد غرف النوم لا يمكن أن يكون سالب")
    .max(20, "عدد غرف النوم لا يمكن أن يتجاوز 20"),

  bathrooms_number: Yup.number()
    .min(0, "عدد دورات المياه لا يمكن أن يكون سالب")
    .max(20, "عدد دورات المياه لا يمكن أن يتجاوز 20"),

  reception_and_sitting_rooms_number: Yup.number()
    .min(0, "عدد غرف الاستقبال لا يمكن أن يكون سالب")
    .max(20, "عدد غرف الاستقبال لا يمكن أن يتجاوز 20"),

  street_width: Yup.number()
    .required("عرض الشارع مطلوب")
    .positive("عرض الشارع يجب أن يكون أكبر من صفر")
    .min(1, "عرض الشارع يجب أن يكون 1 متر على الأقل"),

  surrounding_streets_number: Yup.number()
    .required("عدد الشوارع المحيطة مطلوب")
    .min(1, "عدد الشوارع المحيطة يجب أن يكون 1 على الأقل")
    .max(4, "عدد الشوارع المحيطة لا يمكن أن يتجاوز 4"),

  real_estate_front: Yup.string().required("واجهة العقار مطلوبة"),

  images: Yup.array()
    .min(1, "يجب إضافة صورة واحدة على الأقل")
    .max(10, "لا يمكن إضافة أكثر من 10 صور")
    .required("الصور مطلوبة"),
});
