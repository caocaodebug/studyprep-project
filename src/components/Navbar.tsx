import React from 'react';
import { useApp } from '../context/AppContext';
import { playSanctuaryChime } from '../utils/sanctuaryEffects';
import {
  Coffee,
  Settings,
  LogIn,
  Flame,
  CheckCircle2,
  Compass,
} from 'lucide-react';

interface NavbarProps {
  onOpenHubMenu?: () => void;
  onOpenCompass?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenHubMenu, onOpenCompass }) => {
  const {
    language,
    setLanguage,
    t,
    user,
    currentPortal,
    setCurrentPortal,
    setBaciiTab,
    setIsAuthModalOpen,
    setIsSettingsOpen,
    activeSecondsToday,
    requiredAttendanceSeconds,
    todayAttendance,
  } = useApp();

  return (
    <header className="topbar w-full px-3 sm:px-6 max-w-7xl mx-auto print:hidden">
      <div className="topbar-inner">
        {/* Left: Brand Crest / Observatory Hub Trigger */}
        <button
          type="button"
          onClick={() => {
            playSanctuaryChime('tab');
            if (currentPortal === 'dashboard' && onOpenHubMenu) {
              onOpenHubMenu();
            } else {
              setCurrentPortal('dashboard');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="brand group focus:outline-none"
          title={language === 'km' ? 'ផ្ទាំងដើម / ម៉ឺនុយវិហារ' : 'Dashboard / Sanctuary Menu'}
        >
          <div className="brand-mark shrink-0 group-hover:scale-105 transition-transform">
            <img
              src="/assets/aistudio/image_a533075e.png"
              alt="Study Master"
              className="w-full h-full object-cover rounded-[12px]"
            />
          </div>
          <div className="flex flex-col text-left">
            <span className="brand-name font-khmer-heading font-bold leading-tight">
              {t.brandName}
            </span>
            <span className="text-[10px] text-[var(--muted)] font-medium leading-none hidden sm:inline">
              {language === 'km' ? 'ថ្នាក់ទី ១២' : 'Grade 12 Sanctuary'}
            </span>
          </div>
        </button>

        {/* Center/Right: Utility Controls */}
        <div className="top-actions">
          {/* Daily Streak Badge */}
          <button
            type="button"
            onClick={() => {
              playSanctuaryChime('tab');
              setBaciiTab('progress');
              setCurrentPortal('bacii');
            }}
            className={`streak-pill cursor-pointer transition-transform hover:scale-105 ${
              todayAttendance.status === 'present'
                ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                : 'text-[var(--accent-text)]'
            }`}
            title={
              language === 'km'
                ? 'វត្តមានសិក្សា (> ៣០ នាទី = វត្តមាន)'
                : 'Daily Attendance Streak (> 30m = Present)'
            }
          >
            {todayAttendance.status === 'present' ? (
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            ) : (
              <Flame className="w-3.5 h-3.5 text-[var(--accent)] shrink-0 streak-flame-animated" />
            )}
            <span className="font-mono tabular-nums">{user.streakDays}d</span>
            <span className="text-[10px] opacity-75 hidden md:inline font-mono">
              {todayAttendance.status === 'present'
                ? language === 'km'
                  ? '· វត្តមាន'
                  : '· Present'
                : `· ${Math.floor(activeSecondsToday / 60)}/${Math.round(requiredAttendanceSeconds / 60)}m`}
            </span>
          </button>

          {/* Cozy Study Room / Focus Button */}
          <button
            type="button"
            onClick={() => {
              playSanctuaryChime('tab');
              setCurrentPortal(currentPortal === 'study-room' ? 'dashboard' : 'study-room');
            }}
            className={`btn-icon ${currentPortal === 'study-room' ? 'btn-primary' : ''}`}
            title={t.navStudyRoom}
            aria-label={t.navStudyRoom}
          >
            <Coffee className="w-4 h-4" />
          </button>

          {/* Bilingual Language Switch */}
          <div className="inline-flex items-center p-0.5 rounded-full bg-[var(--input-bg)] border border-[var(--hairline)]">
            <button
              type="button"
              onClick={() => setLanguage('km')}
              className={`px-2 py-0.5 text-xs font-semibold rounded-full transition-all ${
                language === 'km'
                  ? 'bg-[var(--accent)] text-white shadow-xs'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              ខ្មែរ
            </button>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-2 py-0.5 text-xs font-semibold rounded-full transition-all ${
                language === 'en'
                  ? 'bg-[var(--accent)] text-white shadow-xs'
                  : 'text-[var(--muted)] hover:text-[var(--ink)]'
              }`}
            >
              EN
            </button>
          </div>

          {/* Formula Compass Quick Trigger */}
          {onOpenCompass && (
            <button
              type="button"
              onClick={() => {
                playSanctuaryChime('tab');
                onOpenCompass();
              }}
              className="btn-icon"
              title={language === 'km' ? 'ត្រីវិស័យរូបមន្ត' : 'Formula Compass'}
              aria-label={language === 'km' ? 'ត្រីវិស័យរូបមន្ត' : 'Formula Compass'}
            >
              <Compass className="w-4 h-4" />
            </button>
          )}

          {/* Settings & Atmosphere Modal */}
          <button
            type="button"
            onClick={() => setIsSettingsOpen(true)}
            className="btn-icon"
            title={t.navSettings}
            aria-label={t.navSettings}
          >
            <Settings className="w-4 h-4" />
          </button>

          {/* User Account / Sign In */}
          {user.isLoggedIn ? (
            <button
              type="button"
              onClick={() => setIsSettingsOpen(true)}
              className="avatar-wrap cursor-pointer group"
              title={`${user.name} (${user.email})`}
            >
              <img
                src={user.avatar}
                alt={user.name}
                referrerPolicy="no-referrer"
                className="avatar border border-[var(--border)] group-hover:scale-105 transition-transform"
              />
              <span className="grade-badge">{user.targetGrade || 'A'}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setIsAuthModalOpen(true)}
              className="btn btn-primary text-xs py-1.5 px-3 rounded-full"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.signInWithGoogle}</span>
              <span className="sm:hidden">Login</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
