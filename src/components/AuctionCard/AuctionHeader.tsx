import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { GiAlarmClock } from "react-icons/gi";
import { RiAuctionLine } from "react-icons/ri";
import { FiLink, FiPlay, FiMapPin } from "react-icons/fi";
import { HiOutlinePhoto } from "react-icons/hi2";
import { useCallback } from "react";
import Image from "@components/UI/image";
type Props = {
  auction: TAuction;
};

function AuctionHeader({ auction }: Props) {
  const getAuctionStatus = useCallback((startDate: string, endDate: string) => {
    if (!startDate || !endDate) return null;
    const now = new Date();
    const start = new Date(startDate);
    const end = new Date(endDate);

    if (now < start) {
      return {
        status: "upcoming",
        label: "قادم",
        color: "bg-[#E9BA3D] text-[#1d252d]",
      };
    } else if (now >= start && now <= end) {
      return { status: "live", label: "جاري الآن", color: "bg-[#048848]" };
    } else {
      return { status: "ended", label: "منتهي", color: "bg-[#485661]" };
    }
  }, []);
  const auctionStatus = getAuctionStatus(
    auction.starting_date,
    auction.ending_date
  );

  const getImageUrl = useCallback((imagePath: string) => {
    if (!imagePath) return null;
    return imagePath.startsWith("http")
      ? imagePath
      : `${import.meta.env.VITE_REACT_APP_BASE_URL}/attachments/${imagePath}`;
  }, []);

  const openAuctionLink = (link: string) => {
    if (!link) return null;
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Status Badge */}
      <div className="absolute top-6 left-6 z-20">
        <div
          className={`${auctionStatus?.color} text-white px-3 py-1 rounded-[8px] text-sm font-medium flex items-center gap-1 backdrop-blur-sm bg-opacity-90 shadow-lg`}
        >
          {auctionStatus?.status === "live" && (
            <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          )}
          {auctionStatus?.status === "upcoming" && (
            <GiAlarmClock className="w-4 h-4" />
          )}

          {auctionStatus?.status === "ended" && (
            <RiAuctionLine className="w-4 h-4" />
          )}

          <span className="pb-1">{auctionStatus?.label}</span>
        </div>
      </div>

      {/* Image Slider/Gradient Header */}
      <div className="relative h-[20rem] overflow-hidden">
        {auction.images && auction.images.length > 0 ? (
          <div className="relative w-full h-full">
            <Swiper
              autoplay={{
                delay: 1000 + auction.id * 500, // Stagger autoplay for different cards
                disableOnInteraction: false,
              }}
              loop={auction.images.length > 1}
              modules={[Pagination, Autoplay]}
              className="h-full w-full"
              pagination={{
                clickable: true,
                dynamicBullets: true,
              }}
            >
              {auction.images.map((image, index) => (
                <SwiperSlide key={image.id}>
                  <div className="relative w-full h-full">
                    <Image
                      src={getImageUrl(image.image_path) || ""}
                      alt={`مزاد ${auction.type} - صورة ${index + 1}`}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                    {/* Pattern Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#4A8E82]/30 to-transparent mix-blend-multiply"></div>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        ) : (
          <div className="relative h-full bg-gradient-to-br from-[#4A8E82] via-[#5BA89A] to-[#6BC5B8]">
            <div className="absolute inset-0 bg-black/5"></div>
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full"></div>
            <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-white/5 rounded-full"></div>
            {/* No Image Placeholder */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center text-white/80">
                <HiOutlinePhoto className="w-12 h-12 mx-auto mb-2" />
                <p className="text-sm">لا توجد صورة</p>
              </div>
            </div>
          </div>
        )}

        {/* Action Icons */}
        <div className="absolute top-6 right-6 flex items-center gap-2 z-20">
          <button
            onClick={() => openAuctionLink(auction.auction_link)}
            className="cursor-pointer p-2.5 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-xl transition-all duration-300 hover:scale-110 shadow-lg"
            title="رابط المزاد"
          >
            <FiLink className="w-4 h-4 text-white" />
          </button>

          {auction.images && auction.images.length > 1 && (
            <div
              className="p-2.5 bg-white/20 backdrop-blur-sm rounded-xl shadow-lg"
              title="عدد الصور"
            >
              <div className="flex items-center gap-1 text-white text-xs">
                <HiOutlinePhoto className="w-4 h-4" />
                <span>{auction.images.length}</span>
              </div>
            </div>
          )}

          {auction.video_path && (
            <div
              className="p-2.5 bg-white/20 backdrop-blur-sm rounded-xl shadow-lg cursor-pointer hover:bg-white/30 hover:scale-110"
              onClick={() => openAuctionLink(auction.video_path)}
              title="مشاهدة الفيديو"
            >
              <FiPlay className="w-4 h-4 text-white" />
            </div>
          )}
        </div>

        {/* Title Overlay on Image */}
        <div className="absolute bottom-4 right-6 left-6 z-10">
          <h3 className="text-xl font-bold text-white leading-tight drop-shadow-lg">
            مزاد {auction.type === "بيع" ? "بيع" : "شراء"} عقاري
          </h3>
          <div className="flex items-center gap-2 text-sm text-white/90 mt-1">
            <FiMapPin className="w-4 h-4" />
            <span className="text-[16px]">{auction.city.name}</span>
          </div>
        </div>
      </div>
    </>
  );
}

export default AuctionHeader;
