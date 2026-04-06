'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Spot } from '@/app/data/spots';

interface Props {
  spots: Spot[];
  visited: Set<string>;
  wantToVisit: Set<string>;
  selectedSpot: Spot | null;
  onSelectSpot: (spot: Spot) => void;
}

const typeColourMap: Record<string, string> = {
  river: '#10b981',
  sea: '#3b82f6',
  lake: '#6366f1',
  waterfall: '#06b6d4',
};

function FlyToSpot({ spot }: { spot: Spot | null }) {
  const map = useMap();
  useEffect(() => {
    if (spot) {
      map.flyTo([spot.lat, spot.lng], 12, { duration: 1 });
    }
  }, [spot, map]);
  return null;
}

export default function SwimMap({ spots, visited, wantToVisit, selectedSpot, onSelectSpot }: Props) {
  return (
    <MapContainer
      center={[50.5, -4.0]}
      zoom={8}
      className="w-full h-full"
      zoomControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FlyToSpot spot={selectedSpot} />
      {spots.map(spot => {
        const isVisited = visited.has(spot.id);
        const isWanted = wantToVisit.has(spot.id);
        const isSelected = selectedSpot?.id === spot.id;

        let fillColor = typeColourMap[spot.type];
        if (isVisited) fillColor = '#22c55e';
        else if (isWanted) fillColor = '#f59e0b';

        return (
          <CircleMarker
            key={spot.id}
            center={[spot.lat, spot.lng]}
            radius={isSelected ? 14 : 10}
            pathOptions={{
              fillColor,
              fillOpacity: 0.85,
              color: isSelected ? '#1e3a5f' : '#fff',
              weight: isSelected ? 3 : 2,
            }}
            eventHandlers={{
              click: () => onSelectSpot(spot),
            }}
          >
            <Tooltip direction="top" offset={[0, -10]} opacity={0.95}>
              <span className="font-semibold text-sm">{spot.name}</span>
            </Tooltip>
          </CircleMarker>
        );
      })}
    </MapContainer>
  );
}
