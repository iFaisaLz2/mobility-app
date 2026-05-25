import { useState } from 'react';
import { Search, SlidersHorizontal, Bell, ChevronUp } from 'lucide-react';
import MapPlaceholder from '../components/MapPlaceholder';
import VehicleCard from '../components/VehicleCard';
import InstallBanner from '../components/InstallBanner';
import { vehicles } from '../data/mock';
import type { Vehicle } from '../types';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const [showList, setShowList] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const filtered = vehicles.filter((v) =>
    v.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (vehicle: Vehicle) => {
    navigate(`/vehicle/${vehicle.id}`);
  };

  return (
    <div className="flex-1 flex flex-col bg-dark relative">
      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 z-30 p-4">
        <div className="flex items-center gap-3">
          <div className="flex-1 flex items-center gap-2 bg-dark/80 backdrop-blur-xl rounded-xl px-3 py-2.5 border border-surface-light/30">
            <Search size={16} className="text-muted-dark" />
            <input
              type="text"
              placeholder="Search vehicles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 bg-transparent text-white text-sm outline-none placeholder:text-muted-dark"
            />
          </div>
          <button className="w-10 h-10 bg-dark/80 backdrop-blur-xl rounded-xl flex items-center justify-center border border-surface-light/30 text-muted">
            <SlidersHorizontal size={18} />
          </button>
          <button className="w-10 h-10 bg-dark/80 backdrop-blur-xl rounded-xl flex items-center justify-center border border-surface-light/30 text-muted relative">
            <Bell size={18} />
            <div className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full" />
          </button>
        </div>
      </div>

      {/* Map */}
      <MapPlaceholder className="flex-1 min-h-[45vh]" />

      {/* Bottom sheet */}
      <div
        className={`bg-dark rounded-t-3xl -mt-6 relative z-20 transition-all duration-300 ${
          showList ? 'max-h-[60vh]' : ''
        }`}
      >
        {/* Drag handle */}
        <button
          onClick={() => setShowList(!showList)}
          className="w-full flex justify-center py-3"
        >
          <ChevronUp
            size={20}
            className={`text-muted-dark transition-transform duration-300 ${
              showList ? 'rotate-180' : ''
            }`}
          />
        </button>

        <InstallBanner />

        <div className="px-4 pb-2">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-white font-semibold">Nearby Vehicles</h2>
            <span className="text-accent text-xs font-medium">{filtered.length} available</span>
          </div>
        </div>

        <div
          className={`overflow-y-auto px-4 pb-20 space-y-3 transition-all duration-300 ${
            showList ? 'max-h-[45vh]' : 'max-h-[22vh]'
          }`}
        >
          {filtered.map((vehicle) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} onSelect={handleSelect} />
          ))}
        </div>
      </div>
    </div>
  );
}
