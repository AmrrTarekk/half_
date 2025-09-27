import CustomDisplayBox from "@components/CustomDisplayBox";
import OverlayLoader from "@components/OverLayLoading";
import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import AdNumbersModal from "@components/UI/AdNumbersModal";
import AdvertisementForm from "@features/Company/AddAdvertisement/AdvertisementForm";
import type { TCreateAdvFormData } from "@features/Company/AddAdvertisement/types";
import HelmetContainer from "@HOC/HelmetContainer";
import PlaceholderPages from "@HOC/PlaceholderPages";
import useFetchData from "@hooks/useFetchData";
import { COMPANY_ROUTES } from "@routes/routes";
import { useState } from "react";
import Button from "@components/UI/button";
import { FaPlus, FaClipboardList } from "react-icons/fa";

function AddAdvertisement() {
  const { data, loading, error } = useFetchData<TCreateAdvFormData>(
    "/advertisements/get-filter-data?page=1"
  );
  const [loadingCreatingAdv, setLoadingCreatingAdv] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [licenseAdNumber, setLicenseAdNumber] = useState("");
  const [historyAdNumber, setHistoryAdNumber] = useState("");

  const handleModalSubmit = (license: string, history: string) => {
    setLicenseAdNumber(license);
    setHistoryAdNumber(history);
    setShowModal(false);
    setShowForm(true);
  };

  const handleModalClose = () => {
    setShowModal(false);
  };

  const handleNewAdvertisement = () => {
    setShowModal(true);
    setShowForm(false);
    setLicenseAdNumber("");
    setHistoryAdNumber("");
  };

  return (
    <HelmetContainer title={"إضافة إعلان"}>
      <PlaceholderPages loading={loading} error={error}>
        {loadingCreatingAdv && <OverlayLoader />}
        <div className="flex flex-col gap-[5dvh] w-full h-full">
          <BreadCrumbUI
            path={[
              {
                label: "إضافة إعلان",
                href: `${COMPANY_ROUTES.addAdvertisement}`,
              },
            ]}
          />

          <CustomDisplayBox className="flex flex-col gap-[5dvh] relative mx-[5vw] md:mx-[12vw]">
            {!showForm ? (
              <div className="flex flex-col items-center justify-center gap-6 py-12">
                <div className="text-center">
                  <h2 className="text-2xl font-bold text-[#1B1B1B] mb-4">
                    إضافة إعلان جديد
                  </h2>
                  <p className="text-[#767676] mb-8">
                    لإضافة إعلان جديد، يرجى إدخال أرقام الإعلان أولاً
                  </p>
                </div>

                <Button
                  onClick={handleNewAdvertisement}
                  className="bg-primaryGreen text-white px-8 py-3 rounded-[22px] font-medium flex items-center gap-2 hover:bg-primaryGreen/90 transition-colors"
                >
                  <FaPlus />
                  إضافة إعلان
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center justify-between bg-gray-50 p-4 rounded-[22px] mb-6">
                  <div className="flex items-center gap-3">
                    <FaClipboardList className="text-primaryGreen" />
                    <div>
                      <h3 className="font-medium text-[#1B1B1B]">معلومات الإعلان</h3>
                      <p className="text-sm text-[#767676]">
                        رقم الرخصة: {licenseAdNumber} | رقم السجل: {historyAdNumber}
                      </p>
                    </div>
                  </div>
                  <Button
                    onClick={handleNewAdvertisement}
                    className="bg-gray-200 text-[#1B1B1B] px-4 py-2 rounded-[22px] font-medium text-sm"
                  >
                    تغيير الأرقام
                  </Button>
                </div>

                <AdvertisementForm
                  data={data}
                  loadingCreatingAdv={loadingCreatingAdv}
                  setLoadingCreatingAdv={setLoadingCreatingAdv}
                  licenseAdNumber={licenseAdNumber}
                  historyAdNumber={historyAdNumber}
                />
              </div>
            )}
          </CustomDisplayBox>
        </div>

        <AdNumbersModal
          isOpen={showModal}
          onClose={handleModalClose}
          onSubmit={handleModalSubmit}
          isLoading={loadingCreatingAdv}
        />
      </PlaceholderPages>
    </HelmetContainer>
  );
}

export default AddAdvertisement;
