import { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Autoplay,
  Pagination,
  Navigation,
  Thumbs,
  EffectFade,
} from "swiper/modules";
import Image from "@components/UI/image";
import FavoriteButton from "@components/AdvertisementCard/FavoriteButton";

interface ImageGalleryProps {
  images?: Array<{ path: string }>;
  advertisement: TAdvertisement;
  categoryName?: string;
}

function ImageGallery({
  images,
  advertisement,
  categoryName,
}: ImageGalleryProps) {
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
  const swiperRef = useRef<any>(null);

  const getImageUrl = (path: string) => {
    return path.startsWith("http")
      ? path
      : `${import.meta.env.VITE_REACT_APP_BASE_URL}/attachments/${path}`;
  };

  return (
    <div className="xl:col-span-2 space-y-6">
      {/* Main Image Slider */}
      <div className="relative h-[500px] bg-gradient-to-br from-gray-100 to-gray-200 rounded-[25px] overflow-hidden shadow-2xl group">
        {images && images.length > 0 ? (
          <Swiper
            modules={[Pagination, Autoplay, Navigation, Thumbs, EffectFade]}
            thumbs={{ swiper: thumbsSwiper }}
            effect="fade"
            pagination={{
              clickable: true,
            }}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            loop={true}
            className="h-full w-full"
            onBeforeInit={(swiper) => {
              swiperRef.current = swiper;
            }}
          >
            {images.map((image, index) => (
              <SwiperSlide key={index}>
                <div className="relative w-full h-full">
                  <Image
                    src={getImageUrl(image.path)}
                    alt={`${categoryName || "إعلان"} - صورة ${index + 1}`}
                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                    imageLoadingCover="cities"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none"></div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <Image
            src="/src/assets/image/placeholder.png"
            alt="صورة افتراضية"
            className="object-cover w-full h-full"
            imageLoadingCover="cities"
          />
        )}
        <FavoriteButton
          advertisement={advertisement}
          location="viewAdvertisement"
        />

        {/* Image counter badge */}
        {images && images.length > 0 && (
          <div className="absolute bottom-4 left-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 pb-2 rounded-full text-sm font-medium">
            {images.length} صور
          </div>
        )}
      </div>

      {/* Thumbnail Images */}
      {images && images.length > 1 && (
        <div className="h-24">
          <Swiper
            onSwiper={setThumbsSwiper}
            spaceBetween={12}
            slidesPerView={6}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[Thumbs]}
            className="h-full"
            breakpoints={{
              0: { slidesPerView: 2 },
              640: { slidesPerView: 3 },
              768: { slidesPerView: 5 },
              1024: { slidesPerView: 6 },
            }}
          >
            {images.map((image, index) => (
              <SwiperSlide key={index}>
                <div className="w-full h-full bg-gray-100 rounded-[15px] overflow-hidden cursor-pointer transition-all duration-300 hover:scale-110 hover:shadow-lg border-2 border-transparent hover:border-primaryGreen/30">
                  <Image
                    src={getImageUrl(image.path)}
                    alt={`صورة مصغرة ${index + 1}`}
                    className="object-cover w-full h-full"
                    imageLoadingCover="cities"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </div>
  );
}

export default ImageGallery;
