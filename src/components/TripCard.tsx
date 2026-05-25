import type { Trip } from '../types';
import { Clock, MapPin } from 'lucide-react';

interface Props {
  trip: Trip;
}

export default function TripCard({ trip }: Props) {
  const date = new Date(trip.startTime);
  const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  const timeStr = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });

  return (
    <div className="p-4 bg-surface rounded-2xl border border-surface-light/40">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg">🛴</span>
          <span className="text-white font-medium text-sm">{trip.vehicleName}</span>
        </div>
        <span className="text-accent font-bold">${trip.cost.toFixed(2)}</span>
      </div>
      <div className="flex items-center gap-4 text-muted-dark text-xs">
        <div className="flex items-center gap-1">
          <Clock size={12} />
          <span>{trip.duration} min</span>
        </div>
        <div className="flex items-center gap-1">
          <MapPin size={12} />
          <span>{trip.distance} mi</span>
        </div>
        <span className="ml-auto">{dateStr} · {timeStr}</span>
      </div>
    </div>
  );
}
