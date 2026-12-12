import React, { useEffect, useState } from 'react';
import { useApp, MainPortal } from '../context/AppContext';
import { CozyTheme } from '../types';
import {
  BookOpen,
  GraduationCap,
  Layers,
  Coffee,
  ArrowRight,
  Palette,
  Sparkles,
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onEnter: (targetPortal?: MainPortal) => void;
}

const THEME_CYCLE: Array<{ id: CozyTheme; labelKm: string; labelEn: string }> = [
  { id: 'warm-latte', labelKm: 'ស្លឹកឈើមាស', labelEn: 'Autumn Leaves' },
  { id: 'matcha-linen', labelKm: 'ផ្កាសាគូរ៉ា', labelEn: 'Blossom Mist' },
  { id: 'midnight-mocha', labelKm: 'គោមភ្លើងរាត្រី', labelEn: 'Lantern Stars' },
  { id: 'deep-forest', labelKm: 'អំពិលអំពែក', labelEn: 'Firefly Forest' },
];

export const GameMenuIntro: React.FC<Props> = ({ isOpen, onEnter }) => {
  const { language, t, user, theme, setTheme, effectiveWeeklySchedule, completedLessons } = useApp();
  const [isLeaving, setIsLeaving] = useState(false);

  const todayIdx = new Date().getDay();
  const todaySchedule =
    effectiveWeeklySchedule.find((d) => d.dayIndex === todayIdx) || effectiveWeeklySchedule[1];

  const handleLaunch = (portal?: MainPortal) => {
    if (isLeaving) return;
    setIsLeaving(true);
    setTimeout(() => {
      onEnter(portal);
      setIsLeaving(false);
    }, 210);
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter') {
        handleLaunch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  if (!isOpen) return null;

  const currentThemeIdx = Math.max(
    0,
    THEME_CYCLE.findIndex((item) => item.id === theme)
  );
  const currentThemeMeta = THEME_CYCLE[currentThemeIdx];
  const nextThemeMeta = THEME_CYCLE[(currentThemeIdx + 1) % THEME_CYCLE.length];

  const quickPortals: Array<{
    id: MainPortal;
    titleKm: string;
    titleEn: string;
    descKm: string;
    descEn: string;
    icon: React.ElementType;
  }> = [
    {
      id: 'dashboard',
      titleKm: 'ផ្ទាំងដើម',
      titleEn: 'Home Sanctuary',
      descKm: 'ទិដ្ឋភាពទូទៅ និងមុខវិជ្ជាទាំង ៦',
      descEn: 'Countdown, streak & 6 subjects',
      icon: BookOpen,
    },
    {
      id: 'bacii',
      titleKm: 'ត្រៀមបាក់ឌុប',
      titleEn: 'BACII Portal',
      descKm: 'Warm-up · មេរៀន · ជំនួយ · ប្រឡង',
      descEn: 'Warm-up · Study · Helper · Exam',
      icon: GraduationCap,
    },
    {
      id: 'flashcards',
      titleKm: 'ប័ណ្ណសិក្សា',
      titleEn: 'Flashcards',
      descKm: `${completedLessons.length} មេរៀនបានរៀនរួច`,
      descEn: `${completedLessons.length} learned lessons`,
      icon: Layers,
    },
    {
      id: 'study-room',
      titleKm: 'បន្ទប់ស្ងប់ស្ងាត់',
      titleEn: 'Cozy Room',
      descKm: 'Pomodoro & សំឡេងធម្មជាតិ',
      descEn: 'Focus timer & ambient audio',
      icon: Coffee,
    },
  ];

  return (
    <div
      onClick={() => handleLaunch()}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 backdrop-blur-xl bg-black/25 dark:bg-black/55 transition-opacity duration-200 ${
        isLeaving ? 'opacity-0' : 'opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Study Master Menu"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`game-modal-pop game-panel w-full max-w-2xl p-6 sm:p-8 space-y-6 transition-transform duration-200 ${
          isLeaving ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        {/* Top Emblem + Quick Theme & Streak Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl overflow-hidden border border-[var(--border-cozy)] shadow-sm shrink-0 bg-[#1B3553]">
              <img
                src="/assets/aistudio/image_a533075e.png"
                alt="Study Master"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="font-khmer-heading font-bold text-lg leading-tight">
                {t.brandName}
              </div>
              <div className="text-xs theme-text-muted">
                {language === 'km'
                  ? `ថ្ងៃ${todaySchedule.dayNameKm} · ថ្នាក់ទី១២`
                  : `${todaySchedule.dayNameEn} · Grade 12`}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTheme(nextThemeMeta.id)}
              className="px-3 py-1.5 rounded-2xl theme-muted border text-xs font-medium flex items-center gap-1.5 hover:border-[var(--accent-primary)] transition-colors"
              title={language === 'km' ? 'ប្ដូរស្បែកបរិយាកាស' : 'Switch atmospheric theme'}
            >
              <Palette className="w-3.5 h-3.5 theme-accent-text" />
              <span>{language === 'km' ? currentThemeMeta.labelKm : currentThemeMeta.labelEn}</span>
            </button>

            <div className="px-3 py-1.5 rounded-2xl theme-muted border text-xs font-mono font-bold flex items-center gap-1.5">
              <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 streak-flame-animated" aria-hidden="true">
                <path
                  d="M12.6 2.2c.4 2.4-.7 4.2-2.2 5.7-1.4 1.4-2.4 2.8-2.4 4.8 0 1.2.5 2.3 1.3 3.1-.3-.8-.2-1.8.5-2.6.6-.7 1.4-1.3 1.7-2.4 1.1 1 1.9 2.3 1.9 3.9 0 .5-.1 1-.3 1.4 1.5-.8 2.6-2.4 2.6-4.4 0-3.1-2.1-5.8-3.1-9.5z"
                  fill="#F97316"
                />
                <path
                  d="M12 20.5c1.9 0 3.3-1.4 3.3-3.3 0-1.6-1-2.8-2.1-3.7-.3 1-.9 1.6-1.6 2.2-.6.5-1.1 1.1-1.1 2 0 1.6 1 2.8 1.5 2.8z"
                  fill="#FDE047"
                />
              </svg>
              <span className="tabular-nums theme-accent-text">{user.streakDays}</span>
            </div>
          </div>
        </div>

        {/* Welcome Message (Normal, Clean Typography) */}
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold theme-accent-text">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{language === 'km' ? 'សូមស្វាគមន៍មកកាន់បន្ទប់សិក្សា' : 'Welcome to your sanctuary'}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-khmer-heading font-bold">
            {t.welcomeBack}, <span className="theme-accent-text">{user.name}</span>
          </h2>
          <p className="text-xs sm:text-sm theme-text-muted">
            {language === 'km'
              ? 'ជ្រើសរើសមុខងារខាងក្រោមដើម្បីចាប់ផ្ដើមវគ្គសិក្សារបស់អ្នក។'
              : 'Choose a destination below or enter straight into your study space.'}
          </p>
        </div>

        {/* 4 Cozy Game-Menu Destination Tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {quickPortals.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLaunch(item.id)}
                className="game-tile p-4 text-left flex items-center gap-3.5 group"
              >
                <div className="w-11 h-11 rounded-2xl theme-accent-soft theme-accent-text flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-khmer-heading font-bold text-sm truncate">
                    {language === 'km' ? item.titleKm : item.titleEn}
                  </div>
                  <div className="text-xs theme-text-muted truncate mt-0.5">
                    {language === 'km' ? item.descKm : item.descEn}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 theme-text-muted group-hover:theme-accent-text group-hover:translate-x-0.5 transition-all shrink-0" />
              </button>
            );
          })}
        </div>

        {/* Primary Enter Button */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <span className="text-xs theme-text-muted">
            {language === 'km' ? 'ចុច Enter ឬចុចខាងក្រៅដើម្បីចូល' : 'Press Enter or click anywhere outside'}
          </span>
          <button
            type="button"
            onClick={() => handleLaunch()}
            className="px-6 py-3 rounded-2xl theme-accent-bg text-white text-sm font-semibold flex items-center gap-2 ml-auto"
          >
            <span>{language === 'km' ? 'ចូលរៀនឥឡូវនេះ' : 'Enter Sanctuary'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
