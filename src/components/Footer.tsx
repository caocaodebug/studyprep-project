import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { getSanctuaryPrefs, saveSanctuaryPrefs, playSanctuaryChime } from '../utils/sanctuaryEffects';
import { Layers, Volume2, VolumeX, Compass, Sparkles } from 'lucide-react';

interface FooterProps {
  onOpenCompass?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenCompass }) => {
  const { t, language, setCurrentPortal, setIsScholarshipModalOpen, setIsSettingsOpen } = useApp();
  const [chimesEnabled, setChimesEnabled] = useState(() => getSanctuaryPrefs().chimesEnabled);

  const goPortal = (portal: 'dashboard' | 'bacii' | 'scholarship') => {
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
    <footer className="footer glass print:hidden">
      <div className="row" style={{ gap: 12 }}>
        <span className="brand-mark" aria-hidden="true">
          <Layers className="w-[18px] h-[18px]" />
        </span>
        <div>
          <div className="brand-name">{t.brandName}</div>
          <div className="tiny muted">{t.brandTagline}</div>
        </div>
      </div>

      <nav className="footer-links" aria-label={language === 'km' ? 'តំណភ្ជាប់ផ្នែកខាងក្រោម' : 'Footer navigation'}>
        <button type="button" onClick={() => goPortal('dashboard')} className="link-btn">
          {t.navDashboard}
        </button>
        <button type="button" onClick={() => goPortal('bacii')} className="link-btn">
          {t.navBacii}
        </button>
        <button type="button" onClick={() => goPortal('scholarship')} className="link-btn inline-flex items-center gap-1.5">
          <span>{t.navScholarships}</span>
          <span className="chip coral" style={{ padding: '2px 8px', fontSize: '0.64rem' }}>
            DEMO
          </span>
        </button>
        {onOpenCompass && (
          <button type="button" onClick={onOpenCompass} className="link-btn inline-flex items-center gap-1">
            <Compass className="w-3.5 h-3.5" />
            <span>{language === 'km' ? 'ត្រីវិស័យរូបមន្ត' : 'Formula Compass'}</span>
          </button>
        )}
        <button type="button" onClick={() => setIsScholarshipModalOpen(true)} className="link-btn">
          {language === 'km' ? 'ជូនដំណឹងពេលបើកដំណើរការ' : 'Notify @ Launch'}
        </button>
        <button type="button" onClick={() => setIsSettingsOpen(true)} className="link-btn">
          {t.navSettings}
        </button>
      </nav>

      <div className="row wrap" style={{ gap: 10 }}>
        <span className="tiny muted inline-flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" style={{ color: 'var(--accent-text)' }} />
          <span>© 2026 Study Master · MoEYS Grade 12</span>
        </span>
        <button
          type="button"
          onClick={toggleChimes}
          className="btn btn-sm"
          aria-pressed={chimesEnabled}
        >
          {chimesEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
          <span>{chimesEnabled ? (language === 'km' ? 'សំឡេងបើក' : 'Chimes On') : (language === 'km' ? 'បិទសំឡេង' : 'Muted')}</span>
        </button>
      </div>
    </footer>
  );
};
