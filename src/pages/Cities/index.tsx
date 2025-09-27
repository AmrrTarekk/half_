import CityCard from "@components/CityCard";
import CustomDisplayBox from "@components/CustomDisplayBox";
import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import Pagination from "@components/UI/Pagination";
import LoadingSpinner from "@components/LoadingSpinner";
import { useCities } from "@features/Cities/hooks/useCities";
import HelmetContainer from "@HOC/HelmetContainer";
import PlaceholderPages from "@HOC/PlaceholderPages";
import { HOME_ROUTES } from "@routes/routes";
import { useState, useMemo, useEffect } from "react";
import { FiSearch } from "react-icons/fi";
import { TbBuildingBank } from "react-icons/tb";
import { debounce } from "lodash";

function Cities() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const { data: cities, isLoading, error, isFetching } = useCities(page, debouncedSearch);

  // Create a debounced search handler using lodash
  const debouncedSearchHandler = useMemo(
    () => debounce((query: string) => {
      setDebouncedSearch(query);
      setPage(1);
    }, 300),
    []
  );

  useEffect(() => {
    debouncedSearchHandler(search);

    return () => {
      debouncedSearchHandler.cancel();
    };
  }, [search, debouncedSearchHandler]);

  const handlePageChange = (page: number) => {
    setPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };

  const totalPages = cities?.pagination?.last_page || 1;
  const totalCities = cities?.cities?.length || 0;
  const hasCities = totalCities > 0;

  return (
    <HelmetContainer title={"المدن"}>
      <PlaceholderPages loading={isLoading} error={error}>
        <div className="flex flex-col  w-full h-full">
          <BreadCrumbUI path={[{ label: "المدن", href: HOME_ROUTES.cities }]} />

          {/* Search Section */}
          <div className="mx-[5vw] lg:mx-[12vw] my-[3dvh]">
            <div className="relative">
              <div className="flex items-center bg-[#4A8E820D] rounded-[18px] h-[50px] w-full px-4 shadow-inner">
                <FiSearch
                  className="text-primaryGreenLight ml-2 min-w-[22px] flex-shrink-0"
                  size={22}
                />
                <input
                  type="text"
                  className="bg-transparent flex-1 outline-none px-2 text-right placeholder:text-gray-400 min-w-[0px] w-full"
                  placeholder="البحث عن المدن..."
                  dir="rtl"
                  value={search}
                  onChange={handleSearchChange}
                />
              </div>
            </div>
          </div>

          <CustomDisplayBox className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mx-[5vw] lg:mx-[12vw]">
            {isFetching ? (
              <div className="col-span-full flex flex-col items-center justify-center py-12 px-4">
                <LoadingSpinner />
                <p className="text-gray-500 mt-4">جاري تحميل المدن...</p>
              </div>
            ) : hasCities ? (
              cities?.cities.map((city, index) => (
                <CityCard key={city.id || index} city={city} />
              ))
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-12 px-4">
                <div className="w-24 h-24 mb-6 text-gray-300">
                  <TbBuildingBank className="w-24 h-24" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  لا توجد مدن
                </h3>
                <p className="text-gray-500 text-center max-w-md">
                  {debouncedSearch ? `لا توجد نتائج للبحث عن "${debouncedSearch}"` : "لا توجد مدن متاحة حالياً"}
                </p>
              </div>
            )}
          </CustomDisplayBox>

          {/* Pagination */}
          {hasCities && totalPages > 1 && (
            <div className="mx-[5vw] lg:mx-[12vw] mt-8 mb-8">
              <Pagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={handlePageChange}
                isLoading={isFetching}
              />
            </div>
          )}
        </div>
      </PlaceholderPages>
    </HelmetContainer>
  );
}

export default Cities;
