import { MapPin } from 'lucide-react';

interface Props {
  className?: string;
}

export default function MapPlaceholder({ className = '' }: Props) {
  return (
    <div className={`relative overflow-hidden bg-dark-light ${className}`}>
      {/* Grid pattern to simulate map */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#4ade80" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      {/* Roads */}
      <div className="absolute top-1/4 left-0 right-0 h-px bg-surface-light/40" />
      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-surface-light/30" />
      <div className="absolute top-3/4 left-0 right-0 h-px bg-surface-light/40" />
      <div className="absolute left-1/4 top-0 bottom-0 w-px bg-surface-light/40" />
      <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-surface-light/30" />
      <div className="absolute left-3/4 top-0 bottom-0 w-px bg-surface-light/40" />
      {/* Diagonal road */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-px h-[141%] bg-surface-light/20 origin-top-left rotate-45" />
      </div>
      {/* Vehicle markers */}
      <div className="absolute top-[20%] left-[30%]">
        <VehicleMarker color="#4ade80" />
      </div>
      <div className="absolute top-[35%] left-[60%]">
        <VehicleMarker color="#4ade80" />
      </div>
      <div className="absolute top-[55%] left-[25%]">
        <VehicleMarker color="#fbbf24" />
      </div>
      <div className="absolute top-[45%] left-[70%]">
        <VehicleMarker color="#4ade80" />
      </div>
      <div className="absolute top-[70%] left-[50%]">
        <VehicleMarker color="#ef4444" />
      </div>
      {/* User location */}
      <div className="absolute top-[48%] left-[48%]">
        <div className="relative">
          <div className="absolute -inset-4 bg-accent/20 rounded-full animate-ping" />
          <div className="w-4 h-4 bg-accent rounded-full border-2 border-white shadow-lg shadow-accent/40" />
        </div>
      </div>
      {/* Center label */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="flex items-center gap-2 bg-dark/80 backdrop-blur-md rounded-xl px-3 py-2">
          <MapPin size={16} className="text-accent" />
          <span className="text-white text-xs">326 E 5th St, New York</span>
        </div>
      </div>
    </div>
  );
}

function VehicleMarker({ color }: { color: string }) {
  return (
    <div className="relative group">
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center text-sm shadow-lg -translate-x-1/2 -translate-y-1/2"
        style={{ backgroundColor: color + '33', border: `2px solid ${color}` }}
      >
        🛴
      </div>
    </div>
  );
}
