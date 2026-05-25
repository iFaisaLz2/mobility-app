import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Lock, Phone, AlertTriangle, Pause, Square } from 'lucide-react';
import { vehicles } from '../data/mock';

export default function ActiveRide() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const vehicle = vehicles.find((v) => v.id === id);
  const [elapsed, setElapsed] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => setElapsed((t) => t + 1), 1000);
    return () => clearInterval(timer);
  }, [isPaused]);

  if (!vehicle) {
    return (
      <div className="flex-1 flex items-center justify-center text-muted">
        Vehicle not found
      </div>
    );
  }

  const minutes = Math.floor(elapsed / 60);
  const seconds = elapsed % 60;
  const cost = ((elapsed / 60) * vehicle.pricePerMin).toFixed(2);
  const distance = ((elapsed / 60) * 0.15).toFixed(1);

  return (
    <div className="flex-1 flex flex-col bg-dark">
      {/* Map area */}
      <div className="relative flex-1 bg-dark-light overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="ride-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#4ade80" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#ride-grid)" />
          </svg>
        </div>
        {/* Simulated route */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 600">
          <path
            d="M 200 500 Q 180 400, 220 350 Q 260 300, 200 250 Q 140 200, 180 120"
            stroke="#4ade80"
            strokeWidth="4"
            fill="none"
            strokeDasharray="12 6"
            opacity="0.6"
          />
        </svg>
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2">
          <div className="text-5xl">{vehicle.image}</div>
        </div>
        <div className="absolute top-[80%] left-1/2 -translate-x-1/2">
          <div className="w-3 h-3 bg-accent rounded-full border-2 border-white" />
        </div>
      </div>

      {/* Ride info panel */}
      <div className="bg-dark rounded-t-3xl -mt-6 relative z-10 px-5 pt-5 pb-8">
        {/* Timer */}
        <div className="text-center mb-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 border border-accent/20 rounded-xl">
            <div className={`w-2 h-2 rounded-full ${isPaused ? 'bg-warning' : 'bg-accent animate-pulse'}`} />
            <span className="text-accent font-mono text-2xl font-bold tracking-wider">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-5">
          <div className="text-center">
            <p className="text-accent font-bold text-lg">${cost}</p>
            <p className="text-muted-dark text-[10px]">Cost</p>
          </div>
          <div className="text-center">
            <p className="text-white font-bold text-lg">{distance} mi</p>
            <p className="text-muted-dark text-[10px]">Distance</p>
          </div>
          <div className="text-center">
            <p className="text-white font-bold text-lg">{vehicle.battery}%</p>
            <p className="text-muted-dark text-[10px]">Battery</p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-center gap-5 mb-5">
          <button
            onClick={() => setIsPaused(!isPaused)}
            className="w-14 h-14 bg-surface rounded-full flex items-center justify-center border border-surface-light/40 active:scale-95 transition-transform"
          >
            <Pause size={24} className="text-white" />
          </button>
          <button
            onClick={() => navigate(`/summary/${vehicle.id}`)}
            className="w-20 h-20 bg-danger rounded-full flex items-center justify-center shadow-lg shadow-danger/30 active:scale-95 transition-transform"
          >
            <Square size={28} className="text-white" />
          </button>
          <button className="w-14 h-14 bg-surface rounded-full flex items-center justify-center border border-surface-light/40 active:scale-95 transition-transform">
            <Lock size={24} className="text-white" />
          </button>
        </div>

        {/* Safety & Support */}
        <div className="flex items-center justify-center gap-6">
          <button className="flex items-center gap-2 text-muted-dark text-xs">
            <AlertTriangle size={14} />
            <span>Report Issue</span>
          </button>
          <button className="flex items-center gap-2 text-muted-dark text-xs">
            <Phone size={14} />
            <span>Emergency</span>
          </button>
        </div>
      </div>
    </div>
  );
}
