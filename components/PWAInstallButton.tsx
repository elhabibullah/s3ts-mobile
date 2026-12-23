import React from 'react';
import { Download } from 'lucide-react';
import { Language } from '../types';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  language: Language;
  compact?: boolean;
}

const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ language, compact = false }) => {
  const { isInstalled, install } = usePWAInstall();

  // Hide only when already running as an installed standalone PWA
  if (isInstalled) {
    return null;
  }

  const label = language === 'ar' ? 'تثبيت' : 'Install';
  const ariaLabel = language === 'ar' ? 'تثبيت التطبيق' : 'Install app';

  return (
    <button
      type="button"
      onClick={() => {
        void install();
      }}
      aria-label={ariaLabel}
      title={ariaLabel}
      className={
        compact
          ? 'inline-flex items-center gap-1.5 rounded-full bg-black text-white px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-widest hover:bg-zinc-800 active:scale-95 transition-all shrink-0'
          : 'inline-flex items-center gap-2 rounded-full bg-black text-white px-4 py-2 text-[9px] xl:text-[10px] font-bold uppercase tracking-widest hover:bg-zinc-800 active:scale-95 transition-all whitespace-nowrap shrink-0'
      }
    >
      <Download size={compact ? 12 : 14} strokeWidth={2} />
      <span className={compact ? 'hidden min-[360px]:inline' : ''}>{label}</span>
    </button>
  );
};

export default PWAInstallButton;
