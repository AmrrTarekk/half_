import CurrencyIcon from "@assets/SVG/cur_icon.svg?react";
import { SlLocationPin } from "react-icons/sl";
import { TiChartAreaOutline } from "react-icons/ti";
import { LuBed } from "react-icons/lu";
import { FaBath } from "react-icons/fa";
import styles from "./styles.module.scss";

type Props = {
  advertisement: TAdvertisement;
};

function AdInfo({ advertisement }: Props) {
  if (!advertisement) return null;
  const numberFormatter = new Intl.NumberFormat("en-US");

  return (
    <div className="p-4 flex flex-col gap-1">
      <div className="flex items-center justify-between">
        <span className="text-[24px] font-bold text-primaryGreen flex items-baseline gap-2">
          {numberFormatter.format(advertisement.price)}
          <CurrencyIcon className={`w-5 h-5 ${styles.currencyIcon}`} />
        </span>

        {advertisement.real_estate_age === "جديد" && (
          <div className="flex items-center gap-2">
            <span
              className={`px-4 py-1 pb-2 rounded-full text-white text-sm font-semibold bg-[#48C87D]`}
            >
              {advertisement.real_estate_age}
            </span>
          </div>
        )}
      </div>

      <h3 className="text-2xl font-medium text-[#070707] truncate">
        {advertisement.description}
      </h3>

      <div className="flex items-start text-gray-500 text-sm gap-1 mt-1">
        <SlLocationPin className="text-primaryYellow w-5 h-5" />
        <span className="text-[18px] text-[#696969] ">
          {advertisement.city?.name}, {advertisement.neighbourhood?.name}
        </span>
      </div>

      <div className="flex justify-between items-center mt-2">
        <div className="flex items-center gap-3 ">
          {+advertisement.total_area > 0 && (
            <div className="flex items-center gap-1 text-gray-600">
              <TiChartAreaOutline className="w-5 h-5 text-primaryGreen" />
              <span>{advertisement.total_area} م²</span>
            </div>
          )}

          {+advertisement.bedrooms_number > 0 && (
            <div className="flex items-center gap-1 text-gray-600">
              <LuBed className="w-5 h-5 text-primaryGreen" />
              <span>{advertisement.bedrooms_number}</span>
            </div>
          )}

          {+advertisement.bathrooms_number > 0 && (
            <div className="flex items-center gap-1 text-gray-600">
              <FaBath className="w-5 h-5 text-primaryGreen" />
              <span>{advertisement.bathrooms_number}</span>
            </div>
          )}
        </div>

        <div className="flex justify-end">
          <span
            className={`px-4 py-1 pb-2 rounded-full text-white text-sm font-semibold ${advertisement.status === "معلق"
                ? "bg-[#C70039]"
                : advertisement.status === "قيد المراجعة"
                  ? "bg-yellow-500"
                  : "bg-primaryGreen"
              }`}
          >
            {advertisement.status}
          </span>
        </div>
      </div>
    </div>
  );
}

export default AdInfo;
