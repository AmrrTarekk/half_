import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import { useAuctions } from "@features/Auctions/hooks/useAuctions";
import HelmetContainer from "@HOC/HelmetContainer";
import PlaceholderPages from "@HOC/PlaceholderPages";
import { HOME_ROUTES } from "@routes/routes";
import { HiOutlineFire } from "react-icons/hi2";
import { TbBuildingBank } from "react-icons/tb";

import CustomDisplayBox from "@components/CustomDisplayBox";
import AuctionCard from "@components/AuctionCard";
import { useState } from "react";
import LoadingSpinner from "@components/LoadingSpinner";
import AuctionFilters from "@features/Auctions/components/AuctionFilters";
import { AUCTIONS_TYPE } from "@features/Auctions/types";
import Pagination from "@components/UI/Pagination";

function Auctions() {
  const [cityId, setCityId] = useState<number>(0);
  const [auctionType, setAuctionType] = useState<string>(AUCTIONS_TYPE[0]);
  const [categoryId, setCategoryId] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const {
    data: auctions,
    isLoading,
    error,
    isFetching,
  } = useAuctions({
    cityId,
    auctionType: `مزاد ${auctionType}`,
    categoryId,
    page: currentPage,
  });

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleFilterChange = () => {
    // Reset to first page when filters change
    setCurrentPage(1);
  };

  const totalPages = auctions?.data.auctions.last_page || 1;
  const totalAuctions = auctions?.data.auctions.data.length || 0;
  const hasAuctions = totalAuctions > 0;

  return (
    <HelmetContainer title={"المزادات"}>
      <PlaceholderPages loading={isLoading} error={error}>
        <div className="flex flex-col w-full h-full">
          <BreadCrumbUI
            path={[{ label: "المزادات", href: HOME_ROUTES.auctions }]}
          />

          {/* Header Section */}
          <div className="mx-[5vw] lg:mx-[12vw] my-[3dvh]">
            <div className="flex items-center gap-3 mb-0">
              <div className="p-3 bg-gradient-to-br from-[#4A8E82] to-[#2D5550] rounded-2xl">
                <HiOutlineFire className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  المزادات المتاحة
                </h2>
                <p className="text-gray-600">اكتشف أفضل الفرص العقارية</p>
              </div>
            </div>
          </div>

          {/* Filters Section */}
          <AuctionFilters
            auctions={auctions}
            cityId={cityId}
            setCityId={(id) => {
              setCityId(id);
              handleFilterChange();
            }}
            auctionType={auctionType}
            setAuctionType={(type) => {
              setAuctionType(type);
              handleFilterChange();
            }}
            categoryId={categoryId}
            setCategoryId={(id) => {
              setCategoryId(id);
              handleFilterChange();
            }}
          />

          <CustomDisplayBox className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mx-[5vw] lg:mx-[12vw] mt-[2dvh]">
            {isFetching ? (
              <div className="col-span-full flex flex-col items-center justify-center py-12 px-4">
                <LoadingSpinner />
                <p className="text-gray-500 mt-4">جاري تحميل المزادات...</p>
              </div>
            ) : hasAuctions ? (
              auctions?.data.auctions.data.map((auction) => (
                <AuctionCard
                  key={auction.id}
                  auction={auction}
                  category={auctions?.data.categories.find(
                    (category) => category.id === auction.category_id
                  )}
                />
              ))
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-12 px-4">
                <div className="w-24 h-24 mb-6 text-gray-300">
                  <TbBuildingBank className="w-24 h-24" />
                </div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  لا توجد مزادات حالياً
                </h3>
                <p className="text-gray-500 text-center max-w-md">
                  لا يوجد مزادات متاحة حالياً. يمكنك التحقق في وقت لاحق.
                </p>
              </div>
            )}
          </CustomDisplayBox>

          {/* Pagination */}
          {hasAuctions && totalPages > 1 && (
            <div className="mx-[5vw] lg:mx-[12vw] mt-8 mb-8">
              <Pagination
                currentPage={currentPage}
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

export default Auctions;
