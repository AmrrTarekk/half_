import Image from "@components/UI/image";
import { HOME_ROUTES } from "@routes/routes";
import { Link } from "react-router-dom";

type Props = {
  city: TCity;
};

function CityCard({ city }: Props) {
  return (
    <Link to={`${HOME_ROUTES.cities}/${city.id}`} className="w-full h-full ">
      <div
        key={city.id}
        className="bg-white rounded-xl shadow-[0px_8px_30px_0px_#02352C30] hover:shadow-[0px_8px_30px_0px_#4A8E82] flex flex-col items-center overflow-hidden border border-gray-100 hover:scale-105 transition-all duration-200 cursor-pointer"
      >
        <div className="w-full h-[30dvh] lg:h-[30dvh] bg-[#F8F8F8] flex items-center justify-center overflow-hidden relative">
          <Image
            src={`${import.meta.env.VITE_REACT_APP_BASE_URL}/attachments/${
              city.logo
            }`}
            alt={city.name}
            className="object-cover w-full h-full rounded-t-xl "
            imageLoadingCover="cities"
          />
        </div>
        <div className="w-full py-4 flex justify-center items-center bg-white">
          <span className="text-[#4A4A4A] text-[22px] font-medium text-center">
            {city.name}
          </span>
        </div>
      </div>
    </Link>
  );
}

export default CityCard;
