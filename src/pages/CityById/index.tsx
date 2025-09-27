import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import { useCityById, useCityNeighbourhoodData, useNeighbourhoods } from "@features/CityById/hooks";
import { CityFilter, NeighbourhoodFilter, PropertyFilters } from "@features/CityById/components";
import HelmetContainer from "@HOC/HelmetContainer";
import PlaceholderPages from "@HOC/PlaceholderPages";
import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import SwiperNavBtns from "@components/UI/swiper-nav-btns";
import AdvertisementCard from "@components/AdvertisementCard";
import { FaBuildingCircleXmark } from "react-icons/fa6";
import { FaTh, FaTable } from "react-icons/fa";
import { HOME_ROUTES } from "@routes/routes";
import LoadingSpinner from "@components/LoadingSpinner";
import CustomDisplayBox from "@components/CustomDisplayBox";
import AdvertisementBoxTable from "@components/AdvertisementBoxTable";

const CITIES_TYPE = ["بيع", "إيجار"];

function CityById() {
  const swiperRef = useRef<any>(null);
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();

  const [cityType, setCityType] = useState<string>(CITIES_TYPE[0]);
  const [categoryId, setCategoryId] = useState<number>(0);
  const [selectedCityId, setSelectedCityId] = useState<number | null>(null);
  const [selectedNeighbourhoodId, setSelectedNeighbourhoodId] = useState<number | null>(null);
  const [priceSort, setPriceSort] = useState<string>("");
  const [areaSort, setAreaSort] = useState<string>("");
  const viewType = searchParams.get('view') || 'cards';

  // Fetch cities and neighborhoods data
  const { cities, citiesLoading } = useCityNeighbourhoodData();
  const { data: neighbourhoodsData, isLoading: neighbourhoodsLoading } = useNeighbourhoods(selectedCityId);

  const {
    data: city,
    isLoading,
    error,
    isFetching,
  } = useCityById({
    id: Number(id),
    type: cityType,
    categoryId: categoryId,
    cityId: selectedCityId || undefined,
    neighbourhoodId: selectedNeighbourhoodId || undefined,
    price: priceSort || undefined,
    total_area: areaSort || undefined
  });

  const inViewCity = city?.cities?.filter((item) => item.id == Number(id))[0]

  const handleViewChange = useCallback((newView: 'cards' | 'table') => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      newParams.set('view', newView);
      return newParams;
    });
  }, [setSearchParams]);

  const handleCitySelect = useCallback((city: { id: number; name: string; latitude: number; longitude: number; logo: string }) => {
    navigate(`${HOME_ROUTES.cities}/${city.id}?view=${viewType}`);
    setSelectedCityId(city.id);
    setSelectedNeighbourhoodId(null); // Reset neighborhood when city changes
  }, [navigate, viewType]);

  const handleNeighbourhoodSelect = useCallback((neighbourhood: { id: number; name: string; latitude: number; longitude: number }) => {
    setSelectedNeighbourhoodId(neighbourhood.id);
  }, []);

  const handleClearFilters = useCallback(() => {
    setSelectedCityId(null);
    setSelectedNeighbourhoodId(null);
    setPriceSort("");
    setAreaSort("");
  }, []);

  useEffect(() => {
    const checkWindowWidth = () => {
      if (window.innerWidth < 900 && viewType === 'table') {
        handleViewChange('cards');
      }
    };
    checkWindowWidth();
    window.addEventListener('resize', checkWindowWidth);
    return () => {
      window.removeEventListener('resize', checkWindowWidth);
    };
  }, [handleViewChange, viewType]);

  useEffect(() => {
    setSelectedCityId(city?.cities?.filter(city => city.id === Number(id))[0]?.id || null);
  }, [cities, city?.cities, id]);
  return (
    <HelmetContainer title={inViewCity?.name || ""}>
      <PlaceholderPages loading={isLoading} error={error}>
        <div className="flex flex-col gap-[3dvh]  w-full h-full  ">
          <BreadCrumbUI
            path={[
              { label: "المدن", href: HOME_ROUTES.cities },
              {
                label: inViewCity?.name || "",
                href: `${HOME_ROUTES.cities}/${id}`,
              },
            ]}
          />

          <div className="flex items-center justify-center gap-5 rounded-[50px] bg-[#0000001C] p-3 w-fit mx-auto">
            {CITIES_TYPE.map((type, index) => (
              <button
                key={index}
                className={`${cityType === type
                  ? "bg-white text-black shadow-[0px_5px_20px_0px_#0000001A]"
                  : "bg-transparent text-[#7A7A7A]"
                  } text-[18px] md:text-[24px] font-medium px-[8vw] md:px-[5vw] pt-1 pb-2 rounded-[50px] transition-all duration-150`}
                onClick={() => setCityType(type)}
              >
                {`لل${type}`}
              </button>
            ))}
          </div>

          {/* Filters Section */}
          <div className="flex flex-col gap-4 mx-[5vw] md:mx-[12vw]">
            {/* Location Filters */}
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <CityFilter
                  cities={city?.cities as any}
                  selectedCityId={selectedCityId}
                  onCitySelect={handleCitySelect}
                  placeholder={citiesLoading ? "جاري التحميل..." : "اختر المدينة"}
                />
              </div>
              <div className="flex-1">
                <NeighbourhoodFilter
                  neighbourhoods={neighbourhoodsData?.neighbourhoods || []}
                  selectedNeighbourhoodId={selectedNeighbourhoodId}
                  onNeighbourhoodSelect={handleNeighbourhoodSelect}
                  cityId={selectedCityId}
                  placeholder={neighbourhoodsLoading ? "جاري التحميل..." : "اختر الحي"}
                  disabled={!selectedCityId}
                />
              </div>
            </div>

            {/* Property Filters */}
            <PropertyFilters
              priceSort={priceSort}
              setPriceSort={setPriceSort}
              areaSort={areaSort}
              setAreaSort={setAreaSort}
            />

            {/* Clear Filters Button */}
            {(selectedCityId || selectedNeighbourhoodId || priceSort || areaSort) && (
              <div className="flex justify-end">
                <button
                  onClick={handleClearFilters}
                  className="px-4 py-2 text-sm text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition-colors"
                >
                  مسح الفلاتر
                </button>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-[5dvh] w-full relative px-[5vw] md:px-[12vw]">
            <Swiper
              autoplay={{
                delay: 1500,
                disableOnInteraction: false,
              }}
              breakpoints={{
                320: {
                  slidesPerView: 3,
                  spaceBetween: 10,
                },
                640: {
                  slidesPerView: 4,
                  spaceBetween: 15,
                },
                900: {
                  slidesPerView: 5,
                  spaceBetween: 20,
                },
                1200: {
                  slidesPerView: 7,
                  spaceBetween: 15,
                },
              }}
              modules={[Navigation]}
              className="mySwiper"
              onBeforeInit={(swiper) => {
                swiperRef.current = swiper;
              }}
            >
              {[{ id: 0, name: "الكل" }, ...(city?.categories || [])].map(
                (category) => (
                  <SwiperSlide key={category.id}>
                    <button
                      className={`${category.id === categoryId
                        ? " text-black bg-[#C7DCD8] shadow-[0px_5px_20px_0px_#0000001A]"
                        : "bg-transparent text-black"
                        } text-[16px] md:text-[20px] font-medium w-full px-[2vw] pt-2 pb-4 border border-primaryGreen rounded-[16px] transition-all duration-200 whitespace-nowrap`}
                      onClick={() => setCategoryId(category.id)}
                    >
                      {category.name}
                    </button>
                  </SwiperSlide>
                )
              )}
            </Swiper>
            <SwiperNavBtns.Prev
              swiperRef={swiperRef}
              className="!right-[8vw] w-[6vw] md:w-auto"
            />
            <SwiperNavBtns.Next
              swiperRef={swiperRef}
              className="!left-[8vw]  w-[6vw] md:w-auto"
            />
          </div>

          {/* View Toggle Buttons */}
          <div className="hidden 900:flex justify-center gap-4 mb-4">
            <button
              onClick={() => handleViewChange('cards')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${viewType === 'cards'
                ? 'bg-primaryGreen text-white shadow-lg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
            >
              <FaTh className="w-4 h-4" />
              عرض البطاقات
            </button>
            <button
              onClick={() => handleViewChange('table')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${viewType === 'table'
                ? 'bg-primaryGreen text-white shadow-lg'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
            >
              <FaTable className="w-4 h-4" />
              عرض الجدول
            </button>
          </div>

          <CustomDisplayBox className="flex flex-col gap-[5dvh] relative mx-[5vw] md:mx-[12vw]">
            {isFetching ? (
              <div className="flex flex-col items-center justify-center py-0 px-4">
                <LoadingSpinner />
              </div>
            ) : city?.advertisements?.data?.length ? (
              viewType === 'table' ? (
                <AdvertisementBoxTable advertisements={city.advertisements.data} />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {city?.advertisements?.data?.map((ad) => (
                    <AdvertisementCard key={ad.id} advertisement={ad} />
                  ))}
                </div>
              )
            ) : (
              <div className="flex flex-col items-center justify-center py-12 px-4">
                <div className="w-24 h-24 mb-6 text-gray-300">
                  <FaBuildingCircleXmark className="w-24 h-24" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  لا توجد إعلانات حالياً
                </h3>
                <p className="text-gray-500 text-center max-w-md">
                  لم يتم العثور على إعلانات في هذه الفئة. يمكنك تجربة تغيير
                  الفئة أو نوع العقار للحصول على نتائج مختلفة.
                </p>
              </div>
            )}
          </CustomDisplayBox>
        </div>
      </PlaceholderPages>
    </HelmetContainer>
  );
}

export default CityById;
