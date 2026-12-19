import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { subjectsData } from '../data/curriculum';
import { SubjectId } from '../types';
import { MathText } from './MathText';
import { Reveal } from './Reveal';
import cozyHeroImg from '../assets/images/cozy_study_hero_1796825848011.jpg';
import studySpotImg from '../assets/images/sanctuary_study_spot_1797657015312.jpg';
import {
  MOTTO_POOL,
  getStudyIntention,
  saveStudyIntention,
  playSanctuaryChime,
} from '../utils/sanctuaryEffects';
import {
  GraduationCap,
  Award,
  Flame,
  CheckCircle2,
  ArrowRight,
  Layers,
  BookOpen,
  Sparkles,
  Calculator,
  Zap,
  FlaskConical,
  Dna,
  Hourglass,
  Languages,
  Coffee,
  Calendar,
  TrendingUp,
  RefreshCw,
  Pencil,
  Check,
} from 'lucide-react';

export const DashboardView: React.FC = () => {
  const {
    language,
    t,
    user,
    setCurrentPortal,
    setBaciiTab,
    setSelectedSubjectId,
    studyMinutesToday,
    examResults,
    schoolResults,
    effectiveWeeklySchedule,
    activeSecondsToday,
    requiredAttendanceSeconds,
    todayAttendance,
    nextSubjectCutoff,
  } = useApp();

  const [countdown, setCountdown] = useState({
    days: 248,
    hours: 11,
    mins: 18,
    secs: 40,
  });

  const [intentionState, setIntentionState] = useState(() => getStudyIntention());
  const [isEditingIntention, setIsEditingIntention] = useState(false);
  const [draftIntention, setDraftIntention] = useState(intentionState.text);

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, mins: 59, secs: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, mins: 59, secs: 59 };
        return { ...prev, days: Math.max(0, prev.days - 1), hours: 23, mins: 59, secs: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const todayIdx = new Date().getDay();
  const todaySchedule =
    effectiveWeeklySchedule.find((d) => d.dayIndex === todayIdx) || effectiveWeeklySchedule[1];
  const latestRecordedSchool = [...schoolResults]
    .reverse()
    .find((r) => r.schoolScorePercent !== null && r.schoolScorePercent !== undefined);

  const activeMotto = MOTTO_POOL[intentionState.mottoIdx % MOTTO_POOL.length];

  const handleCycleMotto = () => {
    playSanctuaryChime('tick');
    const nextIdx = (intentionState.mottoIdx + 1) % MOTTO_POOL.length;
    setIntentionState((prev) => {
      saveStudyIntention(prev.text, nextIdx);
      return { ...prev, mottoIdx: nextIdx };
    });
  };

  const handleSaveCustomIntention = () => {
    const trimmed = draftIntention.trim();
    saveStudyIntention(trimmed, intentionState.mottoIdx);
    setIntentionState((prev) => ({ ...prev, text: trimmed }));
    setIsEditingIntention(false);
    playSanctuaryChime('tick');
  };

  const getSubjectIcon = (iconName: string) => {
    switch (iconName) {
      case 'Calculator':
        return Calculator;
      case 'Zap':
        return Zap;
      case 'FlaskConical':
        return FlaskConical;
      case 'Dna':
        return Dna;
      case 'BookOpen':
        return BookOpen;
      case 'Hourglass':
        return Hourglass;
      case 'Languages':
        return Languages;
      default:
        return BookOpen;
    }
  };

  const openSubjectInPortal = (subjectId: SubjectId) => {
    playSanctuaryChime('tab');
    setSelectedSubjectId(subjectId);
    setBaciiTab('study');
    setCurrentPortal('bacii');
  };

  const handleFlashcardDrill = (subjectId: SubjectId) => {
    playSanctuaryChime('tab');
    setSelectedSubjectId(subjectId);
    setCurrentPortal('flashcards');
  };

  const presencePct = Math.min(
    100,
    Math.round((activeSecondsToday / requiredAttendanceSeconds) * 100)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 space-y-10">
      {/* 1. MODULAR SANCTUARY HERO & STEPPED COUNTDOWN LEDGER (Image #2 + Image #3) */}
      <Reveal className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Panoramic Welcome + KaTeX Study Intention Pin */}
        <div className="lg:col-span-7 game-panel overflow-hidden flex flex-col justify-between">
          <div className="p-6 sm:p-8 space-y-5 flex-1">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 text-xs font-semibold theme-accent-text">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{user.school || 'Grade 12 Scholar'}</span>
                <span className="opacity-50">·</span>
                <span className="theme-text-muted">
                  {language === 'km'
                    ? `ថ្ងៃ${todaySchedule.dayNameKm}`
                    : todaySchedule.dayNameEn}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  playSanctuaryChime('tab');
                  setBaciiTab('progress');
                  setCurrentPortal('bacii');
                }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl theme-muted border text-xs font-semibold hover:border-[var(--accent-primary)] transition-colors"
                title={language === 'km' ? 'ថ្ងៃសិក្សាជាប់ៗគ្នា' : 'Daily Study Streak'}
              >
                <Flame className="w-4 h-4 theme-accent-text streak-flame-animated" />
                <span className="font-mono font-bold tabular-nums theme-accent-text">
                  {user.streakDays}d
                </span>
              </button>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-khmer-heading font-bold leading-tight">
                {t.welcomeBack}, <span className="aurora-text">{user.name}</span>
              </h1>
            </div>

            {/* Interactive Inline Study Intention & KaTeX Motto Pin */}
            <div className="theme-muted border rounded-2xl p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider theme-accent-text">
                  {language === 'km' ? 'គោលដៅផ្ដោតអារម្មណ៍ថ្ងៃនេះ' : "Today's Focus Intention"}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      setDraftIntention(intentionState.text);
                      setIsEditingIntention((v) => !v);
                    }}
                    className="p-1.5 rounded-lg theme-surface border theme-text-muted hover:text-[var(--accent-primary)] transition-colors"
                    title={language === 'km' ? 'កែគោលដៅថ្ងៃនេះ' : 'Edit study intention'}
                  >
                    <Pencil className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    onClick={handleCycleMotto}
                    className="p-1.5 rounded-lg theme-surface border theme-text-muted hover:text-[var(--accent-primary)] transition-colors"
                    title={language === 'km' ? 'ប្ដូររូបមន្តលើកទឹកចិត្ត' : 'Cycle KaTeX motto'}
                  >
                    <RefreshCw className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {isEditingIntention ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={draftIntention}
                    onChange={(e) => setDraftIntention(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSaveCustomIntention();
                    }}
                    placeholder={
                      language === 'km'
                        ? 'សរសេរគោលដៅសិក្សារបស់អ្នកថ្ងៃនេះ...'
                        : 'Write your focus goal for today...'
                    }
                    className="flex-1 px-3 py-1.5 text-xs theme-surface border rounded-xl focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleSaveCustomIntention}
                    className="px-3 py-1.5 rounded-xl theme-accent-bg text-white text-xs font-semibold flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>Save</span>
                  </button>
                </div>
              ) : (
                <p className="text-xs sm:text-sm theme-text-muted">
                  {intentionState.text
                    ? intentionState.text
                    : language === 'km'
                    ? activeMotto.km
                    : activeMotto.en}
                </p>
              )}

              <div className="text-sm sm:text-base font-semibold theme-accent-text pt-0.5 overflow-x-auto">
                <MathText text={activeMotto.katex} />
              </div>
            </div>
          </div>

          {/* Bottom Corner Cozy Desk Spot Showcase Strip */}
          <div className="relative h-40 sm:h-44 overflow-hidden border-t border-[var(--border-cozy)]">
            <img
              src={cozyHeroImg}
              alt="Cozy Study Sanctuary Desk"
              className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
            <div className="absolute bottom-3 left-5 right-5 flex items-center justify-between text-white text-xs">
              <span className="font-khmer-heading font-semibold drop-shadow">
                {language === 'km'
                  ? 'បន្ទប់រៀនត្រៀមប្រឡងបាក់ឌុប · MoEYS Grade 12'
                  : 'Grade 12 Sanctuary · Focus & Mastery'}
              </span>
              <button
                type="button"
                onClick={() => {
                  playSanctuaryChime('tab');
                  setBaciiTab('study');
                  setCurrentPortal('bacii');
                }}
                className="circular-arrow-btn shadow-md"
                aria-label="Open Study Tab"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: Image #3 Stepped Exam Countdown & Presence Ledger */}
        <div className="lg:col-span-5 ledger-card flex flex-col justify-between">
          <div>
            {/* Dark Crest Ledger Header */}
            <div className="ledger-header space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold flex items-center gap-1.5 opacity-90">
                  <Calendar className="w-4 h-4" />
                  <span>{t.baciiExamCountdown}</span>
                </span>
                <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-md bg-white/15">
                  Target Grade {user.targetGrade}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center pt-1">
                {[
                  { val: countdown.days, label: t.daysLeft },
                  { val: countdown.hours, label: t.hours },
                  { val: countdown.mins, label: t.minutes },
                  { val: countdown.secs, label: 'sec' },
                ].map((unit, i) => (
                  <div key={i} className="rounded-xl bg-white/10 py-2 px-1">
                    <span className="block text-xl sm:text-2xl font-mono font-bold tabular-nums">
                      {unit.val}
                    </span>
                    <span className="text-[10px] opacity-75 block">{unit.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hairline Divided Ledger Rows */}
            <div className="ledger-rows text-xs">
              <div className="ledger-row">
                <span className="theme-text-muted flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>{t.dailyGoal}</span>
                </span>
                <span className="font-mono font-bold tabular-nums">
                  {studyMinutesToday} / {user.studyGoalMinutes || 60} {t.minutesStudied}
                </span>
              </div>

              <div className="ledger-row flex-col items-stretch gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-semibold">
                    {todayAttendance.status === 'present'
                      ? language === 'km'
                        ? 'វត្តមានថ្ងៃនេះ៖ វត្តមាន (Present)'
                        : 'Today Presence: Present'
                      : language === 'km'
                      ? `វត្តមានថ្ងៃនេះ៖ ${Math.floor(activeSecondsToday / 60)}:${String(
                          activeSecondsToday % 60
                        ).padStart(2, '0')} / 30:00`
                      : `Presence: ${Math.floor(activeSecondsToday / 60)}:${String(
                          activeSecondsToday % 60
                        ).padStart(2, '0')} / 30:00`}
                  </span>
                  <span className="font-mono text-[11px] theme-text-muted">
                    {language === 'km'
                      ? `មុនម៉ោង ${nextSubjectCutoff.cutoffTimeStr}`
                      : `Cutoff ${nextSubjectCutoff.cutoffTimeStr}`}
                  </span>
                </div>
                <div className="h-1.5 rounded-full theme-muted overflow-hidden">
                  <div
                    className={`progress-shimmer h-full rounded-full transition-all duration-500 ${
                      todayAttendance.status === 'present' ? 'bg-emerald-500' : 'theme-accent-bg'
                    }`}
                    style={{ width: `${presencePct}%` }}
                  />
                </div>
              </div>

              <div className="ledger-row">
                <span className="theme-text-muted flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 theme-accent-text shrink-0" />
                  <span>{language === 'km' ? 'ពិន្ទុប្រចាំខែសាលា' : 'School Score Record'}</span>
                </span>
                <span className="font-mono font-bold tabular-nums">
                  {latestRecordedSchool ? `${latestRecordedSchool.schoolScorePercent}%` : '—'}
                </span>
              </div>

              <div className="ledger-row">
                <span className="theme-text-muted flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 theme-accent-text shrink-0" />
                  <span>{language === 'km' ? 'វិញ្ញាសាសាកល្បង' : 'Mock Exams Saved'}</span>
                </span>
                <span className="font-mono font-bold tabular-nums">
                  {examResults.length} {language === 'km' ? 'វិញ្ញាសា' : 'Exams'}
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 border-t border-[var(--border-cozy)] flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                playSanctuaryChime('tab');
                setBaciiTab('study');
                setCurrentPortal('bacii');
              }}
              className="flex-1 py-2.5 px-4 rounded-xl theme-accent-bg text-white text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              <span>{t.openBaciiPortal}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                playSanctuaryChime('tab');
                setBaciiTab('progress');
                setCurrentPortal('bacii');
              }}
              className="py-2.5 px-4 rounded-xl theme-muted border text-xs font-semibold"
            >
              {language === 'km' ? 'វឌ្ឍនភាព' : 'Progress'}
            </button>
          </div>
        </div>
      </Reveal>

      {/* 2. STACKED HORIZONTAL RIBBON PORTAL BANNERS (Image #5 Structural Blueprint) */}
      <div className="space-y-4">
        <Reveal className="flex items-center justify-between gap-2">
          <h2 className="text-xl sm:text-2xl font-khmer-heading font-bold">
            {language === 'km' ? 'ច្រកចូលផ្នែកសិក្សាសំខាន់ៗ' : 'Sanctuary Portals'}
          </h2>
          <span className="text-xs theme-text-muted hidden sm:inline">
            {language === 'km' ? 'ជ្រើសរើសបន្ទប់សិក្សា ឬសាកល្បង' : 'Direct portal ribbons'}
          </span>
        </Reveal>

        <div className="space-y-3.5">
          {/* Ribbon 1: Filled Accent Left Medallion -> BACII Portal */}
          <Reveal>
            <button
              type="button"
              onClick={() => {
                playSanctuaryChime('tab');
                setBaciiTab('study');
                setCurrentPortal('bacii');
              }}
              className="ribbon-banner ribbon-banner-notched ribbon-banner-filled w-full text-left group"
            >
              <div className="ribbon-medallion bg-black/25 text-white border border-white/25 group-hover:scale-105 transition-transform">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-khmer-heading font-bold text-base sm:text-lg truncate">
                    {t.baciiPortalTitle}
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-md bg-black/25">
                    ACTIVE CORE
                  </span>
                </div>
                <p className="text-xs opacity-90 truncate mt-0.5">
                  {language === 'km'
                    ? 'កាលវិភាគ · មេរៀន & រូបមន្ត KaTeX · ជំនួយការ AI · វិញ្ញាសា A4'
                    : 'Weekly Schedule · KaTeX Study Slides · AI Helper · A4 Mock Exams'}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" />
            </button>
          </Reveal>

          {/* Ribbon 2: Dark Outline Right Medallion -> Scholarship Demo Portal */}
          <Reveal delayMs={60}>
            <button
              type="button"
              onClick={() => {
                playSanctuaryChime('tab');
                setCurrentPortal('scholarship');
              }}
              className="ribbon-banner ribbon-banner-notched ribbon-banner-outline w-full text-left group"
            >
              <ArrowRight className="w-5 h-5 shrink-0 rotate-180 opacity-60 hidden sm:block group-hover:-translate-x-1 transition-transform" />
              <div className="flex-1 min-w-0 sm:text-right">
                <div className="flex flex-wrap items-center sm:justify-end gap-2">
                  <span className="demo-chip text-[9px] font-bold px-2 py-0.5 rounded-full">
                    DEMO
                  </span>
                  <span className="font-khmer-heading font-bold text-base sm:text-lg truncate">
                    {t.scholarshipTitle}
                  </span>
                </div>
                <p className="text-xs opacity-80 truncate mt-0.5">
                  {language === 'km'
                    ? 'MEXT · CSC · GKS · Chevening · Fulbright · ផែនការ & តាមដានពាក្យ'
                    : 'International programs, timeline roadmap & application tracker preview'}
                </p>
              </div>
              <div className="ribbon-medallion theme-accent-soft theme-accent-text border border-[var(--accent-primary)]/40 group-hover:scale-105 transition-transform">
                <Award className="w-6 h-6" />
              </div>
            </button>
          </Reveal>

          {/* Ribbon 3: Filled Accent Left Medallion -> Cozy Focus Lounge */}
          <Reveal delayMs={120}>
            <button
              type="button"
              onClick={() => {
                playSanctuaryChime('tab');
                setCurrentPortal('study-room');
              }}
              className="ribbon-banner ribbon-banner-notched ribbon-banner-filled w-full text-left group"
            >
              <div className="ribbon-medallion bg-black/25 text-white border border-white/25 group-hover:scale-105 transition-transform">
                <Coffee className="w-6 h-6" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-khmer-heading font-bold text-base sm:text-lg truncate">
                  {language === 'km'
                    ? 'បន្ទប់ស្ងប់ស្ងាត់ Cozy Focus Sanctuary'
                    : 'Cozy Focus Room & Breath Halo'}
                </div>
                <p className="text-xs opacity-90 truncate mt-0.5">
                  {language === 'km'
                    ? 'នាឡិកា Pomodoro ២៥នាទី · ដង្ហើមផ្ដោតអារម្មណ៍ · សំឡេងភ្លៀង & កាហ្វេ'
                    : '25m Pomodoro timer · Breath Halo Curtain · Ambient soundscapes'}
                </p>
              </div>
              <ArrowRight className="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform" />
            </button>
          </Reveal>
        </div>
      </div>

      {/* 3. MODULAR 6 SUBJECT SHOWCASE GRID (Image #2 Blueprint) */}
      <div className="space-y-5">
        <Reveal className="flex items-center justify-between gap-3">
          <h2 className="text-xl sm:text-2xl font-khmer-heading font-bold">{t.subjectsTitle}</h2>
          <span className="text-xs font-mono theme-text-muted">6 Core Subjects</span>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {subjectsData.map((subject, idx) => {
            const Icon = getSubjectIcon(subject.icon);
            const completedCount = user.completedLessons.filter((lid) =>
              lid.startsWith(subject.id.slice(0, 3))
            ).length;
            const progress = Math.min(
              100,
              Math.round(
                ((completedCount || subject.completedLessons) / Math.max(1, subject.totalLessons)) *
                  100
              )
            );

            return (
              <Reveal key={subject.id} delayMs={(idx % 3) * 70}>
                <div className="game-tile sheen p-6 flex flex-col justify-between space-y-4 h-full group">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-xs shrink-0"
                        style={{ backgroundColor: subject.color }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-mono font-semibold theme-text-muted tabular-nums">
                        {subject.examMinutes}m · {t.coefficient} {subject.coefficient}
                      </span>
                    </div>

                    <div>
                      <h3 className="text-lg font-khmer-heading font-bold">
                        <MathText text={language === 'km' ? subject.nameKm : subject.nameEn} />
                      </h3>
                      <p className="text-xs theme-text-muted mt-1 line-clamp-2 leading-relaxed">
                        <MathText
                          text={language === 'km' ? subject.descriptionKm : subject.descriptionEn}
                        />
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {(language === 'km' ? subject.highYieldTopicsKm : subject.highYieldTopicsEn)
                        .slice(0, 3)
                        .map((topic, i) => (
                          <span
                            key={i}
                            className="text-[10px] px-2 py-0.5 rounded-lg theme-muted border"
                          >
                            <MathText text={topic} />
                          </span>
                        ))}
                    </div>

                    <div className="space-y-1 pt-1">
                      <div className="flex items-center justify-between text-[11px] theme-text-muted">
                        <span>
                          {subject.totalLessons} {t.lessons}
                        </span>
                        <span className="font-mono font-bold tabular-nums">{progress}%</span>
                      </div>
                      <div className="h-1.5 theme-muted rounded-full overflow-hidden">
                        <div
                          className="progress-shimmer h-full rounded-full transition-all duration-500"
                          style={{ width: `${progress}%`, backgroundColor: subject.color }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[var(--border-cozy)] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleFlashcardDrill(subject.id)}
                      className="px-3 py-1.5 text-xs font-medium theme-muted border rounded-xl flex items-center gap-1.5 hover:border-[var(--accent-primary)] transition-colors"
                    >
                      <Layers className="w-3.5 h-3.5 theme-accent-text" />
                      <span>{t.decks}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => openSubjectInPortal(subject.id)}
                      className="inline-flex items-center gap-2 text-xs font-semibold theme-accent-text hover:opacity-85 transition-opacity"
                    >
                      <span>{language === 'km' ? 'ចូលរៀនមេរៀន' : 'Study Subject'}</span>
                      <span className="circular-arrow-btn">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* 4. MODULAR SPOT ART SANCTUARY CORNER SHOWCASE (Image #2 Split Strip) */}
      <Reveal className="game-panel overflow-hidden grid grid-cols-1 md:grid-cols-12 items-center">
        <div className="md:col-span-4 h-44 md:h-full overflow-hidden">
          <img
            src={studySpotImg}
            alt="Study Sanctuary Corner"
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="md:col-span-8 p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-[11px] font-semibold uppercase tracking-wider theme-accent-text">
              {language === 'km' ? 'ប្រព័ន្ធប័ណ្ណសិក្សាស្វ័យប្រវត្តិ' : 'Auto-Generated Recall Deck'}
            </span>
            <h3 className="text-lg font-khmer-heading font-bold">
              {language === 'km'
                ? 'ទន្ទេញរូបមន្ត & និយមន័យពីមេរៀនដែលអ្នកបានរៀនរួច'
                : 'Review Flashcards Generated From Studied Lessons'}
            </h3>
            <p className="text-xs theme-text-muted">
              {language === 'km'
                ? `បច្ចុប្បន្នអ្នកបានគូសមេរៀន «បានរៀនរួច» ចំនួន ${user.completedLessons.length} មេរៀន។`
                : `You currently have ${user.completedLessons.length} completed lessons synced to your recall deck.`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              playSanctuaryChime('tab');
              setCurrentPortal('flashcards');
            }}
            className="px-5 py-2.5 rounded-xl theme-accent-bg text-white text-xs font-semibold inline-flex items-center gap-2 shrink-0 self-start sm:self-auto"
          >
            <Layers className="w-4 h-4" />
            <span>{t.navFlashcards}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </Reveal>
    </div>
  );
};
