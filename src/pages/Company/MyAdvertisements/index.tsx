import AdvertisementCard from "@components/AdvertisementCard";
import CustomDisplayBox from "@components/CustomDisplayBox";
import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import { useMyAdv } from "@features/Company/MyAdvertisements/hooks/useMyAdv";
import HelmetContainer from "@HOC/HelmetContainer";
import PlaceholderPages from "@HOC/PlaceholderPages";
import { COMPANY_ROUTES } from "@routes/routes";
import { LuCircleFadingPlus } from "react-icons/lu";
import { Link } from "react-router-dom";

function MyAdvertisements() {
  const { data: myAdv, isLoading, error } = useMyAdv();
  return (
    <HelmetContainer title={"إعلاناتي"}>
      <PlaceholderPages loading={isLoading} error={error}>
        <div className="flex flex-col gap-[5dvh]  w-full h-full ">
          <BreadCrumbUI
            path={[
              {
                label: "إعلاناتي",
                href: `${COMPANY_ROUTES.myAdvertisements}`,
              },
            ]}
          />

          <CustomDisplayBox className="flex flex-col gap-[5dvh] relative mx-[5vw] md:mx-[12vw]">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-8">
              {myAdv?.data?.length ? (
                myAdv?.data?.map((ad, index) => (
                  <AdvertisementCard key={index} advertisement={ad} />
                ))
              ) : (
                <div className="col-span-full flex flex-col items-center justify-center py-12 px-4 gap-3">
                  <h3 className="text-xl font-semibold text-gray-700 mb-2">
                    لم يتم إضافة أي إعلانات بعد
                  </h3>
                  <Link
                    to={COMPANY_ROUTES.addAdvertisement}
                    className="bg-[#E9BA3D] text-white flex items-center gap-2 p-2 px-4 rounded-[16px]"
                  >
                    <LuCircleFadingPlus className="text-white text-2xl" />
                    <span className="text-lg pb-1.5">إضافة إعلان</span>
                  </Link>
                </div>
              )}
            </div>
          </CustomDisplayBox>
        </div>
      </PlaceholderPages>
    </HelmetContainer>
  );
}

export default MyAdvertisements;
