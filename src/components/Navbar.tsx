import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { playSanctuaryChime } from '../utils/sanctuaryEffects';
import {
  GraduationCap,
  BookOpen,
  Layers,
  Award,
  Coffee,
  Settings,
  Menu,
  X,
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

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: t.navDashboard, icon: BookOpen },
    { id: 'bacii', label: t.navBacii, icon: GraduationCap },
    { id: 'flashcards', label: t.navFlashcards, icon: Layers },
    { id: 'scholarship', label: t.navScholarships, icon: Award, isDemo: true },
    { id: 'study-room', label: t.navStudyRoom, icon: Coffee },
  ];

  const handleNavClick = (id: string) => {
    playSanctuaryChime('tab');
    setCurrentPortal(id as any);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full theme-surface border-b border-[var(--border-cozy)] transition-colors">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[1.5px] opacity-65"
        style={{
          background:
            'linear-gradient(90deg, transparent, var(--aurora-1), var(--aurora-2), var(--aurora-3), transparent)',
        }}
      />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 md:gap-6 h-16">
          {/* Zone 1: Wordmark Brand */}
          <button
            onClick={() => {
              playSanctuaryChime('tab');
              if (currentPortal === 'dashboard' && onOpenHubMenu) {
                onOpenHubMenu();
              } else {
                handleNavClick('dashboard');
              }
            }}
            className="flex items-center gap-2.5 text-left group focus:outline-none rounded-2xl p-1 shrink-0"
            title={language === 'km' ? 'ផ្ទាំងដើម / ម៉ឺនុយបន្ទប់សិក្សា' : 'Dashboard / Open Observatory Menu'}
          >
            <div className="w-9 h-9 rounded-xl overflow-hidden border border-[var(--border-cozy)] shadow-xs group-hover:scale-105 transition-transform shrink-0 bg-[#1B3553]">
              <img
                src="/assets/aistudio/image_a533075e.png"
                alt="Study Master"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-lg font-khmer-heading font-bold tracking-tight leading-none whitespace-nowrap">
              <span className="aurora-text">{t.brandName}</span>
            </span>
          </button>

          {/* Zone 2: Clean 1-row Center Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPortal === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative flex items-center gap-1.5 px-3 py-2 whitespace-nowrap shrink-0 rounded-xl transition-colors duration-200 ${
                    isActive
                      ? 'theme-accent-text font-semibold'
                      : 'theme-text-muted hover:text-[var(--text-primary)] hover:bg-[var(--bg-muted)]/60'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className={language === 'km' ? 'font-khmer-heading text-sm' : 'font-english text-sm'}>
                    {item.label}
                  </span>
                  {item.isDemo && (
                    <span className="demo-chip text-[9px] font-bold px-1.5 py-0.5 rounded-full leading-none tracking-wide">
                      DEMO
                    </span>
                  )}
                  <span
                    className={`absolute left-3 right-3 -bottom-[1px] h-[2px] rounded-full origin-left transition-transform duration-300 ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    style={{
                      background: 'linear-gradient(90deg, var(--aurora-1), var(--aurora-2), var(--aurora-3))',
                    }}
                  />
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Compact Utility Cluster */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                playSanctuaryChime('tab');
                setBaciiTab('progress');
                setCurrentPortal('bacii');
              }}
              className={`hidden md:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-mono font-semibold transition-all whitespace-nowrap ${
                todayAttendance.status === 'present'
                  ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300'
                  : 'theme-muted theme-text-muted hover:border-[var(--accent-primary)]'
              }`}
              title={
                language === 'km'
                  ? 'វត្តមានសិក្សាប្រចាំថ្ងៃ (> ៣០ នាទី = វត្តមាន)'
                  : 'Daily Attendance Streak (> 30m = Present)'
              }
            >
              {todayAttendance.status === 'present' ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
              ) : (
                <Flame className="w-3.5 h-3.5 theme-accent-text streak-flame-animated" />
              )}
              <span>{user.streakDays}d</span>
              <span className="opacity-75">
                {todayAttendance.status === 'present'
                  ? language === 'km'
                    ? '· វត្តមាន'
                    : '· Present'
                  : `· ${Math.floor(activeSecondsToday / 60)}/${Math.round(requiredAttendanceSeconds / 60)}m`}
              </span>
            </button>

            <div className="flex items-center theme-muted p-0.5 rounded-xl border">
              <button
                onClick={() => setLanguage('km')}
                className={`px-2 py-1 text-xs font-khmer-heading rounded-lg transition-all whitespace-nowrap ${
                  language === 'km' ? 'theme-surface shadow-xs font-bold' : 'theme-text-muted'
                }`}
              >
                ខ្មែរ
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 text-xs font-english rounded-lg transition-all whitespace-nowrap ${
                  language === 'en' ? 'theme-surface shadow-xs font-bold' : 'theme-text-muted'
                }`}
              >
                EN
              </button>
            </div>

            {onOpenCompass && (
              <button
                type="button"
                onClick={() => {
                  playSanctuaryChime('tab');
                  onOpenCompass();
                }}
                className="p-2 theme-text-muted hover:text-[var(--accent-primary)] theme-muted rounded-xl border transition-colors"
                title={language === 'km' ? 'ត្រីវិស័យរូបមន្តរហ័ស' : 'Pocket Formula Compass'}
                aria-label={language === 'km' ? 'ត្រីវិស័យរូបមន្តរហ័ស' : 'Pocket Formula Compass'}
              >
                <Compass className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 theme-text-muted hover:text-[var(--text-primary)] theme-muted rounded-xl border transition-colors"
              title={t.navSettings}
              aria-label={t.navSettings}
            >
              <Settings className="w-4 h-4" />
            </button>

            {user.isLoggedIn ? (
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="flex items-center gap-2 pl-1.5 pr-2.5 py-1 theme-muted hover:opacity-90 border rounded-xl transition-all"
                title={`${user.name} · ${user.email}`}
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="w-6 h-6 rounded-full border border-white/40 object-cover"
                />
                <span className="hidden sm:inline text-xs font-semibold max-w-[100px] truncate">
                  {user.name}
                </span>
              </button>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white theme-accent-bg rounded-xl shadow-xs transition-all whitespace-nowrap"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t.signInWithGoogle}</span>
                <span className="sm:hidden">Login</span>
              </button>
            )}

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 theme-text-muted theme-muted rounded-xl border"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden theme-surface border-b border-[var(--border-cozy)] px-4 pt-3 pb-4 space-y-1.5 shadow-lg">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPortal === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                  isActive ? 'theme-accent-soft theme-accent-text font-semibold' : 'theme-text-muted'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span className={language === 'km' ? 'font-khmer-heading text-sm' : 'font-english text-sm'}>
                    {item.label}
                  </span>
                </div>
                {item.isDemo && (
                  <span className="demo-chip text-[9px] font-bold px-1.5 py-0.5 rounded-full leading-none">
                    DEMO
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
};
