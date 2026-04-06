'use client';

import { useState, useMemo } from 'react';
import { spots, Spot, SpotType, Region } from '@/app/data/spots';
import { useVisited } from '@/app/hooks/useVisited';
import FilterBar from './FilterBar';
import SpotDetailPanel from './SpotDetailPanel';
import MapWrapper from './MapWrapper';

export default function WildSwimApp() {
  const { visited, wantToVisit, toggleVisited, toggleWantToVisit } = useVisited();
  const [selectedSpot, setSelectedSpot] = useState<Spot | null>(null);
  const [selectedTypes, setSelectedTypes] = useState<Set<SpotType>>(new Set(['river', 'sea', 'lake', 'waterfall']));
  const [selectedRegions, setSelectedRegions] = useState<Set<Region>>(new Set(['Cornwall', 'Devon', 'Somerset', 'Dorset']));

  const filteredSpots = useMemo(() => {
    return spots.filter(s => selectedTypes.has(s.type) && selectedRegions.has(s.region));
  }, [selectedTypes, selectedRegions]);

  const toggleType = (t: SpotType) => {
    setSelectedTypes(prev => {
      const next = new Set(prev);
      if (next.has(t)) next.delete(t);
      else next.add(t);
      return next;
    });
  };

  const toggleRegion = (r: Region) => {
    setSelectedRegions(prev => {
      const next = new Set(prev);
      if (next.has(r)) next.delete(r);
      else next.add(r);
      return next;
    });
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm z-10 flex-shrink-0">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between flex-wrap gap-2">
          <div>
            <h1 className="text-xl font-bold text-blue-900">Wild Swim SW</h1>
            <p className="text-xs text-gray-500">South West England swimming spots</p>
          </div>
          <div data-testid="progress-counter" className="text-sm font-semibold text-gray-700 bg-green-50 border border-green-200 px-3 py-1.5 rounded-full">
            <span data-testid="visited-count">{visited.size}</span>
            <span> of {spots.length} visited</span>
          </div>
        </div>
      </header>

      {/* Filter bar */}
      <div className="flex-shrink-0 px-4 py-2 z-10">
        <FilterBar
          selectedTypes={selectedTypes}
          selectedRegions={selectedRegions}
          onToggleType={toggleType}
          onToggleRegion={toggleRegion}
        />
      </div>

      {/* Map area */}
      <div className="flex-1 relative min-h-0">
        <MapWrapper
          spots={filteredSpots}
          visited={visited}
          wantToVisit={wantToVisit}
          selectedSpot={selectedSpot}
          onSelectSpot={setSelectedSpot}
        />
        <SpotDetailPanel
          spot={selectedSpot}
          visited={visited}
          wantToVisit={wantToVisit}
          onToggleVisited={toggleVisited}
          onToggleWant={toggleWantToVisit}
          onClose={() => setSelectedSpot(null)}
        />
      </div>

      {/* Legend */}
      <div className="flex-shrink-0 bg-white border-t border-gray-100 px-4 py-2">
        <div className="flex flex-wrap gap-3 text-xs text-gray-500 justify-center">
          <span><span className="inline-block w-2.5 h-2.5 rounded-full bg-blue-500 mr-1" />Sea</span>
          <span><span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 mr-1" />River</span>
          <span><span className="inline-block w-2.5 h-2.5 rounded-full bg-indigo-500 mr-1" />Lake</span>
          <span><span className="inline-block w-2.5 h-2.5 rounded-full bg-cyan-500 mr-1" />Waterfall</span>
          <span className="mx-1">·</span>
          <span><span className="inline-block w-2.5 h-2.5 rounded-full bg-green-500 mr-1" />Visited</span>
          <span><span className="inline-block w-2.5 h-2.5 rounded-full bg-amber-400 mr-1" />Want to visit</span>
        </div>
      </div>
    </div>
  );
}
