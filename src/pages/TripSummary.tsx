import { useParams, useNavigate } from 'react-router-dom';
import { CheckCircle, Clock, MapPin, Route, Star } from 'lucide-react';
import { vehicles } from '../data/mock';

export default function TripSummary() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const vehicle = vehicles.find((v) => v.id === id);

  const tripData = {
    duration: '18:42',
    distance: '2.7 mi',
    cost: '$4.65',
    avgSpeed: '8.7 mph',
    co2Saved: '1.2 kg',
  };

  return (
    <div className="flex-1 flex flex-col bg-dark">
      {/* Success header */}
      <div className="pt-10 pb-6 px-5 text-center">
        <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
          <CheckCircle size={32} className="text-accent" />
        </div>
        <h1 className="text-white text-xl font-bold mb-1">Ride Complete!</h1>
        <p className="text-muted-dark text-sm">{vehicle?.name || 'Vehicle'} · Today at 10:55 AM</p>
      </div>

      {/* Cost */}
      <div className="px-5 mb-6">
        <div className="bg-surface rounded-2xl p-5 text-center border border-accent/20">
          <p className="text-muted-dark text-xs mb-1">Total Cost</p>
          <p className="text-accent text-4xl font-bold">{tripData.cost}</p>
        </div>
      </div>

      {/* Stats grid */}
      <div className="px-5 grid grid-cols-2 gap-3 mb-6">
        <div className="bg-surface rounded-xl p-4">
          <Clock size={16} className="text-accent mb-2" />
          <p className="text-white font-bold">{tripData.duration}</p>
          <p className="text-muted-dark text-[10px]">Duration</p>
        </div>
        <div className="bg-surface rounded-xl p-4">
          <Route size={16} className="text-accent mb-2" />
          <p className="text-white font-bold">{tripData.distance}</p>
          <p className="text-muted-dark text-[10px]">Distance</p>
        </div>
        <div className="bg-surface rounded-xl p-4">
          <MapPin size={16} className="text-accent mb-2" />
          <p className="text-white font-bold">{tripData.avgSpeed}</p>
          <p className="text-muted-dark text-[10px]">Avg Speed</p>
        </div>
        <div className="bg-surface rounded-xl p-4">
          <div className="text-accent mb-2">
            <span className="text-xs">🌿</span>
          </div>
          <p className="text-white font-bold">{tripData.co2Saved}</p>
          <p className="text-muted-dark text-[10px]">CO₂ Saved</p>
        </div>
      </div>

      {/* Rating */}
      <div className="px-5 mb-6">
        <p className="text-white text-sm font-medium text-center mb-3">Rate your ride</p>
        <div className="flex items-center justify-center gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button key={star} className="group">
              <Star
                size={28}
                className={`${
                  star <= 4
                    ? 'text-warning fill-warning'
                    : 'text-surface-light group-hover:text-warning'
                } transition-colors`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="px-5 mt-auto pb-6 space-y-3">
        <button
          onClick={() => navigate('/')}
          className="w-full py-4 bg-accent text-dark font-bold rounded-2xl text-base active:scale-[0.98] transition-transform"
        >
          Done
        </button>
        <button className="w-full py-3 bg-surface text-white font-medium rounded-2xl text-sm border border-surface-light/40 active:scale-[0.98] transition-transform">
          Report an Issue
        </button>
      </div>
    </div>
  );
}
