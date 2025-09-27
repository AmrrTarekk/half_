import CustomDisplayBox from '@components/CustomDisplayBox'
import BreadCrumbUI from '@components/UI/BreadCrumbUI'
import HelmetContainer from '@HOC/HelmetContainer'
import PlaceholderPages from '@HOC/PlaceholderPages'
import { HOME_ROUTES } from '@routes/routes'
import useGetBonds from '@features/Bonds/hooks/useGetBonds'
import { useState, useEffect } from 'react'
import type { IBondsMine, IBondsReceived } from '@features/Bonds/types'
import isCompanyUser from '@helpers/isCompanyUser'
import MapModal from '@components/UI/MapModal'
import { Link } from 'react-router-dom'


function Bonds() {
    const [bondType, setBondType] = useState<string>("received")
    const { data, isLoading, error } = useGetBonds({ bondType: isCompanyUser() ? bondType : "received" })

    const bonds = data?.data
    const tabs = [
        { id: 'received', label: 'السندات الواردة', icon: '📥' },
        { id: 'mine', label: 'السندات الصادرة', icon: '📤' }
    ]

    const renderBonds = () => {
        if (!bonds || (Array.isArray(bonds) && bonds.length === 0)) {
            return <EmptyState type={bondType as 'mine' | 'received'} />
        }

        return (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {bonds.map((bond: any, index: number) => (
                    bondType === 'mine'
                        ? <BondCardMine key={`${bond.bond_id}-${index}`} bond={bond} />
                        : <BondCardReceived key={`${bond.bond_id}-${index}`} bond={bond} />
                ))}
            </div>
        )
    }

    return (
        <HelmetContainer title="سندات العربون">
            <PlaceholderPages loading={isLoading} error={error}>
                <div className="flex flex-col gap-[5dvh] w-full h-full">
                    <BreadCrumbUI
                        path={[
                            {
                                label: "سندات العربون",
                                href: `${HOME_ROUTES.bonds}`,
                            },
                        ]}
                    />

                    <CustomDisplayBox className="flex flex-col gap-8 relative mx-[5vw] md:mx-[12vw]">
                        {/* Header */}
                        <div className="text-center py-6">
                            <h1 className="text-3xl md:text-4xl font-bold text-primaryGreenDark mb-2">
                                إدارة سندات العربون
                            </h1>
                        </div>

                        {/* Tab Switcher */}
                        <div className="flex justify-center mb-8">
                            <div className="bg-gray-100 rounded-[20px] p-2 flex gap-2">
                                {tabs.filter((tab) => !isCompanyUser() ? tab.id === 'received' : true).map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setBondType(tab.id)}
                                        className={`flex items-center gap-3 px-6 py-3 rounded-[16px] font-medium transition-all duration-300 text-lg ${bondType === tab.id
                                            ? 'bg-white text-primaryGreen shadow-[0px_4px_20px_0px_#02352C20] transform scale-[1.02]'
                                            : 'text-subTextColor hover:text-primaryGreen hover:bg-white/50'
                                            }`}
                                    >
                                        <span className="text-xl">{tab.icon}</span>
                                        <span className="hidden sm:block">{tab.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Stats Cards */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                            <div className="bg-gradient-to-r from-primaryGreen to-primaryGreenLight rounded-[20px] p-6 text-white">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h3 className="text-2xl font-bold">{bonds?.length || 0}</h3>
                                        <p className="text-green-100">إجمالي السندات</p>
                                    </div>
                                    <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                                        <span className="text-2xl">📄</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Bonds Content */}
                        <div className="min-h-[400px]">
                            {renderBonds()}
                        </div>
                    </CustomDisplayBox>
                </div>
            </PlaceholderPages>
        </HelmetContainer>
    )
}

export default Bonds;

// Image Modal Component
const ImageModal = ({ isOpen, onClose, imageSrc, bondId }: {
    isOpen: boolean;
    onClose: () => void;
    imageSrc: string;
    bondId: number
}) => {
    // Disable background scrolling when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        // Cleanup function to restore scroll when component unmounts
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    // Close modal on ESC key press
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleEscape);
        }

        return () => {
            document.removeEventListener('keydown', handleEscape);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[9999] p-4">
            <div className="bg-white rounded-[20px] max-w-4xl max-h-[90vh] w-full overflow-hidden">
                <div className="flex justify-between items-center p-6 border-b border-gray-200">
                    <h3 className="text-xl font-bold text-primaryGreenDark">
                        سند العربون - رقم {bondId}
                    </h3>
                    <button
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700 transition-colors duration-200"
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                <div className="p-6">
                    <img
                        src={imageSrc}
                        alt={`سند العربون ${bondId}`}
                        className="w-full h-auto max-h-[70vh] object-contain rounded-lg"
                        onError={(e) => {
                            e.currentTarget.src = '/src/assets/image/propertyPlaceholderImage.png'
                        }}
                    />
                </div>
            </div>
        </div>
    )
}

