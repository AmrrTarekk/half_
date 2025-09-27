import { useState, useEffect } from "react";
import { HiX, HiSearch } from "react-icons/hi";
import Button from "@components/UI/button";

type City = {
  value: number;
  label: string;
};

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (city: City) => void;
  cities: City[];
  selectedCity?: City;
};

function CitySearchModal({
  isOpen,
  onClose,
  onSelect,
  cities,
  selectedCity,
}: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredCities, setFilteredCities] = useState<City[]>(cities);

  useEffect(() => {
    if (searchQuery.trim() === "") {
      setFilteredCities(cities);
    } else {
      const filtered = cities.filter((city) =>
        city.label.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredCities(filtered);
    }
  }, [searchQuery, cities]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[22px] p-6 w-full max-w-md mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-[#1B1B1B]">اختر المدينة</h3>
          <Button
            className="text-[#1B1B1B] px-4 py-2 font-medium transition-colors"
            onClick={onClose}
          >
            <HiX size={24} />
          </Button>
        </div>

        <div className="relative mb-4">
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <HiSearch className="text-gray-400" />
          </div>
          <input
            type="text"
            className="w-full pr-10 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primaryGreen focus:border-primaryGreen"
            placeholder="ابحث عن مدينة..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            dir="rtl"
          />
        </div>

        <div className="max-h-[300px] overflow-y-auto">
          {filteredCities.length > 0 ? (
            <div className="space-y-2">
              {filteredCities.map((city) => (
                <button
                  key={city.value}
                  onClick={() => {
                    onSelect(city);
                    onClose();
                  }}
                  className={`w-full text-right p-3 rounded-lg transition-colors ${
                    selectedCity?.value === city.value
                      ? "bg-primaryGreen text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {city.label}
                </button>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-4">لا توجد نتائج</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default CitySearchModal;
