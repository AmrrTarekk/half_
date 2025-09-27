import { FaCity } from "react-icons/fa";
import { useState } from "react";
import SearchableSelectModal from "@components/UI/SearchableSelectModal";

export type City = {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    logo: string;
};

type Props = {
    cities: City[];
    selectedCityId: number | null;
    onCitySelect: (city: City) => void;
    placeholder?: string;
};

function CityFilter({ cities, selectedCityId, onCitySelect, placeholder = "اختر المدينة" }: Props) {
    const [isCityModalOpen, setIsCityModalOpen] = useState(false);

    const handleCitySelect = (city: City) => {
        onCitySelect(city);
        setIsCityModalOpen(false);
    };

    const selectedCity = cities.find((city) => city.id === selectedCityId);

    return (
        <>
            <div
                className="flex justify-between items-center border border-primaryGreen rounded-[22px] px-3 py-2 relative cursor-pointer transition-colors"
                onClick={() => setIsCityModalOpen(true)}
            >
                <span className="absolute right-5 top-0 bg-[#f1f1f1] -translate-y-1/2 text-[#1B1B1B] font-medium  px-1 pb-2 rounded-full">
                    المدينة
                </span>
                <div className="relative flex-1">
                    <div className="border-none outline-none w-full py-2 rounded-[22px] px-3 bg-transparent">
                        {selectedCity ? selectedCity.name : placeholder}
                    </div>
                </div>
                <FaCity
                    className={`text-2xl ${selectedCity ? "text-[#313131]" : "text-[#C7DCD8]"
                        }`}
                />
            </div>

            {isCityModalOpen && (
                <SearchableSelectModal
                    isOpen={isCityModalOpen}
                    onClose={() => setIsCityModalOpen(false)}
                    onSelect={handleCitySelect}
                    options={cities}
                    selectedOption={selectedCity}
                    title="اختر المدينة"
                    placeholder="ابحث عن مدينة..."
                    type="city"
                />
            )}
        </>
    );
}

export default CityFilter; 