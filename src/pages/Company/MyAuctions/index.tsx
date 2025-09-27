import AuctionCard from '@components/AuctionCard'
import CustomDisplayBox from '@components/CustomDisplayBox'
import BreadCrumbUI from '@components/UI/BreadCrumbUI'
import { useMyAuctions } from '@features/Company/MyAuctions/hooks/useMyAuctions'
import HelmetContainer from '@HOC/HelmetContainer'
import PlaceholderPages from '@HOC/PlaceholderPages'
import { COMPANY_ROUTES } from '@routes/routes'
import { LuCircleFadingPlus } from 'react-icons/lu'
import { Link } from 'react-router-dom'


function MyAuctions() {
  const { data: myAuctions, isLoading, error } = useMyAuctions();
  console.log(myAuctions)
  return (
    <HelmetContainer title={"مزاداتي"}>
      <PlaceholderPages loading={isLoading} error={error}>
        <div className="flex flex-col gap-[5dvh]  w-full h-full ">
          <BreadCrumbUI
            path={[
              {
                label: "مزاداتي",
                href: `${COMPANY_ROUTES.myAuctions}`,
              },
            ]}
          />

          <CustomDisplayBox className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 mx-[5vw] lg:mx-[12vw] mt-[2dvh]">
            {myAuctions?.data.length ? (
              myAuctions?.data.map((auction) => (
                <AuctionCard key={auction.id} auction={auction} />
              ))
            ) : (
              <div className="col-span-full flex flex-col items-center justify-center py-12 px-4 gap-3">
                <h3 className="text-xl font-semibold text-gray-700 mb-2">
                  لم يتم إضافة أي مزادات بعد
                </h3>
                <Link
                  to={COMPANY_ROUTES.addAuction}
                  className="bg-[#E9BA3D] text-white flex items-center gap-2 p-2 px-4 rounded-[16px]"
                >
                  <LuCircleFadingPlus className="text-white text-2xl" />
                  <span className="text-lg pb-1.5">إضافة مزاد</span>
                </Link>
              </div>
            )}
          </CustomDisplayBox>
        </div>
      </PlaceholderPages>
    </HelmetContainer>
  )
}

export default MyAuctions