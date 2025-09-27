import type { FormikProps } from "formik";
import { MdPlace } from "react-icons/md";
import { useState } from "react";
import SearchableSelectModal from "@components/UI/SearchableSelectModal";

type Props<T = any> = {
  formik: FormikProps<T>;
  neighbourhoods: {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
  }[];
};

function SelectNeighbourhood<
  T extends {
    neighbourhood_id: string;
    city_id: string;
    city_name: string;
    neighbourhood_name: string;
  }
>({ formik, neighbourhoods }: Props<T>) {
  const [isNeighbourhoodModalOpen, setIsNeighbourhoodModalOpen] =
    useState(false);

  const handleNeighbourhoodSelect = (neighbourhood: {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
  }) => {
    formik.setFieldValue("neighbourhood_id", String(neighbourhood.id));
    formik.setFieldValue("neighbourhood_name", neighbourhood.name);
  };

  return (
    <>
      {isNeighbourhoodModalOpen && (
        <SearchableSelectModal
          isOpen={isNeighbourhoodModalOpen}
          onClose={() => setIsNeighbourhoodModalOpen(false)}
          onSelect={handleNeighbourhoodSelect}
          options={neighbourhoods}
          selectedOption={neighbourhoods.find(
            (n) => String(n.id) === formik.values.neighbourhood_id
          )}
          title="اختر الحي"
          placeholder="ابحث عن حي..."
          type="neighbourhood"
          cityId={formik.values.city_id}
        />
      )}
      <div
        className={`flex justify-between items-center border border-primaryGreen rounded-[22px] px-3 py-2 relative cursor-pointer ${
          formik.touched.neighbourhood_id && formik.errors.neighbourhood_id
            ? "!border-red-500"
            : ""
        }`}
        onClick={() => setIsNeighbourhoodModalOpen(true)}
      >
        <span className="absolute right-5 top-0 -translate-y-1/2 text-[#1B1B1B] font-medium bg-white px-1 pb-2 rounded-full">
          الحي
        </span>
        <div className="relative flex-1">
          <div className="border-none outline-none w-full py-2 rounded-[22px] px-3 bg-transparent">
            {formik.values.neighbourhood_name
              ? formik.values.neighbourhood_name
              : "اختر الحي"}
          </div>
        </div>
        <MdPlace
          className={`text-2xl ${
            formik.values.neighbourhood_id ? "text-[#313131]" : "text-[#C7DCD8]"
          }`}
        />
      </div>
    </>
  );
}

export default SelectNeighbourhood;
