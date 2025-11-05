'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

const markerIcon = new L.Icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

export function MapWithLocation() {
  const [position, setPosition] = useState<[number, number] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const detectLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setPosition([pos.coords.latitude, pos.coords.longitude]);
        setLoading(false);
        setError(null);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      }
    );
  };

  useEffect(() => {
    if (!position) {
      detectLocation();
    }
  }, []);

  return (
    <div className="space-y-4">
      <button type="button" onClick={detectLocation} className="button-aws">
        {loading ? 'Detecting...' : 'Detect My Location'}
      </button>
      {error ? <p className="text-sm text-red-400">{error}</p> : null}
      <div className="h-80 overflow-hidden rounded-2xl">
        <MapContainer center={position ?? [47.6062, -122.3321]} zoom={position ? 13 : 3} className="h-full w-full">
          <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {position ? (
            <Marker position={position} icon={markerIcon}>
              <Popup>You are here.</Popup>
            </Marker>
          ) : null}
        </MapContainer>
      </div>
    </div>
  );
}

export default MapWithLocation;
