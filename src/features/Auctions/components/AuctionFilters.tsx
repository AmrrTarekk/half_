import { useState } from "react";
import { Dropdown, DropdownItem } from "flowbite-react";
import { AUCTIONS_TYPE, type TAuctionsResponse } from "../types";
import SearchableSelectModal from "@components/UI/SearchableSelectModal";
import { FaCity } from "react-icons/fa";

type Props = {
  auctions: TAuctionsResponse | undefined;
  cityId: number;
  setCityId: (id: number) => void;
  auctionType: string;
  setAuctionType: (type: string) => void;
  categoryId: number;
  setCategoryId: (id: number) => void;
};

function AuctionFilters({
  auctions,
  cityId,
  setCityId,
  auctionType,
  setAuctionType,
  categoryId,
  setCategoryId,
}: Props) {
  const [isCityModalOpen, setIsCityModalOpen] = useState(false);

  const handleCitySelect = (city: {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    logo: string;
  }) => {
    setCityId(city.id);
  };

  const selectedCity = auctions?.data.cities.find((city) => city.id === cityId);

  // Convert cities to match SearchableSelectModal Option type
  const cityOptions =
    auctions?.data.cities.map((city) => ({
      id: city.id,
      name: city.name,
      latitude: parseFloat(city.latitude) || 0,
      longitude: parseFloat(city.longitude) || 0,
      logo: city.logo,
    })) || [];

  return (
    <div className="mx-[5vw] lg:mx-[12vw] flex flex-col md:flex-row gap-4 items-start md:items-center my-[1dvh]">
      {/* Cities SearchableSelectModal */}
      <div
        className="flex items-center border-2 border-primaryGreen rounded-lg px-3 py-1 bg-white cursor-pointer hover:bg-gray-50 transition-colors"
        onClick={() => setIsCityModalOpen(true)}
      >
        <FaCity className="text-primaryGreen ml-2" />
        <span className="text-primaryGreen text-lg font-semibold">
          {selectedCity?.name || "اختر المدينة"}
        </span>
      </div>

      {/* Categories Dropdown */}
      <Dropdown
        label={
          <div className="flex items-center gap-2 mx-2 pb-1">
            {auctions?.data.categories.find((cat) => cat.id === categoryId)
              ?.name || "اختر الفئة"}
          </div>
        }
        className="!bg-white text-primaryGreen !text-lg !px-2 border-2 border-primaryGreen z-[100] max-h-[30dvh] overflow-y-auto"
      >
        <DropdownItem
          onClick={() => setCategoryId(0)}
          className="border-b border-primaryGreen text-lg"
        >
          الكل
        </DropdownItem>
        {auctions?.data.categories.map((category, index) => (
          <DropdownItem
            className={`border-b border-primaryGreen text-lg ${
              index === auctions?.data.categories.length - 1
                ? "border-b-0"
                : "border-b"
            }`}
            key={category.id}
            onClick={() => setCategoryId(category.id)}
          >
            {category.name}
          </DropdownItem>
        ))}
      </Dropdown>

      {/* Auction Type Toggle */}
      <div className="flex items-center gap-2 bg-white py-0 px-[6px] h-[40px] rounded-lg border-2 border-primaryGreen text-lg">
        {AUCTIONS_TYPE.map((type) => (
          <button
            key={type}
            onClick={() => setAuctionType(type)}
            className={`px-4 py-0 pb-0.5 rounded-lg transition-all duration-200 ${
              auctionType === type
                ? "bg-primaryGreen text-white shadow-md"
                : "text-gray-600 hover:text-primaryGreen"
            }`}
          >
            <span className="pb-2">{type}</span>
          </button>
        ))}
      </div>

      {/* City Modal */}
      {isCityModalOpen && (
        <SearchableSelectModal
          isOpen={isCityModalOpen}
          onClose={() => setIsCityModalOpen(false)}
          onSelect={handleCitySelect}
          options={cityOptions}
          selectedOption={
            selectedCity
              ? {
                  id: selectedCity.id,
                  name: selectedCity.name,
                  latitude: parseFloat(selectedCity.latitude) || 0,
                  longitude: parseFloat(selectedCity.longitude) || 0,
                  logo: selectedCity.logo,
                }
              : undefined
          }
          title="اختر المدينة"
          placeholder="ابحث عن مدينة..."
          type="city"
        />
      )}
    </div>
  );
}

export default AuctionFilters;
