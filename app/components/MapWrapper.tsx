'use client';

import dynamic from 'next/dynamic';
import { Spot } from '@/app/data/spots';

const SwimMap = dynamic(() => import('./SwimMap'), { ssr: false });

interface Props {
  spots: Spot[];
  visited: Set<string>;
  wantToVisit: Set<string>;
  selectedSpot: Spot | null;
  onSelectSpot: (spot: Spot) => void;
}

export default function MapWrapper(props: Props) {
  return (
    <div data-testid="map-container" className="w-full h-full">
      <SwimMap {...props} />
    </div>
  );
}
