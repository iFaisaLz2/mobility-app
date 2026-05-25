import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Props {
  title: string;
  showBack?: boolean;
  right?: React.ReactNode;
}

export default function Header({ title, showBack, right }: Props) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-40 flex items-center justify-between px-4 h-14 bg-dark/90 backdrop-blur-xl border-b border-surface-light/30">
      <div className="flex items-center gap-3 min-w-[60px]">
        {showBack && (
          <button onClick={() => navigate(-1)} className="p-1 -ml-1 text-white">
            <ArrowLeft size={22} />
          </button>
        )}
      </div>
      <h1 className="text-base font-semibold text-white truncate">{title}</h1>
      <div className="flex items-center min-w-[60px] justify-end">{right}</div>
    </header>
  );
}
