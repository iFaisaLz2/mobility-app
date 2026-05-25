import Header from '../components/Header';
import {
  ChevronRight,
  Globe,
  Volume2,
  Moon,
  MapPin,
  Smartphone,
  CircleDot,
} from 'lucide-react';
import { useState } from 'react';

interface SettingItem {
  icon: React.ComponentType<{ size: number; className?: string }>;
  label: string;
  value?: string;
  toggle: boolean;
  state?: boolean;
  setter?: React.Dispatch<React.SetStateAction<boolean>>;
}

interface ToggleProps {
  enabled: boolean;
  onToggle: () => void;
}

function Toggle({ enabled, onToggle }: ToggleProps) {
  return (
    <button
      onClick={onToggle}
      className={`w-11 h-6 rounded-full transition-colors relative ${
        enabled ? 'bg-accent' : 'bg-surface-light'
      }`}
    >
      <div
        className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
          enabled ? 'translate-x-[22px]' : 'translate-x-0.5'
        }`}
      />
    </button>
  );
}

export default function Settings() {
  const [locationAccess, setLocationAccess] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(true);
  const [sounds, setSounds] = useState(false);

  const settingsGroups: { title: string; items: SettingItem[] }[] = [
    {
      title: 'General',
      items: [
        { icon: Globe, label: 'Language', value: 'English', toggle: false },
        { icon: Volume2, label: 'Sounds', toggle: true, state: sounds, setter: setSounds },
        { icon: Moon, label: 'Dark Mode', toggle: true, state: darkMode, setter: setDarkMode },
      ],
    },
    {
      title: 'Privacy & Security',
      items: [
        { icon: MapPin, label: 'Location Access', toggle: true, state: locationAccess, setter: setLocationAccess },
        { icon: Smartphone, label: 'Biometric Lock', toggle: false },
        { icon: CircleDot, label: 'Data & Privacy', toggle: false },
      ],
    },
    {
      title: 'Notifications',
      items: [
        { icon: Volume2, label: 'Push Notifications', toggle: true, state: notifications, setter: setNotifications },
      ],
    },
  ];

  return (
    <div className="flex-1 flex flex-col bg-dark">
      <Header title="Settings" showBack />

      <div className="px-4 py-4 space-y-5 pb-24 overflow-y-auto flex-1">
        {settingsGroups.map((group) => (
          <div key={group.title}>
            <h3 className="text-muted-dark text-xs font-medium uppercase tracking-wider mb-2 px-1">
              {group.title}
            </h3>
            <div className="bg-surface rounded-2xl border border-surface-light/40 overflow-hidden divide-y divide-surface-light/30">
              {group.items.map(({ icon: Icon, label, value, toggle, state, setter }) => (
                <div key={label} className="flex items-center gap-3 px-4 py-3.5">
                  <Icon size={18} className="text-muted" />
                  <span className="flex-1 text-white text-sm">{label}</span>
                  {toggle && setter && state !== undefined ? (
                    <Toggle enabled={state} onToggle={() => setter((prev: boolean) => !prev)} />
                  ) : (
                    <div className="flex items-center gap-1">
                      {value && <span className="text-muted-dark text-xs">{value}</span>}
                      <ChevronRight size={16} className="text-muted-dark" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}

        <div className="text-center pt-4">
          <p className="text-muted-dark text-xs">Mobility App v1.0.0</p>
        </div>
      </div>
    </div>
  );
}
