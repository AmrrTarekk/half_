import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import Image from "@components/UI/image";
import banner1 from "@assets/image/banners/Banners/banner1.png";
import { useContext, useRef } from "react";
import SwiperNavBtns from "@components/UI/swiper-nav-btns";
import { HomeContext } from "./hooks/useHomeContext";
import { Link } from "react-router-dom";

function Banner() {
  const swiperRef = useRef<any>(null);
  const { home } = useContext(HomeContext);
  return (
    <div className="h-[50dvh] md:h-[60dvh] w-full relative">
      <Swiper
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        loop={true}
        modules={[Autoplay, Navigation]}
        className="mySwiper"
        onBeforeInit={(swiper) => {
          swiperRef.current = swiper;
        }}
        dir="rlt"
      >
        <SwiperSlide>
          <Image src={banner1} alt="banner" />
        </SwiperSlide>
        {home?.data?.banners?.map((banner) => (
          <SwiperSlide key={banner.id}>
            <Link to={banner.link || "/"} target="_blank">
              <Image src={`${import.meta.env.VITE_REACT_APP_BASE_URL}/storage/${banner.image}`} alt="banner"
                imageLoadingCover="cities"
              /></Link>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Navigation Buttons */}
      <SwiperNavBtns.Prev swiperRef={swiperRef} />
      <SwiperNavBtns.Next swiperRef={swiperRef} />
    </div>
  );
}

export default Banner;
