import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Battery, Clock, MapPin, Shield, Star } from 'lucide-react';
import { vehicles } from '../data/mock';

export default function VehicleDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const vehicle = vehicles.find((v) => v.id === id);

  if (!vehicle) {
    return (
      <div className="flex-1 flex items-center justify-center text-muted">
        Vehicle not found
      </div>
    );
  }

  const batteryColor =
    vehicle.battery > 60 ? 'text-accent' : vehicle.battery > 30 ? 'text-warning' : 'text-danger';
  const bgColor =
    vehicle.battery > 60 ? 'bg-accent' : vehicle.battery > 30 ? 'bg-warning' : 'bg-danger';

  return (
    <div className="flex-1 flex flex-col bg-dark">
      {/* Map area with vehicle */}
      <div className="relative h-[40vh] bg-dark-light overflow-hidden">
        {/* Grid background */}
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="detail-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#4ade80" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#detail-grid)" />
          </svg>
        </div>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="text-6xl animate-bounce">{vehicle.image}</div>
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />

        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-10 h-10 bg-dark/60 backdrop-blur-md rounded-xl flex items-center justify-center border border-surface-light/30"
        >
          <ArrowLeft size={20} className="text-white" />
        </button>
      </div>

      {/* Details */}
      <div className="flex-1 -mt-8 bg-dark rounded-t-3xl relative z-10 px-5 pt-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-white text-xl font-bold">{vehicle.name}</h1>
            <p className="text-muted-dark text-sm mt-1 capitalize">{vehicle.type}</p>
          </div>
          <div className="text-right">
            <span className="text-accent text-2xl font-bold">${vehicle.pricePerMin}</span>
            <span className="text-muted-dark text-xs">/min</span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-surface rounded-xl p-3 text-center">
            <Battery size={18} className={`mx-auto mb-1 ${batteryColor}`} />
            <p className="text-white font-bold text-sm">{vehicle.battery}%</p>
            <p className="text-muted-dark text-[10px]">Battery</p>
          </div>
          <div className="bg-surface rounded-xl p-3 text-center">
            <MapPin size={18} className="mx-auto mb-1 text-accent" />
            <p className="text-white font-bold text-sm">{vehicle.distance} mi</p>
            <p className="text-muted-dark text-[10px]">Distance</p>
          </div>
          <div className="bg-surface rounded-xl p-3 text-center">
            <Clock size={18} className="mx-auto mb-1 text-accent" />
            <p className="text-white font-bold text-sm">~{Math.round(vehicle.distance * 5)}</p>
            <p className="text-muted-dark text-[10px]">Walk (min)</p>
          </div>
        </div>

        {/* Features */}
        <div className="mb-6">
          <h3 className="text-white font-semibold text-sm mb-3">Features</h3>
          <div className="flex gap-2 flex-wrap">
            {['GPS Tracker', 'LED Lights', 'Bell', 'Speed Limiter'].map((f) => (
              <span
                key={f}
                className="px-3 py-1.5 bg-surface rounded-lg text-muted text-xs border border-surface-light/30"
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        {/* Reviews */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-white font-semibold text-sm">Rating</h3>
            <div className="flex items-center gap-1">
              <Star size={14} className="text-warning fill-warning" />
              <span className="text-white text-sm font-medium">4.8</span>
              <span className="text-muted-dark text-xs">(124 rides)</span>
            </div>
          </div>
        </div>

        {/* Safety */}
        <div className="flex items-center gap-3 p-3 bg-accent/10 border border-accent/20 rounded-xl mb-6">
          <Shield size={20} className="text-accent flex-shrink-0" />
          <div>
            <p className="text-white text-xs font-medium">Safety Verified</p>
            <p className="text-muted-dark text-[10px]">Last inspected 2 hours ago</p>
          </div>
        </div>

        {/* Battery bar */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-muted-dark text-xs">Battery Level</span>
            <span className={`text-xs font-medium ${batteryColor}`}>{vehicle.battery}%</span>
          </div>
          <div className="h-2 bg-surface-light rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${bgColor}`}
              style={{ width: `${vehicle.battery}%` }}
            />
          </div>
          <p className="text-muted-dark text-[10px] mt-1">
            Est. {Math.round(vehicle.battery * 1.5)} min ride time remaining
          </p>
        </div>

        {/* CTA */}
        <button
          onClick={() => navigate(`/ride/${vehicle.id}`)}
          className="w-full py-4 bg-accent text-dark font-bold rounded-2xl text-base mb-4 active:scale-[0.98] transition-transform"
        >
          Unlock & Ride
        </button>
      </div>
    </div>
  );
}
