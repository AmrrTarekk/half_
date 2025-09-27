import {
  MapContainer,
  TileLayer,
  Marker,
  useMapEvents,
  useMap,
} from "react-leaflet";
import { useEffect, useState } from "react";
import type { LatLngExpression } from "leaflet";
import { useAppSelector } from "@redux/store";

interface LocationMapPickerProps {
  cityId: number | string;
  neighbourhoodId: number | string;
  cityName?: string;
  neighbourhoodName?: string;
  value: { lat: number; lng: number } | null;
  onChange: (coords: { lat: number; lng: number }) => void;
}

// Component to handle map center updates
function ChangeView({ center }: { center: LatLngExpression }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center);
  }, [center, map]);
  return null;
}

function LocationMapPicker({
  cityId,
  neighbourhoodId,
  cityName,
  neighbourhoodName,
  value,
  onChange,
}: LocationMapPickerProps) {
  const { longitude, latitude } = useAppSelector((state) => state.Geolocation);
  const [mapCenter, setMapCenter] = useState<LatLngExpression>([
    latitude || 24.7136,
    longitude || 46.6753,
  ]);
  const [zoom, setZoom] = useState(10);

  // Geocode city/neighborhood when they change
  useEffect(() => {
    async function fetchCoords() {
      let query = "";
      if (neighbourhoodName && cityName) {
        query = `${neighbourhoodName.replaceAll(
          "حي",
          " "
        )}, ${cityName.replaceAll(".", " ")}, Saudi Arabia`;
      } else if (cityName) {
        query = `${cityName}, Saudi Arabia`;
      }
      if (!query) return;
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
            query
          )}&countrycodes=sa&limit=1`
        );
        const data = await response.json();
        if (data && data.length > 0) {
          setMapCenter([parseFloat(data[0].lat), parseFloat(data[0].lon)]);
          setZoom(14);
        }
      } catch (e) {
        // fallback to default
        setMapCenter([24.7136, 46.6753]);
        setZoom(12);
      }
    }
    fetchCoords();
    // eslint-disable-next-line
  }, [cityId, neighbourhoodId, cityName, neighbourhoodName]);

  // If user selects a location, center on it
  useEffect(() => {
    if (value) {
      setMapCenter([value.lat, value.lng]);
      setZoom(16);
    }
  }, [value]);

  // Map click handler
  function LocationMarker() {
    useMapEvents({
      click(e) {
        onChange({ lat: e.latlng.lat, lng: e.latlng.lng });
      },
    });
    return value ? <Marker position={[value.lat, value.lng]} /> : null;
  }

  return (
    <div className="my-4 relative z-10">
      <label className="block text-lg font-medium text-gray-700 mb-2">
        حدد موقع العقار على الخريطة
      </label>
      <div
        className="rounded-lg overflow-hidden border border-primaryGreen"
        style={{ height: 350 }}
      >
        <MapContainer
          center={mapCenter}
          zoom={zoom}
          scrollWheelZoom={true}
          className="w-full h-full"
          style={{ minHeight: 350 }}
        >
          <ChangeView center={mapCenter} />
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationMarker />
        </MapContainer>
      </div>
      <p className="text-sm text-gray-500 mt-2">
        اضغط على الخريطة لتحديد الموقع بدقة
      </p>
    </div>
  );
}

export default LocationMapPicker;
