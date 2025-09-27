import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import HelmetContainer from "@HOC/HelmetContainer";
import useCompaniesOffices from "@features/CompaniesOffices/hooks/useCompaniesOffices";
import PlaceholderPages from "@HOC/PlaceholderPages";
import { useAppSelector } from "@redux/store";
import { HOME_ROUTES } from "@routes/routes";
import CompanyCard from "@features/CompaniesOffices/components/CompanyCard";
import CustomDisplayBox from "@components/CustomDisplayBox";

function CompaniesOffices() {
  const { latitude, longitude } = useAppSelector((state) => state.Geolocation);
  const {
    data: companiesOffices,
    isLoading,
    error,
  } = useCompaniesOffices({
    lat: latitude ?? 0,
    long: longitude ?? 0,
  });

  return (
    <HelmetContainer title={"الشركات والمكاتب"}>
      <PlaceholderPages loading={isLoading} error={error}>
        <div className="flex flex-col gap-[4dvh] w-full h-full">
          <BreadCrumbUI
            path={[
              {
                label: "الشركات والمكاتب",
                href: HOME_ROUTES.companies_offices,
              },
            ]}
          />

          <CustomDisplayBox className="mx-[5vw] md:mx-[12vw]">
            {companiesOffices && companiesOffices.length > 0 ? (
              <>
                {/* Results Count */}
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-[#333] mb-2">
                    الشركات والمكاتب القريبة منك
                  </h2>
                  <p className="text-gray-600">
                    تم العثور على {companiesOffices.length} شركة ومكتب عقاري
                  </p>
                </div>

                {/* Companies Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {companiesOffices.map((company) => (
                    <CompanyCard key={company.id} company={company} />
                  ))}
                </div>
              </>
            ) : (
              <div className="">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                    <span className="text-gray-400 text-2xl">🏢</span>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-700">
                    لا توجد شركات أو مكاتب عقارية قريبة
                  </h3>
                  <p className="text-gray-500">
                    حاول البحث في موقع آخر أو تحقق من إعدادات الموقع الخاص بك
                  </p>
                </div>
              </div>
            )}
          </CustomDisplayBox>
        </div>
      </PlaceholderPages>
    </HelmetContainer>
  );
}

export default CompaniesOffices;
