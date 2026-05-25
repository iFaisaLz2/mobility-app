import { Download, X } from 'lucide-react';
import { useState } from 'react';

export default function InstallBanner() {
  const [dismissed, setDismissed] = useState(false);
  if (dismissed) return null;

  return (
    <div className="mx-4 mb-3 p-3 bg-accent/10 border border-accent/20 rounded-xl flex items-center gap-3">
      <div className="w-9 h-9 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
        <Download size={18} className="text-accent" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-white text-xs font-medium">Install Mobility App</p>
        <p className="text-muted-dark text-[10px]">Add to home screen for quick access</p>
      </div>
      <button className="text-accent text-xs font-semibold px-3 py-1.5 bg-accent/20 rounded-lg flex-shrink-0">
        Install
      </button>
      <button onClick={() => setDismissed(true)} className="text-muted-dark p-1">
        <X size={14} />
      </button>
    </div>
  );
}
