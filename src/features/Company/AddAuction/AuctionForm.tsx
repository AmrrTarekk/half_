import { useFormik } from "formik";
import InputField from "@components/UI/InputField";
import TextAreaField from "@components/UI/TextAreaField";
import ImageUpload from "@components/UI/ImageUpload";
import Button from "@components/UI/button";
import Spinner from "@components/UI/Spinner";
import SelectCity from "./components/SelectCity";
import { catchAsync } from "@utils/catchAsync";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { AUCTIONS_API } from "@utils/apis";
import { HOME_ROUTES } from "@routes/routes";
import { useToast } from "@hooks/useToast";
import {
  FaLink,
  FaCalendarAlt,
  FaClock,
  FaRulerCombined,
} from "react-icons/fa";
import { MdDescription } from "react-icons/md";
import type { TCreateAuctionFormData } from "./types";
import { auctionValidation } from "./schemas/auctionValidation";
import SelectField from "@components/UI/SelectField";
import { BiCategory } from "react-icons/bi";

const propertyTypes = [
  { value: 1, label: "شراء" },
  { value: 2, label: "للبيع" },
];

const auctionTypes = [
  { value: 1, label: "مزاد تجارى" },
  { value: 2, label: "مزاد إنفاذ" },
];

function AuctionForm({
  data,
  loadingCreatingAuction,
  setLoadingCreatingAuction,
}: {
  data: TCreateAuctionFormData | undefined;
  loadingCreatingAuction: boolean;
  setLoadingCreatingAuction: (loadingCreatingAuction: boolean) => void;
}) {
  const { SuccessToast, ErrorToast } = useToast();

  const formik = useFormik({
    initialValues: {
      type: 1,
      auction_type: 1,
      city_id: "",
      city_name: "",
      category_id: "",
      total_area: "",
      start_date: "",
      end_date: "",
      start_time: "",
      end_time: "",
      link: "",
      description: "",
      video: [],
      images: [],
    },
    validationSchema: auctionValidation,
    onSubmit: catchAsync(
      async (values: any) => {
        setLoadingCreatingAuction(true);
        console.log(values);

        // Combine date and time fields
        const startingDate = `${values.start_date} ${values.start_time}:00`;
        const endingDate = `${values.end_date} ${values.end_time}:00`;

        console.log("starting Date:", startingDate);
        console.log("ending Date:", endingDate);

        const formData = new FormData();
        formData.append(
          "type",
          propertyTypes
            .find((type) => type.value === values.type)
            ?.label.replaceAll("لل", "") || ""
        );
        formData.append(
          "auctions_type",
          auctionTypes.find((type) => type.value === values.auction_type)
            ?.label || ""
        );
        formData.append("city_id", values.city_id);
        formData.append("area", values.total_area);
        formData.append("starting_date", startingDate);
        formData.append("ending_date", endingDate);
        formData.append("auction_link", values.link);
        formData.append("notes", values.description);
        formData.append("category_id", values.category_id);

        if (values.video.length > 0) {
          formData.append("video_path", values.video[0]);
        }
        for (let i = 0; i < values.images.length; i++) {
          formData.append("images[]", values.images[i] as Blob);
        }

        await axiosDefaultRow.post(AUCTIONS_API.auctions, formData, {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        });
        localStorage?.removeItem("nafath_verified");
        SuccessToast({
          message: "تم إضافة المزاد بنجاح",
          duration: 1500,
          redirect: HOME_ROUTES.auctions,
        });
      },
      (err) => {
        console.log(err);
        ErrorToast({ message: "حدث خطأ ما" });
      },
      () => {
        setLoadingCreatingAuction(false);
      }
    ),
  });
  return (
    <div className="mx-[5vw] md:mx-[12vw] p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          إضافة مزاد جديد
        </h1>
        <p className="text-gray-600">املأ البيانات التالية لإضافة مزادك</p>
      </div>

      <form onSubmit={formik.handleSubmit} className="space-y-6">
        <div className="flex flex-col md:flex-row gap-6">
          <div className="space-y-3">
            <label className="block text-lg font-medium text-gray-700">
              نوع المزاد
            </label>
            <div className="flex flex-wrap gap-2 bg-white py-2 px-3 rounded-lg border-2 border-primaryGreen w-fit">
              {propertyTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => formik.setFieldValue("type", type.value)}
                  className={`px-4 py-2 rounded-lg transition-all duration-200 ${formik.values.type === type.value
                    ? "bg-primaryGreen text-white shadow-md"
                    : "text-gray-600 hover:text-primaryGreen hover:bg-gray-50"
                    }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <label className="block text-lg font-medium text-gray-700">
              نوع المزاد المراد إضافته
            </label>
            <div className="flex flex-wrap gap-2 bg-white py-2 px-3 rounded-lg border-2 border-primaryGreen w-fit">
              {auctionTypes.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() =>
                    formik.setFieldValue("auction_type", type.value)
                  }
                  className={`px-4 py-2 rounded-lg transition-all duration-200 ${formik.values.auction_type === type.value
                    ? "bg-primaryGreen text-white shadow-md"
                    : "text-gray-600 hover:text-primaryGreen hover:bg-gray-50"
                    }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SelectField
            label="الفئة"
            placeholder="اختر الفئة"
            name="category_id"
            value={formik.values.category_id}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.category_id ? formik.errors.category_id : undefined
            }
            options={
              data?.categories?.map((category) => ({
                value: category.id,
                label: category.name,
              })) || []
            }
            icon={
              <BiCategory
                className={`text-2xl ${formik.values.category_id
                  ? "text-[#313131]"
                  : "text-[#C7DCD8]"
                  }`}
              />
            }
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SelectCity formik={formik} cities={data?.cities || []} />
          <InputField
            type="number"
            label="المساحة (م²)"
            placeholder="أدخل المساحة"
            name="total_area"
            value={formik.values.total_area}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.total_area ? formik.errors.total_area : undefined
            }
            icon={
              <FaRulerCombined
                className={`text-2xl ${formik.values.total_area ? "text-[#313131]" : "text-[#C7DCD8]"
                  }`}
              />
            }
            dir="rtl"
            className="min-w-auto w-full"

          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            type="date"
            label="تاريخ البدء"
            placeholder="اختر تاريخ البدء"
            name="start_date"
            value={formik.values.start_date}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.start_date ? formik.errors.start_date : undefined
            }
            icon={
              <FaCalendarAlt
                className={`text-2xl ${formik.values.start_date ? "text-[#313131]" : "text-[#C7DCD8]"
                  }`}
              />
            }
            className="min-w-auto w-full"
          />
          <InputField
            type="date"
            label="تاريخ الانتهاء"
            placeholder="اختر تاريخ الانتهاء"
            name="end_date"
            value={formik.values.end_date}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.end_date ? formik.errors.end_date : undefined}
            icon={
              <FaCalendarAlt
                className={`text-2xl ${formik.values.end_date ? "text-[#313131]" : "text-[#C7DCD8]"
                  }`}
              />
            }
            className="min-w-auto w-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            type="time"
            label="وقت البدء"
            placeholder="اختر وقت البدء"
            name="start_time"
            value={formik.values.start_time}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.start_time ? formik.errors.start_time : undefined
            }
            icon={
              <FaClock
                className={`text-2xl ${formik.values.start_time ? "text-[#313131]" : "text-[#C7DCD8]"
                  }`}
              />
            }
            className="min-w-auto w-full"
          />
          <InputField
            type="time"
            label="وقت الانتهاء"
            placeholder="اختر وقت الانتهاء"
            name="end_time"
            value={formik.values.end_time}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.end_time ? formik.errors.end_time : undefined}
            icon={
              <FaClock
                className={`text-2xl ${formik.values.end_time ? "text-[#313131]" : "text-[#C7DCD8]"
                  }`}
              />
            }
            className="min-w-auto w-full"
          />
        </div>

        <InputField
          type="text"
          label="رابط المزاد"
          placeholder="الصق رابط المزاد هنا"
          name="link"
          value={formik.values.link}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.link ? formik.errors.link : undefined}
          icon={
            <FaLink
              className={`text-2xl ${formik.values.link ? "text-[#313131]" : "text-[#C7DCD8]"
                }`}
            />
          }
          className="min-w-auto w-full"
        />

        <TextAreaField
          label="الوصف"
          placeholder="اكتب وصفًا للمزاد..."
          name="description"
          value={formik.values.description}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.description ? formik.errors.description : undefined
          }
          icon={
            <MdDescription
              className={`text-2xl ${formik.values.description ? "text-[#313131]" : "text-[#C7DCD8]"
                }`}
            />
          }
          rows={5}
          dir="rtl"
        />

        <ImageUpload
          label="فيديو المزاد"
          images={formik.values.video}
          onChange={(video) => formik.setFieldValue("video", video)}
          error={
            formik.touched.video && typeof formik.errors.video === "string"
              ? formik.errors.video
              : undefined
          }
          maxImages={1}
          accept="video/*"
          type="video"
        />

        <ImageUpload
          label="صور المزاد"
          images={formik.values.images}
          onChange={(images) => formik.setFieldValue("images", images)}
          error={
            formik.touched.images && typeof formik.errors.images === "string"
              ? formik.errors.images
              : undefined
          }
          maxImages={10}
        />

        <div className="flex justify-center pt-6">
          <Button
            type="submit"
            className="bg-primaryGreen text-white w-full pb-5 pt-3 rounded-[22px] font-medium text-[20px] md:text-[28px] leading-[100%]"
            disabled={loadingCreatingAuction}
          >
            {loadingCreatingAuction ? (
              <Spinner color="white" />
            ) : (
              "إضافة المزاد"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default AuctionForm;
