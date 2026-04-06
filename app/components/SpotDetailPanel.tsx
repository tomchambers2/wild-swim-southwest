'use client';

import { Spot } from '@/app/data/spots';

interface Props {
  spot: Spot | null;
  visited: Set<string>;
  wantToVisit: Set<string>;
  onToggleVisited: (id: string) => void;
  onToggleWant: (id: string) => void;
  onClose: () => void;
}

const typeEmoji: Record<string, string> = {
  river: '🏞️',
  sea: '🌊',
  lake: '🏔️',
  waterfall: '💧',
};

const typeColour: Record<string, string> = {
  river: 'bg-emerald-100 text-emerald-800',
  sea: 'bg-blue-100 text-blue-800',
  lake: 'bg-indigo-100 text-indigo-800',
  waterfall: 'bg-cyan-100 text-cyan-800',
};

export default function SpotDetailPanel({ spot, visited, wantToVisit, onToggleVisited, onToggleWant, onClose }: Props) {
  if (!spot) return null;

  const isVisited = visited.has(spot.id);
  const isWanted = wantToVisit.has(spot.id);

  return (
    <div
      data-testid="spot-detail-panel"
      className="absolute bottom-0 left-0 right-0 md:bottom-auto md:top-4 md:right-4 md:left-auto md:w-80 bg-white rounded-t-2xl md:rounded-2xl shadow-2xl z-[1000] p-5 transition-all"
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h2 className="text-lg font-bold text-gray-900 leading-tight">{spot.name}</h2>
          <div className="flex gap-2 mt-1">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${typeColour[spot.type]}`}>
              {typeEmoji[spot.type]} {spot.type}
            </span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-700">
              {spot.region}
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600 text-xl font-bold leading-none ml-2 cursor-pointer"
          aria-label="Close"
        >
          ×
        </button>
      </div>

      <p className="text-sm text-gray-600 leading-relaxed mb-4">{spot.description}</p>

      <div className="flex gap-2">
        <button
          data-testid="toggle-visited-btn"
          onClick={() => onToggleVisited(spot.id)}
          className={`flex-1 py-2 px-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
            isVisited
              ? 'bg-green-500 text-white hover:bg-green-600'
              : 'bg-gray-100 text-gray-700 hover:bg-green-100'
          }`}
        >
          {isVisited ? '✓ Visited' : 'Mark visited'}
        </button>
        <button
          data-testid="toggle-want-btn"
          onClick={() => onToggleWant(spot.id)}
          className={`flex-1 py-2 px-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
            isWanted
              ? 'bg-amber-400 text-white hover:bg-amber-500'
              : 'bg-gray-100 text-gray-700 hover:bg-amber-100'
          }`}
        >
          {isWanted ? '★ Saved' : 'Want to visit'}
        </button>
      </div>
    </div>
  );
}
