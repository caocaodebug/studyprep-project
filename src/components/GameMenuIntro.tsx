import React, { useEffect, useState } from 'react';
import { useApp, MainPortal } from '../context/AppContext';
import { CozyTheme } from '../types';
import { subjectsData } from '../data/curriculum';
import { MathText } from './MathText';
import vistaImg from '../assets/images/sanctuary_lookout_vista_1797657015068.jpg';
import studySpotImg from '../assets/images/sanctuary_study_spot_1797657015312.jpg';
import {
  StudySaveSlot,
  MOTTO_POOL,
  getSaveSlots,
  copySaveSlotToNextEmpty,
  deleteSaveSlot,
  getStudyIntention,
  getSanctuaryPrefs,
  saveSanctuaryPrefs,
  playSanctuaryChime,
} from '../utils/sanctuaryEffects';
import {
  BookOpen,
  GraduationCap,
  Layers,
  Coffee,
  Compass,
  Calculator,
  ArrowRight,
  ArrowLeft,
  Palette,
  Sparkles,
  Copy,
  Trash2,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  Bookmark,
} from 'lucide-react';

interface Props {
  isOpen: boolean;
  onEnter: (targetPortal?: MainPortal) => void;
  onOpenCompass: () => void;
}

const THEME_CYCLE: Array<{ id: CozyTheme; labelKm: string; labelEn: string }> = [
  { id: 'aurora-dawn', labelKm: 'ពន្លឺអរ៉ូរ៉ា', labelEn: 'Aurora Dawn' },
  { id: 'blossom-dusk', labelKm: 'ច្រាំងផ្កាថ្ងៃលិច', labelEn: 'Blossom Dusk' },
  { id: 'midnight-nebula', labelKm: 'រាត្រីអរ៉ូរ៉ា', labelEn: 'Midnight Nebula' },
  { id: 'emerald-tide', labelKm: 'ទឹកបៃតងភ្លឺខែ', labelEn: 'Emerald Tide' },
];

