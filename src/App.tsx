import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import BottomNav from './components/BottomNav';

const Home = lazy(() => import('./pages/Home'));
const VehicleDetails = lazy(() => import('./pages/VehicleDetails'));
const ActiveRide = lazy(() => import('./pages/ActiveRide'));
const TripSummary = lazy(() => import('./pages/TripSummary'));
const Rides = lazy(() => import('./pages/Rides'));
const Wallet = lazy(() => import('./pages/Wallet'));
const Profile = lazy(() => import('./pages/Profile'));
const Settings = lazy(() => import('./pages/Settings'));

function Loading() {
  return (
    <div className="flex-1 flex items-center justify-center bg-dark">
      <div className="w-8 h-8 border-2 border-accent/30 border-t-accent rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-dvh bg-dark max-w-lg mx-auto relative">
        <Suspense fallback={<Loading />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/vehicle/:id" element={<VehicleDetails />} />
            <Route path="/ride/:id" element={<ActiveRide />} />
            <Route path="/summary/:id" element={<TripSummary />} />
            <Route path="/rides" element={<Rides />} />
            <Route path="/wallet" element={<Wallet />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
          </Routes>
        </Suspense>
        <BottomNav />
      </div>
    </BrowserRouter>
  );
}
