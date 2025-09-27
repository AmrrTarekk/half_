import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Tooltip,
  useMap,
} from "react-leaflet";
import type { LatLngExpression } from "leaflet";
import BreadCrumbUI from "@components/UI/BreadCrumbUI";
import HelmetContainer from "@HOC/HelmetContainer";
import PlaceholderPages from "@HOC/PlaceholderPages";
import { HOME_ROUTES } from "@routes/routes";
import { useState, useEffect } from "react";
import useGetMapAdvs from "@features/Map/hooks/useGetMapAdvs";
import CustomDisplayBox from "@components/CustomDisplayBox";
import Image from "@components/UI/image";
import { Link } from "react-router-dom";
import AdvertisementCard from "@components/AdvertisementCard";
import { FaBuildingCircleXmark, FaCity } from "react-icons/fa6";
import SearchableSelectModal from "@components/UI/SearchableSelectModal";
import { useAppSelector } from "@redux/store";
import { IoCloseCircle } from "react-icons/io5";

function ChangeView({ center }: { center: LatLngExpression }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center);
  }, [center, map]);
  return null;
}

function Map() {
  const { latitude, longitude } = useAppSelector(state => state.Geolocation);
  const [city, setCity] = useState<{
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    logo: string;
  } | null>(null);
  const { data: mapAdvs, isLoading, error } = useGetMapAdvs(city?.id?.toString());

  const [locations, setLocations] = useState<TAdvertisement[]>(mapAdvs?.data || []);
  const [isCityModalOpen, setIsCityModalOpen] = useState(false);

  const handleCitySelect = (city: {
    id: number;
    name: string;
    latitude: number;
    longitude: number;
    logo: string;
  }) => {
    setCity(city);
  };

  const selectedCity = city ? city : undefined

  const [mapCenter, setMapCenter] = useState<LatLngExpression>([
    latitude || 24.7136, longitude || 46.6753,
  ]);
  const defaultZoom = 8;


  useEffect(() => {
    setLocations(mapAdvs?.data || []);
  }, [mapAdvs]);
  useEffect(() => {
    if (city) {
      setMapCenter([city.latitude, city.longitude]);
    } else {
      setMapCenter([latitude || 24.7136, longitude || 46.6753]);
    }
  }, [city, latitude, longitude]);
  return (
    <HelmetContainer title={"الخريطة"}>
      <PlaceholderPages loading={isLoading} error={error}>
        <div className="flex flex-col w-full h-full min-h-screen gap-[3dvh]">
          <BreadCrumbUI
            path={[
              { label: "الرئيسية", href: HOME_ROUTES.home },
              { label: "الخريطة", href: HOME_ROUTES.map },
            ]}
          />

          {isCityModalOpen && (
            <SearchableSelectModal
              isOpen={isCityModalOpen}
              onClose={() => setIsCityModalOpen(false)}
              onSelect={handleCitySelect}
              options={[]}
              selectedOption={
                selectedCity
              }
              title="اختر المدينة"
              placeholder="ابحث عن مدينة..."
              type="city"
              startPage={1}
            />
          )}

          {/* Map Container */}
          <CustomDisplayBox className="flex flex-col gap-8 relative z-10">
            <div
              className="w-fit flex justify-between gap-4 items-center border-2 border-primaryGreen rounded-lg px-2 py-1 bg-white cursor-pointer hover:bg-gray-50 transition-colors"
              onClick={() => setIsCityModalOpen(true)}
            >
              <div className="flex items-center gap-1">
                <FaCity className="text-primaryGreen ml-2" />
                <span className="text-primaryGreen text-lg font-semibold pb-1">
                  {selectedCity?.name || "اختر المدينة"}
                </span>
              </div>
              {selectedCity && (
                <IoCloseCircle
                  onClick={(e) => {
                    e.stopPropagation();
                    setCity(null);
                  }}
                  className="text-primaryGreen w-6 h-6 hover:text-red-500 transition-colors"
                />
              )}
            </div>

            <div className="h-[70vh] min-h-[400px] rounded-lg overflow-hidden shadow-lg border border-gray-200">
              <MapContainer
                center={mapCenter}
                zoom={defaultZoom}
                scrollWheelZoom={true}
                className="w-full h-full"
                style={{ minHeight: "400px" }}
              >
                <ChangeView center={mapCenter} />
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="http://{s}.google.com/vt/lyrs=m&x={x}&y={y}&z={z}"
                  subdomains={["mt0", "mt1", "mt2", "mt3"]}
                />

                {/* Render multiple markers */}
                {locations.map((location) => (
                  <Marker key={location.id} position={[Number(location.lat) || 0, Number(location.long) || 0]}>
                    <Tooltip permanent={false} direction="top">
                      <div className="text-center">
                        <div className="w-[100px] h-[100px] rounded-lg overflow-hidden">
                          <Image src={location.images[0].path} alt={location.description} width={100} height={100} />
                        </div>
                        <span className="font-semibold">{location.description.slice(0, 10)}</span>
                      </div>
                    </Tooltip>
                    <Popup>
                      <Link to={`${HOME_ROUTES.view_advertisement}/${location.id}`} className="flex flex-col items-center justify-center gap-2">
                        <div className="w-[100px] rounded-lg overflow-hidden">
                          <Image src={location.images[0].path} alt={location.description} width={100} height={100} />
                        </div>
                        <h3 className="font-semibold">{location.description.slice(0, 10)}</h3>
                        {location.description && (
                          <p className="text-sm text-gray-600 mt-1">{location.description}</p>
                        )}

                      </Link>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 mt-[5dvh] gap-8">
              {locations?.length ? (
                locations.map((ad) => (
                  <AdvertisementCard key={ad.id} advertisement={ad} />
                ))
              ) : (
                <div className="col-span-full flex flex-col items-center justify-center py-12 px-4">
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
            </div>
          </CustomDisplayBox>
        </div>
      </PlaceholderPages>
    </HelmetContainer>
  );
}

export default Map;
