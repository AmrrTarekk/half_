import AdvertisementCard from "@components/AdvertisementCard";
import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import { useSearch } from "@features/Search/hooks/useSearch";
import HelmetContainer from "@HOC/HelmetContainer";
import PlaceholderPages from "@HOC/PlaceholderPages";
import { HOME_ROUTES } from "@routes/routes";
import { FaBuildingCircleXmark } from "react-icons/fa6";
import { FaTh, FaTable } from "react-icons/fa";
import { useSearchParams } from "react-router-dom";
import LoadingSpinner from "@components/LoadingSpinner";
import CustomDisplayBox from "@components/CustomDisplayBox";
import { useCallback, useEffect } from "react";
import AdvertisementBoxTable from "@components/AdvertisementBoxTable";

function SearchPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchInput = searchParams.get("q");

  // Get view type from URL parameter, default to 'cards'
  const viewType = searchParams.get('view') || 'cards';

  const {
    data: searchResults,
    isLoading,
    error,
    isFetching,
  } = useSearch(searchInput?.trim() || "");

  // Update URL when view type changes
  const handleViewChange = useCallback((newView: 'cards' | 'table') => {
    setSearchParams(prev => {
      const newParams = new URLSearchParams(prev);
      newParams.set('view', newView);
      return newParams;
    });
  }, [setSearchParams])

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



  return (
    <HelmetContainer title={"البحث"}>
      <PlaceholderPages loading={isLoading} error={error}>
        <div className="flex flex-col gap-[5dvh]  w-full h-full ">
          <BreadCrumbUI
            path={[
              {
                label: "نتائج البحث",
                href: `${HOME_ROUTES.search}?q=${searchInput}`,
              },
            ]}
          />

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
            ) : searchResults?.data.length ? (
              viewType === 'table' ? (
                <AdvertisementBoxTable advertisements={searchResults.data} />
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {searchResults?.data.map((ad) => (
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
                  لا توجد نتائج للبحث
                </p>
              </div>
            )}
          </CustomDisplayBox>
        </div>
      </PlaceholderPages>
    </HelmetContainer>
  );
}

export default SearchPage;
