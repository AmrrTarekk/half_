import Image from "@components/UI/image";
import { FaStar, FaWhatsapp } from "react-icons/fa";
import { SlLocationPin } from "react-icons/sl";
import { BiCategory, BiTime } from "react-icons/bi";
import { MdMyLocation } from "react-icons/md";
import { IoCall } from "react-icons/io5";
import { HiOutlineGlobeAlt } from "react-icons/hi";

type Props = {
  company: TCompany;
};

function CompanyCard({ company }: Props) {
  // Handle phone call
  const handleCall = () => {
    if (company.phone) {
      window.open(`tel:${company.phone}`, "_self");
    }
  };

  // Handle WhatsApp
  const handleWhatsApp = () => {
    if (company.whatsapp_phone) {
      window.open(`https://wa.me/${company.whatsapp_phone}`, "_blank");
    }
  };

  // Handle location - use coordinates if location text is not available
  const handleLocation = () => {
    if (company.location) {
      window.open(`https://maps.google.com/?q=${company.location}`, "_blank");
    } else if (company.lat && company.long) {
      window.open(
        `https://maps.google.com/?q=${company.lat},${company.long}`,
        "_blank"
      );
    }
  };

  // Handle website
  const handleWebsite = () => {
    if (company.website_url) {
      window.open(company.website_url, "_blank");
    }
  };

  // Render star rating
  const renderStars = (rating: number = 5) => {
    if (!rating) return null;
    return Array.from({ length: 5 }, (_, index) => (
      <FaStar
        key={index}
        className={`w-3.5 h-3.5 ${
          index < rating ? "text-amber-400" : "text-gray-300"
        } drop-shadow-sm`}
      />
    ));
  };

  const getImageUrl = (imagePath: string) => {
    if (!imagePath) return null;
    return imagePath.startsWith("http")
      ? imagePath
      : `${import.meta.env.VITE_REACT_APP_BASE_URL}/attachments/${imagePath}`;
  };

  // Check if location is available (either text location or coordinates)
  const hasLocation = company.location || (company.lat && company.long);

  // Format date in Arabic
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("ar-EG", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="group relative bg-white rounded-2xl shadow-lg  transition-all duration-500 overflow-hidden border border-gray-100/50 hover:border-[#ECBE40]/30 hover:shadow-[0px_8px_30px_0px_#4A8E8280] hover:-translate-y-1">
      {/* Distance Badge */}
      {company.distance_km && (
        <div className="absolute top-5 left-4 z-10">
          <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-md border border-gray-200/50">
            <MdMyLocation className="w-3.5 h-3.5 text-[#4A8E82]" />
            <span className="text-sm font-semibold text-gray-700">
              {company.distance_km.toFixed(1)} كم
            </span>
          </div>
        </div>
      )}

      {/* Card Content */}
      <div className="relative p-6">
        {/* Header Section */}
        <div className="flex items-start gap-4 mb-5">
          {/* Company Logo */}
          <div className="relative flex-shrink-0">
            <div className="w-16 h-16 rounded-2xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center ring-4 ring-white shadow-lg">
              {company.logo ? (
                <Image
                  src={getImageUrl(company.logo) ?? ""}
                  alt={company.name}
                  className="w-full h-full object-cover"
                  imageLoadingCover="companies"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#4A8E82] to-[#2D5550] rounded-2xl flex items-center justify-center">
                  <span className="text-white text-lg font-bold">
                    {company.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
            {/* Online Status Indicator */}
            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 rounded-full border-3 border-white shadow-sm" />
          </div>

          {/* Company Info */}
          <div className="flex-1 min-w-0">
            {/* Rating */}
            <div className="flex items-center gap-2 mb-2">
              <div className="flex items-center gap-0.5">
                {renderStars(company.rating || 5)}
              </div>
              <span className="text-sm font-medium text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">
                {company.rating || 5}
              </span>
            </div>

            {/* Company Name */}
            <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-2 leading-tight">
              {company.name}
            </h3>

            {/* Registration Date */}
            <div className="flex items-center gap-1 text-gray-500">
              <BiTime className="w-3.5 h-3.5" />
              <span className="text-sm pb-1">
                منذ {formatDate(company.created_at)}
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5">
          {company.phone && (
            <button
              onClick={handleCall}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white rounded-xl text-sm font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
            >
              <IoCall className="w-4 h-4" />
              <span>اتصل</span>
            </button>
          )}

          {hasLocation && (
            <button
              onClick={handleLocation}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-xl text-sm font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
            >
              <SlLocationPin className="w-4 h-4" />
              <span>الموقع</span>
            </button>
          )}

          {(company.service_type || company.website_url) && (
            <button
              onClick={handleWebsite}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-600 hover:to-indigo-700 text-white rounded-xl text-sm font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
            >
              <HiOutlineGlobeAlt className="w-4 h-4" />
              <span>الموقع الإلكتروني</span>
            </button>
          )}

          {company.whatsapp_phone && (
            <button
              onClick={handleWhatsApp}
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[#25D366] to-[#20BA5A] hover:from-[#20BA5A] hover:to-[#1DA851] text-white rounded-xl text-sm font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 shadow-md hover:shadow-lg"
            >
              <FaWhatsapp className="w-4 h-4" />
              <span>واتساب</span>
            </button>
          )}
        </div>

        {/* Company Type Badge */}
        {company.account_type && (
          <div className="mt-4 pt-4 border-t border-gray-100">
            <div className="flex items-center justify-center">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-[#4A8E82]/10 to-[#4A8E82]/20 text-[#4A8E82] rounded-full text-xs font-medium border border-[#4A8E82]/20">
                <BiCategory className="w-3.5 h-3.5" />
                {company.account_type === "company"
                  ? "شركة عقارية"
                  : "مكتب عقاري"}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CompanyCard;
