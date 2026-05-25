import type { Vehicle } from '../types';
import { Battery } from 'lucide-react';

interface Props {
  vehicle: Vehicle;
  onSelect: (vehicle: Vehicle) => void;
}

export default function VehicleCard({ vehicle, onSelect }: Props) {
  const batteryColor =
    vehicle.battery > 60 ? 'text-accent' : vehicle.battery > 30 ? 'text-warning' : 'text-danger';

  return (
    <button
      onClick={() => onSelect(vehicle)}
      className="w-full flex items-center gap-4 p-4 bg-surface rounded-2xl border border-surface-light/40 hover:border-accent/40 transition-all active:scale-[0.98]"
    >
      <div className="text-3xl w-14 h-14 flex items-center justify-center bg-dark-light rounded-xl">
        {vehicle.image}
      </div>
      <div className="flex-1 text-left">
        <div className="flex items-center justify-between">
          <h3 className="text-white font-semibold text-sm">{vehicle.name}</h3>
          <span className="text-accent font-bold text-sm">${vehicle.pricePerMin}/min</span>
        </div>
        <div className="flex items-center gap-3 mt-1.5">
          <span className="text-muted-dark text-xs">{vehicle.distance} mi away</span>
          <div className={`flex items-center gap-1 text-xs ${batteryColor}`}>
            <Battery size={12} />
            <span>{vehicle.battery}%</span>
          </div>
        </div>
        <div className="mt-2 h-1.5 bg-surface-light rounded-full overflow-hidden">
          <div
            className={`h-full rounded-full transition-all ${
              vehicle.battery > 60 ? 'bg-accent' : vehicle.battery > 30 ? 'bg-warning' : 'bg-danger'
            }`}
            style={{ width: `${vehicle.battery}%` }}
          />
        </div>
      </div>
    </button>
  );
}
