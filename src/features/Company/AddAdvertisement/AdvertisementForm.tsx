import { useFormik } from "formik";
import { advertisementValidation } from "./schemas/advertisementValidation";
import InputField from "@components/UI/InputField";
import SelectField from "@components/UI/SelectField";
import TextAreaField from "@components/UI/TextAreaField";
import ImageUpload from "@components/UI/ImageUpload";
import Button from "@components/UI/button";
import Spinner from "@components/UI/Spinner";
import LocationMapPicker from "./components/LocationMapPicker";
import SelectCity from "./components/SelectCity";
import {
  FaHome,
  FaDollarSign,
  FaRulerCombined,
  FaBed,
  FaBath,
  FaCouch,
  FaRoad,
  FaCompass,
  FaClipboardList,
} from "react-icons/fa";
import { MdDescription } from "react-icons/md";
import { BiCategory } from "react-icons/bi";
import type { TCreateAdvFormData } from "./types";
import SelectNeighbourhood from "./components/SelectNeighbourhood";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { ADVERTISEMENT_API } from "@utils/apis";
import { COMPANY_ROUTES } from "@routes/routes";
import { useToast } from "@hooks/useToast";

const propertyTypes = [
  { value: 1, label: "للإيجار" },
  { value: 2, label: "للبيع" },
];

const realEstateProperty = [
  { value: "دوبلكس", label: "دوبلكس" },
  { value: "مودرن", label: "مودرن" },
];

const realEstateAges = [
  { value: "جديد", label: "جديد" },
  { value: "مستعمل", label: "مستعمل" },
];

const frontDirections = [
  { value: "شمال", label: "شمال" },
  { value: "جنوب", label: "جنوب" },
  { value: "شرق", label: "شرق" },
  { value: "غرب", label: "غرب" },
  { value: "شمال شرق", label: "شمال شرق" },
  { value: "شمال غرب", label: "شمال غرب" },
  { value: "جنوب شرق", label: "جنوب شرق" },
  { value: "جنوب غرب", label: "جنوب غرب" },
];