export const GameMenuIntro: React.FC<Props> = ({ isOpen, onEnter, onOpenCompass }) => {
  const {
    language,
    t,
    user,
    theme,
    setTheme,
    effectiveWeeklySchedule,
    completedLessons,
    setSelectedSubjectId,
    setFocusedLessonId,
    setBaciiTab,
    setIsSettingsOpen,
  } = useApp();

  const [subView, setSubView] = useState<'main' | 'slots' | 'features'>('main');
  const [isLeaving, setIsLeaving] = useState(false);
  const [slots, setSlots] = useState<StudySaveSlot[]>(() => getSaveSlots());
  const [intention, setIntention] = useState(() => getStudyIntention());
  const [chimesEnabled, setChimesEnabled] = useState(() => getSanctuaryPrefs().chimesEnabled);

  useEffect(() => {
    if (isOpen) {
      setSubView('main');
      setSlots(getSaveSlots());
      setIntention(getStudyIntention());
      setChimesEnabled(getSanctuaryPrefs().chimesEnabled);
    }
  }, [isOpen]);

  const todayIdx = new Date().getDay();
  const todaySchedule =
    effectiveWeeklySchedule.find((d) => d.dayIndex === todayIdx) || effectiveWeeklySchedule[1];

  const handleLaunch = (portal?: MainPortal) => {
    if (isLeaving) return;
    playSanctuaryChime('launch');
    setIsLeaving(true);
    window.setTimeout(() => {
      onEnter(portal);
      setIsLeaving(false);
    }, 220);
  };

  const handleOpenSlot = (slot: StudySaveSlot) => {
    setSelectedSubjectId(slot.subjectId);
    if (slot.lessonId) {
      setFocusedLessonId(slot.lessonId);
    }
    if (slot.portal === 'bacii') {
      setBaciiTab('study');
    }
    handleLaunch(slot.portal);
  };

  const handleContinue = () => {
    const slotOne = slots.find((s) => s.slotIndex === 1) || slots[0];
    if (slotOne) {
      handleOpenSlot(slotOne);
    } else {
      handleLaunch('dashboard');
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (subView !== 'main') {
          playSanctuaryChime('tab');
          setSubView('main');
        } else {
          handleLaunch();
        }
      } else if (e.key === 'Enter' && subView === 'main') {
        handleContinue();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, subView, slots]);

  if (!isOpen) return null;

  const currentThemeIdx = Math.max(
    0,
    THEME_CYCLE.findIndex((item) => item.id === theme)
  );
  const currentThemeMeta = THEME_CYCLE[currentThemeIdx];
  const nextThemeMeta = THEME_CYCLE[(currentThemeIdx + 1) % THEME_CYCLE.length];
  const isDarkTheme = theme === 'midnight-nebula' || theme === 'emerald-tide';

  const activeMotto = MOTTO_POOL[intention.mottoIdx % MOTTO_POOL.length];
  const primarySlot = slots.find((s) => s.slotIndex === 1);

  const toggleChimes = () => {
    const next = !chimesEnabled;
    saveSanctuaryPrefs({ chimesEnabled: next });
    setChimesEnabled(next);
    if (next) playSanctuaryChime('tick');
  };

  const getSubjectName = (id: string) => {
    const sub = subjectsData.find((s) => s.id === id);
    if (!sub) return id.toUpperCase();
    return language === 'km' ? sub.nameKm : sub.nameEn;
  };

  const featureBanners = [
    {
      id: 'exam',
      titleKm: 'បន្ទប់ប្រឡងសាកល្បង BACII',
      titleEn: 'BACII Mock Examination Chamber',
      descKm: 'ក្រដាសប្រឡង A4 · ចាប់ម៉ោងពិត · វិញ្ញាសាតាមមេរៀន',
      descEn: 'Authentic A4 paper layout · Multi-lesson exam generator',
      icon: GraduationCap,
      filled: true,
      align: 'left' as const,
      action: () => {
        setBaciiTab('exam');
        handleLaunch('bacii');
      },
    },
    {
      id: 'flashcards',
      titleKm: `ប័ណ្ណសិក្សា (${completedLessons.length} មេរៀនបានរៀន)`,
      titleEn: `Active Recall Flashcards (${completedLessons.length} Learned)`,
      descKm: 'ប័ណ្ណសិក្សាបង្កើតស្វ័យប្រវត្តិជាមួយរូបមន្ត KaTeX',
      descEn: 'Auto-generated study cards from completed Grade 12 lessons',
      icon: Layers,
      filled: false,
      align: 'right' as const,
      action: () => handleLaunch('flashcards'),
    },
    {
      id: 'helper',
      titleKm: 'ជំនួយការដោះស្រាយលំហាត់ AI',
      titleEn: 'Step-by-Step Exercise Helper',
      descKm: 'ដំណោះស្រាយជាជំហានៗ KaTeX និងក្រាបអនុគមន៍',
      descEn: 'Structured KaTeX derivations with Math graph visualization',
      icon: Calculator,
      filled: true,
      align: 'left' as const,
      action: () => {
        setBaciiTab('helper');
        handleLaunch('bacii');
      },
    },
    {
      id: 'study-room',
      titleKm: 'បន្ទប់ស្ងប់ស្ងាត់ & ដង្ហើមផ្ដោតអារម្មណ៍',
      titleEn: 'Cozy Focus Room & Breath Halo',
      descKm: 'កម្មវិធីកំណត់ម៉ោង Pomodoro · អ័ព្ទ · សំឡេងធម្មជាតិ',
      descEn: 'Breath-halo timer, horizon mist presets & ambient audio',
      icon: Coffee,
      filled: false,
      align: 'right' as const,
      action: () => handleLaunch('study-room'),
    },
    {
      id: 'compass',
      titleKm: 'ត្រីវិស័យរូបមន្តរហ័ស',
      titleEn: 'Pocket Formula & Constants Compass',
      descKm: 'មើលថេរវិទ្យាសាស្ត្រ និងរូបមន្តផ្ទាល់ខ្លួនគ្រប់ទីកន្លែង',
      descEn: 'Instant STEM constants & personal formulas overlay',
      icon: Compass,
      filled: true,
      align: 'left' as const,
      action: () => {
        playSanctuaryChime('tab');
        onOpenCompass();
      },
    },
  ];

  return (
    <div
      className={`fixed inset-0 z-50 overflow-y-auto transition-opacity duration-300 ${
        isLeaving ? 'opacity-0' : 'opacity-100'
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Study Master Observatory Menu"
    >
      {/* Left-Anchored Panoramic Sanctuary Vista Backdrop (Image #1 Structure) */}
      <div className="fixed inset-0 pointer-events-none select-none overflow-hidden">
        <img
          src={vistaImg}
          alt=""
          className="w-full h-full object-cover object-left scale-[1.02] transition-transform duration-700"
        />
        {/* Theme-adaptive horizon gradient so left lookout shines & right menu has effortless contrast */}
        <div
          className="absolute inset-0"
          style={{
            background: isDarkTheme
              ? 'linear-gradient(100deg, rgba(6, 8, 22, 0.25) 0%, rgba(10, 12, 30, 0.65) 48%, rgba(8, 10, 26, 0.94) 100%)'
              : 'linear-gradient(100deg, rgba(248, 250, 255, 0.14) 0%, rgba(245, 247, 255, 0.66) 46%, rgba(245, 247, 255, 0.94) 100%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 75% 40%, var(--bubble-glow-1), transparent 72%)',
          }}
        />
      </div>

      {/* Main Content Frame */}
      <div className="relative z-10 min-h-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-6 sm:py-10 flex flex-col justify-between gap-8">
        {/* Top Ambient Utility Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-2xl theme-surface border text-xs">
            <svg viewBox="0 0 24 24" className="w-4 h-4 streak-flame-animated shrink-0" aria-hidden="true">
              <path
                d="M12.6 2.2c.4 2.4-.7 4.2-2.2 5.7-1.4 1.4-2.4 2.8-2.4 4.8 0 1.2.5 2.3 1.3 3.1-.3-.8-.2-1.8.5-2.6.6-.7 1.4-1.3 1.7-2.4 1.1 1 1.9 2.3 1.9 3.9 0 .5-.1 1-.3 1.4 1.5-.8 2.6-2.4 2.6-4.4 0-3.1-2.1-5.8-3.1-9.5z"
                fill="#F97316"
              />
              <path
                d="M12 20.5c1.9 0 3.3-1.4 3.3-3.3 0-1.6-1-2.8-2.1-3.7-.3 1-.9 1.6-1.6 2.2-.6.5-1.1 1.1-1.1 2 0 1.6 1 2.8 1.5 2.8z"
                fill="#FDE047"
              />
            </svg>
            <span className="font-mono font-bold tabular-nums theme-accent-text">{user.streakDays}d</span>
            <span className="theme-text-muted">·</span>
            <span className="font-medium">
              {language === 'km'
                ? `ថ្ងៃ${todaySchedule.dayNameKm} · ថ្នាក់ទី១២`
                : `${todaySchedule.dayNameEn} · Grade 12`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleChimes}
              className="p-2 rounded-xl theme-surface border theme-text-muted hover:text-[var(--accent-primary)] transition-colors"
              title={language === 'km' ? 'បើក/បិទសំឡេងរោទ៍ស្រាលៗ' : 'Toggle Sanctuary Chimes'}
            >
              {chimesEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => {
                playSanctuaryChime('tab');
                setTheme(nextThemeMeta.id);
              }}
              className="px-3.5 py-2 rounded-xl theme-surface border text-xs font-semibold flex items-center gap-2 hover:border-[var(--accent-primary)] transition-all"
              title={language === 'km' ? 'ប្ដូរស្បែកបរិយាកាស' : 'Cycle Theme'}
            >
              <Palette className="w-3.5 h-3.5 theme-accent-text" />
              <span>{language === 'km' ? currentThemeMeta.labelKm : currentThemeMeta.labelEn}</span>
            </button>
          </div>
        </div>

        {/* SUBVIEW: MAIN TITLE MENU (Image #1 Structural Blueprint) */}
        {subView === 'main' && (
          <div className="my-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center py-4">
            {/* Left Horizon Breathing Space + Optional Resume Whisper */}
            <div className="lg:col-span-6 hidden lg:flex flex-col justify-end min-h-[340px]">
              {primarySlot && (
                <button
                  type="button"
                  onClick={() => handleOpenSlot(primarySlot)}
                  className="slot-active-banner p-4 max-w-sm text-left flex items-center gap-3.5 group"
                >
                  <div className="slot-badge bg-[var(--accent-primary)] text-white">1</div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[10px] uppercase tracking-wider opacity-80 font-semibold">
                      {language === 'km' ? 'វគ្គសិក្សាចុងក្រោយ' : 'Active Bookmark Slot'}
                    </div>
                    <div className="font-khmer-heading font-bold text-sm truncate">
                      <MathText
                        text={language === 'km' ? primarySlot.lessonTitleKm : primarySlot.lessonTitleEn}
                      />
                    </div>
                    <div className="text-[11px] opacity-80">
                      {getSubjectName(primarySlot.subjectId)} · Slide {primarySlot.formulaIndex + 1}
                    </div>
                  </div>
                  <span className="circular-arrow-btn">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </button>
              )}
            </div>

            {/* Right-Anchored Title Crest & Stacked Game Menu */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-end text-center lg:text-right space-y-6">
              {/* Observatory Crest */}
              <div className="flex flex-col items-center lg:items-end space-y-3">
                <div className="w-16 h-16 rounded-2xl overflow-hidden border border-[var(--border-cozy)] shadow-xl bg-[#1B3553] pulse-glow">
                  <img
                    src="/assets/aistudio/image_a533075e.png"
                    alt="Study Master"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] theme-accent-text">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{t.welcomeBack}, {user.name}</span>
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-khmer-heading font-bold tracking-tight mt-1">
                    <span className="aurora-text">{t.brandName}</span>
                  </h1>
                </div>
              </div>

              {/* Intention / KaTeX Focus Pin */}
              <div className="theme-surface border rounded-2xl px-4 py-2.5 max-w-md text-xs sm:text-sm space-y-0.5">
                <div className="theme-text-muted text-[11px]">
                  {intention.text
                    ? intention.text
                    : language === 'km'
                    ? activeMotto.km
                    : activeMotto.en}
                </div>
                <div className="font-semibold theme-accent-text">
                  <MathText text={activeMotto.katex} />
                </div>
              </div>

              {/* Clean Vertical Menu Stack (Image #1 Grammar) */}
              <nav className="flex flex-col items-center lg:items-end gap-2 w-full max-w-sm" aria-label="Sanctuary Menu">
                <button
                  type="button"
                  onClick={handleContinue}
                  className="group w-full lg:w-auto px-6 py-3 rounded-2xl theme-accent-bg text-white font-khmer-heading font-bold text-base sm:text-lg tracking-wide flex items-center justify-center lg:justify-end gap-3 shadow-lg"
                >
                  <span>
                    {primarySlot
                      ? language === 'km'
                        ? 'បន្តការសិក្សា'
                        : 'CONTINUE STUDYING'
                      : language === 'km'
                      ? 'ចាប់ផ្ដើមរៀន'
                      : 'ENTER SANCTUARY'}
                  </span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSanctuaryChime('tab');
                    setSubView('slots');
                  }}
                  className="w-full lg:w-auto px-5 py-2.5 rounded-xl font-khmer-heading font-semibold text-sm sm:text-base hover:text-[var(--accent-primary)] hover:bg-[var(--bg-surface)] transition-all flex items-center justify-center lg:justify-end gap-2.5"
                >
                  <Bookmark className="w-4 h-4 theme-accent-text" />
                  <span>{language === 'km' ? 'បើកកន្លែងសិក្សាដែលបានរក្សា' : 'LOAD STUDY SLOT'}</span>
                  <span className="text-xs font-mono opacity-65 tabular-nums">({slots.length}/4)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSanctuaryChime('tab');
                    setSubView('features');
                  }}
                  className="w-full lg:w-auto px-5 py-2.5 rounded-xl font-khmer-heading font-semibold text-sm sm:text-base hover:text-[var(--accent-primary)] hover:bg-[var(--bg-surface)] transition-all flex items-center justify-center lg:justify-end gap-2.5"
                >
                  <Sparkles className="w-4 h-4 theme-accent-text" />
                  <span>{language === 'km' ? 'មុខងារពិសេសៗ' : 'SPECIAL FEATURES'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    playSanctuaryChime('tab');
                    setIsSettingsOpen(true);
                  }}
                  className="w-full lg:w-auto px-5 py-2.5 rounded-xl font-khmer-heading font-semibold text-sm sm:text-base hover:text-[var(--accent-primary)] hover:bg-[var(--bg-surface)] transition-all flex items-center justify-center lg:justify-end gap-2.5"
                >
                  <SlidersHorizontal className="w-4 h-4 theme-accent-text" />
                  <span>{language === 'km' ? 'បរិយាកាស & ការកំណត់' : 'ATMOSPHERE & SETTINGS'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleLaunch('dashboard')}
                  className="w-full lg:w-auto px-5 py-2.5 rounded-xl font-khmer-heading font-semibold text-sm sm:text-base theme-text-muted hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface)] transition-all flex items-center justify-center lg:justify-end gap-2.5"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{language === 'km' ? 'ចូលផ្ទាំងដើមមេរៀនទាំង ៦' : 'ENTER MAIN HUB'}</span>
                </button>
              </nav>
            </div>
          </div>
        )}

        {/* SUBVIEW: LOAD STUDY SLOT (Image #4 Blueprint) */}
        {subView === 'slots' && (
          <div className="my-auto max-w-4xl w-full mx-auto space-y-5 game-pop-in">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl theme-accent-soft theme-accent-text flex items-center justify-center border border-[var(--border-cozy)]">
                  <Bookmark className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-xl sm:text-2xl font-khmer-heading font-bold">
                    {language === 'km' ? 'កន្លែងរក្សាទុកការសិក្សា' : 'LOAD STUDY SLOT'}
                  </h2>
                  <p className="text-xs theme-text-muted">
                    {language === 'km'
                      ? 'ចុចលើ Slot ដើម្បីត្រឡប់ទៅមេរៀន និងស្លាយរូបមន្តចុងក្រោយភ្លាមៗ'
                      : 'Choose a bookmark slot to resume your exact lesson and formula slide'}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {([1, 2, 3, 4] as const).map((idx) => {
                const slot = slots.find((s) => s.slotIndex === idx);
                if (slot) {
                  return (
                    <div key={idx} className="slot-active-banner p-3.5 sm:p-4 flex flex-wrap sm:flex-nowrap items-center gap-4">
                      <button
                        type="button"
                        onClick={() => handleOpenSlot(slot)}
                        className="flex items-center gap-3.5 flex-1 min-w-0 text-left group"
                      >
                        <div className="slot-badge bg-[var(--accent-primary)] text-white">{idx}</div>
                        <img
                          src={studySpotImg}
                          alt=""
                          className="w-20 h-12 rounded-xl object-cover border border-white/15 shrink-0 hidden sm:block"
                        />
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="font-khmer-heading font-bold text-sm sm:text-base truncate group-hover:text-[var(--aurora-1)] transition-colors">
                            <MathText text={language === 'km' ? slot.lessonTitleKm : slot.lessonTitleEn} />
                          </div>
                          <div className="flex flex-wrap items-center gap-2 text-[11px] opacity-85">
                            <span className="px-2 py-0.5 rounded-md bg-[var(--accent-primary)] text-white font-bold text-[10px]">
                              {idx === 1
                                ? language === 'km'
                                  ? 'វគ្គបច្ចុប្បន្ន'
                                  : 'CURRENT STUDY'
                                : language === 'km'
                                ? 'បានរក្សាទុក'
                                : 'SAVED SLOT'}
                            </span>
                            <span>{getSubjectName(slot.subjectId)}</span>
                            <span>·</span>
                            <span className="font-mono">Slide {slot.formulaIndex + 1}</span>
                            <span>·</span>
                            <span className="font-mono opacity-75">
                              {new Date(slot.updatedAt).toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                      </button>

                      <div className="flex items-center gap-2 ml-auto shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            playSanctuaryChime('tick');
                            setSlots(copySaveSlotToNextEmpty(idx));
                          }}
                          className="px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                          title={language === 'km' ? 'ចម្លងទៅ Slot ទំនេរ' : 'Copy to next empty slot'}
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span className="hidden md:inline">COPY</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            playSanctuaryChime('tick');
                            setSlots(deleteSaveSlot(idx));
                          }}
                          className="px-2.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 text-rose-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                          title={language === 'km' ? 'លុប Slot' : 'Delete slot'}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span className="hidden md:inline">DELETE</span>
                        </button>
                      </div>
                    </div>
                  );
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setBaciiTab('study');
                      handleLaunch('bacii');
                    }}
                    className="slot-idle-row w-full p-3.5 sm:p-4 flex items-center gap-4 text-left"
                  >
                    <div className="slot-badge border border-[var(--border-cozy)] theme-text-muted">{idx}</div>
                    <div className="w-20 h-12 rounded-xl border border-dashed border-[var(--border-cozy)] hidden sm:flex items-center justify-center theme-text-muted text-[10px]">
                      —
                    </div>
                    <div className="flex-1 min-w-0">
                      <span className="text-xs font-mono tracking-wider uppercase theme-text-muted font-semibold">
                        {language === 'km' ? 'Slot ទំនេរ · ចុចដើម្បីបើកមេរៀន' : 'EMPTY STUDY SLOT · CLICK TO START'}
                      </span>
                    </div>
                    <ArrowRight className="w-4 h-4 theme-text-muted shrink-0" />
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  playSanctuaryChime('tab');
                  setSubView('main');
                }}
                className="px-4 py-2 rounded-xl theme-accent-bg text-white text-xs font-bold inline-flex items-center gap-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{language === 'km' ? 'ត្រឡប់ទៅម៉ឺនុយដើម' : 'BACK TO MENU'}</span>
              </button>
            </div>
          </div>
        )}

        {/* SUBVIEW: SPECIAL FEATURES RIBBON BANNERS (Image #5 Blueprint) */}
        {subView === 'features' && (
          <div className="my-auto max-w-4xl w-full mx-auto space-y-5 game-pop-in">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl theme-accent-soft theme-accent-text flex items-center justify-center border border-[var(--border-cozy)]">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-khmer-heading font-bold">
                  {language === 'km' ? 'មុខងារពិសេសនៃបន្ទប់សិក្សា' : 'SPECIAL FEATURES'}
                </h2>
                <p className="text-xs theme-text-muted">
                  {language === 'km'
                    ? 'ជ្រើសរើសមុខងារណាមួយដើម្បីចូលប្រើភ្លាមៗ'
                    : 'Direct atmospheric pathways into core Grade 12 modules'}
                </p>
              </div>
            </div>

            <div className="space-y-3.5">
              {featureBanners.map((fb) => {
                const Icon = fb.icon;
                const bannerStyle = fb.filled ? 'ribbon-banner-filled' : 'ribbon-banner-outline';
                const medallionStyle = fb.filled
                  ? 'bg-black/25 text-white border border-white/25'
                  : 'theme-accent-soft theme-accent-text border border-[var(--accent-primary)]/40';

                return (
                  <button
                    key={fb.id}
                    type="button"
                    onClick={fb.action}
                    className={`ribbon-banner ribbon-banner-notched ${bannerStyle} w-full text-left group`}
                  >
                    {fb.align === 'left' && (
                      <div className={`ribbon-medallion ${medallionStyle} group-hover:scale-105 transition-transform`}>
                        <Icon className="w-6 h-6" />
                      </div>
                    )}

                    <div className={`flex-1 min-w-0 ${fb.align === 'right' ? 'text-right' : 'text-left'}`}>
                      <div className="font-khmer-heading font-bold text-base sm:text-lg truncate">
                        <MathText text={language === 'km' ? fb.titleKm : fb.titleEn} />
                      </div>
                      <div className="text-xs opacity-85 truncate mt-0.5">
                        <MathText text={language === 'km' ? fb.descKm : fb.descEn} />
                      </div>
                    </div>

                    {fb.align === 'right' && (
                      <div className={`ribbon-medallion ${medallionStyle} group-hover:scale-105 transition-transform`}>
                        <Icon className="w-6 h-6" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  playSanctuaryChime('tab');
                  setSubView('main');
                }}
                className="px-4 py-2 rounded-xl theme-accent-bg text-white text-xs font-bold inline-flex items-center gap-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{language === 'km' ? 'ត្រឡប់ទៅម៉ឺនុយដើម' : 'BACK TO MENU'}</span>
              </button>
            </div>
          </div>
        )}

        {/* Bottom Footnote */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] theme-text-muted">
          <span>
            {language === 'km'
              ? 'MoEYS Grade 12 · កម្មវិធីសិក្សាបាក់ឌុបពេញលេញ'
              : 'MoEYS Grade 12 · Full BACII Curriculum Sanctuary'}
          </span>
          <span className="font-mono opacity-80">Press Enter to Continue · Esc for Hub</span>
        </div>
      </div>
    </div>
  );
};
