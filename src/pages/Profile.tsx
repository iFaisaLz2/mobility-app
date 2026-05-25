import Header from '../components/Header';
import { user } from '../data/mock';
import { useNavigate } from 'react-router-dom';
import {
  Settings,
  HelpCircle,
  Shield,
  Bell,
  FileText,
  LogOut,
  ChevronRight,
  MapPin,
  Zap,
  Award,
} from 'lucide-react';

export default function Profile() {
  const navigate = useNavigate();

  const menuItems = [
    { icon: Bell, label: 'Notifications', badge: '3' },
    { icon: Shield, label: 'Safety', badge: null },
    { icon: FileText, label: 'Terms & Privacy', badge: null },
    { icon: HelpCircle, label: 'Help & Support', badge: null },
    { icon: Settings, label: 'Settings', badge: null, onClick: () => navigate('/settings') },
  ];

  return (
    <div className="flex-1 flex flex-col bg-dark">
      <Header title="Profile" />

      {/* Profile card */}
      <div className="px-4 py-4">
        <div className="bg-surface rounded-2xl p-5 border border-surface-light/40">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-accent to-accent-dark rounded-full flex items-center justify-center">
              <span className="text-dark text-xl font-bold">{user.avatar}</span>
            </div>
            <div className="flex-1">
              <h2 className="text-white text-lg font-bold">{user.name}</h2>
              <p className="text-muted-dark text-sm">{user.email}</p>
              <span className="inline-block mt-1 px-2 py-0.5 bg-accent/20 text-accent text-[10px] font-semibold rounded">
                {user.membership.toUpperCase()} MEMBER
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-4 mb-5">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-surface rounded-xl p-3 text-center border border-surface-light/40">
            <Award size={18} className="text-accent mx-auto mb-1" />
            <p className="text-white font-bold text-lg">{user.totalTrips}</p>
            <p className="text-muted-dark text-[10px]">Total Rides</p>
          </div>
          <div className="bg-surface rounded-xl p-3 text-center border border-surface-light/40">
            <MapPin size={18} className="text-accent mx-auto mb-1" />
            <p className="text-white font-bold text-lg">{user.totalDistance.toFixed(0)}</p>
            <p className="text-muted-dark text-[10px]">Miles</p>
          </div>
          <div className="bg-surface rounded-xl p-3 text-center border border-surface-light/40">
            <Zap size={18} className="text-accent mx-auto mb-1" />
            <p className="text-white font-bold text-lg">{user.co2Saved.toFixed(0)}</p>
            <p className="text-muted-dark text-[10px]">kg CO₂</p>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="px-4 mb-5">
        <div className="p-4 bg-accent/10 border border-accent/20 rounded-2xl flex items-center gap-3">
          <div className="text-2xl">🏆</div>
          <div className="flex-1">
            <p className="text-white text-sm font-medium">Gold Rider</p>
            <p className="text-muted-dark text-[10px]">3 more rides to Platinum!</p>
          </div>
          <div className="w-10 h-10 rounded-full border-2 border-accent flex items-center justify-center">
            <span className="text-accent text-xs font-bold">47</span>
          </div>
        </div>
      </div>

      {/* Menu */}
      <div className="px-4 mb-20">
        <div className="bg-surface rounded-2xl border border-surface-light/40 overflow-hidden divide-y divide-surface-light/30">
          {menuItems.map(({ icon: Icon, label, badge, onClick }) => (
            <button
              key={label}
              onClick={onClick}
              className="w-full flex items-center gap-3 px-4 py-3.5 hover:bg-surface-light/20 transition-colors"
            >
              <Icon size={18} className="text-muted" />
              <span className="flex-1 text-left text-white text-sm">{label}</span>
              {badge && (
                <span className="w-5 h-5 bg-danger text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {badge}
                </span>
              )}
              <ChevronRight size={16} className="text-muted-dark" />
            </button>
          ))}
        </div>
      </div>

      {/* Logout */}
      <div className="px-4 pb-24">
        <button className="w-full flex items-center justify-center gap-2 py-3 text-danger/80 text-sm font-medium">
          <LogOut size={16} />
          <span>Log Out</span>
        </button>
      </div>
    </div>
  );
}
