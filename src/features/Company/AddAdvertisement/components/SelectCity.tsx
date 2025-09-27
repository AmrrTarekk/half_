import { FaCity } from "react-icons/fa";
import type { FormikProps } from "formik";
import SearchableSelectModal from "@components/UI/SearchableSelectModal";
import { useState } from "react";

type Props<T = any> = {
  formik: FormikProps<T>;
  cities: {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    logo: string;
  }[];
};

function SelectCity<T extends { city_id: string; city_name: string }>({
  formik,
  cities,
}: Props<T>) {
  const [isCityModalOpen, setIsCityModalOpen] = useState(false);

  const handleCitySelect = (city: {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    logo: string;
  }) => {
    formik.setFieldValue("city_id", String(city.id));
    formik.setFieldValue("city_name", city.name);
    formik.setFieldValue("neighbourhood_id", "");
    formik.setFieldValue("neighbourhood_name", "");
  };

  return (
    <>
      {/* Searchable Select Modals */}
      {isCityModalOpen && (
        <SearchableSelectModal
          isOpen={isCityModalOpen}
          onClose={() => setIsCityModalOpen(false)}
          onSelect={handleCitySelect}
          options={cities}
          selectedOption={cities.find(
            (c) => String(c.id) === formik.values.city_id
          )}
          title="اختر المدينة"
          placeholder="ابحث عن مدينة..."
          type="city"
        />
      )}
      <div
        className={`flex justify-between items-center border border-primaryGreen rounded-[22px] px-3 py-2 relative cursor-pointer ${
          formik.touched.city_id && formik.errors.city_id
            ? "!border-red-500"
            : ""
        }`}
        onClick={() => setIsCityModalOpen(true)}
      >
        <span className="absolute right-5 top-0 -translate-y-1/2 text-[#1B1B1B] font-medium bg-white px-1 pb-2 rounded-full">
          المدينة
        </span>
        <div className="relative flex-1">
          <div className="border-none outline-none w-full py-2 rounded-[22px] px-3 bg-transparent">
            {formik.values.city_name ? formik.values.city_name : "اختر المدينة"}
          </div>
        </div>
        <FaCity
          className={`text-2xl ${
            formik.values.city_id ? "text-[#313131]" : "text-[#C7DCD8]"
          }`}
        />
      </div>
    </>
  );
}

export default SelectCity;
