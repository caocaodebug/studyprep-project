import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { subjectsData } from '../data/curriculum';
import { SubjectId } from '../types';
import { MathText } from './MathText';
import { Reveal } from './Reveal';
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
  const todaySchedule = effectiveWeeklySchedule.find((d) => d.dayIndex === todayIdx) || effectiveWeeklySchedule[1];
  const latestRecordedSchool = [...schoolResults]
    .reverse()
    .find((r) => r.schoolScorePercent !== null && r.schoolScorePercent !== undefined);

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
    setSelectedSubjectId(subjectId);
    setBaciiTab('study');
    setCurrentPortal('bacii');
  };

  const handleFlashcardDrill = (subjectId: SubjectId) => {
    setSelectedSubjectId(subjectId);
    setCurrentPortal('flashcards');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 space-y-10">
      {/* 1. Aurora Hub Welcome & Countdown Split */}
      <Reveal className="game-panel overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 text-xs font-semibold theme-accent-text theme-accent-soft px-3 py-1 rounded-full">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{user.school || 'Grade 12 Scholar'}</span>
                </div>

                {/* Top-Right Compact Streak Mini-Bar */}
                <button
                  type="button"
                  onClick={() => {
                    setBaciiTab('progress');
                    setCurrentPortal('bacii');
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-2xl theme-muted border border-[var(--border-cozy)] shadow-xs hover:border-[var(--accent-primary)] hover:-translate-y-0.5 transition-all shrink-0"
                  title={language === 'km' ? 'ថ្ងៃសិក្សាជាប់ៗគ្នា' : 'Daily Study Streak'}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="w-4 h-4 streak-flame-animated shrink-0"
                    aria-hidden="true"
                  >
                    <path
                      d="M12.6 2.2c.4 2.4-.7 4.2-2.2 5.7-1.4 1.4-2.4 2.8-2.4 4.8 0 1.2.5 2.3 1.3 3.1-.3-.8-.2-1.8.5-2.6.6-.7 1.4-1.3 1.7-2.4 1.1 1 1.9 2.3 1.9 3.9 0 .5-.1 1-.3 1.4 1.5-.8 2.6-2.4 2.6-4.4 0-3.1-2.1-5.8-3.1-9.5z"
                      fill="#F97316"
                    />
                    <path
                      d="M12 21.5c3.9 0 6.8-2.8 6.8-6.7 0-2.6-1.3-5.1-3.1-7.2.2 1.7-.4 3.2-1.4 4.2.1-1.9-.7-3.7-2.1-5-.3 1.6-1.4 2.7-2.4 3.7-1.3 1.3-2.6 2.7-2.6 5.2 0 3.3 2.2 5.8 4.8 5.8z"
                      fill="#FB923C"
                      opacity="0.9"
                    />
                    <path
                      d="M12 20.5c1.9 0 3.3-1.4 3.3-3.3 0-1.6-1-2.8-2.1-3.7-.3 1-.9 1.6-1.6 2.2-.6.5-1.1 1.1-1.1 2 0 1.6 1 2.8 1.5 2.8z"
                      fill="#FDE047"
                    />
                  </svg>
                  <span className="text-xs font-semibold theme-text-muted">Streak</span>
                  <span className="text-xs font-mono font-bold tabular-nums theme-accent-text">
                    {user.streakDays}
                  </span>
                </button>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-khmer-heading font-bold leading-tight">
                {t.welcomeBack}, <span className="aurora-text">{user.name}</span>!
              </h1>

              <p className="text-sm theme-text-muted leading-relaxed max-w-xl">
                {language === 'km'
                  ? `កាលវិភាគថ្ងៃ${todaySchedule.dayNameKm} ត្រៀមរួចរាល់`
                  : `${todaySchedule.dayNameEn}'s study schedule is ready.`}
              </p>
            </div>

            {/* Countdown Strip */}
            <div className="theme-muted border rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between text-xs theme-text-muted">
                <span className="font-semibold theme-accent-text flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {t.baciiExamCountdown} (2026–2027)
                </span>
                <span className="font-mono text-[11px] theme-surface border px-2 py-0.5 rounded-md">
                  Target Grade {user.targetGrade}
                </span>
              </div>

              <div className="grid grid-cols-4 gap-2 text-center">
                <div className="p-2 sm:p-3 rounded-xl theme-surface border hover:-translate-y-0.5 transition-transform">
                  <span className="block text-xl sm:text-2xl font-mono font-bold tabular-nums">
                    {countdown.days}
                  </span>
                  <span className="text-[10px] sm:text-xs theme-text-muted">{t.daysLeft}</span>
                </div>
                <div className="p-2 sm:p-3 rounded-xl theme-surface border hover:-translate-y-0.5 transition-transform">
                  <span className="block text-xl sm:text-2xl font-mono font-bold tabular-nums">
                    {countdown.hours}
                  </span>
                  <span className="text-[10px] sm:text-xs theme-text-muted">{t.hours}</span>
                </div>
                <div className="p-2 sm:p-3 rounded-xl theme-surface border hover:-translate-y-0.5 transition-transform">
                  <span className="block text-xl sm:text-2xl font-mono font-bold tabular-nums">
                    {countdown.mins}
                  </span>
                  <span className="text-[10px] sm:text-xs theme-text-muted">{t.minutes}</span>
                </div>
                <div className="p-2 sm:p-3 rounded-xl theme-surface border hover:-translate-y-0.5 transition-transform">
                  <span className="block text-xl sm:text-2xl font-mono font-bold theme-accent-text tabular-nums">
                    {countdown.secs}
                  </span>
                  <span className="text-[10px] sm:text-xs theme-text-muted">sec</span>
                </div>
              </div>
            </div>

            {/* Quick Metrics + Live Attendance Streak Bar */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold">
                <div className="flex items-center gap-2 theme-accent-text">
                  <Flame className="w-4 h-4 streak-flame-animated" />
                  <span>
                    {user.streakDays} {t.studyStreak}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {studyMinutesToday} / {user.studyGoalMinutes || 60} {t.minutesStudied}
                  </span>
                </div>
                <div className="flex items-center gap-2 theme-text-muted">
                  <TrendingUp className="w-4 h-4 theme-accent-text" />
                  <span>
                    {latestRecordedSchool
                      ? `School: ${latestRecordedSchool.schoolScorePercent}%`
                      : language === 'km'
                      ? 'ពិន្ទុសាលា៖ —'
                      : 'School: —'}{' '}
                    · {examResults.length} {language === 'km' ? 'វិញ្ញាសា' : 'Exams'}
                  </span>
                </div>
              </div>

              {/* Attendance Presence Bar (> 30 min = Present before next subject) */}
              <div className="theme-muted border rounded-2xl p-3.5 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold flex items-center gap-1.5">
                    <span
                      className={`inline-block w-2 h-2 rounded-full ${
                        todayAttendance.status === 'present' ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                    />
                    {todayAttendance.status === 'present'
                      ? language === 'km'
                        ? 'វត្តមានថ្ងៃនេះ៖ បានកត់ត្រាវត្តមាន (Present ✓)'
                        : 'Today Attendance: Present (> 30 min completed ✓)'
                      : language === 'km'
                      ? `វត្តមានថ្ងៃនេះ៖ ${Math.floor(activeSecondsToday / 60)}:${String(activeSecondsToday % 60).padStart(2, '0')} / 30:00`
                      : `Today Presence: ${Math.floor(activeSecondsToday / 60)}:${String(activeSecondsToday % 60).padStart(2, '0')} / 30:00`}
                  </span>
                  <span className="text-[11px] font-mono theme-text-muted">
                    {language === 'km'
                      ? `មុនម៉ោងបន្ទាប់៖ ${nextSubjectCutoff.cutoffTimeStr}`
                      : `Cutoff: ${nextSubjectCutoff.cutoffTimeStr}`}
                  </span>
                </div>
                <div className="h-2 rounded-full theme-surface overflow-hidden border border-[var(--border-cozy)]">
                  <div
                    className={`progress-shimmer h-full rounded-full transition-all duration-500 ${
                      todayAttendance.status === 'present' ? 'bg-emerald-500' : 'theme-accent-bg'
                    }`}
                    style={{
                      width: `${Math.min(100, Math.round((activeSecondsToday / requiredAttendanceSeconds) * 100))}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Hero Image Column */}
          <div className="lg:col-span-5 h-64 sm:h-80 lg:h-full relative overflow-hidden">
            <img
              src="/src/assets/images/cozy_study_hero_1796825848011.jpg"
              alt="Student Cozy Sanctuary Desk"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[var(--bg-surface)] via-transparent to-transparent opacity-70 lg:opacity-45" />
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-40 mix-blend-soft-light"
              style={{
                background:
                  'linear-gradient(135deg, var(--aurora-1), transparent 45%, var(--aurora-3))',
              }}
            />
          </div>
        </div>
      </Reveal>

      {/* 2. THE TWO MAIN PORTALS */}
      <div className="space-y-4">
        <Reveal>
          <h2 className="text-xl sm:text-2xl font-khmer-heading font-bold">
            {language === 'km' ? 'Portal ចម្បងទាំងពីរ' : 'Student Portals'}
          </h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* PORTAL 1: BACII Preparation (Live) */}
          <Reveal>
            <div className="tilt-card game-tile sheen aurora-border border-2 border-[var(--accent-primary)] p-6 sm:p-8 flex flex-col justify-between space-y-6 h-full">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl theme-accent-bg flex items-center justify-center text-white shadow-sm">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-semibold px-3 py-1 rounded-full theme-accent-soft theme-accent-text">
                    ★ {language === 'km' ? 'Portal សកម្ម (Active)' : 'Active Core Portal'}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-khmer-heading font-bold">
                    {t.baciiPortalTitle}
                  </h3>
                  <p className="text-xs sm:text-sm theme-text-muted mt-1.5 leading-relaxed">
                    {t.baciiPortalSubtitle}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 theme-accent-text shrink-0" />
                    <span>{language === 'km' ? 'កាលវិភាគ & វត្តមាន' : 'Schedule & Attendance'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 theme-accent-text shrink-0" />
                    <span>{language === 'km' ? 'មេរៀន និងរូបមន្ត KaTeX' : 'Structured KaTeX Lessons'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 theme-accent-text shrink-0" />
                    <span>{language === 'km' ? 'វិញ្ញាសា A4 អាច Zoom បាន' : 'Zoomable A4 Exam Sheets'}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 theme-accent-text shrink-0" />
                    <span>{language === 'km' ? 'ប្រៀបធៀបលទ្ធផលសាលា' : 'School vs Study Analytics'}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    setBaciiTab('study');
                    setCurrentPortal('bacii');
                  }}
                  className="magnetic sheen flex-1 py-3 px-4 theme-accent-bg text-white text-sm font-semibold rounded-2xl shadow-xs flex items-center justify-center gap-2"
                >
                  <span>{t.openBaciiPortal}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={() => {
                    setBaciiTab('progress');
                    setCurrentPortal('bacii');
                  }}
                  className="py-3 px-4 theme-muted border text-xs font-semibold rounded-2xl hover:opacity-90 hover:-translate-y-0.5 transition-transform"
                >
                  {language === 'km' ? 'លទ្ធផល Progress' : 'Progress'}
                </button>
              </div>
            </div>
          </Reveal>

          {/* PORTAL 2: Scholarship Preparation (Demo Mockup) */}
          <Reveal delayMs={90}>
            <div className="tilt-card game-tile sheen p-6 sm:p-8 flex flex-col justify-between space-y-6 relative overflow-hidden h-full">
              <div className="absolute top-4 right-4">
                <span className="demo-chip text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wider">
                  ✦ DEMO
                </span>
              </div>

              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl theme-surface border flex items-center justify-center theme-accent-text">
                  <Award className="w-6 h-6" />
                </div>

                <div>
                  <h3 className="text-xl sm:text-2xl font-khmer-heading font-bold">
                    <span className="aurora-text">{t.scholarshipTitle}</span>
                  </h3>
                  <p className="text-xs sm:text-sm theme-text-muted mt-1.5 leading-relaxed">
                    {t.scholarshipSubtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['Japan MEXT', 'China CSC', 'Korea GKS', 'UK Chevening', 'Fulbright'].map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 theme-surface border rounded-lg text-[10px] font-semibold theme-accent-text hover:-translate-y-0.5 hover:shadow-sm transition-all"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setCurrentPortal('scholarship')}
                className="magnetic sheen w-full py-3.5 px-5 theme-accent-bg text-white text-sm font-semibold rounded-2xl flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {language === 'km'
                    ? 'ចូលមើល Portal គំរូ (Demo)'
                    : 'Explore the Demo Portal'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* 3. All 6 Core Subject Cards */}
      <div className="space-y-6">
        <Reveal>
          <h2 className="text-xl sm:text-2xl font-khmer-heading font-bold">{t.subjectsTitle}</h2>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {subjectsData.map((subject, idx) => {
            const Icon = getSubjectIcon(subject.icon);
            const completedCount = user.completedLessons.filter((lid) =>
              lid.startsWith(subject.id.slice(0, 3))
            ).length;
            const progress = Math.min(
              100,
              Math.round(((completedCount || subject.completedLessons) / Math.max(1, subject.totalLessons)) * 100)
            );

            return (
              <Reveal key={subject.id} delayMs={(idx % 3) * 80}>
                <div className="tilt-card game-tile sheen p-6 flex flex-col justify-between space-y-4 h-full">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div
                        className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-xs group-hover:scale-105 transition-transform"
                        style={{ backgroundColor: subject.color }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono font-bold theme-muted border px-2.5 py-1 rounded-xl">
                          {subject.examMinutes}m · {t.coefficient} {subject.coefficient}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-khmer-heading font-bold">
                        <MathText text={language === 'km' ? subject.nameKm : subject.nameEn} />
                      </h3>
                      <p className="text-xs theme-text-muted mt-1 line-clamp-2 leading-relaxed">
                        <MathText text={language === 'km' ? subject.descriptionKm : subject.descriptionEn} />
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {(language === 'km' ? subject.highYieldTopicsKm : subject.highYieldTopicsEn)
                        .slice(0, 3)
                        .map((topic, i) => (
                          <span key={i} className="text-[10px] px-2 py-0.5 rounded-lg theme-muted border hover:theme-accent-soft hover:theme-accent-text transition-colors">
                            <MathText text={topic} />
                          </span>
                        ))}
                    </div>

                    <div className="space-y-1 pt-1">
                      <div className="flex items-center justify-between text-[11px] theme-text-muted">
                        <span>
                          {subject.totalLessons} {t.lessons}
                        </span>
                        <span className="font-mono">{progress}%</span>
                      </div>
                      <div className="h-2 theme-muted rounded-full overflow-hidden">
                        <div
                          className="progress-shimmer h-full rounded-full transition-all duration-500"
                          style={{ width: `${progress}%`, backgroundColor: subject.color }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[var(--border-cozy)] flex items-center justify-between gap-2">
                    <button
                      onClick={() => handleFlashcardDrill(subject.id)}
                      className="flex-1 py-2 px-3 text-xs font-medium theme-muted border rounded-xl flex items-center justify-center gap-1.5 hover:opacity-90 hover:-translate-y-0.5 transition-transform"
                    >
                      <Layers className="w-3.5 h-3.5 theme-accent-text" />
                      <span>{t.decks}</span>
                    </button>
                    <button
                      onClick={() => openSubjectInPortal(subject.id)}
                      className="flex-1 py-2 px-3 text-xs font-semibold text-white theme-accent-bg rounded-xl flex items-center justify-center gap-1.5 hover:-translate-y-0.5 transition-transform"
                    >
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>{language === 'km' ? 'ចូលរៀន' : 'Study'}</span>
                    </button>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* 4. Cozy Focus Lounge Strip */}
      <Reveal className="game-panel p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl theme-accent-soft theme-accent-text flex items-center justify-center shrink-0">
            <Coffee className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-lg sm:text-xl font-khmer-heading font-bold">
              {language === 'km' ? 'បន្ទប់ស្ងប់ស្ងាត់ Cozy Study Studio' : 'Cozy Ambient Study Lounge'}
            </h3>
            <p className="text-xs sm:text-sm theme-text-muted mt-0.5">
              {language === 'km'
                ? 'បើកសំឡេងភ្លៀង ឬកាហ្វេ និងនាឡិកា Pomodoro ២៥នាទី ដើម្បីផ្តោតអារម្មណ៍បានយូរ'
                : 'Turn on ambient soundscapes and study with a focused 25-minute Pomodoro rhythm.'}
            </p>
          </div>
        </div>

        <button
          onClick={() => setCurrentPortal('study-room')}
          className="magnetic sheen px-6 py-3 theme-accent-bg text-white text-xs sm:text-sm font-semibold rounded-2xl shadow-xs flex items-center justify-center gap-2 self-start md:self-auto shrink-0"
        >
          <Coffee className="w-4 h-4" />
          <span>{language === 'km' ? 'ចូលបន្ទប់ស្ងប់ស្ងាត់' : 'Enter Study Room'}</span>
        </button>
      </Reveal>
    </div>
  );
};
