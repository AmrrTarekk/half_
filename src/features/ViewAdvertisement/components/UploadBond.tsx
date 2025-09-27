import { useState } from "react";
import ConfirmationModal from "@components/UI/ConfirmationModal";
import ImageUpload from "@components/UI/ImageUpload";
import Spinner from "@components/UI/Spinner";
import { catchAsync } from "@utils/catchAsync";
import axiosDefaultRow from "@utils/axios/axiosDefaultRow";
import { ADVERTISEMENT_API } from "@utils/apis";
import { useToast } from "@hooks/useToast";
import type { ErrorResponse } from "@utils/catchAsync";

type Props = {
    advertisementId: string;
    setReserveAdv: React.Dispatch<React.SetStateAction<boolean>>
}
function UploadBond({ advertisementId, setReserveAdv }: Props) {
    const { SuccessToast, ErrorToast } = useToast();
    const [isOpen, setIsOpen] = useState(false);
    const [showUpload, setShowUpload] = useState(false);
    const [images, setImages] = useState<File[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const handleUploadBond = () => {
        setIsOpen(false);
        setTimeout(() => setShowUpload(true), 200); // Small delay for smooth transition
    };

    const handleConfirmUpload = catchAsync(
        async () => {
            if (images.length === 0) {
                ErrorToast({
                    error: {
                        message: "يرجى اختيار صورة سند العربون أولاً",
                        errors: {},
                    },
                });
                return;
            }

            setIsLoading(true);
            const formData = new FormData();
            formData.append("advertisement_id", advertisementId || "");
            formData.append("image", images[0]);

            await axiosDefaultRow.post(ADVERTISEMENT_API.depositBonds, formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            SuccessToast({
                message: "تم رفع سند العربون بنجاح",
                duration: 2000,
            });

            setReserveAdv(true);
            setShowUpload(false);
            setImages([]);
        },
        (err: ErrorResponse) => {
            ErrorToast({
                error: {
                    message: err.message || "حدث خطأ أثناء رفع سند العربون",
                    errors: err.errors || {},
                },
            });
        },
        () => {
            setIsLoading(false);
        }
    );

    const modalMessage = (
        <>
            <div className="flex flex-col items-center mb-2">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="24" cy="24" r="24" fill="#EAF3FF" />
                    <path d="M24 14C25.1046 14 26 14.8954 26 16C26 17.1046 25.1046 18 24 18C22.8954 18 22 17.1046 22 16C22 14.8954 22.8954 14 24 14ZM22 22C22 21.4477 22.4477 21 23 21H25C25.5523 21 26 21.4477 26 22V34C26 34.5523 25.5523 35 25 35H23C22.4477 35 22 34.5523 22 34V22Z" fill="#2196F3" />
                </svg>
            </div>
            <span className="text-lg">
                لضمان الجدية وتسهيل تواصلك المباشر مع صاحب الإعلان، نرجو رفع
            </span>
            <span className="text-primaryGreen text-lg">
                (سند العربون)
            </span>
        </>
    );

    return (
        <>
            <button
                className="bg-primaryGreen text-white text-2xl px-6 py-4 pb-5 rounded-lg font-medium w-full mt-10"
                onClick={() => setIsOpen(true)}
            >
                تواصل مع المالك
            </button>
            <ConfirmationModal
                isOpen={isOpen}
                onClose={() => setIsOpen(false)}
                onConfirm={handleUploadBond}
                title="نقدّر اهتمامك!"
                message={modalMessage}
                confirmText="رفع السند"
                cancelText="في وقت لاحق"
            />
            {showUpload && (
                <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-[22px] p-6 w-full max-w-md mx-auto flex flex-col items-center relative">
                        {/* Close button */}
                        <button
                            onClick={() => setShowUpload(false)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition-colors"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                        <h3 className="text-2xl font-bold text-[#1B1B1B] mb-6 text-center">سند العربون</h3>
                        <ImageUpload
                            label="برجاء رفع صورة سند العربون"
                            images={images}
                            onChange={setImages}
                            maxImages={1}
                        />

                        <div className="flex gap-3 mt-6 w-full">
                            <button
                                className="bg-primaryGreen text-white px-6 py-2 rounded-lg font-medium flex-1 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                                onClick={handleConfirmUpload}
                                disabled={isLoading || images.length === 0}
                            >
                                {isLoading ? (
                                    <Spinner color="white" />
                                ) : (
                                    "تأكيد الرفع"
                                )}
                            </button>
                            <button
                                className="bg-gray-500 text-white px-6 py-2 rounded-lg font-medium flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                                onClick={() => setShowUpload(false)}
                                disabled={isLoading}
                            >
                                إغلاق
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}

export default UploadBond