// Bond Card Components
const BondCardMine = ({ bond }: { bond: IBondsMine['data'][0] }) => {
    const [showImageModal, setShowImageModal] = useState(false);
    const [showMapModal, setShowMapModal] = useState(false);

    return (
        <>
            <div className="bg-white rounded-[20px] shadow-[0px_8px_30px_0px_#02352C20] hover:shadow-[0px_8px_30px_0px_#4A8E8240] overflow-hidden transition-all duration-300 border border-gray-100">
                <div className="p-6 space-y-4">
                    {/* Header with Bond ID and Image Button */}
                    <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                        <div className="bg-primaryGreen text-white px-4 py-2 rounded-full text-sm font-medium">
                            رقم السند: {bond?.bond_id}
                        </div>
                        <button
                            onClick={() => setShowImageModal(true)}
                            className="bg-primaryYellow hover:bg-primaryYellow/80 text-primaryGreenDark px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-2"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            <span className="pb-1.5">
                                عرض سند الربون
                            </span>
                        </button>
                    </div>

                    {/* Advertisement Info */}
                    <div className="bg-gradient-to-r from-primaryGreenLight/10 to-primaryGreen/5 rounded-xl p-4">
                        <h3 className="text-lg font-bold text-primaryGreenDark mb-2">معلومات الإعلان</h3>
                        <div className="space-y-2 text-sm">
                            <p><span className="font-medium text-primaryGreen">رقم الإعلان:</span> {bond?.advertisement?.advertisement_number}</p>
                            <p><span className="font-medium text-primaryGreen">النوع:</span> {bond?.advertisement?.type}</p>
                            <p><span className="font-medium text-primaryGreen">السعر:</span> {bond?.advertisement?.price?.toLocaleString()} ر.س</p>
                            <div className="flex items-center gap-2">
                                <span className="font-medium text-primaryGreen">الموقع:</span>
                                <button
                                    onClick={() => setShowMapModal(true)}
                                    className="bg-primaryGreen/10 hover:bg-primaryGreen/20 text-primaryGreen hover:text-primaryGreenDark px-3 py-1.5 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 border border-primaryGreen/20 hover:border-primaryGreen/40"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span className='pb-1.5'>
                                        عرض الموقع
                                    </span>                                </button>
                            </div>
                            <p><span className="font-medium text-primaryGreen">الحالة:</span>
                                <span className={`mr-2 px-2 py-1 rounded-full text-xs ${bond?.advertisement?.status === 'نشط' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                                    }`}>
                                    {bond?.advertisement?.status}
                                </span>
                            </p>
                        </div>
                    </div>

                    {/* Owner Info */}
                    <div className="bg-gradient-to-r from-primaryYellow/10 to-primaryYellow/5 rounded-xl p-4">
                        <h3 className="text-lg font-bold text-primaryGreenDark mb-2">مالك الإعلان</h3>
                        <div className="space-y-2 text-sm">
                            <p><span className="font-medium text-primaryGreen">الاسم:</span> {bond?.advertisement_owner?.name}</p>
                            <p><span className="font-medium text-primaryGreen">الهاتف:</span> {bond?.advertisement_owner?.phone}</p>
                            <p><span className="font-medium text-primaryGreen">نوع الحساب:</span> {bond?.advertisement_owner?.account_type}</p>
                        </div>
                    </div>

                    {/* Upload Date & Actions */}
                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                        <p className="text-sm text-subTextColor">تاريخ الرفع: {new Date(bond?.uploaded_at).toLocaleDateString('ar-EG', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

                        <div className="flex gap-2">
                            <Link
                                to={`${HOME_ROUTES.view_advertisement}/${bond?.advertisement?.id}`}
                                className="flex-1 bg-primaryGreen hover:bg-primaryGreenDark text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                                مشاهدة الإعلان
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Image Modal */}
            <ImageModal
                isOpen={showImageModal}
                onClose={() => setShowImageModal(false)}
                imageSrc={bond?.image_url}
                bondId={bond?.bond_id}
            />

            {/* Map Modal */}
            <MapModal
                isOpen={showMapModal}
                onClose={() => setShowMapModal(false)}
                latitude={24.7136} // Default coordinates for Saudi Arabia
                longitude={46.6753}
                title="موقع العقار"
                cityName={bond?.advertisement?.location}
            />
        </>
    )
}

const BondCardReceived = ({ bond }: { bond: IBondsReceived['data'][0] }) => {
    const [showImageModal, setShowImageModal] = useState(false);
    const [showMapModal, setShowMapModal] = useState(false);

    return (
        <>
            <div className="bg-white rounded-[20px] shadow-[0px_8px_30px_0px_#02352C20] hover:shadow-[0px_8px_30px_0px_#4A8E8240] overflow-hidden transition-all duration-300 border border-gray-100">
                <div className="p-6 space-y-4">
                    {/* Header with Bond ID and Image Button */}
                    <div className="flex justify-between items-center pb-4 border-b border-gray-100">
                        <div className="bg-primaryYellow text-primaryGreenDark px-4 py-2 rounded-full text-sm font-medium">
                            رقم السند: {bond?.bond_id}
                        </div>
                        <button
                            onClick={() => setShowImageModal(true)}
                            className="bg-primaryGreen hover:bg-primaryGreenDark text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center gap-2"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 002 2z" />
                            </svg>
                            <span className="pb-1.5">
                                عرض سند الربون
                            </span>
                        </button>
                    </div>

                    {/* User Info */}
                    <div className="bg-gradient-to-r from-primaryYellow/10 to-primaryYellow/5 rounded-xl p-4">
                        <h3 className="text-lg font-bold text-primaryGreenDark mb-2">معلومات المرسل</h3>
                        <div className="space-y-2 text-sm">
                            <p><span className="font-medium text-primaryGreen">الاسم:</span> {bond?.user?.name}</p>
                            <p><span className="font-medium text-primaryGreen">الهاتف:</span> {bond?.user?.phone}</p>
                            <p><span className="font-medium text-primaryGreen">نوع الحساب:</span> {bond?.user?.account_type}</p>
                        </div>
                    </div>

                    {/* Advertisement Info */}
                    <div className="bg-gradient-to-r from-primaryGreenLight/10 to-primaryGreen/5 rounded-xl p-4">
                        <h3 className="text-lg font-bold text-primaryGreenDark mb-2">معلومات الإعلان</h3>
                        <div className="space-y-2 text-sm">
                            <p><span className="font-medium text-primaryGreen">رقم الإعلان:</span> {bond?.advertisement?.advertisement_number}</p>
                            <p><span className="font-medium text-primaryGreen">النوع:</span> {bond?.advertisement?.type}</p>
                            <p><span className="font-medium text-primaryGreen">السعر:</span> {bond?.advertisement?.price?.toLocaleString()} ر.س</p>
                            <p><span className="font-medium text-primaryGreen">المساحة:</span> {bond?.advertisement?.total_area}</p>
                            <div className="flex items-center gap-2">
                                <span className="font-medium text-primaryGreen">الموقع:</span>
                                <button
                                    onClick={() => setShowMapModal(true)}
                                    className="bg-primaryGreen/10 hover:bg-primaryGreen/20 text-primaryGreen hover:text-primaryGreenDark px-3 py-1.5 rounded-lg font-medium transition-all duration-200 flex items-center gap-2 border border-primaryGreen/20 hover:border-primaryGreen/40"
                                >
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                    <span className='pb-1.5'>
                                        عرض الموقع
                                    </span>

                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Upload Date & Actions */}
                    <div className="flex justify-between items-center pt-4 border-t border-gray-100">
                        <p className="text-sm text-subTextColor">تاريخ الاستلام: {new Date(bond?.uploaded_at).toLocaleDateString('ar-SA')}</p>

                        <div className="flex gap-2">
                            <Link
                                to={`${HOME_ROUTES.view_advertisement}/${bond?.advertisement?.id}`}
                                className="flex-1 bg-primaryGreen hover:bg-primaryGreenDark text-white px-4 py-2.5 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center gap-2"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                </svg>
                                مشاهدة الإعلان
                            </Link>

                        </div>
                    </div>
                </div>
            </div>

            {/* Image Modal */}
            <ImageModal
                isOpen={showImageModal}
                onClose={() => setShowImageModal(false)}
                imageSrc={bond.image_url}
                bondId={bond.bond_id}
            />

            {/* Map Modal */}
            <MapModal
                isOpen={showMapModal}
                onClose={() => setShowMapModal(false)}
                latitude={24.7136} // Default coordinates for Saudi Arabia
                longitude={46.6753}
                title="موقع العقار"
                cityName={bond?.advertisement?.location}
            />
        </>
    )
}

// Empty State Component
const EmptyState = ({ type }: { type: 'mine' | 'received' }) => (
    <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="w-32 h-32 bg-gradient-to-br from-primaryGreenLight/20 to-primaryGreen/10 rounded-full flex items-center justify-center mb-6">
            <svg className="w-16 h-16 text-primaryGreenLight" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
        </div>
        <h3 className="text-xl font-bold text-primaryGreenDark mb-2">
            {type === 'mine' ? 'لا توجد سندات صادرة' : 'لا توجد سندات واردة'}
        </h3>
        <p className="text-subTextColor text-center max-w-md">
            {type === 'mine'
                ? 'لم تقم بإرسال أي سندات عربون حتى الآن. ابدأ بإرسال سند عربون للعقارات التي تهتم بها.'
                : 'لم تستلم أي سندات عربون حتى الآن. ستظهر هنا جميع السندات التي يرسلها لك العملاء.'}
        </p>
    </div>
)
