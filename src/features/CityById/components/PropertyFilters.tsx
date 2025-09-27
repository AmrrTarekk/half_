import SelectField from "@components/UI/SelectField";
import { FaSort, FaRulerCombined } from "react-icons/fa";

// Filter options
const PRICE_SORT_OPTIONS = [
    { value: "", label: "الكل" },
    { value: "asc", label: "من الأقل إلى الأعلى" },
    { value: "desc", label: "من الأعلى إلى الأقل" }
];

const AREA_SORT_OPTIONS = [
    { value: "", label: "الكل" },
    { value: "asc", label: "من الأصغر إلى الأكبر" },
    { value: "desc", label: "من الأكبر إلى الأصغر" }
];

type Props = {
    priceSort: string;
    setPriceSort: (value: string) => void;
    areaSort: string;
    setAreaSort: (value: string) => void;
};

function PropertyFilters({
    priceSort,
    setPriceSort,
    areaSort,
    setAreaSort
}: Props) {
    return (
        <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
                <SelectField
                    label="ترتيب السعر"
                    placeholder="اختر ترتيب السعر"
                    icon={<FaSort className="text-2xl text-primaryGreen" />}
                    options={PRICE_SORT_OPTIONS}
                    value={priceSort}
                    onChange={(e) => setPriceSort(e.target.value)}
                    name="priceSort"
                    labelClassName="bg-[#f1f1f1]"
                />
            </div>
            <div className="flex-1">
                <SelectField
                    label="ترتيب المساحة"
                    placeholder="اختر ترتيب المساحة"
                    icon={<FaRulerCombined className="text-2xl text-primaryGreen" />}
                    options={AREA_SORT_OPTIONS}
                    value={areaSort}
                    onChange={(e) => setAreaSort(e.target.value)}
                    name="areaSort"
                    labelClassName="bg-[#f1f1f1]"
                />
            </div>
        </div>
    );
}

export default PropertyFilters; 