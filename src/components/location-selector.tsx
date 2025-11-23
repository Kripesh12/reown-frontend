import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import { useState } from "react";
import { Box, Text } from "@mantine/core";
import L from "leaflet";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

interface Props {
  onLocationSelect: (lat: number, lng: number) => void;
  lat: number | null;
  lng: number | null;
}

function LocationMarker({
  onLocationSelect,
}: {
  onLocationSelect: Props["onLocationSelect"];
}) {
  const [position, setPosition] = useState<[number, number] | null>(null);

  useMapEvents({
    click(e) {
      const newPos: [number, number] = [e.latlng.lat, e.latlng.lng];
      setPosition(newPos);
      onLocationSelect(newPos[0], newPos[1]);
    },
  });

  return position ? <Marker position={position} /> : null;
}

export function LocationSelector({ lat, lng, onLocationSelect }: Props) {
  const DEFAULT_CENTER: [number, number] = [27.7, 85.3];

  const mapCenter: [number, number] =
    lat != null && lng != null ? [lat, lng] : DEFAULT_CENTER;

  return (
    <Box>
      <Text size="sm" c="dimmed" mb="xs">
        Click on the map to select a location
      </Text>

      <MapContainer
        center={mapCenter}
        zoom={6}
        scrollWheelZoom
        style={{ height: "300px", borderRadius: 8 }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='© <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
        />
        <LocationMarker onLocationSelect={onLocationSelect} />
        {lat && lng && <Marker position={[lat, lng]} />}
      </MapContainer>
    </Box>
  );
}
