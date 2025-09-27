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

interface CompanyLocationMapPickerProps {
    value: { lat: number; lng: number } | null;
    onChange: (coords: { lat: number; lng: number }) => void;
    searchQuery?: string;
}

// Component to handle map center updates
function ChangeView({ center }: { center: LatLngExpression }) {
    const map = useMap();
    useEffect(() => {
        map.setView(center);
    }, [center, map]);
    return null;
}

function CompanyLocationMapPicker({
    value,
    onChange,
    searchQuery,
}: CompanyLocationMapPickerProps) {
    const { longitude, latitude } = useAppSelector((state) => state.Geolocation);
    const [mapCenter, setMapCenter] = useState<LatLngExpression>([
        latitude || 24.7136,
        longitude || 46.6753,
    ]);
    const [zoom, setZoom] = useState(10);
    const [isSearching, setIsSearching] = useState(false);

    // Handle search query
    useEffect(() => {
        async function searchLocation() {
            if (!searchQuery || searchQuery.trim().length < 3) return;

            setIsSearching(true);
            try {
                const query = `${searchQuery}, Saudi Arabia`;
                const response = await fetch(
                    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
                        query
                    )}&countrycodes=sa&limit=1`
                );
                const data = await response.json();
                if (data && data.length > 0) {
                    const newCenter: LatLngExpression = [parseFloat(data[0].lat), parseFloat(data[0].lon)];
                    setMapCenter(newCenter);
                    setZoom(15);
                }
            } catch (e) {
                console.error("Search failed:", e);
            } finally {
                setIsSearching(false);
            }
        }

        const debounceTimer = setTimeout(() => {
            searchLocation();
        }, 500);

        return () => clearTimeout(debounceTimer);
    }, [searchQuery]);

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
                حدد موقع الشركة على الخريطة
            </label>
            <div
                className="rounded-lg overflow-hidden border border-primaryGreen"
                style={{ height: 400 }}
            >
                {isSearching && (
                    <div className="absolute top-2 left-2 bg-white px-3 py-1 rounded-lg shadow-md z-[1000] text-sm">
                        جاري البحث...
                    </div>
                )}
                <MapContainer
                    center={mapCenter}
                    zoom={zoom}
                    scrollWheelZoom={true}
                    className="w-full h-full"
                    style={{ minHeight: 400 }}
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
                اضغط على الخريطة لتحديد موقع الشركة بدقة
            </p>
            {value && (
                <div className="mt-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
                    <p><strong>خط العرض:</strong> {value.lat.toFixed(6)}</p>
                    <p><strong>خط الطول:</strong> {value.lng.toFixed(6)}</p>
                </div>
            )}
        </div>
    );
}

export default CompanyLocationMapPicker; 