import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { subjectsData } from '../data/curriculum';
import { SubjectId } from '../types';
import { MathText } from './MathText';
import { Reveal } from './Reveal';
import {
  MOTTO_POOL,
  getStudyIntention,
  saveStudyIntention,
  playSanctuaryChime,
} from '../utils/sanctuaryEffects';
import {
  GraduationCap,
  Flame,
  CheckCircle2,
  ArrowRight,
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
  Pencil,
  Check,
  ChevronLeft,
  ChevronRight,
  Video,
  ClipboardCheck,
  Send,
  Target,
} from 'lucide-react';

const TINT_COLORS: Record<string, string> = {
  math: 'rgba(242,112,74,0.18)',
  physics: 'rgba(156,196,255,0.25)',
  chemistry: 'rgba(143,224,196,0.25)',
  biology: 'rgba(126,214,140,0.22)',
  khmer: 'rgba(243,160,190,0.25)',
  english: 'rgba(245,196,81,0.25)',
};

export const DashboardView: React.FC = () => {
  const {
    language,
    t,
    user,
    setCurrentPortal,
    setBaciiTab,
    setSelectedSubjectId,
    examResults,
    schoolResults,
    effectiveWeeklySchedule,
    activeSecondsToday,
    requiredAttendanceSeconds,
    todayAttendance,
    nextSubjectCutoff,
  } = useApp();

  const carouselRef = useRef<HTMLDivElement>(null);
  const [panelPos, setPanelPos] = useState({ x: 30, y: 20 });
  const [processView, setProcessView] = useState<'week' | 'month'>('week');
  const [askQuery, setAskQuery] = useState('');

  const [countdownDays, setCountdownDays] = useState(235);
  const [intentionState, setIntentionState] = useState(() => getStudyIntention());
  const [isEditingIntention, setIsEditingIntention] = useState(false);
  const [draftIntention, setDraftIntention] = useState(intentionState.text);

  useEffect(() => {
    const examDate = new Date('2027-08-17T00:00:00');
    const now = new Date();
    const diff = Math.max(0, Math.ceil((examDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)));
    setCountdownDays(diff > 0 ? diff : 235);
  }, []);

  const todayIdx = new Date().getDay();
  const todaySchedule =
    effectiveWeeklySchedule.find((d) => d.dayIndex === todayIdx) || effectiveWeeklySchedule[1];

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

  const presenceRatio = Math.min(1, activeSecondsToday / requiredAttendanceSeconds);
  const presencePct = Math.round(presenceRatio * 100);
  const focusRatio = Math.min(1, user.studyMinutesToday / Math.max(15, user.studyGoalMinutes || 60));
  const focusPct = Math.round(focusRatio * 100);
  const totalLessons = 34;
  const completedCount = user.completedLessons?.length || 0;
  const completionRatio = Math.min(1, completedCount / totalLessons);
  const completionPct = Math.round(completionRatio * 100);

  const monthActivityPct = Math.round(((presenceRatio + focusRatio + completionRatio) / 3) * 100);

  const mockAvgPercent = useMemo(() => {
    if (examResults.length === 0) return 0;
    const sum = examResults.reduce((acc, r) => acc + (r.scorePercent || 0), 0);
    return Math.round(sum / examResults.length);
  }, [examResults]);

  const chartData = useMemo(() => {
    if (processView === 'week') {
      return [
        { label: language === 'km' ? 'វត្តមាន' : 'Presence', value: presenceRatio, display: `${presencePct}%` },
        { label: language === 'km' ? 'ផ្ដោតអារម្មណ៍' : 'Focus', value: focusRatio, display: `${focusPct}%` },
        { label: language === 'km' ? 'លំហាត់' : 'Practice', value: Math.min(1, (user.masteredCards?.length || 0) / 10), display: `${user.masteredCards?.length || 0}` },
        { label: language === 'km' ? 'ប្រឡង A4' : 'Mock Test', value: Math.min(1, mockAvgPercent / 100), display: `${mockAvgPercent}%` },
      ];
    }
    return [
      { label: language === 'km' ? 'វត្តមាន ៣០ថ្ងៃ' : '30d Attendance', value: Math.min(1, user.streakDays / 30), display: `${user.streakDays}d` },
      { label: language === 'km' ? 'ម៉ោងសរុប' : 'Total Focus', value: Math.min(1, (user.streakDays * 30) / 900), display: `${Math.round(user.streakDays * 30)}m` },
      { label: language === 'km' ? 'បញ្ចប់មេរៀន' : 'Lessons', value: completionRatio, display: `${completionPct}%` },
      { label: language === 'km' ? 'មធ្យមភាគប្រឡង' : 'Mock Avg', value: Math.min(1, mockAvgPercent / 100), display: `${mockAvgPercent}%` },
    ];
  }, [processView, presenceRatio, presencePct, focusRatio, focusPct, user, mockAvgPercent, completionRatio, completionPct, language]);

  const bestChartIdx = chartData.reduce((best, d, i, arr) => (d.value > arr[best].value ? i : best), 0);

  const scrollCarousel = (direction: number) => {
    if (!carouselRef.current) return;
    carouselRef.current.scrollBy({ left: direction * 280, behavior: 'smooth' });
  };

  const openSubjectInPortal = (subjectId: SubjectId) => {
    playSanctuaryChime('tab');
    setSelectedSubjectId(subjectId);
    setBaciiTab('study');
    setCurrentPortal('bacii');
  };

  const handleAskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!askQuery.trim()) return;
    playSanctuaryChime('launch');
    setBaciiTab('helper');
    setCurrentPortal('bacii');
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

  return (
    <div className="page-enter space-y-6">
      <div className="dash-grid">
        {/* Left Statistics Card (Screenshot mobile-dashboard.png) */}
        <Reveal className="dash-stats card">
          <div className="stats-top">
            <div className="avatar-wrap">
              <span className="avatar">
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </span>
              <svg className="ring-svg" viewBox="0 0 100 100" aria-hidden="true">
                <circle className="ring-track" cx="50" cy="50" r="46" />
                <circle
                  className="ring-fill"
                  cx="50"
                  cy="50"
                  r="46"
                  strokeDasharray={2 * Math.PI * 46}
                  strokeDashoffset={2 * Math.PI * 46 * (1 - presenceRatio)}
                />
              </svg>
              <span className="grade-badge" title="Target Grade">
                {user.targetGrade || 'A'}
              </span>
            </div>

            <div className="grow min-w-0">
              <div className="greeting truncate">
                {t.welcomeBack}, {user.name} 👋
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-khmer-heading leading-tight truncate">
                {language === 'km' ? 'វិហារសិក្សាផ្ទាល់ខ្លួន' : 'Your Custom Sanctuary'}
              </h2>
              <div className="text-xs text-[var(--muted)] truncate font-medium">
                {user.school || 'Bak Touk High School'}
              </div>
            </div>
          </div>

          <div>
            <div className="text-[11px] uppercase tracking-wider font-semibold text-[var(--muted)]">
              {language === 'km' ? 'សកម្មភាពសរុបប្រចាំខែ' : 'TOTAL MONTH ACTIVITY'}
            </div>
            <div className="row items-baseline gap-2 mt-0.5">
              <span className="big-num grad-text font-extrabold tabular-nums">
                {monthActivityPct}%
              </span>
              <span className="text-xs text-[var(--muted)] font-medium">
                {language === 'km' ? 'ខែនេះ' : 'this month'}
              </span>
            </div>
          </div>

          {/* 3 Metric Progress Bars */}
          <div className="stat-bars">
            <div className="stat-bar-row">
              <span className="font-semibold text-xs text-[var(--ink-soft)]">
                {language === 'km' ? 'វត្តមាន' : 'Attendance'}
              </span>
              <span className="mono font-bold text-xs tabular-nums">{presencePct}%</span>
              <div className="progress col-span-2">
                <span style={{ width: `${presencePct}%`, background: 'var(--accent)' }} />
              </div>
            </div>

            <div className="stat-bar-row">
              <span className="font-semibold text-xs text-[var(--ink-soft)]">
                {language === 'km' ? 'ការផ្ដោតអារម្មណ៍' : 'Focus'}
              </span>
              <span className="mono font-bold text-xs tabular-nums">{focusPct}%</span>
              <div className="progress col-span-2">
                <span style={{ width: `${focusPct}%`, background: 'var(--pink)' }} />
              </div>
            </div>

            <div className="stat-bar-row">
              <span className="font-semibold text-xs text-[var(--ink-soft)]">
                {language === 'km' ? 'ភាពពេញលេញ' : 'Completion'}
              </span>
              <span className="mono font-bold text-xs tabular-nums">{completionPct}%</span>
              <div className="progress col-span-2">
                <span style={{ width: `${completionPct}%`, background: 'var(--yellow)' }} />
              </div>
            </div>
          </div>

          {/* 3 KPI summary tiles */}
          <div className="kpi-row">
            <div className="kpi">
              <span className="icon-circle bg-[var(--accent-soft)]">
                <BookOpen className="w-4 h-4 text-[var(--accent)]" />
              </span>
              <span className="kpi-val tabular-nums font-bold">1</span>
              <span className="kpi-label">
                {language === 'km' ? 'កំពុងរៀន' : 'In progress'}
              </span>
            </div>

            <div className="kpi">
              <span className="icon-circle" style={{ background: 'rgba(245,196,81,0.25)' }}>
                <Calendar className="w-4 h-4 text-amber-600 dark:text-amber-300" />
              </span>
              <span className="kpi-val tabular-nums font-bold">{countdownDays}</span>
              <span className="kpi-label">
                {language === 'km' ? 'ថ្ងៃដល់ប្រឡង' : 'Days to exam'}
              </span>
            </div>

            <div className="kpi">
              <span className="icon-circle" style={{ background: 'rgba(143,224,196,0.28)' }}>
                <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-300" />
              </span>
              <span className="kpi-val tabular-nums font-bold">
                {completedCount}/{totalLessons}
              </span>
              <span className="kpi-label">
                {language === 'km' ? 'មេរៀនរួច' : 'Lessons done'}
              </span>
            </div>
          </div>
        </Reveal>

        {/* Right Area */}
        <div className="dash-right">
          {/* Top Hero Strip: 3 Cards */}
          <div className="hero-strip">
            {/* Card 1: Exam Countdown */}
            <Reveal className="hero-card glass">
              <span className="eyebrow flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[var(--accent)]" />
                <span>{language === 'km' ? 'រាប់ថយក្រោយបាក់ឌុប' : 'NATIONAL EXAM COUNTDOWN'}</span>
              </span>
              <div className="row items-baseline gap-2">
                <span className="countdown-num grad-text font-black tabular-nums">
                  {countdownDays}
                </span>
                <span className="countdown-unit font-bold">
                  {language === 'km' ? 'ថ្ងៃ' : 'days'}
                </span>
              </div>
              <div className="meta-row">
                <span className="chip text-[11px]">
                  {language === 'km' ? 'កាលបរិច្ឆេទសាកល្បង' : 'Tentative date'}: 8/17/2027
                </span>
                <span className="chip text-[11px] flex items-center gap-1">
                  <Hourglass className="w-3 h-3 text-[var(--accent)]" />
                  <span>
                    {language === 'km' ? 'វេនបន្ទាប់' : 'Next cutoff'}: {nextSubjectCutoff?.cutoffTimeStr || '19:00'}
                  </span>
                </span>
              </div>
              <p className="text-[11px] text-[var(--muted)] leading-relaxed mt-auto">
                {language === 'km'
                  ? 'កាលបរិច្ឆេទបណ្ដោះអាសន្ន។ សូមផ្ទៀងផ្ទាត់ជាមួយសេចក្ដីប្រកាសផ្លូវការរបស់ក្រសួង។'
                  : 'Tentative date. Confirm with the official MoEYS calendar notice.'}
              </p>
            </Reveal>

            {/* Card 2: Streak Orb */}
            <Reveal delay={60} className="hero-card glass">
              <span className="eyebrow flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-[var(--accent)] streak-flame-animated" />
                <span>{language === 'km' ? 'អ័រអរ៉ូរ៉ាវត្តមាន' : 'STREAK SANCTUARY ORB'}</span>
              </span>
              <div className="orb-wrap">
                <div
                  className={`orb ${user.streakDays > 0 ? 'active' : ''}`}
                  style={{ '--orb-level': presenceRatio } as React.CSSProperties}
                  role="img"
                  aria-label={`Presence: ${presencePct}%`}
                >
                  <span className="orb-core" />
                  <span className="orb-sheen" />
                </div>
                <div>
                  <div className="text-3xl font-black font-mono tabular-nums leading-none">
                    {user.streakDays}
                  </div>
                  <div className="text-xs text-[var(--muted)] font-medium mt-1">
                    {language === 'km' ? 'ថ្ងៃជាប់ៗគ្នា' : 'Day Streak'}
                  </div>
                  <div className="text-[11px] text-[var(--accent-text)] font-semibold mt-1">
                    {Math.floor(activeSecondsToday / 60)}/30 min ·{' '}
                    {todayAttendance.status === 'present' ? 'Present' : 'Logging'}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Card 3: Today's Focus Note */}
            <Reveal delay={120} className="focus-note glass">
              <div className="row between">
                <span className="eyebrow flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5 text-[var(--accent)]" />
                  <span>{language === 'km' ? 'គោលដៅថ្ងៃនេះ' : "TODAY'S FOCUS"}</span>
                </span>
                {!isEditingIntention && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftIntention(intentionState.text);
                      setIsEditingIntention(true);
                    }}
                    className="btn-icon w-7 h-7 min-w-[28px]"
                    aria-label="Edit intention"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              {isEditingIntention ? (
                <div className="space-y-2">
                  <textarea
                    value={draftIntention}
                    onChange={(e) => setDraftIntention(e.target.value)}
                    maxLength={140}
                    rows={2}
                    className="w-full text-xs p-2.5 rounded-xl border border-[var(--hairline)] bg-[var(--input-bg)] text-[var(--ink)] focus:outline-none"
                    placeholder={
                      language === 'km'
                        ? 'កំណត់គោលដៅរៀនថ្ងៃនេះ...'
                        : 'Set your study intention today...'
                    }
                  />
                  <div className="row gap-2">
                    <button
                      type="button"
                      onClick={handleSaveCustomIntention}
                      className="btn btn-sm btn-primary py-1 px-3"
                    >
                      <Check className="w-3 h-3" />
                      <span>{language === 'km' ? 'រក្សាទុក' : 'Save'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditingIntention(false)}
                      className="btn btn-sm btn-ghost py-1 px-3"
                    >
                      {language === 'km' ? 'បោះបង់' : 'Cancel'}
                    </button>
                  </div>
                </div>
              ) : (
                <p className="text-xs sm:text-sm font-semibold text-[var(--ink)] leading-snug">
                  {intentionState.text || (
                    <span className="text-[var(--muted)] font-normal italic">
                      {language === 'km'
                        ? 'ចុចរូបខ្មៅដៃ ដើម្បីកំណត់គោលដៅផ្ទាល់ខ្លួន...'
                        : 'Click pencil to set personal focus note...'}
                    </span>
                  )}
                </p>
              )}

              <p className="motto text-xs font-medium text-[var(--muted)] mt-auto pt-1">
                {language === 'km' ? activeMotto.km : activeMotto.en}
              </p>

              <div className="meta-row">
                <span className="chip text-[11px]">
                  {Math.round(user.studyMinutesToday)} / {user.studyGoalMinutes || 60}m
                </span>
                <span className="chip text-[11px] text-[var(--accent-text)] font-semibold">
                  Grade {user.targetGrade || 'A'} Target
                </span>
              </div>
            </Reveal>
          </div>

          {/* Accent Panel: Your Subjects Carousel */}
          <Reveal
            delay={80}
            className="accent-panel"
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setPanelPos({
                x: ((e.clientX - r.left) / r.width) * 100,
                y: ((e.clientY - r.top) / r.height) * 100,
              });
            }}
            style={{
              '--mx': `${panelPos.x}%`,
              '--my': `${panelPos.y}%`,
            } as React.CSSProperties}
          >
            <div className="accent-inner">
              <div className="accent-head">
                <div>
                  <span
                    className="eyebrow"
                    style={{
                      background: 'rgba(255, 255, 255, 0.4)',
                      borderColor: 'transparent',
                    }}
                  >
                    {language === 'km' ? 'មុខវិជ្ជាស្នូលទាំង ៦' : '6 Core Subjects'}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-bold font-khmer-heading text-[var(--panel-ink)] mt-0.5">
                    {language === 'km' ? 'មុខវិជ្ជាសិក្សារបស់អ្នក' : 'Your Subject Sanctum'}
                  </h2>
                </div>

                <div className="row gap-2">
                  <div className="carousel-arrows hidden sm:flex gap-1.5">
                    <button
                      type="button"
                      className="btn-icon"
                      onClick={() => scrollCarousel(-1)}
                      aria-label="Previous"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      className="btn-icon"
                      onClick={() => scrollCarousel(1)}
                      aria-label="Next"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setBaciiTab('study');
                      setCurrentPortal('bacii');
                    }}
                    className="btn btn-sm text-xs font-semibold py-1.5 px-3 rounded-full"
                  >
                    {language === 'km' ? 'មើលទាំងអស់' : 'View all'}
                  </button>
                </div>
              </div>

              {/* Subject Cards Carousel */}
              <div className="carousel" ref={carouselRef}>
                {subjectsData.map((s) => {
                  const Icon = getSubjectIcon(s.icon);
                  const subCompleted =
                    user.completedLessons?.filter((id) => id.startsWith(`${s.id}-`)).length || 0;
                  const pct = Math.round((subCompleted / Math.max(1, s.totalLessons)) * 100);

                  return (
                    <button
                      key={s.id}
                      type="button"
                      className="scard cursor-pointer group"
                      onClick={() => openSubjectInPortal(s.id)}
                    >
                      <div className="scard-tags">
                        <span className="chip text-[10px] uppercase font-mono font-bold">
                          {s.code}
                        </span>
                        <span className="chip text-[10px]">
                          {s.totalLessons} {language === 'km' ? 'មេរៀន' : 'lessons'}
                        </span>
                      </div>

                      <span
                        className="icon-square group-hover:scale-110 transition-transform"
                        style={{
                          background: TINT_COLORS[s.id] || 'rgba(242,112,74,0.2)',
                          color: '#241410',
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </span>

                      <h3 className="text-base font-bold font-khmer-heading leading-snug">
                        {language === 'km' ? s.nameKm : s.nameEn}
                      </h3>

                      <div className="scard-pct">
                        {pct}%{' '}
                        <small className="text-[11px] font-medium text-[var(--muted)]">
                          {language === 'km' ? 'បានរៀន' : 'studied'}
                        </small>
                      </div>

                      <div className="progress">
                        <span style={{ width: `${pct}%` }} />
                      </div>

                      <div className="tutor-row">
                        <span className="tutor-avatar">Mo</span>
                        <span className="truncate">MoEYS G12 Curriculum</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Bottom Grid: Study Process Chart & AI Helper Card */}
          <div className="dash-bottom">
            {/* Study Process Bar Chart */}
            <Reveal className="card p-5 flex flex-col justify-between">
              <div className="row between wrap gap-2">
                <div>
                  <span className="eyebrow flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>{language === 'km' ? 'ដំណើរការសិក្សា' : 'STUDY PROCESS'}</span>
                  </span>
                  <h3 className="text-lg font-bold font-khmer-heading mt-0.5">
                    {language === 'km' ? 'សន្ទុះនៃការរៀនសូត្រ' : 'Preparation Velocity'}
                  </h3>
                </div>

                <div className="inline-flex items-center p-0.5 rounded-full bg-[var(--input-bg)] border border-[var(--hairline)]">
                  <button
                    type="button"
                    onClick={() => setProcessView('week')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-all ${
                      processView === 'week'
                        ? 'bg-[var(--accent)] text-white shadow-xs'
                        : 'text-[var(--muted)]'
                    }`}
                  >
                    {language === 'km' ? 'សប្តាហ៍' : 'Week'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setProcessView('month')}
                    className={`px-2.5 py-1 text-xs font-semibold rounded-full transition-all ${
                      processView === 'month'
                        ? 'bg-[var(--accent)] text-white shadow-xs'
                        : 'text-[var(--muted)]'
                    }`}
                  >
                    {language === 'km' ? 'ខែ' : 'Month'}
                  </button>
                </div>
              </div>

              {/* Animated Bars */}
              <div className="chart-bars">
                {chartData.map((col, idx) => {
                  const isBest = idx === bestChartIdx;
                  return (
                    <div
                      key={col.label}
                      className={`chart-col ${isBest ? 'active' : ''}`}
                    >
                      <span className="chart-chip font-mono text-[11px]">
                        {col.display}
                      </span>
                      <div className="bar-track">
                        <div
                          className="bar-fill"
                          style={{
                            transform: `scaleY(${Math.max(0.08, col.value)})`,
                          }}
                        />
                      </div>
                      <span className="chart-label">{col.label}</span>
                    </div>
                  );
                })}
              </div>
            </Reveal>

            {/* AI Exercise Helper Card */}
            <Reveal delay={60} className="ai-card card">
              <div className="ai-art" aria-hidden="true">
                <i />
                <i />
                <i />
                <span className="ai-gloss" />
              </div>

              <div className="ai-content">
                <div>
                  <span className="eyebrow flex items-center gap-1.5" style={{ background: 'rgba(255,255,255,0.7)' }}>
                    <Sparkles className="w-3.5 h-3.5 text-[var(--accent)]" />
                    <span>{language === 'km' ? 'ជំនួយការលំហាត់ AI' : 'EXERCISE REASONING'}</span>
                  </span>
                  <h3 className="text-xl font-bold font-khmer-heading mt-1">
                    {language === 'km'
                      ? 'ដោះស្រាយលំហាត់ & ក្រាបគណិតវិទ្យា'
                      : 'Ask Any Formula or Exercise'}
                  </h3>
                  <p className="text-xs text-[var(--muted)] leading-relaxed mt-1 max-w-sm">
                    {language === 'km'
                      ? 'បញ្ចូលលំហាត់គណិត រូប ឬគីមីវិទ្យា ដើម្បីទទួលបានការបកស្រាយជា KaTeX និងក្រាបអនុគមន៍ភ្លាមៗ។'
                      : 'Step-by-step KaTeX reasoning with automated Cartesian graphing.'}
                  </p>
                </div>

                <form onSubmit={handleAskSubmit} className="ai-input-row">
                  <input
                    type="text"
                    value={askQuery}
                    onChange={(e) => setAskQuery(e.target.value)}
                    placeholder={
                      language === 'km'
                        ? 'ឧទាហរណ៍៖ f(x) = x^2 - 4x + 3, pH = -log[H3O+]...'
                        : 'e.g., f(x) = x^2 - 4x + 3, or Gibbs Free Energy...'
                    }
                  />
                  <button
                    type="submit"
                    className="send-btn"
                    title={language === 'km' ? 'ដោះស្រាយ' : 'Solve'}
                    aria-label="Submit problem"
                  >
                    <Send className="w-4 h-4 ml-0.5" />
                  </button>
                </form>
              </div>
            </Reveal>
          </div>

          {/* Bottom 3 Feature Banners */}
          <div className="banner-row">
            <button
              type="button"
              onClick={() => {
                playSanctuaryChime('launch');
                setBaciiTab('exam');
                setCurrentPortal('bacii');
              }}
              className="banner accent cursor-pointer group"
            >
              <span className="icon-circle group-hover:scale-110 transition-transform">
                <ClipboardCheck className="w-5 h-5 text-[var(--panel-ink)]" />
              </span>
              <div className="min-w-0 text-left">
                <h3 className="font-bold font-khmer-heading leading-tight">
                  {language === 'km' ? 'បន្ទប់ប្រឡងសាកល្បង A4' : 'Mock Exam Chamber'}
                </h3>
                <p className="opacity-80 text-xs">
                  {language === 'km'
                    ? 'ក្រដាសប្រឡង MoEYS និងការដាក់ពិន្ទុ'
                    : 'A4 Printable Papers & AI Khmer Essay Grading'}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                playSanctuaryChime('tab');
                setBaciiTab('video');
                setCurrentPortal('bacii');
              }}
              className="banner glass cursor-pointer group"
            >
              <span className="icon-circle group-hover:scale-110 transition-transform">
                <Video className="w-5 h-5 text-[var(--accent)]" />
              </span>
              <div className="min-w-0 text-left">
                <h3 className="font-bold font-khmer-heading leading-tight">
                  {language === 'km' ? 'ថ្នាក់រៀនវីដេអូកម្ពុជា' : 'Video Classroom'}
                </h3>
                <p className="text-[var(--muted)] text-xs">
                  {language === 'km'
                    ? 'មេរៀនតាមជំពូក និងឆានែលល្បីៗ'
                    : 'Curated Khmer YouTube Lessons & Playlists'}
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                playSanctuaryChime('tab');
                setBaciiTab('progress');
                setCurrentPortal('bacii');
              }}
              className="banner glass cursor-pointer group"
            >
              <span className="icon-circle group-hover:scale-110 transition-transform">
                <TrendingUp className="w-5 h-5 text-[var(--accent)]" />
              </span>
              <div className="min-w-0 text-left">
                <h3 className="font-bold font-khmer-heading leading-tight">
                  {language === 'km' ? 'របាយការណ៍ & និទ្ទេសព្យាករណ៍' : 'Progress & Predictions'}
                </h3>
                <p className="text-[var(--muted)] text-xs">
                  {language === 'km'
                    ? 'ប្រៀបធៀបពិន្ទុសាលា និងព្យាករណ៍និទ្ទេស'
                    : 'School Score Ledger & Predicted BACII Grade'}
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardView;
