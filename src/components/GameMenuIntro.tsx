import React, { useEffect, useState } from 'react';
import { useApp, MainPortal } from '../context/AppContext';
import { CozyTheme } from '../types';
import { subjectsData } from '../data/curriculum';
import { MathText } from './MathText';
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
  Sparkles,
  Flame,
  Volume2,
  VolumeX,
  X,
  Play,
  PlayCircle,
  BookOpen,
  Layers,
  Sliders,
  Home,
  ChevronLeft,
  Copy,
  Trash2,
  ArrowUpRight,
  ClipboardCheck,
  Video,
  TrendingUp,
  Calculator,
  Coffee,
  Compass,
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
    user,
    theme,
    setTheme,
    effectiveWeeklySchedule,
    setSelectedSubjectId,
    setFocusedLessonId,
    setBaciiTab,
    setIsSettingsOpen,
  } = useApp();

  const [view, setView] = useState<'main' | 'slots' | 'features'>('main');
  const [slots, setSlots] = useState<StudySaveSlot[]>(() => getSaveSlots());
  const [intention, setIntention] = useState(() => getStudyIntention());
  const [chimesEnabled, setChimesEnabled] = useState(() => getSanctuaryPrefs().chimesEnabled);

  useEffect(() => {
    if (isOpen) {
      setView('main');
      setSlots(getSaveSlots());
      setIntention(getStudyIntention());
      setChimesEnabled(getSanctuaryPrefs().chimesEnabled);
    }
  }, [isOpen]);

  const todayIdx = new Date().getDay();
  const todaySchedule =
    effectiveWeeklySchedule.find((d) => d.dayIndex === todayIdx) || effectiveWeeklySchedule[1];

  const handleLaunch = (portal?: MainPortal) => {
    playSanctuaryChime('launch');
    onEnter(portal);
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
        if (view !== 'main') {
          playSanctuaryChime('tab');
          setView('main');
        } else {
          handleLaunch();
        }
      } else if (e.key === 'Enter' && view === 'main') {
        handleContinue();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, view, slots]);

  if (!isOpen) return null;

  const currentThemeIdx = Math.max(
    0,
    THEME_CYCLE.findIndex((item) => item.id === theme)
  );
  const currentThemeMeta = THEME_CYCLE[currentThemeIdx];
  const nextThemeMeta = THEME_CYCLE[(currentThemeIdx + 1) % THEME_CYCLE.length];

  const activeMotto = MOTTO_POOL[intention.mottoIdx % MOTTO_POOL.length];
  const primarySlot = slots.find((s) => s.slotIndex === 1);

  const toggleChimes = () => {
    const next = !chimesEnabled;
    saveSanctuaryPrefs({ chimesEnabled: next });
    setChimesEnabled(next);
    if (next) playSanctuaryChime('tick');
  };

  const cycleTheme = () => {
    playSanctuaryChime('tab');
    setTheme(nextThemeMeta.id);
  };

  const getSubjectName = (id: string) => {
    const sub = subjectsData.find((s) => s.id === id);
    if (!sub) return id.toUpperCase();
    return language === 'km' ? sub.nameKm : sub.nameEn;
  };

  const copySlot = (slotIdx: 1 | 2 | 3 | 4) => {
    playSanctuaryChime('tick');
    const updated = copySaveSlotToNextEmpty(slotIdx);
    setSlots(updated);
  };

  const removeSlot = (slotIdx: 1 | 2 | 3 | 4) => {
    playSanctuaryChime('tick');
    const updated = deleteSaveSlot(slotIdx);
    setSlots(updated);
  };

  const FEATURES = [
    {
      key: 'exam',
      icon: ClipboardCheck,
      title: { en: 'AI Mock Exam Room', km: 'បន្ទប់ប្រឡងសាកល្បង A4' },
      sub: { en: 'Printable A4 papers, timer, and self-scoring', km: 'វិញ្ញាសា A4 បោះពុម្ព នាឡិកា និងដាក់ពិន្ទុ' },
      go: () => {
        setBaciiTab('exam');
        handleLaunch('bacii');
      },
    },
    {
      key: 'video',
      icon: Video,
      title: { en: 'Video Classroom', km: 'ថ្នាក់រៀនវីដេអូ' },
      sub: { en: 'Curated Cambodian lessons by subject and chapter', km: 'មេរៀនវីដេអូកម្ពុជាដែលបានពិនិត្យ' },
      go: () => {
        setBaciiTab('video');
        handleLaunch('bacii');
      },
    },
    {
      key: 'progress',
      icon: TrendingUp,
      title: { en: 'Progress and School Comparison', km: 'ការរីកចម្រើន & ពិន្ទុសាលា' },
      sub: { en: 'Attendance streak, monthly chart, and grade prediction', km: 'រង្វង់គ្របដណ្តប់ ពិន្ទុប្រចាំខែ និងបណ្ណសារ' },
      go: () => {
        setBaciiTab('progress');
        handleLaunch('bacii');
      },
    },
    {
      key: 'exercise',
      icon: Calculator,
      title: { en: 'Exercise Helper', km: 'ជំនួយដោះស្រាយលំហាត់' },
      sub: { en: 'Step-by-step KaTeX derivations and interactive math graphs', km: 'ជំហានហេតុផល និងក្រាបគណិតវិទ្យា' },
      go: () => {
        setBaciiTab('helper');
        handleLaunch('bacii');
      },
    },
    {
      key: 'focus',
      icon: Coffee,
      title: { en: 'Cozy Focus Room', km: 'បន្ទប់អានស្ងប់ស្ងាត់' },
      sub: { en: 'Pomodoro timer and procedural sanctuary audio', km: 'នាឡិកា Pomodoro និងសំឡេងធម្មជាតិ' },
      go: () => handleLaunch('study-room'),
    },
    {
      key: 'compass',
      icon: Compass,
      title: { en: 'Pocket Formula Compass', km: 'ត្រីវិស័យរូបមន្តហោប៉ៅ' },
      sub: { en: 'Core STEM constants and your personal formula notebook', km: 'ថេរសំខាន់ៗ និងរូបមន្តផ្ទាល់ខ្លួន' },
      go: () => {
        playSanctuaryChime('tab');
        onOpenCompass();
      },
    },
  ];

  return (
    <div className="titlemenu" role="dialog" aria-modal="true" aria-label="Sanctuary Menu">
      <div className="titlemenu-inner">
        {/* Top Strip */}
        <div className="titlemenu-strip">
          <div className="row wrap gap-2">
            <span className="streak-pill">
              <Flame className="w-4 h-4 streak-flame-animated text-[var(--accent)]" />
              <span>{user.streakDays}d Streak</span>
            </span>
            <span className="chip">
              {language === 'km'
                ? `ថ្ងៃ${todaySchedule.dayNameKm} · ថ្នាក់ទី១២`
                : `${todaySchedule.dayNameEn} · Grade 12`}
            </span>
          </div>

          <div className="row">
            <button
              type="button"
              className="chip cursor-pointer"
              onClick={toggleChimes}
              title={chimesEnabled ? 'Mute Chimes' : 'Enable Chimes'}
            >
              {chimesEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{chimesEnabled ? 'Chimes On' : 'Muted'}</span>
            </button>

            <button
              type="button"
              className="chip cursor-pointer"
              onClick={cycleTheme}
              title="Switch Visual Theme"
            >
              <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>{language === 'km' ? currentThemeMeta.labelKm : currentThemeMeta.labelEn}</span>
            </button>

            <button
              type="button"
              className="btn-icon"
              onClick={() => handleLaunch()}
              aria-label="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* View 1: Main Menu */}
        {view === 'main' && (
          <div className="titlemenu-split">
            {/* Left: Bookmark Slot 1 Card */}
            <div className="bookmark-card">
              <span
                className="eyebrow"
                style={{
                  background: 'rgba(255, 255, 255, 0.45)',
                  borderColor: 'transparent',
                  alignSelf: 'flex-start',
                }}
              >
                {language === 'km' ? 'កន្លែងសិក្សាទី ១' : 'BOOKMARK SLOT 1'}
              </span>

              {primarySlot ? (
                <>
                  <h3 className="text-xl sm:text-2xl font-bold font-khmer-heading leading-tight">
                    {getSubjectName(primarySlot.subjectId)}
                  </h3>
                  <p className="font-bold text-base leading-snug">
                    <MathText
                      text={language === 'km' ? primarySlot.lessonTitleKm : primarySlot.lessonTitleEn}
                    />
                  </p>
                  <p className="text-xs opacity-85">
                    Slide {primarySlot.formulaIndex + 1}
                  </p>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                    <span className="text-[11px] opacity-75 font-mono">
                      {primarySlot.updatedAt ? new Date(primarySlot.updatedAt).toLocaleDateString() : ''}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleOpenSlot(primarySlot)}
                      className="w-9 h-9 rounded-full bg-white/70 hover:bg-white text-[var(--accent-text)] flex items-center justify-center transition-transform hover:scale-105"
                      aria-label="Play bookmark slot"
                    >
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-xl font-bold font-khmer-heading">
                    {language === 'km' ? 'មិនទាន់មានចំណាំ' : 'No Active Bookmark'}
                  </h3>
                  <p className="text-xs opacity-80 leading-relaxed">
                    {language === 'km'
                      ? 'ចាប់ផ្ដើមរៀនដើម្បីកត់ចំណាំមេរៀនដោយស្វ័យប្រវត្តិ។'
                      : 'Study any lesson to bookmark your formula slide here.'}
                  </p>
                  <div className="mt-auto pt-2">
                    <button
                      type="button"
                      onClick={handleContinue}
                      className="w-9 h-9 rounded-full bg-white/70 hover:bg-white text-[var(--accent-text)] flex items-center justify-center transition-transform hover:scale-105"
                      aria-label="Enter study"
                    >
                      <Play className="w-4 h-4 fill-current ml-0.5" />
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Right: Title & Menu Actions */}
            <div className="col gap-3">
              <div>
                <h1 className="titlemenu-title font-khmer-heading font-extrabold leading-tight">
                  {language === 'km' ? 'វិហារសិក្សា' : 'Sanctuary'}
                </h1>
                <p className="motto text-sm sm:text-base font-medium text-[var(--muted)] mt-1">
                  {intention.text
                    ? intention.text
                    : language === 'km'
                    ? activeMotto.km
                    : activeMotto.en}
                </p>
              </div>

              <div className="col" style={{ gap: 10 }}>
                {/* 01 Continue */}
                <button
                  type="button"
                  className="menu-btn primary cursor-pointer"
                  onClick={handleContinue}
                >
                  <span className="idx">01</span>
                  <PlayCircle className="w-4 h-4" />
                  <span>
                    {primarySlot
                      ? language === 'km'
                        ? 'ចូលវិហារសិក្សា'
                        : 'Continue Studying'
                      : language === 'km'
                      ? 'ចាប់ផ្ដើមរៀន'
                      : 'Enter Main Sanctuary'}
                  </span>
                  <span className="btn-orb ml-auto">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </button>

                {/* 02 Load Study Slot */}
                <button
                  type="button"
                  className="menu-btn cursor-pointer"
                  onClick={() => {
                    playSanctuaryChime('tab');
                    setView('slots');
                  }}
                >
                  <span className="idx">02</span>
                  <BookOpen className="w-4 h-4" />
                  <span>
                    {language === 'km' ? 'ផ្ទុកកន្លែងសិក្សា' : 'Load Study Slot'}
                  </span>
                  <span className="chip ml-auto font-mono text-xs">
                    {slots.length}/4
                  </span>
                </button>

                {/* 03 Special Features */}
                <button
                  type="button"
                  className="menu-btn cursor-pointer"
                  onClick={() => {
                    playSanctuaryChime('tab');
                    setView('features');
                  }}
                >
                  <span className="idx">03</span>
                  <Layers className="w-4 h-4" />
                  <span>{language === 'km' ? 'មុខងារពិសេស' : 'Special Features'}</span>
                </button>

                {/* 04 Atmosphere and Settings */}
                <button
                  type="button"
                  className="menu-btn cursor-pointer"
                  onClick={() => {
                    playSanctuaryChime('tab');
                    setIsSettingsOpen(true);
                  }}
                >
                  <span className="idx">04</span>
                  <Sliders className="w-4 h-4" />
                  <span>
                    {language === 'km' ? 'បរិយាកាស និងការកំណត់' : 'Atmosphere and Settings'}
                  </span>
                </button>

                {/* 05 Enter Main Hub */}
                <button
                  type="button"
                  className="menu-btn cursor-pointer"
                  onClick={() => handleLaunch('dashboard')}
                >
                  <span className="idx">05</span>
                  <Home className="w-4 h-4" />
                  <span>{language === 'km' ? 'ចូលផ្ទះសំខាន់' : 'Enter Main Hub'}</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* View 2: Study Slots */}
        {view === 'slots' && (
          <div className="col gap-3">
            <div className="row between wrap">
              <button
                type="button"
                className="btn btn-ghost cursor-pointer"
                onClick={() => setView('main')}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{language === 'km' ? 'ត្រឡប់ក្រោយ' : 'Back'}</span>
              </button>
              <h2 className="section-title text-lg font-bold font-khmer-heading">
                {language === 'km' ? 'កន្លែងសិក្សាដែលបានរក្សា' : 'Saved Study Slots'}
              </h2>
              <span className="text-xs text-[var(--muted)] font-mono">Max 4</span>
            </div>

            <div className="slots-grid">
              {([1, 2, 3, 4] as const).map((slotNumber) => {
                const s = slots.find((item) => item.slotIndex === slotNumber);

                if (!s) {
                  return (
                    <button
                      key={slotNumber}
                      type="button"
                      className="slot-card glass empty cursor-pointer hover:border-[var(--accent)] transition-colors"
                      onClick={() => {
                        setBaciiTab('study');
                        handleLaunch('bacii');
                      }}
                    >
                      <span className="eyebrow">Slot {slotNumber}</span>
                      <strong>{language === 'km' ? 'កន្លែងទំនេរ' : 'Empty Slot'}</strong>
                      <span className="text-xs text-[var(--muted)]">
                        {language === 'km'
                          ? 'ចុចដើម្បីចាប់ផ្ដើមមេរៀនថ្មី'
                          : 'Click to start new lesson'}
                      </span>
                    </button>
                  );
                }

                return (
                  <div key={slotNumber} className="slot-card glass">
                    <div className="row between">
                      <span className="eyebrow">Slot {slotNumber}</span>
                      <span className="text-xs text-[var(--muted)] font-mono">
                        {s.updatedAt ? new Date(s.updatedAt).toLocaleDateString() : ''}
                      </span>
                    </div>

                    <button
                      type="button"
                      className="btn btn-ghost text-left p-0 justify-start font-bold text-sm hover:text-[var(--accent)]"
                      onClick={() => handleOpenSlot(s)}
                    >
                      {getSubjectName(s.subjectId)} —{' '}
                      <MathText
                        text={language === 'km' ? s.lessonTitleKm : s.lessonTitleEn}
                      />
                    </button>

                    <div className="row gap-2 mt-auto pt-2">
                      <button
                        type="button"
                        className="btn btn-sm cursor-pointer"
                        onClick={() => copySlot(slotNumber)}
                        title="Copy to next empty slot"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{language === 'km' ? 'ចម្លង' : 'Copy'}</span>
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm cursor-pointer hover:text-rose-500"
                        onClick={() => removeSlot(slotNumber)}
                        title="Delete slot"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>{language === 'km' ? 'លុប' : 'Delete'}</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* View 3: Special Features */}
        {view === 'features' && (
          <div className="col gap-3">
            <div className="row between wrap">
              <button
                type="button"
                className="btn btn-ghost cursor-pointer"
                onClick={() => setView('main')}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>{language === 'km' ? 'ត្រឡប់ក្រោយ' : 'Back'}</span>
              </button>
              <h2 className="section-title text-lg font-bold font-khmer-heading">
                {language === 'km' ? 'មុខងារពិសេសៗនៃវិហារសិក្សា' : 'Special Sanctuary Features'}
              </h2>
              <span />
            </div>

            <div className="feature-list">
              {FEATURES.map((f, i) => {
                const Icon = f.icon;
                return (
                  <button
                    key={f.key}
                    type="button"
                    className="feature-ribbon glass cursor-pointer group"
                    onClick={f.go}
                  >
                    <span className="num font-mono">{String(i + 1).padStart(2, '0')}</span>
                    <span className="icon-circle group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-[var(--accent)]" />
                    </span>
                    <span className="col grow text-left" style={{ gap: 2 }}>
                      <strong className="text-sm sm:text-base font-bold font-khmer-heading">
                        {language === 'km' ? f.title.km : f.title.en}
                      </strong>
                      <span className="text-xs text-[var(--muted)]">
                        {language === 'km' ? f.sub.km : f.sub.en}
                      </span>
                    </span>
                    <span className="btn-orb bg-[var(--accent-soft)] text-[var(--ink)] group-hover:scale-110 transition-transform">
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default GameMenuIntro;
