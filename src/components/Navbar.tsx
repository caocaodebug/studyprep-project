import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  GraduationCap,
  BookOpen,
  Layers,
  Award,
  Coffee,
  Settings,
  Menu,
  X,
  Lock,
  LogIn,
  Flame,
  CheckCircle2,
} from 'lucide-react';

interface NavbarProps {
  onOpenHubMenu?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenHubMenu }) => {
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
    setIsScholarshipModalOpen,
    activeSecondsToday,
    requiredAttendanceSeconds,
    todayAttendance,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: t.navDashboard, icon: BookOpen },
    { id: 'bacii', label: t.navBacii, icon: GraduationCap },
    { id: 'flashcards', label: t.navFlashcards, icon: Layers },
    { id: 'scholarship', label: t.navScholarships, icon: Award, isLocked: true },
    { id: 'study-room', label: t.navStudyRoom, icon: Coffee },
  ];

  const handleNavClick = (id: string, isLocked?: boolean) => {
    if (isLocked) {
      setIsScholarshipModalOpen(true);
      setMobileMenuOpen(false);
      return;
    }
    setCurrentPortal(id as any);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full theme-surface border-b border-[var(--border-cozy)] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 md:gap-8 h-16 sm:h-18">
          {/* Zone 1: Wordmark Brand */}
          <button
            onClick={() => {
              if (currentPortal === 'dashboard' && onOpenHubMenu) {
                onOpenHubMenu();
              } else {
                handleNavClick('dashboard');
              }
            }}
            className="flex items-center gap-2.5 text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-2xl p-1 shrink-0"
            title={language === 'km' ? 'ផ្ទាំងដើម / បើកម៉ឺនុយហ្គេម' : 'Dashboard / Open Hub Menu'}
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden border border-[var(--border-cozy)] shadow-sm group-hover:scale-105 transition-transform shrink-0 bg-[#1B3553]">
              <img
                src="/assets/aistudio/image_a533075e.png"
                alt="Study Master"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-lg sm:text-xl font-khmer-heading font-bold tracking-tight leading-none whitespace-nowrap">
              {t.brandName}
            </span>
          </button>

          {/* Zone 2: Clean Single-Line Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPortal === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id, item.isLocked)}
                  className={`relative flex items-center gap-1.5 py-1 whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'theme-accent-text font-semibold'
                      : 'theme-text-muted hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className={language === 'km' ? 'font-khmer-heading text-sm' : 'font-english text-sm'}>
                    {item.label}
                  </span>
                  {item.isLocked && (
                    <span className="flex items-center text-[11px] theme-accent-text opacity-85 ml-0.5">
                      <Lock className="w-3 h-3 inline mr-0.5" />
                      2027
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute -bottom-2.5 left-0 right-0 h-0.5 theme-accent-bg rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Attendance Pill, Language, Settings & Google Login / Profile */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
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
                <Flame className="w-3.5 h-3.5 theme-accent-text" />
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

            <div className="flex items-center theme-muted p-1 rounded-xl border">
              <button
                onClick={() => setLanguage('km')}
                className={`px-2 py-1 text-xs font-khmer-heading rounded-lg transition-all whitespace-nowrap ${
                  language === 'km'
                    ? 'theme-surface shadow-xs font-bold'
                    : 'theme-text-muted'
                }`}
              >
                ខ្មែរ
              </button>
              <button
                onClick={() => setLanguage('en')}
                className={`px-2 py-1 text-xs font-english rounded-lg transition-all whitespace-nowrap ${
                  language === 'en'
                    ? 'theme-surface shadow-xs font-bold'
                    : 'theme-text-muted'
                }`}
              >
                EN
              </button>
            </div>

            <button
              onClick={() => setIsSettingsOpen(true)}
              className="p-2 theme-text-muted hover:text-[var(--text-primary)] theme-muted rounded-xl border transition-colors"
              title={t.navSettings}
              aria-label={t.navSettings}
            >
              <Settings className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>

            {user.isLoggedIn ? (
              <button
                onClick={() => setIsSettingsOpen(true)}
                className="flex items-center gap-2 pl-1.5 pr-3 py-1 theme-muted hover:opacity-90 border rounded-2xl transition-all"
                title={`${user.name} · ${user.email}`}
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  referrerPolicy="no-referrer"
                  className="w-7 h-7 rounded-full border border-white/40 object-cover"
                />
                <span className="hidden sm:inline text-xs font-semibold max-w-[110px] truncate">
                  {user.name}
                </span>
              </button>
            ) : (
              <button
                onClick={() => setIsAuthModalOpen(true)}
                className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white theme-accent-bg rounded-xl shadow-xs transition-all whitespace-nowrap"
              >
                <LogIn className="w-4 h-4" />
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
        <div className="lg:hidden theme-surface border-b border-[var(--border-cozy)] px-4 pt-3 pb-5 space-y-2 shadow-lg">
          <div className="grid grid-cols-1 gap-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPortal === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id, item.isLocked)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-colors ${
                    isActive ? 'theme-accent-soft theme-accent-text font-semibold' : 'theme-text-muted'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5" />
                    <span className={language === 'km' ? 'font-khmer-heading text-sm' : 'font-english text-sm'}>
                      {item.label}
                    </span>
                  </div>
                  {item.isLocked && (
                    <span className="text-[11px] theme-accent-text flex items-center gap-1">
                      <Lock className="w-3 h-3" />
                      Jan 2027
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
};
