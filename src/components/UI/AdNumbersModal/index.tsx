import { useRef, useEffect, useState } from "react";
import Button from "@components/UI/button";
import InputField from "@components/UI/InputField";
import LicenseInfoModal from "@components/UI/LicenseInfoModal";
import { FaClipboardList, FaHistory } from "react-icons/fa";

type Props = {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (licenseAdNumber: string, historyAdNumber: string) => void;
    isLoading?: boolean;
};

function AdNumbersModal({
    isOpen,
    onClose,
    onSubmit,
    isLoading = false,
}: Props) {
    const modalRef = useRef<HTMLDivElement>(null);
    const [licenseAdNumber, setLicenseAdNumber] = useState("");
    const [historyAdNumber, setHistoryAdNumber] = useState("");
    const [showLicenseInfoModal, setShowLicenseInfoModal] = useState(false);
    const [errors, setErrors] = useState<{
        licenseAdNumber?: string;
        historyAdNumber?: string;
    }>({});

    useEffect(() => {
        const handleEscape = (event: KeyboardEvent) => {
            if (event.key === "Escape" && !isLoading) {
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
    }, [isOpen, onClose, isLoading]);

    const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
        if (event.target === modalRef.current && !isLoading) {
            onClose();
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newErrors: { licenseAdNumber?: string; historyAdNumber?: string } = {};

        if (!licenseAdNumber.trim()) {
            newErrors.licenseAdNumber = "رقم الإعلان في الرخصة مطلوب";
        }

        if (!historyAdNumber.trim()) {
            newErrors.historyAdNumber = "رقم الإعلان في السجل مطلوب";
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setErrors({});
        onSubmit(licenseAdNumber, historyAdNumber);
    };

    const handleClose = () => {
        setLicenseAdNumber("");
        setHistoryAdNumber("");
        setErrors({});
        setShowLicenseInfoModal(false);
        onClose();
    };

    const handleLicenseInfoClick = () => {
        setShowLicenseInfoModal(true);
    };

    const handleCloseLicenseInfoModal = () => {
        setShowLicenseInfoModal(false);
    };

    if (!isOpen) return null;

    return (
        <div
            ref={modalRef}
            className="fixed inset-0 bg-black bg-opacity-50 z-[10000] flex items-center justify-center p-4"
            onClick={handleBackdropClick}
        >
            <div className="bg-white rounded-[22px] p-6 w-full max-w-lg mx-auto">
                <div className="flex flex-col justify-between items-center">
                    <h3 className="text-xl font-bold text-[#1B1B1B] mb-6 text-center">
                        رخصة الاعلان
                    </h3>
                    <p className="text-sm text-[#1B1B1B] mb-6 text-center">
                        بناء علي نظام الوساطة العقارية لايمكن الاعلان في المنصات العفارية الا بوجود رخصة اعلان.
                        <span
                            className="text-primaryGreen underline cursor-pointer hover:text-primaryGreen/80 transition-colors"
                            onClick={handleLicenseInfoClick}
                        >
                            ما هي رخصة الاعلان و كيفية الحصول عليها؟
                        </span>
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <InputField
                        label="رقم الإعلان في الرخصة"
                        placeholder="أدخل رقم الإعلان في الرخصة"
                        icon={<FaClipboardList className="text-primaryGreen" />}
                        value={licenseAdNumber}
                        onChange={(e) => setLicenseAdNumber(e.target.value)}
                        error={errors.licenseAdNumber}
                        dir="rtl"
                    />

                    <InputField
                        label="رقم الإعلان في السجل"
                        placeholder="أدخل رقم الإعلان في السجل"
                        icon={<FaHistory className="text-primaryGreen" />}
                        value={historyAdNumber}
                        onChange={(e) => setHistoryAdNumber(e.target.value)}
                        error={errors.historyAdNumber}
                        dir="rtl"
                    />

                    <div className="flex gap-3 justify-center mt-6">
                        <Button
                            type="button"
                            onClick={handleClose}
                            className="bg-gray-200 text-[#1B1B1B] px-6 py-2 rounded-[22px] font-medium"
                            disabled={isLoading}
                        >
                            إلغاء
                        </Button>
                        <Button
                            type="submit"
                            className="bg-primaryGreen text-white px-6 py-2 rounded-[22px] font-medium"
                            disabled={isLoading}
                        >
                            متابعة
                        </Button>
                    </div>
                </form>
            </div>

            <LicenseInfoModal
                isOpen={showLicenseInfoModal}
                onClose={handleCloseLicenseInfoModal}
            />
        </div>
    );
}

export default AdNumbersModal; 