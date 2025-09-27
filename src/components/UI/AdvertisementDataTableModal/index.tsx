import { useRef, useEffect } from "react";
import { IoClose } from "react-icons/io5";

interface AdvertisementData {
    // Basic Info
    id: number;
    advertisment_id?: number;
    advertisement_number?: string;
    description?: string;
    status?: string;
    price?: number;
    created_at?: string;
    updated_at?: string;

    // Location
    city?: { name?: string };
    neighbourhood?: { name?: string };
    lat?: string | null;
    long?: string | null;
    location?: string;

    // Property Details
    type?: string;
    category?: { name?: string };
    real_estate_property?: string;
    real_estate_age?: string;
    real_estate_age_number?: number | null;
    street_width?: string;
    surrounding_streets_number?: number | string;
    real_estate_front?: string;

    // Property Features
    total_area?: number | string;
    bedrooms_number?: number | string;
    bathrooms_number?: number | string;
    reception_and_sitting_rooms_number?: number | string;

    // Images
    images?: Array<{
        id: number;
        advertisement_id: number;
        path: string;
        created_at: string;
        updated_at: string;
    }>;

    // Additional fields that might exist
    user_id?: number;
    category_id?: number;
    city_id?: number;
    neighbourhood_id?: number;
    public?: number;
    is_favorite?: boolean;
    pending_by?: number | null;
}

interface AdvertisementDataTableModalProps {
    isOpen: boolean;
    onClose: () => void;
    advertisement: AdvertisementData;
}

function AdvertisementDataTableModal({
    isOpen,
    onClose,
    advertisement,
}: AdvertisementDataTableModalProps) {
    const modalRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener("keydown", handleEscape);
            document.body.style.overflow = "hidden";
        }

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "unset";
        };
    }, [isOpen, onClose]);

    const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
        if (event.target === modalRef.current) {
            onClose();
        }
    };

    const numberFormatter = new Intl.NumberFormat("en-US");

    if (!isOpen) return null;

    const tableData = [
        // Basic Information
        { label: "رقم الإعلان", value: advertisement.advertisement_number || "غير محدد" },
        { label: "الحالة", value: advertisement.status || "غير محدد" },
        { label: "السعر", value: advertisement.price ? `${numberFormatter.format(advertisement.price)} ريال` : "غير محدد" },
        { label: "تاريخ الإنشاء", value: advertisement.created_at ? new Date(advertisement.created_at).toLocaleDateString('ar-SA') : "غير محدد" },

        // Location Information
        { label: "المدينة", value: advertisement.city?.name || "غير محدد" },
        { label: "الحي", value: advertisement.neighbourhood?.name || "غير محدد" },
        { label: "خط العرض", value: advertisement.lat || "غير محدد" },
        { label: "خط الطول", value: advertisement.long || "غير محدد" },

        // Property Details
        { label: "نوع العقار", value: advertisement.type || "غير محدد" },
        { label: "التصنيف", value: advertisement.category?.name || "غير محدد" },
        { label: "نوع الملكية", value: advertisement.real_estate_property || "غير محدد" },
        { label: "عمر العقار", value: advertisement.real_estate_age || "غير محدد" },
        { label: "عرض الشارع", value: advertisement.street_width || "غير محدد" },
        { label: "عدد الشوارع المحيطة", value: advertisement.surrounding_streets_number || "غير محدد" },
        { label: "واجهة العقار", value: advertisement.real_estate_front || "غير محدد" },

        // Property Features
        { label: "المساحة الإجمالية", value: advertisement.total_area ? `${advertisement.total_area} م²` : "غير محدد" },
        { label: "عدد غرف النوم", value: advertisement.bedrooms_number || "غير محدد" },
        { label: "عدد دورات المياه", value: advertisement.bathrooms_number || "غير محدد" },
        { label: "عدد غرف الاستقبال", value: advertisement.reception_and_sitting_rooms_number || "غير محدد" },

        // Images
        { label: "عدد الصور", value: advertisement.images?.length || 0 },

        // Description (will be handled separately due to its length)
        { label: "الوصف", value: advertisement.description || "غير محدد", isDescription: true },
    ];

    return (
        <div
            ref={modalRef}
            className="fixed inset-0 bg-black bg-opacity-50 z-[5000] flex items-center justify-center p-4"
            onClick={handleBackdropClick}
        >
            <div className="bg-white rounded-[22px] w-full max-w-4xl mx-auto max-h-[100vh] overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h3 className="text-2xl font-bold text-gray-800">
                        بيانات الإعلان - {advertisement.advertisement_number}
                    </h3>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <IoClose className="w-6 h-6 text-gray-600" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
                    <div className="bg-gray-50 rounded-lg p-6">
                        <h4 className="text-xl font-semibold text-primaryGreen mb-4 border-b border-primaryGreen/20 pb-2">
                            تفاصيل الإعلان
                        </h4>
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-gray-300">
                                        {tableData.map((row, rowIndex) => (
                                            <th key={rowIndex} className="py-3 px-4 font-bold text-gray-700 text-sm min-w-[150px] text-center">
                                                {row.label}
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        {tableData.map((row, rowIndex) => (
                                            <td key={rowIndex} className="py-3 px-4 text-gray-900 text-center border-b border-gray-200">
                                                {row.isDescription ? (
                                                    <div className="whitespace-pre-wrap text-sm leading-relaxed max-w-[200px] text-right">
                                                        {row.value}
                                                    </div>
                                                ) : (
                                                    <span className="font-semibold text-sm">{row.value}</span>
                                                )}
                                            </td>
                                        ))}
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex justify-end p-6 border-t border-gray-200">
                    <button
                        onClick={onClose}
                        className="bg-primaryGreen text-white px-6 py-3 rounded-lg font-medium hover:bg-green-600 transition-colors"
                    >
                        إغلاق
                    </button>
                </div>
            </div>
        </div>
    );
}

export default AdvertisementDataTableModal; 