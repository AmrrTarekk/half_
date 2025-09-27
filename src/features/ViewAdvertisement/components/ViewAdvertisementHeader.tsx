import { HiSparkles } from "react-icons/hi";
import { MdVerified } from "react-icons/md";
import { FiCopy } from "react-icons/fi";
import Button from "@components/UI/button";
import { useToast } from "@hooks/useToast";

interface ViewAdvertisementHeaderProps {
  advertisementNumber?: string;
  advertisementTitle?: string;
  realEstateAge?: string;
}

function ViewAdvertisementHeader({
  advertisementNumber,
  advertisementTitle,
  realEstateAge,
}: ViewAdvertisementHeaderProps) {
  const { SuccessToast } = useToast();

  const handleCopyLink = (toBeCopied: string) => {
    navigator.clipboard.writeText(toBeCopied);
    SuccessToast({
      message: toBeCopied.startsWith("http")
        ? "تم نسخ الرابط بنجاح"
        : "تم نسخ الرقم بنجاح",
      duration: 800,
    });
  };
  return (
    <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 p-6 bg-gradient-to-r from-white/80 to-gray-50/80 backdrop-blur-sm rounded-[25px] border border-gray-200/50">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <HiSparkles className="text-primaryGreen text-2xl" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent leading-[140%]">
            {advertisementTitle?.includes("عقار")
              ? "عقار مميز"
              : advertisementTitle?.includes("شقة")
              ? "شقة مميزة"
              : advertisementTitle?.includes("فيلا")
              ? "فيلا مميزة"
              : advertisementTitle?.includes("محل")
              ? "محل مميز"
              : advertisementTitle?.includes("ارض")
              ? "ارض مميزة"
              : advertisementTitle?.includes("منزل")
              ? "منزل مميز"
              : advertisementTitle}
          </h1>
          <MdVerified className="text-blue-500 text-xl" />
          {realEstateAge === "جديد" && (
            <span className="px-4 py-2 pb-3 rounded-full text-white text-sm font-semibold bg-gradient-to-r from-emerald-400 to-emerald-600 shadow-lg shadow-emerald-500/25 animate-pulse">
              {realEstateAge}
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <p className="text-gray-600 text-lg">
            رقم الإعلان: {advertisementNumber}
          </p>
          <FiCopy
            className="w-5 h-5  cursor-pointer "
            onClick={() => handleCopyLink(advertisementNumber || "")}
          />
        </div>
      </div>
      <div className="flex items-center gap-3 mt-4 md:mt-0">
        <Button
          onClick={() => handleCopyLink(window.location.href)}
          className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white border-0 rounded-[15px] px-4 py-2 transition-all duration-300 hover:scale-105 shadow-lg shadow-blue-500/25"
        >
          <FiCopy className="w-4 h-4" />
          نسخ الرابط
        </Button>
      </div>
    </div>
  );
}

export default ViewAdvertisementHeader;
