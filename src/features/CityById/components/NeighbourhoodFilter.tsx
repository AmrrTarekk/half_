import { MdPlace } from "react-icons/md";
import { useState } from "react";
import SearchableSelectModal from "@components/UI/SearchableSelectModal";

type Neighbourhood = {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
};

type Props = {
    neighbourhoods: Neighbourhood[];
    selectedNeighbourhoodId: number | null;
    onNeighbourhoodSelect: (neighbourhood: Neighbourhood) => void;
    cityId: number | null;
    placeholder?: string;
    disabled?: boolean;
};

function NeighbourhoodFilter({
    neighbourhoods,
    selectedNeighbourhoodId,
    onNeighbourhoodSelect,
    cityId,
    placeholder = "اختر الحي",
    disabled = false
}: Props) {
    const [isNeighbourhoodModalOpen, setIsNeighbourhoodModalOpen] = useState(false);

    const handleNeighbourhoodSelect = (neighbourhood: Neighbourhood) => {
        onNeighbourhoodSelect(neighbourhood);
        setIsNeighbourhoodModalOpen(false);
    };

    const selectedNeighbourhood = neighbourhoods.find((neighbourhood) => neighbourhood.id === selectedNeighbourhoodId);

    return (
        <>
            <div
                className={`flex justify-between items-center border border-primaryGreen rounded-[22px] px-3 py-2 relative cursor-pointer transition-colors ${disabled
                    ? "opacity-50 pointer-events-none bg-[#f1f1f1]"
                    : "hover:bg-[#f1f1f1]"
                    }`}
                onClick={() => !disabled && setIsNeighbourhoodModalOpen(true)}
            >
                <span className="absolute right-5 top-0 -translate-y-1/2 text-[#1B1B1B] font-medium bg-[#f1f1f1] px-1 pb-2 rounded-full">
                    الحي
                </span>
                <div className="relative flex-1">
                    <div className="border-none outline-none w-full py-2 rounded-[22px] px-3 bg-transparent">
                        {selectedNeighbourhood ? selectedNeighbourhood.name : placeholder}
                    </div>
                </div>
                <MdPlace
                    className={`text-2xl ${selectedNeighbourhood ? "text-[#313131]" : "text-[#C7DCD8]"
                        }`}
                />
            </div>

            {isNeighbourhoodModalOpen && (
                <SearchableSelectModal
                    isOpen={isNeighbourhoodModalOpen}
                    onClose={() => setIsNeighbourhoodModalOpen(false)}
                    onSelect={handleNeighbourhoodSelect}
                    options={neighbourhoods}
                    selectedOption={selectedNeighbourhood}
                    title="اختر الحي"
                    placeholder="ابحث عن حي..."
                    type="neighbourhood"
                    cityId={cityId?.toString()}
                />
            )}
        </>
    );
}

export default NeighbourhoodFilter; 