import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getSanctuaryPrefs, saveSanctuaryPrefs, playSanctuaryChime } from '../utils/sanctuaryEffects';
import { Sparkles, Volume2, VolumeX, Compass } from 'lucide-react';

interface FooterProps {
  onOpenCompass?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCompass }) => {
  const { t, language, setCurrentPortal, setIsScholarshipModalOpen, setIsSettingsOpen } = useApp();
  const [chimesEnabled, setChimesEnabled] = useState(() => getSanctuaryPrefs().chimesEnabled);

  const goPortal = (portal: 'dashboard' | 'bacii' | 'flashcards' | 'scholarship') => {
    playSanctuaryChime('tab');
    setCurrentPortal(portal);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleChimes = () => {
    const next = !chimesEnabled;
    saveSanctuaryPrefs({ chimesEnabled: next });
    setChimesEnabled(next);
    if (next) playSanctuaryChime('tick');
  };

  return (
    <footer className="w-full theme-surface border-t border-[var(--border-cozy)] py-7 transition-colors relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[1.5px] opacity-65"
        style={{
          background:
            'linear-gradient(90deg, transparent, var(--aurora-3), var(--aurora-2), var(--aurora-1), transparent)',
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl overflow-hidden border border-[var(--border-cozy)] shadow-xs shrink-0 bg-[#1B3553]">
              <img
                src="/assets/aistudio/image_a533075e.png"
                alt="Study Master"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="font-khmer-heading font-bold text-base block leading-none">
                <span className="aurora-text">{t.brandName}</span>
              </span>
              <span className="text-[11px] theme-text-muted leading-none mt-1 block">
                {t.brandTagline}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs theme-text-muted">
            <button onClick={() => goPortal('dashboard')} className="hover:text-[var(--accent-primary)] transition-colors">
              {t.navDashboard}
            </button>
            <button onClick={() => goPortal('bacii')} className="hover:text-[var(--accent-primary)] transition-colors">
              {t.navBacii}
            </button>
            <button onClick={() => goPortal('flashcards')} className="hover:text-[var(--accent-primary)] transition-colors">
              {t.navFlashcards}
            </button>
            <button
              onClick={() => goPortal('scholarship')}
              className="hover:text-[var(--accent-primary)] transition-colors flex items-center gap-1.5"
            >
              {t.navScholarships}
              <span className="demo-chip text-[8px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                DEMO
              </span>
            </button>
            {onOpenCompass && (
              <button
                onClick={onOpenCompass}
                className="hover:text-[var(--accent-primary)] transition-colors inline-flex items-center gap-1"
              >
                <Compass className="w-3.5 h-3.5" />
                <span>{language === 'km' ? 'ត្រីវិស័យរូបមន្ត' : 'Formula Compass'}</span>
              </button>
            )}
            <button
              onClick={() => setIsScholarshipModalOpen(true)}
              className="hover:text-[var(--accent-primary)] transition-colors"
            >
              {language === 'km' ? 'ជូនដំណឹងពេលបើកដំណើរការ' : 'Notify @ Launch'}
            </button>
            <button onClick={() => setIsSettingsOpen(true)} className="hover:text-[var(--accent-primary)] transition-colors">
              {t.navSettings}
            </button>
          </div>
        </div>

        <div className="pt-4 border-t border-[var(--border-cozy)] flex flex-col sm:flex-row items-center justify-between text-xs theme-text-muted gap-3">
          <p className="flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 theme-accent-text" />
            <span>© 2026 Study Master · Grade 12 Sanctuary</span>
          </p>
          <div className="flex items-center gap-3 text-[11px]">
            <span>MoEYS Aligned</span>
            <span aria-hidden="true">·</span>
            <span>Khmer OS Siemreap & Preah Vihear</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={toggleChimes}
              className="inline-flex items-center gap-1 hover:text-[var(--accent-primary)] transition-colors"
            >
              {chimesEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{chimesEnabled ? 'Chimes On' : 'Muted'}</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