function AdvertisementForm({
  data,
  loadingCreatingAdv,
  setLoadingCreatingAdv,
  licenseAdNumber,
  historyAdNumber,
}: {
  data: TCreateAdvFormData | undefined;
  loadingCreatingAdv: boolean;
  setLoadingCreatingAdv: (loadingCreatingAdv: boolean) => void;
  licenseAdNumber: string;
  historyAdNumber: string;
}) {
  const { SuccessToast, ErrorToast } = useToast();

  // Helper function to safely get string errors from Formik
  const getErrorString = (error: any): string | undefined => {
    if (typeof error === 'string') return error;
    if (Array.isArray(error) && error.length > 0 && typeof error[0] === 'string') return error[0];
    return undefined;
  };

  const formik = useFormik({
    initialValues: {
      type: 1,
      category_id: "",
      city_id: "",
      city_name: "",
      neighbourhood_id: "",
      neighbourhood_name: "",
      price: "",
      total_area: "",
      real_estate_age: "",
      real_estate_age_number: "",
      real_estate_property: "",
      description: "",
      bedrooms_number: "",
      bathrooms_number: "",
      reception_and_sitting_rooms_number: "",
      street_width: "",
      surrounding_streets_number: "",
      real_estate_front: "",
      images: [],
      mapLocation: null,
    },
    validationSchema: advertisementValidation,
    onSubmit: async (values: any, { setSubmitting, resetForm }) => {
      try {
        setLoadingCreatingAdv(true);
        console.log(values);

        const formData = new FormData();
        formData.append(
          "type",
          propertyTypes
            .find((type) => type.value === values.type)
            ?.label.replaceAll("لل", "") || ""
        );
        formData.append("category_id", values.category_id);
        formData.append("city_id", values.city_id);
        formData.append("neighbourhood_id", values.neighbourhood_id);
        formData.append("price", values.price);
        formData.append("total_area", values.total_area);
        formData.append("real_estate_age", values.real_estate_age);
        formData.append(
          "real_estate_age_number",
          values.real_estate_age_number || "1"
        );
        formData.append("real_estate_property", values.real_estate_property);
        formData.append("description", values.description);
        formData.append("bedrooms_number", values.bedrooms_number);
        formData.append("bathrooms_number", values.bathrooms_number);
        formData.append(
          "reception_and_sitting_rooms_number",
          values.reception_and_sitting_rooms_number
        );
        formData.append("street_width", values.street_width);
        formData.append(
          "surrounding_streets_number",
          values.surrounding_streets_number
        );
        formData.append("real_estate_front", values.real_estate_front);
        formData.append("lat", values.mapLocation?.lat);
        formData.append("long", values.mapLocation?.lng);
        formData.append("public", "1");
        formData.append(
          "location",
          `https://www.google.com/maps?q=${values.mapLocation?.lat},${values.mapLocation?.lng}`
        );
        formData.append("advert_license_number", licenseAdNumber);
        formData.append("establishment_number", historyAdNumber);

        for (let i = 0; i < values.images.length; i++) {
          formData.append("images[]", values.images[i]);
        }

        await axiosDefaultRow.post(
          ADVERTISEMENT_API.viewAdvertisement,
          formData
        );

        // Only reset form and remove localStorage on successful submission
        localStorage?.removeItem("nafath_verified");
        resetForm();
        SuccessToast({
          message: "تم إضافة الإعلان بنجاح",
          duration: 1500,
          redirect: COMPANY_ROUTES.myAdvertisements,
        });
      } catch (err: any) {
        console.log(err);

        // Collect server errors
        const serverErrors = Object.keys(err?.errors || {}).map((key) => `${key}: ${err?.errors[key]}`);

        // Collect client-side validation errors (missing fields)
        const clientErrors = Object.keys(formik.errors)
          .filter(key => typeof key === 'string')
          .map((key) => {
            const error = (formik.errors as any)[key];
            return `${key}: ${typeof error === 'string' ? error : 'Invalid value'}`;
          });

        // Combine all errors
        const allErrors = [...serverErrors, ...clientErrors];

        console.log("Server errors:", serverErrors);
        console.log("Client errors:", clientErrors);

        let errorMessage = err.message || "حدث خطأ ما";

        if (allErrors.length > 0) {
          errorMessage += " - الحقول المطلوبة: " + allErrors.join(", ");
        }

        ErrorToast({
          message: errorMessage,
          duration: 3000,
        });

        // Don't reset form on error - keep all field values
      } finally {
        setLoadingCreatingAdv(false);
        setSubmitting(false);
      }
    },
  });
  return (
    <div className="max-w-4xl mx-auto p-6">
      {/* Simple Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          إضافة إعلان عقاري
        </h1>
        <p className="text-gray-600">املأ البيانات التالية لإضافة إعلانك</p>
      </div>

      <form onSubmit={formik.handleSubmit} className="space-y-6">
        {/* Property Type Selection */}
        <div className="space-y-3">
          <label className="block text-lg font-medium text-gray-700">
            نوع العقار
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
          {formik.touched.type && getErrorString(formik.errors.type) && (
            <p className="text-sm text-red-500">{getErrorString(formik.errors.type)}</p>
          )}
        </div>

        {/* Form Fields in Simple Order */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <SelectField
            label="الفئة"
            placeholder="اختر الفئة"
            name="category_id"
            value={formik.values.category_id}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.category_id ? getErrorString(formik.errors.category_id) : undefined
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

          <InputField
            type="number"
            label="السعر (ريال)"
            placeholder="أدخل السعر"
            name="price"
            value={formik.values.price}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.price ? getErrorString(formik.errors.price) : undefined}
            icon={
              <FaDollarSign
                className={`text-2xl ${formik.values.price ? "text-[#313131]" : "text-[#C7DCD8]"
                  }`}
              />
            }
            dir="rtl"
            className="min-w-auto w-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex flex-col gap-2">
            <SelectCity formik={formik} cities={data?.cities || []} />
            {formik.touched.city_id && getErrorString(formik.errors.city_id) && (
              <p className="text-sm text-red-500 px-3">
                {getErrorString(formik.errors.city_id)}
              </p>
            )}
          </div>

          <div
            className={`flex flex-col gap-2 ${formik.values.city_id && formik.values.city_name
              ? "cursor-pointer"
              : "pointer-events-none opacity-50"
              }`}
          >
            <SelectNeighbourhood
              formik={formik}
              neighbourhoods={data?.neighbourhoods || []}
            />
            {formik.touched.neighbourhood_id &&
              formik.errors.neighbourhood_id && (
                <p className="text-sm text-red-500 px-3">
                  {getErrorString(formik.errors.neighbourhood_id)}
                </p>
              )}
          </div>
        </div>
        {/* 
        <InputField
          label="الموقع بالتفصيل"
          placeholder="أدخل الموقع بالتفصيل"
          name="location"
          value={formik.values.location}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={formik.touched.location ? formik.errors.location : undefined}
          icon={
            <FaMapMarkerAlt
              className={`text-2xl ${
                formik.values.location ? "text-[#313131]" : "text-[#C7DCD8]"
              }`}
            />
          }
          className="min-w-auto w-full"
        /> */}

        {/* Map Picker Section */}
        <LocationMapPicker
          cityId={formik.values.city_id}
          neighbourhoodId={formik.values.neighbourhood_id}
          cityName={formik.values.city_name}
          neighbourhoodName={formik.values.neighbourhood_name}
          value={formik.values.mapLocation}
          onChange={(coords) => formik.setFieldValue("mapLocation", coords)}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <InputField
            label="المساحة الإجمالية (م²)"
            placeholder="أدخل المساحة"
            name="total_area"
            value={formik.values.total_area}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.total_area ? getErrorString(formik.errors.total_area) : undefined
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

          <SelectField
            label="عمر العقار"
            placeholder="اختر عمر العقار"
            name="real_estate_age"
            value={formik.values.real_estate_age}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.real_estate_age
                ? getErrorString(formik.errors.real_estate_age)
                : undefined
            }
            options={realEstateAges}
            icon={
              <FaHome
                className={`text-2xl ${formik.values.real_estate_age
                  ? "text-[#313131]"
                  : "text-[#C7DCD8]"
                  }`}
              />
            }
          />

          {formik.values.real_estate_age === "مستعمل" && <InputField
            type="number"
            label="عمر العقار بالسنة (رقم)"
            placeholder="أدخل عمر العقار بالأرقام"
            name="real_estate_age_number"
            value={formik.values.real_estate_age_number}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.real_estate_age_number
                ? getErrorString(formik.errors.real_estate_age_number)
                : undefined
            }
            icon={
              <FaHome
                className={`text-2xl ${formik.values.real_estate_age_number
                  ? "text-[#313131]"
                  : "text-[#C7DCD8]"
                  }`}
              />
            }
            dir="rtl"
            className="min-w-auto w-full"
          />}
        </div>

        <SelectField
          label="نوع الملكية"
          placeholder="اختر نوع الملكية"
          name="real_estate_property"
          value={formik.values.real_estate_property}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.real_estate_property
              ? getErrorString(formik.errors.real_estate_property)
              : undefined
          }
          options={realEstateProperty}
          icon={
            <FaClipboardList
              className={`text-2xl ${formik.values.real_estate_property
                ? "text-[#313131]"
                : "text-[#C7DCD8]"
                }`}
            />
          }
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InputField
            type="number"
            label="عدد غرف النوم"
            placeholder="0"
            name="bedrooms_number"
            value={formik.values.bedrooms_number}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.bedrooms_number
                ? getErrorString(formik.errors.bedrooms_number)
                : undefined
            }
            icon={
              <FaBed
                className={`text-2xl ${formik.values.bedrooms_number
                  ? "text-[#313131]"
                  : "text-[#C7DCD8]"
                  }`}
              />
            }
            dir="rtl"
            className="min-w-auto w-full"
          />

          <InputField
            type="number"
            label="عدد دورات المياه"
            placeholder="0"
            name="bathrooms_number"
            value={formik.values.bathrooms_number}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.bathrooms_number
                ? getErrorString(formik.errors.bathrooms_number)
                : undefined
            }
            icon={
              <FaBath
                className={`text-2xl ${formik.values.bathrooms_number
                  ? "text-[#313131]"
                  : "text-[#C7DCD8]"
                  }`}
              />
            }
            dir="rtl"
            className="min-w-auto w-full"
          />

          <InputField
            type="number"
            label="عدد غرف الاستقبال"
            placeholder="0"
            name="reception_and_sitting_rooms_number"
            value={formik.values.reception_and_sitting_rooms_number}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.reception_and_sitting_rooms_number
                ? getErrorString(formik.errors.reception_and_sitting_rooms_number)
                : undefined
            }
            icon={
              <FaCouch
                className={`text-2xl ${formik.values.reception_and_sitting_rooms_number
                  ? "text-[#313131]"
                  : "text-[#C7DCD8]"
                  }`}
              />
            }
            dir="rtl"
            className="min-w-auto w-full"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InputField
            type="number"
            label="عرض الشارع"
            placeholder="أدخل عرض الشارع"
            name="street_width"
            value={formik.values.street_width}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.street_width
                ? getErrorString(formik.errors.street_width)
                : undefined
            }
            icon={
              <FaRoad
                className={`text-2xl ${formik.values.street_width
                  ? "text-[#313131]"
                  : "text-[#C7DCD8]"
                  }`}
              />
            }
            dir="rtl"
            className="min-w-auto w-full"
          />

          <InputField
            type="number"
            label="عدد الشوارع المحيطة"
            placeholder="أدخل العدد"
            name="surrounding_streets_number"
            value={formik.values.surrounding_streets_number}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.surrounding_streets_number
                ? getErrorString(formik.errors.surrounding_streets_number)
                : undefined
            }
            icon={
              <FaRoad
                className={`text-2xl ${formik.values.surrounding_streets_number
                  ? "text-[#313131]"
                  : "text-[#C7DCD8]"
                  }`}
              />
            }
            dir="rtl"
            className="min-w-auto w-full"
          />

          <SelectField
            label="واجهة العقار"
            placeholder="اختر اتجاه الواجهة"
            name="real_estate_front"
            value={formik.values.real_estate_front}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={
              formik.touched.real_estate_front
                ? getErrorString(formik.errors.real_estate_front)
                : undefined
            }
            options={frontDirections}
            icon={
              <FaCompass
                className={`text-2xl ${formik.values.real_estate_front
                  ? "text-[#313131]"
                  : "text-[#C7DCD8]"
                  }`}
              />
            }
          />
        </div>

        <TextAreaField
          label="وصف العقار"
          placeholder="اكتب وصفًا مفصلاً عن العقار..."
          name="description"
          value={formik.values.description}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          error={
            formik.touched.description ? getErrorString(formik.errors.description) : undefined
          }
          icon={
            <MdDescription
              className={`text-2xl ${formik.values.description ? "text-[#313131]" : "text-[#C7DCD8]"
                }`}
            />
          }
          rows={4}
          dir="rtl"
        />

        {/* Image Upload Section */}
        <ImageUpload
          label="صور العقار"
          images={formik.values.images}
          onChange={(images) => formik.setFieldValue("images", images)}
          error={
            formik.touched.images && typeof formik.errors.images === "string"
              ? formik.errors.images
              : undefined
          }
          maxImages={10}
        />

        {/* Submit Button */}
        <div className="flex justify-center pt-6">
          <Button
            type="submit"
            className="bg-primaryGreen text-white w-full pb-5 pt-3 rounded-[22px] font-medium text-[20px] md:text-[28px] leading-[100%]"
            disabled={loadingCreatingAdv}
          >
            {loadingCreatingAdv ? <Spinner color="white" /> : "إضافة الإعلان"}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default AdvertisementForm;
