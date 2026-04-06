'use client';

import { SpotType, Region } from '@/app/data/spots';

const TYPES: SpotType[] = ['river', 'sea', 'lake', 'waterfall'];
const REGIONS: Region[] = ['Cornwall', 'Devon', 'Somerset', 'Dorset'];

interface Props {
  selectedTypes: Set<SpotType>;
  selectedRegions: Set<Region>;
  onToggleType: (t: SpotType) => void;
  onToggleRegion: (r: Region) => void;
}

const typeEmoji: Record<SpotType, string> = {
  river: '🏞️',
  sea: '🌊',
  lake: '🏔️',
  waterfall: '💧',
};

export default function FilterBar({ selectedTypes, selectedRegions, onToggleType, onToggleRegion }: Props) {
  return (
    <div className="flex flex-wrap gap-2 p-3 bg-white/90 backdrop-blur-sm rounded-2xl shadow-md">
      <div className="flex flex-wrap gap-1.5">
        {TYPES.map(type => (
          <button
            key={type}
            onClick={() => onToggleType(type)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              selectedTypes.has(type)
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {typeEmoji[type]} {type}
          </button>
        ))}
      </div>
      <div className="w-px bg-gray-200 self-stretch hidden sm:block" />
      <div className="flex flex-wrap gap-1.5">
        {REGIONS.map(region => (
          <button
            key={region}
            onClick={() => onToggleRegion(region)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
              selectedRegions.has(region)
                ? 'bg-teal-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {region}
          </button>
        ))}
      </div>
    </div>
  );
}
