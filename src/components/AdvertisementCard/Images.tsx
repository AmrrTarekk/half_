import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import Image from "@components/UI/image";
import { useRef } from "react";
import FavoriteButton from "./FavoriteButton";

type Props = {
  advertisement: TAdvertisement;
};

function Images({ advertisement }: Props) {
  const swiperRef = useRef<any>(null);

  const getImageUrl = (path: string) => {
    return path.startsWith("http")
      ? path
      : `${import.meta.env.VITE_REACT_APP_BASE_URL}/attachments/${path}`;
  };

  if (!advertisement) return null;

  return (
    <div className="relative w-full h-72 bg-gray-100">
      {advertisement.images && advertisement.images.length > 0 ? (
        <Swiper
          autoplay={{
            delay: Math.floor(Math.random() * 1000) + 2000,
            disableOnInteraction: false,
          }}
          loop={true}
          modules={[Pagination, Autoplay]}
          className="h-full w-full"
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
        >
          {advertisement.images.map((image, index) => (
            <SwiperSlide key={index}>
              <Image
                src={getImageUrl(image.path)}
                alt={`${advertisement.category?.name || "إعلان"} - صورة ${
                  index + 1
                }`}
                className="object-cover w-full h-full"
                imageLoadingCover="cities"
              />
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

      <FavoriteButton advertisement={advertisement} />
    </div>
  );
}

export default Images;
