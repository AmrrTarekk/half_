import CustomDisplayBox from "@components/CustomDisplayBox";
import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import AdvertisementDataTableModal from "@components/UI/AdvertisementDataTableModal";
import useViewAdvertisement from "@features/ViewAdvertisement/hooks/useViewAdvertisement";
import HelmetContainer from "@HOC/HelmetContainer";
import PlaceholderPages from "@HOC/PlaceholderPages";
import { ACCOUNT_ROUTES, HOME_ROUTES } from "@routes/routes";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import {
  ViewAdvertisementHeader,
  ImageGallery,
  PropertyPriceCard,
  PropertyDetails,
  PropertyDescription,
  PropertyStats,
  PropertyFeatures,
} from "@features/ViewAdvertisement/components";
import UploadBond from "@features/ViewAdvertisement/components/UploadBond";
import isCompanyUser from "@helpers/isCompanyUser";
import { useAppSelector } from "@redux/store";

function ViewAdvertisement() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isDataTableModalOpen, setIsDataTableModalOpen] = useState(false);
  const { user_info } = useAppSelector(state => state.Login)
  const [reserveAdv, setReserveAdv] = useState(false);

  const {
    data: viewAdvertisement,
    isLoading,
    error,
  } = useViewAdvertisement({
    id: Number(id),
  });

  const advertisement = viewAdvertisement?.data;
  const hasDepositBond = viewAdvertisement?.has_deposit_bond;

  if (!advertisement) return null;

  return (
    <HelmetContainer title={advertisement.advertisement_number || ""}>
      <PlaceholderPages loading={isLoading} error={error}>
        <div className="flex flex-col w-full h-full gap-[3dvh]">
          <BreadCrumbUI
            path={[
              { label: "الرئيسية", href: HOME_ROUTES.home },
              {
                label: advertisement.advertisement_number || "",
                href: `${HOME_ROUTES.view_advertisement}/${id}`,
              },
            ]}
          />
          <CustomDisplayBox className="relative overflow-hidden">
            <div className="relative z-10">
              {/* Header Component */}
              <ViewAdvertisementHeader
                realEstateAge={advertisement.real_estate_age}
                advertisementNumber={advertisement.advertisement_number}
                advertisementTitle={advertisement.description}
              />

              {/* Data Table Button */}
              {/* <div className="mb-6">
                <button
                  onClick={() => setIsDataTableModalOpen(true)}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  عرض جميع البيانات في جدول
                </button>
              </div> */}

              <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
                {/* Image Gallery Component */}
                <ImageGallery
                  images={advertisement.images}
                  advertisement={advertisement}
                  categoryName={advertisement.category?.name}
                />

                {/* Right Column - Details */}
                <div className="space-y-6">
                  {/* Price Card Component */}
                  <PropertyPriceCard
                    price={advertisement.price}
                    status={reserveAdv ? "معلق" : advertisement.status}
                    cityName={advertisement.city?.name}
                    neighbourhoodName={advertisement.neighbourhood?.name}
                    latitude={
                      advertisement.lat
                        ? parseFloat(advertisement.lat)
                        : undefined
                    }
                    longitude={
                      advertisement.long
                        ? parseFloat(advertisement.long)
                        : undefined
                    }
                  />

                  {/* Property Features Component */}
                  <PropertyFeatures
                    totalArea={advertisement.total_area}
                    bedroomsNumber={advertisement.bedrooms_number}
                    bathroomsNumber={advertisement.bathrooms_number}
                    receptionAndSittingRoomsNumber={
                      advertisement.reception_and_sitting_rooms_number
                    }
                  />
                </div>
              </div>
              {/* Property Details Component */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 my-10">
                <PropertyDetails
                  type={advertisement.type}
                  categoryName={advertisement.category?.name}
                  realEstateProperty={advertisement.real_estate_property}
                  streetWidth={advertisement.street_width}
                  surroundingStreetsNumber={
                    advertisement.surrounding_streets_number
                  }
                  realEstateFront={advertisement.real_estate_front}
                />

                {/* Property Description Component */}
                <PropertyDescription description={advertisement.description} />
              </div>

              {/* Contact Information Component */}
              {/* <ContactInformation user={advertisement.user} /> */}

              {/* Property Stats Component */}
              <PropertyStats
                createdAt={advertisement.created_at}
                advertisementNumber={advertisement.advertisement_number}
              />
              {hasDepositBond && (
                <div className="flex flex-col gap-4 mt-10">
                  <p className="text-lg text-primaryGreen">تم رفع سند العربون:</p>
                  <Link
                    to={`${ACCOUNT_ROUTES.chat}`}
                    className="bg-primaryGreen hover:bg-primaryGreenLight text-center text-white text-2xl px-6 py-4 pb-5 rounded-lg font-medium w-full "
                  // onClick={() => setIsOpen(true)}
                  >
                    تحدث مع المالك
                  </Link
                  >
                </div>
              )}
              {(isCompanyUser() && user_info?.id !== advertisement.user_id) && (advertisement?.status !== "معلق" && advertisement.status !== "قيد المراجعة" && !reserveAdv) && (
                <UploadBond advertisementId={advertisement.id.toString()} setReserveAdv={setReserveAdv} />
              )}
              {!isCompanyUser() && user_info?.id !== advertisement.user_id && (
                <button
                  onClick={() => {
                    navigate(`${HOME_ROUTES.companies_offices}`);
                  }}
                  className="bg-primaryGreen text-white text-2xl px-6 py-4 pb-5 rounded-lg font-medium w-full mt-10"
                >
                  تواصل مع اقرب عقّار
                </button>
              )}
            </div>
          </CustomDisplayBox>
        </div>

        {/* Advertisement Data Table Modal */}
        <AdvertisementDataTableModal
          isOpen={isDataTableModalOpen}
          onClose={() => setIsDataTableModalOpen(false)}
          advertisement={advertisement}
        />
      </PlaceholderPages>
    </HelmetContainer>
  );
}

export default ViewAdvertisement;
