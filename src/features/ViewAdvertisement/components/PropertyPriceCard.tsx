import CurrencyIcon from "@assets/SVG/cur_icon.svg?react";
import { HiLocationMarker } from "react-icons/hi";
import { useState } from "react";
import MapModal from "@components/UI/MapModal";

interface PropertyPriceCardProps {
  price: number;
  status: string;
  cityName?: string;
  neighbourhoodName?: string;
  latitude?: number;
  longitude?: number;
}

function PropertyPriceCard({
  price,
  status,
  cityName,
  neighbourhoodName,
  latitude,
  longitude,
}: PropertyPriceCardProps) {
  const numberFormatter = new Intl.NumberFormat("en-US");
  const [isMapModalOpen, setIsMapModalOpen] = useState(false);

  const handleLocationClick = () => {
    if (latitude && longitude) {
      setIsMapModalOpen(true);
    }
  };

  const handleCloseMapModal = () => {
    setIsMapModalOpen(false);
  };

  // Show location section only if we have coordinates or city info
  const showLocation =
    (latitude && longitude) || (cityName && neighbourhoodName);

  return (
    <>
      <div className="bg-gradient-to-br from-primaryGreen/10 via-white to-primaryGreen/5 backdrop-blur-sm rounded-[25px] p-6 border border-primaryGreen/20 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div className="text-4xl font-bold text-primaryGreen flex items-baseline gap-3">
            {numberFormatter.format(price)}
            <CurrencyIcon className="w-7 h-7" />
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`px-4 py-2 rounded-full text-white text-sm font-semibold shadow-lg ${
                status === "معلق"
                  ? "bg-gradient-to-r from-red-400 to-red-600 shadow-red-500/25"
                  : "bg-gradient-to-r from-primaryGreen to-green-600 shadow-green-500/25"
              }`}
            >
              {status}
            </span>
          </div>
        </div>

        {showLocation && (
          <div
            className={`flex items-center gap-3 p-4 bg-white/60 backdrop-blur-sm rounded-[15px] border border-gray-200/50 ${
              latitude && longitude
                ? "cursor-pointer hover:bg-white/80 hover:border-primaryGreen/30 transition-all duration-200 hover:shadow-md"
                : ""
            }`}
            onClick={handleLocationClick}
            title={
              latitude && longitude ? "اضغط لعرض الموقع على الخريطة" : undefined
            }
          >
            <div
              className={`w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg shadow-yellow-500/25 ${
                latitude && longitude
                  ? "hover:scale-105 transition-transform duration-200"
                  : ""
              }`}
            >
              <HiLocationMarker className="text-white w-5 h-5" />
            </div>
            <div>
              <p className="text-sm text-gray-600">الموقع</p>
              <p className="text-lg font-semibold text-gray-800">
                {cityName && neighbourhoodName
                  ? `${cityName}, ${neighbourhoodName}`
                  : "غير محدد"}
              </p>
              {latitude && longitude && (
                <p className="text-xs text-gray-500 mt-1">
                  اضغط لعرض الموقع على الخريطة
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Map Modal */}
      {latitude && longitude && (
        <MapModal
          isOpen={isMapModalOpen}
          onClose={handleCloseMapModal}
          latitude={latitude}
          longitude={longitude}
          title="موقع العقار"
          cityName={cityName}
          neighbourhoodName={neighbourhoodName}
        />
      )}
    </>
  );
}

export default PropertyPriceCard;
