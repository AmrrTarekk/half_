import * as Yup from "yup";

export const auctionValidation = Yup.object({
  type: Yup.string().required("نوع المزاد مطلوب"),
  city_id: Yup.string().required("المدينة مطلوبة"),
  total_area: Yup.number()
    .required("المساحة مطلوبة")
    .positive("يجب أن تكون المساحة رقمًا موجبًا"),
  start_date: Yup.date().required("تاريخ البدء مطلوب"),
  end_date: Yup.date()
    .required("تاريخ الانتهاء مطلوب")
    .min(Yup.ref("start_date"), "تاريخ الانتهاء يجب أن يكون بعد تاريخ البدء"),
  start_time: Yup.string().required("وقت البدء مطلوب"),
  end_time: Yup.string().required("وقت الانتهاء مطلوب"),
  link: Yup.string().url("يجب أن يكون رابطًا صالحًا").optional(),
  description: Yup.string().required("الوصف مطلوب"),
  video: Yup.array().max(1, "يمكنك تحميل فيديو واحد فقط"),
  images: Yup.array()
    .min(1, "يجب تحميل صورة واحدة على الأقل")
    .max(10, "يمكنك تحميل 10 صور كحد أقصى"),
});
