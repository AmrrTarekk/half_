import { FiCalendar } from "react-icons/fi";
import { BsArrowUpRight } from "react-icons/bs";
import { MdOutlineAreaChart } from "react-icons/md";
import { RiAuctionLine } from "react-icons/ri";
import { BiCategory } from "react-icons/bi";
import Image from "@components/UI/image";
import type { TCategory } from "@features/Favorites/types";
import { useLocation } from "react-router-dom";
import { COMPANY_ROUTES } from "@routes/routes";
import { useState } from "react";
import ConfirmationModal from "../UI/ConfirmationModal";
import { catchAsync } from "@utils/catchAsync";
import { myAuctionsApi } from "@features/Company/MyAuctions/api/myAuctionsApi";
import { useToast } from "@hooks/useToast";
import { useQueryClient } from "@tanstack/react-query";
import { MY_AUCTIONS_QUERY_KEY } from "@features/Company/MyAuctions/hooks/useMyAuctions";

type Props = {
  auction: TAuction;
  category?: TCategory | undefined;
};

function AuctionBody({ auction, category }: Props) {
  const { pathname } = useLocation();
  const [isReserveModalOpen, setReserveModalOpen] = useState(false);
  const [isDeleteModalOpen, setDeleteModalOpen] = useState(false);
  const { ErrorToast, SuccessToast } = useToast();
  const queryClient = useQueryClient();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const time = date.toLocaleTimeString("ar-EG", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone: "Asia/Riyadh",
    });
    const dateFormatted = date.toLocaleDateString("ar-EG", {
      month: "short",
      day: "numeric",
      timeZone: "Asia/Riyadh",
    });
    return `${time} • ${dateFormatted}`;
  };

  const openAuctionLink = (link: string) => {
    if (!link) return null;
    window.open(link, "_blank", "noopener,noreferrer");
  };

  const handleReserve = () => {
    // TODO: Implement reserve logic
    setReserveModalOpen(false);
  };

  const handleDelete = catchAsync(
    async (e: any) => {
      e?.preventDefault();
      e?.stopPropagation();
      await myAuctionsApi.deleteAuction(auction.id.toString());
      queryClient.invalidateQueries({ queryKey: [MY_AUCTIONS_QUERY_KEY] });
      SuccessToast({
        message: "تم حذف المزاد بنجاح",
        duration: 1000,
      });
    },
    (err) => {
      ErrorToast({
        message: err.message || "حدث خطأ أثناء حذف المزاد",
      });
    },
    () => {
      setDeleteModalOpen(false);
    }
  );

  return (
    <div className="p-6 space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-2xl p-4 text-center group-hover:from-[#4A8E82]/5 group-hover:to-[#4A8E82]/10 transition-all duration-300">
          <div className="flex items-center justify-center gap-2 mb-2">
            <MdOutlineAreaChart className="w-4 h-4 text-[#4A8E82]" />
            <span className="text-sm font-medium text-gray-600">المساحة</span>
          </div>
          <p className="text-lg font-bold text-gray-900">{auction.area}</p>
          <p className="text-sm text-gray-500">متر مربع</p>
        </div>

        <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-2xl p-4 text-center group-hover:from-[#BD9833]/5 group-hover:to-[#BD9833]/10 transition-all duration-300">
          <div className="flex items-center justify-center gap-2 mb-2">
            <RiAuctionLine className="w-4 h-4 text-[#BD9833]" />
            <span className="text-sm font-medium text-gray-600">
              نوع المزاد
            </span>
          </div>
          <p className="text-sm font-bold text-gray-900">
            {auction.auctions_type}
          </p>
        </div>
      </div>
      {category ? (
        <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-2xl p-4 text-center group-hover:from-[#4A8E82]/5 group-hover:to-[#4A8E82]/10 transition-all duration-300">
          <div className="flex items-center justify-center gap-2 mb-2">
            <BiCategory className="w-4 h-4 text-[#4A8E82]" />
            <span className="text-sm font-medium text-gray-600">الفئة</span>
          </div>
          <p className="text-sm font-bold text-gray-900">{category.name}</p>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-2xl p-4 text-center group-hover:from-[#4A8E82]/5 group-hover:to-[#4A8E82]/10 transition-all duration-300">
          <div className="flex items-center justify-center gap-2 mb-2">
            <BiCategory className="w-4 h-4 text-[#4A8E82]" />
            <span className="text-sm font-medium text-gray-600">الفئة</span>
          </div>
          <p className="text-sm font-bold text-gray-900">غير محدد</p>
        </div>
      )}

      {/* Timeline */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-lg font-medium text-gray-700">
          <FiCalendar className="w-4 h-4" />
          <span>مواعيد المزاد</span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl border border-green-100">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-[16px] font-medium text-green-800">
                البداية
              </span>
            </div>
            <span className="text-[16px] text-green-700">
              {formatDate(auction.starting_date)}
            </span>
          </div>

          <div className="flex items-center justify-between p-3 bg-red-50 rounded-xl border border-red-100">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-red-500 rounded-full"></div>
              <span className="text-[16px] font-medium text-red-800">
                النهاية
              </span>
            </div>
            <span className="text-[16px] text-red-700">
              {formatDate(auction.ending_date)}
            </span>
          </div>
        </div>
      </div>

      {/* Description */}
      {auction.notes && (
        <div className="p-2 px-4 bg-gray-50 rounded-2xl border border-gray-100">
          <p className="text-[16px] text-gray-700 leading-relaxed">
            {auction.notes.length > 120
              ? `${auction.notes.substring(0, 120)}...`
              : auction.notes}
          </p>
        </div>
      )}

      {/* User Card */}
      {pathname !== COMPANY_ROUTES.myAuctions && <div className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100/50 rounded-2xl border border-gray-100 gap-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-[#4A8E82] to-[#2D5550] rounded-full flex items-center justify-center">
              {auction.user.logo ? (
                <Image
                  src={auction.user.logo}
                  alt={auction.user.name}
                  className="w-full h-full object-cover rounded-full"
                />
              ) : (
                <span className="text-white text-sm font-bold">
                  {auction.user.name.charAt(0)}
                </span>
              )}
            </div>
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">
              {auction.user.name.length > 15
                ? `${auction.user.name.substring(0, 15)}...`
                : auction.user.name}
            </p>
            <p className="text-xs text-gray-500">مقدم المزاد</p>
          </div>
        </div>

        <button
          onClick={() => openAuctionLink(auction.auction_link)}
          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#4A8E82] to-[#5BA89A] text-white rounded-xl hover:from-[#3D7A6E] hover:to-[#4A8E82] transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl text-sm font-medium"
        >
          <span>دخول المزاد</span>
          <BsArrowUpRight className="w-4 h-4" />
        </button>
      </div>}
      {pathname === COMPANY_ROUTES.myAuctions &&
        <div className="flex gap-8 justify-center my-4">
          <button
            type="button"
            className="bg-primaryGreenLight hover:bg-primaryGreen text-white rounded-xl px-5 py-2 pb-3 text-lg font-medium focus:outline-none transition-colors duration-200"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setReserveModalOpen(true);
            }}
          >
            حجز المزاد
          </button>
          <button
            type="button"
            className="bg-[#A30707] hover:bg-[#A30707]/80 text-white rounded-xl px-5 py-2 pb-3 text-lg font-medium focus:outline-none transition-colors duration-200"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setDeleteModalOpen(true);
            }}
          >
            حذف المزاد
          </button>
        </div>
      }

      <ConfirmationModal
        isOpen={isReserveModalOpen}
        onClose={(e) => {
          e?.preventDefault();
          e?.stopPropagation();
          setReserveModalOpen(false);
        }}
        onConfirm={handleReserve}
        title="تأكيد الحجز"
        message="هل أنت متأكد أنك تريد حجز هذا المزاد؟"
        confirmText="تأكيد"
        cancelText="إلغاء"
      />
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        onClose={(e) => {
          e?.preventDefault();
          e?.stopPropagation();
          setDeleteModalOpen(false);
        }}
        onConfirm={handleDelete}
        title="تأكيد الحذف"
        message="هل أنت متأكد أنك تريد حذف هذا المزاد؟"
        confirmText="حذف"
        cancelText="إلغاء"
      />
    </div>
  );
}

export default AuctionBody;
