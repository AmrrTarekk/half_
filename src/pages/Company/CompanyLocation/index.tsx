import BreadCrumbUI from "@components/UI/BreadCrumbUI"
import HelmetContainer from "@HOC/HelmetContainer"
import { COMPANY_ROUTES } from "@routes/routes"
import { useGetCompanyLocation } from "@features/Company/CompanyLocation/hooks/useGetCompanyLocation"
import { useCompanyLocationMutations } from "@features/Company/CompanyLocation/hooks/useCompanyLocationMutations"
import CompanyLocationMapPicker from "@features/Company/CompanyLocation/components/CompanyLocationMapPicker"
import MapModal from "@components/UI/MapModal"
import InputField from "@components/UI/InputField"
import Button from "@components/UI/button"
import LoadingSpinner from "@components/LoadingSpinner"
import { useToast } from "@hooks/useToast"
import { catchAsync, type ErrorResponse } from "@utils/catchAsync"
import { useState, useEffect } from "react"
import { useAppSelector } from "@redux/store"
import { IoSearchSharp, IoLocationSharp } from "react-icons/io5"
import { MdEdit } from "react-icons/md"
import { FiMapPin } from "react-icons/fi"

function CompanyLocation() {
    const { data: companyLocation, isLoading, error } = useGetCompanyLocation()
    const { createLocation, updateLocation } = useCompanyLocationMutations()
    const { SuccessToast, ErrorToast } = useToast()
    const { longitude, latitude } = useAppSelector((state) => state.Geolocation)

    const [isEditing, setIsEditing] = useState(false)
    const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number } | null>(null)
    const [searchQuery, setSearchQuery] = useState("")
    const [isMapModalOpen, setIsMapModalOpen] = useState(false)

    // Initialize selectedLocation when company location data is available
    useEffect(() => {
        if (companyLocation && !selectedLocation) {
            setSelectedLocation({
                lat: Number(companyLocation.lat),
                lng: Number(companyLocation.long)
            })
        }
    }, [companyLocation, selectedLocation])

    // Set initial location to user's geolocation if no company location exists
    useEffect(() => {
        if (!companyLocation && !selectedLocation && latitude && longitude && !isLoading) {
            setSelectedLocation({
                lat: Number(latitude),
                lng: Number(longitude)
            })
        }
    }, [companyLocation, selectedLocation, latitude, longitude, isLoading])

    const hasLocation = !!companyLocation && !error
    const isFormMode = !hasLocation || isEditing

    const handleSaveLocation = catchAsync(
        async () => {
            if (!selectedLocation) {
                ErrorToast({
                    message: "يرجى تحديد موقع الشركة على الخريطة أولاً",
                });
                return;
            }

            if (hasLocation) {
                // Update existing location
                await updateLocation.mutateAsync(selectedLocation);
                SuccessToast({
                    message: "تم تحديث موقع الشركة بنجاح",
                    duration: 2000,
                });
            } else {
                // Create new location
                await createLocation.mutateAsync(selectedLocation);
                SuccessToast({
                    message: "تم حفظ موقع الشركة بنجاح",
                    duration: 2000,
                });
            }
            setIsEditing(false);
        },
        (err: ErrorResponse) => {
            ErrorToast({
                error: {
                    message: err.message || "حدث خطأ أثناء حفظ الموقع",
                    errors: err.errors || {},
                },
            });
        }
    );

    const handleViewOnMap = () => {
        if (companyLocation) {
            setIsMapModalOpen(true);
        }
    };

    const handleCancelEdit = () => {
        setIsEditing(false);
        if (companyLocation) {
            setSelectedLocation({
                lat: Number(companyLocation.lat),
                lng: Number(companyLocation.long)
            });
        } else {
            setSelectedLocation(null);
        }
        setSearchQuery("");
    };

    if (isLoading) {
        return (
            <HelmetContainer title={"موقع الشركة"}>
                <div className="flex flex-col w-full h-full min-h-screen gap-[3dvh]">
                    <BreadCrumbUI
                        path={[
                            { label: "موقع الشركة", href: COMPANY_ROUTES.companyLocation },
                        ]}
                    />
                    <div className="flex justify-center items-center flex-1">
                        <LoadingSpinner />
                    </div>
                </div>
            </HelmetContainer>
        );
    }

    return (
        <HelmetContainer title={"موقع الشركة"}>
            <div className="flex flex-col w-full h-full min-h-screen gap-[3dvh]">
                <BreadCrumbUI
                    path={[
                        { label: "موقع الشركة", href: COMPANY_ROUTES.companyLocation },
                    ]}
                />

                <div className="max-w-4xl mx-auto w-full">
                    {/* Header */}
                    <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h1 className="text-2xl font-bold text-gray-800 mb-2">موقع الشركة</h1>
                                <p className="text-gray-600">
                                    {hasLocation
                                        ? "يمكنك عرض أو تعديل موقع الشركة"
                                        : "يرجى إضافة موقع الشركة لتسهيل الوصول إليها"}
                                </p>
                            </div>
                            <FiMapPin className="text-4xl text-primaryGreen" />
                        </div>
                    </div>

                    {/* Location Display (when location exists and not editing) */}
                    {hasLocation && !isEditing && (
                        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-xl font-semibold text-gray-800">الموقع الحالي</h2>
                                <div className="flex gap-2">
                                    <Button
                                        onClick={() => setIsEditing(true)}
                                        className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors flex items-center gap-2"
                                    >
                                        <MdEdit />
                                        تعديل
                                    </Button>
                                    <Button
                                        onClick={handleViewOnMap}
                                        className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600 transition-colors flex items-center gap-2"
                                    >
                                        <IoLocationSharp />
                                        عرض على الخريطة
                                    </Button>

                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-600">
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <p className="font-medium text-gray-800 mb-1">خط العرض</p>
                                    <p>{Number(companyLocation?.lat).toFixed(6)}</p>
                                </div>
                                <div className="bg-gray-50 p-4 rounded-lg">
                                    <p className="font-medium text-gray-800 mb-1">خط الطول</p>
                                    <p>{Number(companyLocation?.long).toFixed(6)}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Location Form (when no location exists or editing) */}
                    {isFormMode && (
                        <div className="bg-white rounded-lg shadow-md p-6">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-xl font-semibold text-gray-800">
                                    {hasLocation ? "تعديل موقع الشركة" : "إضافة موقع الشركة"}
                                </h2>
                                {isEditing && (
                                    <Button
                                        onClick={handleCancelEdit}
                                        className="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition-colors"
                                    >
                                        إلغاء
                                    </Button>
                                )}
                            </div>

                            {/* Search Field */}
                            <div className="mb-6">
                                <InputField
                                    label="البحث عن موقع"
                                    placeholder="ابحث عن عنوان أو مكان..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    icon={<IoSearchSharp />}
                                />
                                <p className="text-sm text-gray-500 mt-1">
                                    يمكنك البحث عن العنوان لتسهيل تحديد الموقع على الخريطة
                                </p>
                            </div>

                            {/* Map Picker */}
                            <CompanyLocationMapPicker
                                value={selectedLocation}
                                onChange={setSelectedLocation}
                                searchQuery={searchQuery}
                            />

                            {/* Action Buttons */}
                            <div className="flex gap-4 mt-6">
                                <Button
                                    onClick={handleSaveLocation}
                                    disabled={!selectedLocation || createLocation.isPending || updateLocation.isPending}
                                    className="bg-primaryGreen text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                >
                                    {(createLocation.isPending || updateLocation.isPending) && (
                                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    )}
                                    {hasLocation ? "تحديث الموقع" : "حفظ الموقع"}
                                </Button>
                                {selectedLocation && (
                                    <Button
                                        onClick={() => setSelectedLocation(null)}
                                        className="bg-gray-500 text-white px-6 py-3 rounded-lg hover:bg-gray-600 transition-colors"
                                    >
                                        مسح التحديد
                                    </Button>
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Map Modal */}
                {isMapModalOpen && companyLocation && (
                    <MapModal
                        isOpen={isMapModalOpen}
                        onClose={() => setIsMapModalOpen(false)}
                        latitude={Number(companyLocation.lat)}
                        longitude={Number(companyLocation.long)}
                        title="موقع الشركة"
                    />
                )}
            </div>
        </HelmetContainer>
    )
}

export default CompanyLocation