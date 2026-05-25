import Header from '../components/Header';
import TripCard from '../components/TripCard';
import { trips } from '../data/mock';
import { TrendingUp } from 'lucide-react';

export default function Rides() {
  const totalSpent = trips.reduce((sum, t) => sum + t.cost, 0);
  const totalDist = trips.reduce((sum, t) => sum + t.distance, 0);

  return (
    <div className="flex-1 flex flex-col bg-dark">
      <Header title="My Rides" />

      {/* Summary */}
      <div className="px-4 py-4">
        <div className="flex gap-3">
          <div className="flex-1 bg-surface rounded-xl p-3">
            <p className="text-accent font-bold text-lg">{trips.length}</p>
            <p className="text-muted-dark text-[10px]">Total Rides</p>
          </div>
          <div className="flex-1 bg-surface rounded-xl p-3">
            <p className="text-white font-bold text-lg">{totalDist.toFixed(1)} mi</p>
            <p className="text-muted-dark text-[10px]">Distance</p>
          </div>
          <div className="flex-1 bg-surface rounded-xl p-3">
            <div className="flex items-center gap-1">
              <p className="text-white font-bold text-lg">${totalSpent.toFixed(2)}</p>
            </div>
            <p className="text-muted-dark text-[10px]">Spent</p>
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="px-4 flex gap-2 mb-4">
        {['All', 'Completed', 'Cancelled'].map((tab, i) => (
          <button
            key={tab}
            className={`px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
              i === 0
                ? 'bg-accent text-dark'
                : 'bg-surface text-muted-dark border border-surface-light/30'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Trip list */}
      <div className="px-4 space-y-3 pb-24 overflow-y-auto flex-1">
        {trips.map((trip) => (
          <TripCard key={trip.id} trip={trip} />
        ))}
      </div>

      {/* Stats card */}
      <div className="mx-4 mb-20 p-4 bg-accent/10 border border-accent/20 rounded-2xl flex items-center gap-3">
        <div className="w-10 h-10 bg-accent/20 rounded-xl flex items-center justify-center">
          <TrendingUp size={20} className="text-accent" />
        </div>
        <div>
          <p className="text-white text-sm font-medium">42.8 kg CO₂ saved</p>
          <p className="text-muted-dark text-[10px]">Your rides help the planet!</p>
        </div>
      </div>
    </div>
  );
}
