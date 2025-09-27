import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import type { LatLngExpression } from "leaflet";
import { Modal, ModalBody, ModalFooter } from "flowbite-react";
import { HiX } from "react-icons/hi";
import Button from "@components/UI/button";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  latitude: number;
  longitude: number;
  title?: string;
  cityName?: string;
  neighbourhoodName?: string;
};

function MapModal({
  isOpen,
  onClose,
  latitude,
  longitude,
  title = "موقع العقار",
  cityName,
  neighbourhoodName,
}: Props) {
  const position: LatLngExpression = [latitude, longitude];

  return (
    <Modal
      show={isOpen}
      onClose={onClose}
      size="4xl"
      dismissible
      className="z-[100000] "
    >
      <div className="flex items-center justify-between p-6 border-b border-gray-200">
        <h3 className="text-2xl font-bold text-[#1B1B1B]">{title}</h3>
        <Button
          className=" text-[#1B1B1B] px-4 py-2 font-medium transition-colors"
          onClick={onClose}
        >
          <HiX size={24} />
        </Button>
      </div>

      <ModalBody className="p-6 overflow-hidden">
        <div className="h-[60vh] w-full">
          <div className="w-full h-full rounded-lg overflow-hidden shadow-lg border border-gray-200">
            <MapContainer
              center={position}
              zoom={15}
              scrollWheelZoom={true}
              className="w-full h-full"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker position={position}>
                <Popup>
                  <div className="text-center p-2">
                    <h4 className="font-semibold text-lg mb-2">{title}</h4>
                    {cityName && neighbourhoodName && (
                      <p className="text-gray-600">
                        {cityName}, {neighbourhoodName}
                      </p>
                    )}
                    <div className="mt-2 text-sm text-gray-500">
                      <p>خط العرض: {latitude}</p>
                      <p>خط الطول: {longitude}</p>
                    </div>
                  </div>
                </Popup>
              </Marker>
            </MapContainer>
          </div>
        </div>
      </ModalBody>

      <ModalFooter className="flex items-center justify-between flex-wrap gap-3 sm:gap-0 p-6 border-t border-gray-200 w-full">
        <div className="text-sm text-gray-600">
          {cityName && neighbourhoodName && (
            <span className="text-gray-600 font-semibold text-lg">
              {cityName}, {neighbourhoodName}
            </span>
          )}
        </div>
        <div className="flex gap-3 justify-end sm:w-auto w-full ">
          <Button
            onClick={() => {
              const googleMapsUrl = `https://www.google.com/maps?q=${latitude},${longitude}`;
              window.open(googleMapsUrl, "_blank");
            }}
            className="bg-blue-500 text-white px-4 py-2 rounded-[15px] font-medium hover:bg-blue-600 transition-colors"
          >
            فتح في خرائط جوجل
          </Button>
          <Button
            onClick={onClose}
            className="bg-gray-200 text-[#1B1B1B] px-4 py-2 rounded-[15px] font-medium hover:bg-gray-300 transition-colors"
          >
            إغلاق
          </Button>
        </div>
      </ModalFooter>
    </Modal>
  );
}

export default MapModal;
