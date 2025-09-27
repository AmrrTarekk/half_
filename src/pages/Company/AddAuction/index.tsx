import CustomDisplayBox from "@components/CustomDisplayBox";
import OverlayLoader from "@components/OverLayLoading";
import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import type { TCreateAdvFormData } from "@features/Company/AddAdvertisement/types";
import AuctionForm from "@features/Company/AddAuction/AuctionForm";
import HelmetContainer from "@HOC/HelmetContainer";
import PlaceholderPages from "@HOC/PlaceholderPages";
import useFetchData from "@hooks/useFetchData";
import { COMPANY_ROUTES } from "@routes/routes";
import { useState } from "react";

function AddAuction() {
  const { data, loading, error } = useFetchData<TCreateAdvFormData>(
    "/advertisements/get-filter-data?page=1"
  );
  const [loadingCreatingAuction, setLoadingCreatingAuction] = useState(false);
  return (
    <HelmetContainer title={"إضافة مزاد"}>
      <PlaceholderPages loading={loading} error={error}>
        {loadingCreatingAuction && <OverlayLoader />}
        <div className="flex flex-col gap-[5dvh]  w-full h-full ">
          <BreadCrumbUI
            path={[
              {
                label: "إضافة مزاد",
                href: `${COMPANY_ROUTES.addAuction}`,
              },
            ]}
          />

          <CustomDisplayBox className="flex flex-col gap-[5dvh] relative mx-[5vw] md:mx-[12vw]">
            <AuctionForm
              data={data}
              loadingCreatingAuction={loadingCreatingAuction}
              setLoadingCreatingAuction={setLoadingCreatingAuction}
            />
          </CustomDisplayBox>
        </div>
      </PlaceholderPages>
    </HelmetContainer>
  );
}

export default AddAuction;
