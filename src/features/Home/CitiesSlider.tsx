import { Navigation, Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import useHomeContext from "./hooks/useHomeContext";
import { useRef } from "react";
import SwiperNavBtns from "@components/UI/swiper-nav-btns";
import { Link } from "react-router-dom";
import { HOME_ROUTES } from "@routes/routes";
import CityCard from "@components/CityCard";

function CitiesSlider() {
  const { home } = useHomeContext();
  const cities = home?.data?.cities || [];
  const swiperRef = useRef<any>(null);

  return (
    <div className="w-full h-full flex justify-center items-center flex-col gap-4  px-2 lg:px-[12vw]">
      <div className="flex justify-between items-center w-full">
        <span className="text-[#4A4A4A] text-[28px] font-medium">المدن</span>
        <Link
          to={HOME_ROUTES.cities}
          className="text-[#D4AB3A] text-[28px] font-medium"
        >
          عرض الكل
        </Link>
      </div>
      <div className="w-full h-full relative">
        <Swiper
          autoplay={{
            delay: 1500,
            disableOnInteraction: false,
          }}
          loop={true}
          breakpoints={{
            320: {
              slidesPerView: 2,
            },
            900: {
              slidesPerView: 3,
              spaceBetween: 15,
            },
          }}
          pagination={{
            clickable: true,
          }}
          modules={[Autoplay, Navigation]}
          className="mySwiper"
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper;
          }}
          dir="rlt"
        >
          {cities.slice(0, 10).map((city, index) => (
            <SwiperSlide key={index} className="p-3 lg:p-5">
              <CityCard city={city} />
            </SwiperSlide>
          ))}
        </Swiper>
        {/* Custom Navigation Buttons */}
        <SwiperNavBtns.Prev swiperRef={swiperRef} className="!right-0" />
        <SwiperNavBtns.Next swiperRef={swiperRef} className="!left-0" />
      </div>
    </div>
  );
}

export default CitiesSlider;
