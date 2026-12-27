import React, { useState, useMemo, useEffect } from 'react';
import { useApp, BaciiSubTab } from '../../context/AppContext';
import { subjectsData } from '../../data/curriculum';
import { ALL_EXTRACTED_LESSONS } from '../../data/extracted';
import { SubjectId, UserProfile } from '../../types';
import { MathText } from '../MathText';
import { Reveal } from '../Reveal';
import { playSanctuaryChime } from '../../utils/sanctuaryEffects';
import {
  TrendingUp,
  Award,
  Save,
  CheckCircle2,
  BarChart3,
  Flame,
  BookOpen,
  Clock,
  Timer,
  Target,
  Sparkles,
  FileCheck2,
  ArrowRight,
  Calculator,
  Zap,
  FlaskConical,
  Dna,
  Languages,
} from 'lucide-react';

interface ProgressTabProps {
  onNavigateTab?: (tab: BaciiSubTab, subjectId?: SubjectId) => void;
}

const TARGET_BENCHMARK: Record<UserProfile['targetGrade'], number> = {
  A: 90,
  B: 80,
  C: 70,
};

const SUBJECT_ICON_MAP: Record<SubjectId, React.ComponentType<{ className?: string }>> = {
  math: Calculator,
  physics: Zap,
  chemistry: FlaskConical,
  biology: Dna,
  khmer: BookOpen,
  english: Languages,
};

const MasterySphere: React.FC<{
  pct: number;
  done: number;
  total: number;
  sub: string;
}> = ({ pct, done, total, sub }) => {
  const segments = 34;
  const lit = Math.round((pct / 100) * segments);
  const C = 100;
  const arcs: React.ReactNode[] = [];
  for (let i = 0; i < segments; i++) {
    const a0 = (i / segments) * Math.PI * 2 - Math.PI / 2;
    const a1 = ((i + 0.82) / segments) * Math.PI * 2 - Math.PI / 2;
    const r0 = 62 - (i % 2) * 6;
    const x0 = C + Math.cos(a0) * r0;
    const y0 = C + Math.sin(a0) * r0;
    const x1 = C + Math.cos(a1) * r0;
    const y1 = C + Math.sin(a1) * r0;
    arcs.push(
      <path
        key={i}
        d={`M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r0} ${r0} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}`}
        stroke={i < lit ? 'url(#mg)' : 'var(--hairline)'}
        strokeWidth={i < lit ? 6 : 4}
        strokeLinecap="round"
        fill="none"
      />
    );
  }
  return (
    <div
      style={{ position: 'relative', width: 'min(260px, 70vw)', aspectRatio: '1', margin: '0 auto' }}
      role="img"
      aria-label={`${pct}% — ${done}/${total} ${sub}`}
    >
      <svg
        viewBox="0 0 200 200"
        style={{
          width: '100%',
          height: '100%',
          filter: 'drop-shadow(0 20px 24px rgba(242,112,74,0.28))',
        }}
      >
        <defs>
          <radialGradient id="sphere" cx="34%" cy="28%" r="80%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.85)" />
            <stop offset="45%" stopColor="rgba(243,160,190,0.28)" />
            <stop offset="100%" stopColor="rgba(242,112,74,0.22)" />
          </radialGradient>
          <linearGradient id="mg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F2704A" />
            <stop offset="60%" stopColor="#F3A0BE" />
            <stop offset="100%" stopColor="#F5C451" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="92" fill="url(#sphere)" stroke="var(--border)" />
        {arcs}
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
        }}
      >
        <div className="display-num" style={{ fontSize: '3rem' }}>
          <MathText text={`$${pct}\\%$`} />
        </div>
        <div className="tiny muted">
          <MathText text={`$${done}/${total}$`} /> {sub}
        </div>
      </div>
    </div>
  );
};

export const ProgressTab: React.FC<ProgressTabProps> = ({ onNavigateTab }) => {
  const {
    language,
    user,
    updateProfile,
    completedLessons,
    personalFormulas,
    customLessons,
    examResults,
    schoolResults,
    updateSchoolResult,
    activeSecondsToday,
    requiredAttendanceSeconds,
    todayAttendance,
    attendanceRecords,
    nextSubjectCutoff,
    studyMinutesToday,
  } = useApp();

  const [draftScores, setDraftScores] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    schoolResults.forEach((m) => {
      init[m.monthKey] = m.schoolScorePercent !== null ? String(m.schoolScorePercent) : '';
    });
    return init;
  });

  useEffect(() => {
    const next: Record<string, string> = {};
    schoolResults.forEach((m) => {
      next[m.monthKey] = m.schoolScorePercent !== null ? String(m.schoolScorePercent) : '';
    });
    setDraftScores(next);
  }, [schoolResults]);

  const [savedMonthToast, setSavedMonthToast] = useState<string | null>(null);
  const [examFilterSubject, setExamFilterSubject] = useState<'all' | SubjectId>('all');
  const [grown, setGrown] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setGrown(true), 120);
    return () => clearTimeout(id);
  }, []);

  const completedSet = useMemo(() => new Set(completedLessons), [completedLessons]);

  const curriculumMetrics = useMemo(() => {
    const allLessonIds = new Set<string>([
      ...ALL_EXTRACTED_LESSONS.map((l) => l.id),
      ...customLessons.map((l) => l.id),
    ]);
    const totalCount = allLessonIds.size;
    let doneCount = 0;
    allLessonIds.forEach((id) => {
      if (completedSet.has(id)) doneCount += 1;
    });
    const pct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
    return { totalCount, doneCount, pct };
  }, [completedSet, customLessons]);

  const perSubjectMastery = useMemo(() => {
    return subjectsData.map((subj) => {
      const baseLessons = ALL_EXTRACTED_LESSONS.filter((l) => l.subjectId === subj.id);
      const extraLessons = customLessons.filter((l) => l.subjectId === subj.id);
      const ids = Array.from(new Set([...baseLessons.map((l) => l.id), ...extraLessons.map((l) => l.id)]));
      const done = ids.filter((id) => completedSet.has(id)).length;
      const total = ids.length;
      const completionPct = total > 0 ? Math.round((done / total) * 100) : 0;
      const formulaCount = personalFormulas.filter((f) => f.subjectId === subj.id).length;
      const subjExams = examResults.filter((e) => e.subjectId === subj.id);
      const avgScore =
        subjExams.length > 0
          ? Math.round((subjExams.reduce((acc, r) => acc + r.scorePercent, 0) / subjExams.length) * 10) / 10
          : null;
      const nextLesson = baseLessons.find((l) => !completedSet.has(l.id)) || baseLessons[0];

      return {
        subject: subj,
        done,
        total,
        completionPct,
        formulaCount,
        examCount: subjExams.length,
        avgScore,
        nextLessonTitle: language === 'km' ? nextLesson?.titleKm : nextLesson?.titleEn,
      };
    });
  }, [completedSet, customLessons, personalFormulas, examResults, language]);

  const latestSchoolEntry = useMemo(() => {
    return [...schoolResults]
      .reverse()
      .find((m) => m.schoolScorePercent !== null && m.schoolScorePercent !== undefined);
  }, [schoolResults]);

  const previousSchoolEntry = useMemo(() => {
    if (!latestSchoolEntry) return undefined;
    const idx = schoolResults.findIndex((m) => m.monthKey === latestSchoolEntry.monthKey);
    if (idx <= 0) return undefined;
    return [...schoolResults.slice(0, idx)]
      .reverse()
      .find((m) => m.schoolScorePercent !== null && m.schoolScorePercent !== undefined);
  }, [schoolResults, latestSchoolEntry]);

  const schoolDeltaVsPrev = useMemo(() => {
    if (
      latestSchoolEntry?.schoolScorePercent == null ||
      previousSchoolEntry?.schoolScorePercent == null
    ) {
      return null;
    }
    return Math.round((latestSchoolEntry.schoolScorePercent - previousSchoolEntry.schoolScorePercent) * 100) / 100;
  }, [latestSchoolEntry, previousSchoolEntry]);

  const studyingAvgByMonth = useMemo(() => {
    const map: Record<string, { sum: number; count: number }> = {};
    examResults.forEach((r) => {
      const key = r.monthKey || '2026-12';
      if (!map[key]) map[key] = { sum: 0, count: 0 };
      map[key].sum += r.scorePercent;
      map[key].count += 1;
    });
    const avg: Record<string, number> = {};
    Object.entries(map).forEach(([k, v]) => {
      avg[k] = Math.round((v.sum / v.count) * 100) / 100;
    });
    return avg;
  }, [examResults]);

  const overallExamAvg = useMemo(() => {
    if (examResults.length === 0) return null;
    const total = examResults.reduce((acc, r) => acc + r.scorePercent, 0);
    return Math.round((total / examResults.length) * 100) / 100;
  }, [examResults]);

  const targetBenchmark = TARGET_BENCHMARK[user.targetGrade || 'A'];
  const currentBenchmarkMetric = overallExamAvg ?? latestSchoolEntry?.schoolScorePercent ?? null;
  const targetGap =
    currentBenchmarkMetric !== null
      ? Math.round((currentBenchmarkMetric - targetBenchmark) * 10) / 10
      : null;

  const filteredExamResults = useMemo(() => {
    if (examFilterSubject === 'all') return examResults;
    return examResults.filter((r) => r.subjectId === examFilterSubject);
  }, [examResults, examFilterSubject]);

  const handleSaveMonth = async (monthKey: string) => {
    const raw = (draftScores[monthKey] || '').trim();
    const parsed = raw === '' ? null : Number(raw);
    if (parsed !== null && (Number.isNaN(parsed) || parsed < 0 || parsed > 100)) return;
    await updateSchoolResult(monthKey, parsed);
    playSanctuaryChime('complete');
    setSavedMonthToast(monthKey);
    setTimeout(() => setSavedMonthToast(null), 2400);
  };

  const focusGoal = user.studyGoalMinutes || 60;
  const attendancePct = Math.min(100, Math.round((activeSecondsToday / requiredAttendanceSeconds) * 100));

  return (
    <div className="page-enter">
      <div className="page-head">
        <div>
          <span className="eyebrow">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>{language === 'km' ? 'វឌ្ឍនភាពសិក្សា' : 'Learning Progress'}</span>
          </span>
          <h1 className="font-khmer-heading mt-1.5">
            {language === 'km'
              ? 'ផែនទីត្រៀមខ្លួនប្រឡងបាក់ឌុប និងលទ្ធផលប្រចាំខែ'
              : 'Readiness Hub & Monthly Trajectory'}
          </h1>
          <p>
            {language === 'km'
              ? 'តាមដានភាគរយមេរៀន និទ្ទេសគោលដៅ ពិន្ទុសាលាប្រចាំខែ និងវត្តមានសិក្សាប្រចាំថ្ងៃ។'
              : 'Everything you need to track curriculum completion, school scores, daily attendance, and mock exam performance.'}
          </p>
        </div>

        <span className="chip">
          {user.isLoggedIn ? `✓ ${user.email}` : language === 'km' ? 'Guest Mode (Local)' : 'Local Preview'}
        </span>
      </div>

      {/* Band 1: Mastery Command Hero */}
      <Reveal className="card mastery-hero">
        <MasterySphere
          pct={curriculumMetrics.pct}
          done={curriculumMetrics.doneCount}
          total={curriculumMetrics.totalCount}
          sub={language === 'km' ? 'មេរៀន' : 'lessons'}
        />

        <div className="col gap-3">
          <div className="row wrap between">
            <div>
              <span className="eyebrow">
                <Target className="w-3.5 h-3.5" />
                <span>{language === 'km' ? 'គោលដៅនិទ្ទេស' : 'Target Grade'}</span>
              </span>
              <h2 className="font-khmer-heading mt-2" style={{ fontSize: '1.35rem' }}>
                {language === 'km'
                  ? `ស្ថានភាពធៀបនឹងនិទ្ទេស ${user.targetGrade}`
                  : `Grade ${user.targetGrade} Readiness`}
              </h2>
            </div>

            <div className="row">
              {(['A', 'B', 'C'] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    updateProfile({ targetGrade: g });
                    playSanctuaryChime('tick');
                  }}
                  aria-pressed={user.targetGrade === g}
                  className={`chip ${user.targetGrade === g ? 'active' : ''}`}
                >
                  {g} · <MathText text={`$${TARGET_BENCHMARK[g]}\\%$`} />
                </button>
              ))}
            </div>
          </div>

          <div className="meta-row">
            <span className="chip">
              <BookOpen className="w-3.5 h-3.5" />
              <span>
                {language === 'km' ? 'មេរៀនរួច៖' : 'Done:'}{' '}
                <MathText text={`$${curriculumMetrics.doneCount}/${curriculumMetrics.totalCount}$`} />
              </span>
            </span>
            <span className="chip">
              <Target className="w-3.5 h-3.5" />
              <span>
                {targetGap !== null ? (
                  targetGap >= 0 ? (
                    <MathText text={`+$${targetGap}\\%$`} />
                  ) : (
                    <MathText text={`-$${Math.abs(targetGap)}\\%$`} />
                  )
                ) : (
                  language === 'km' ? 'មិនទាន់មានតេស្ត' : 'No score yet'
                )}
              </span>
            </span>
            <span className="chip">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {language === 'km' ? 'រូបមន្តផ្ទាល់ខ្លួន៖' : 'Personal:'}{' '}
                <MathText text={`$${personalFormulas.length}$`} />
              </span>
            </span>
          </div>

          <div className="progress">
            <span
              style={{
                transform: `scaleX(${Math.min(1, curriculumMetrics.pct / Math.max(1, targetBenchmark))})`,
              }}
            />
          </div>

          <div className="kpi-row four">
            <div className="kpi">
              <span className="icon-circle">
                <Award className="w-4 h-4" />
              </span>
              <span className="kpi-val">
                {latestSchoolEntry?.schoolScorePercent != null ? (
                  <MathText text={`$${latestSchoolEntry.schoolScorePercent}\\%$`} />
                ) : (
                  '—'
                )}
              </span>
              <span className="kpi-label">
                {language === 'km' ? 'ពិន្ទុសាលាចុងក្រោយ' : 'Latest School'}
                {schoolDeltaVsPrev !== null
                  ? ` (${schoolDeltaVsPrev >= 0 ? '+' : ''}${schoolDeltaVsPrev}%)`
                  : ''}
              </span>
            </div>

            <div className="kpi">
              <span className="icon-circle" style={{ background: 'rgba(243,160,190,0.3)' }}>
                <BarChart3 className="w-4 h-4" />
              </span>
              <span className="kpi-val">
                {overallExamAvg !== null ? <MathText text={`$${overallExamAvg}\\%$`} /> : '—'}
              </span>
              <span className="kpi-label">
                {language === 'km' ? 'មធ្យមតេស្ត' : 'Mock Avg'} (
                <MathText text={`$${examResults.length}$`} />)
              </span>
            </div>

            <div className="kpi">
              <span className="icon-circle" style={{ background: 'rgba(245,196,81,0.3)' }}>
                <Flame className="w-4 h-4" />
              </span>
              <span className="kpi-val">
                <MathText text={`$${user.streakDays}$`} />d
              </span>
              <span className="kpi-label">
                {todayAttendance.status === 'present'
                  ? language === 'km'
                    ? 'ថ្ងៃនេះ៖ វត្តមាន ✓'
                    : 'Today: Present ✓'
                  : `${Math.floor(activeSecondsToday / 60)} / 30 min`}
              </span>
            </div>

            <div className="kpi">
              <span className="icon-circle" style={{ background: 'rgba(143,224,196,0.3)' }}>
                <Timer className="w-4 h-4" />
              </span>
              <span className="kpi-val">
                <MathText text={`$${studyMinutesToday}$`} />
                <span className="small muted">
                  /<MathText text={`$${focusGoal}$m`} />
                </span>
              </span>
              <span className="kpi-label">
                {language === 'km' ? 'ការផ្តោតថ្ងៃនេះ' : "Today's Focus"}
              </span>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Band 2: Subject Mastery Grid */}
      <section className="section">
        <div className="section-head">
          <h2 className="font-khmer-heading">
            {language === 'km' ? 'វឌ្ឍនភាពតាមមុខវិជ្ជាទាំង ៦' : 'Subject Mastery Breakdown'}
          </h2>
        </div>

        <div className="mastery-grid">
          {perSubjectMastery.map(
            ({ subject, done, total, completionPct, formulaCount, examCount, avgScore, nextLessonTitle }, idx) => {
              const Icon = SUBJECT_ICON_MAP[subject.id] || BookOpen;
              return (
                <Reveal key={subject.id} delay={idx * 45} className="mastery-card glass">
                  <div className="row between">
                    <div className="row min-w-0">
                      <span
                        className="icon-circle shrink-0"
                        style={{ backgroundColor: `${subject.color}22`, color: subject.color }}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <strong className="small font-khmer-heading truncate">
                        {language === 'km' ? subject.nameKm : subject.nameEn}
                      </strong>
                    </div>
                    <span className="chip mono shrink-0">
                      <MathText text={`$${done}/${total}$`} />
                    </span>
                  </div>

                  <div className={`progress ${idx % 2 ? 'pink' : ''}`}>
                    <span style={{ transform: `scaleX(${completionPct / 100})` }} />
                  </div>

                  <div className="row between small muted">
                    <span>
                      {language === 'km' ? 'រូបមន្ត៖' : 'Personal:'}{' '}
                      <MathText text={`$${formulaCount}$`} />
                    </span>
                    <span>
                      {avgScore !== null ? (
                        <>
                          {language === 'km' ? 'តេស្ត៖' : 'Mock:'}{' '}
                          <MathText text={`$${avgScore}\\%$`} /> (<MathText text={`$${examCount}$`} />)
                        </>
                      ) : language === 'km' ? (
                        'មិនទាន់មានតេស្ត'
                      ) : (
                        'No exam yet'
                      )}
                    </span>
                  </div>

                  {nextLessonTitle && (
                    <div className="tiny muted truncate">
                      {done < total
                        ? language === 'km'
                          ? `បន្ទាប់៖ `
                          : `Next: `
                        : language === 'km'
                        ? 'ចប់គ្រប់មេរៀន ✓ '
                        : 'All done ✓ '}
                      <MathText text={nextLessonTitle} />
                    </div>
                  )}

                  {onNavigateTab && (
                    <div className="row" style={{ marginTop: 'auto', paddingTop: 4 }}>
                      <button
                        type="button"
                        onClick={() => onNavigateTab('study', subject.id)}
                        className="btn btn-sm"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{language === 'km' ? 'មេរៀន' : 'Lessons'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => onNavigateTab('exam', subject.id)}
                        className="btn btn-sm btn-ghost"
                      >
                        <FileCheck2 className="w-3.5 h-3.5" />
                        <span>{language === 'km' ? 'ប្រឡង' : 'Exam'}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </Reveal>
              );
            }
          )}
        </div>
      </section>

      {/* Band 3: Monthly Score Trajectory + Inline Ledger */}
      <section className="section">
        <div className="section-head flex-wrap">
          <h2 className="font-khmer-heading flex items-center gap-2">
            <TrendingUp className="w-4 h-4" style={{ color: 'var(--accent-text)' }} />
            <span>
              {language === 'km'
                ? 'ក្រាបប្រៀបធៀបពិន្ទុសាលា និងពិន្ទុតេស្តប្រចាំខែ'
                : 'Monthly School vs Mock Trajectory'}
            </span>
          </h2>
          <span className="legend">
            <span>
              <i style={{ background: 'var(--accent)' }} />
              {language === 'km' ? 'ពិន្ទុសាលា' : 'School %'}
            </span>
            <span>
              <i style={{ background: 'var(--ink-soft)' }} />
              {language === 'km' ? 'មធ្យមតេស្ត' : 'Mock %'}
            </span>
            <span>
              <i style={{ background: 'transparent', border: '1px dashed var(--accent)' }} />
              {language === 'km' ? 'គោលដៅ' : 'Target'} <MathText text={`$${targetBenchmark}\\%$`} />
            </span>
          </span>
        </div>

        <div className="prog-grid">
          <div className="card">
            <div
              className="grouped-chart"
              role="img"
              aria-label={schoolResults
                .map((m) => `${m.monthKey}: school ${m.schoolScorePercent ?? 0}%`)
                .join(', ')}
            >
              <div className="target-line" style={{ bottom: `${targetBenchmark}%` }}>
                <span>{targetBenchmark}%</span>
              </div>
              {schoolResults.map((row) => {
                const isBaseline = row.monthKey === '2026-09' || row.monthKey === '2026-10';
                const schoolVal = row.schoolScorePercent ?? 0;
                const studyVal = isBaseline ? null : studyingAvgByMonth[row.monthKey] ?? null;
                return (
                  <div key={row.monthKey} className="grouped-col">
                    <div className="pair">
                      <span
                        className="bar-fill school"
                        style={{
                          height: '100%',
                          transform: `scaleY(${grown ? Math.min(1, schoolVal / 100) : 0})`,
                        }}
                        title={`School ${schoolVal}%`}
                      />
                      {studyVal !== null && (
                        <span
                          className="bar-fill mock"
                          style={{
                            height: '100%',
                            transform: `scaleY(${grown ? Math.min(1, studyVal / 100) : 0})`,
                          }}
                          title={`Mock ${studyVal}%`}
                        />
                      )}
                    </div>
                    <span className="chart-label">
                      {row.monthKey.slice(2)}
                      {isBaseline ? '*' : ''}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="tiny muted mt-2">
              {language === 'km'
                ? '* ខែកញ្ញា–តុលា ជាខែមូលដ្ឋាន (មិនប្រៀបធៀប)។ សសរតេស្តបង្ហាញនៅខែដែលមានវិញ្ញាសាប្រឡងរួច។'
                : '* Sep–Oct are baseline months. Mock bars appear for months with completed mock exams.'}
            </p>
          </div>

          <div className="card">
            <div className="card-head">
              <h3 className="card-title font-khmer-heading">
                {language === 'km' ? 'បញ្ចូលពិន្ទុសាលាប្រចាំខែ' : 'Monthly School Ledger'}
              </h3>
            </div>
            {schoolResults.map((row) => {
              const isNoCompare = row.monthKey === '2026-09' || row.monthKey === '2026-10';
              const studyVal = studyingAvgByMonth[row.monthKey] ?? null;
              return (
                <div key={row.monthKey} className="ledger-row">
                  <div>
                    <div className="mono font-semibold">{row.monthLabel}</div>
                    <div className="tiny muted truncate">
                      <MathText text={row.notes} />
                    </div>
                  </div>
                  <input
                    id={`school-score-${row.monthKey}`}
                    type="number"
                    step="0.01"
                    min="0"
                    max="100"
                    placeholder="0–100"
                    value={draftScores[row.monthKey] ?? ''}
                    onChange={(e) =>
                      setDraftScores((prev) => ({ ...prev, [row.monthKey]: e.target.value }))
                    }
                    aria-label={`${row.monthKey} school percentage`}
                  />
                  <button
                    type="button"
                    onClick={() => handleSaveMonth(row.monthKey)}
                    className="btn btn-sm btn-accent"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{language === 'km' ? 'រក្សា' : 'Save'}</span>
                  </button>
                  <span className="tiny muted ledger-baseline">
                    {savedMonthToast === row.monthKey ? (
                      <span className="inline-flex items-center gap-1" style={{ color: '#07CA6B' }}>
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {language === 'km' ? 'រក្សាទុករួច' : 'Saved'}
                      </span>
                    ) : isNoCompare ? (
                      language === 'km' ? (
                        'មូលដ្ឋាន'
                      ) : (
                        'Baseline'
                      )
                    ) : studyVal !== null ? (
                      <MathText text={`Mock $${studyVal}\\%$`} />
                    ) : (
                      '—'
                    )}
                  </span>
                </div>
              );
            })}
            <p className="tiny muted mt-2">
              {language === 'km'
                ? 'ពិន្ទុទទួលយកពី 0 ដល់ 100 ជាមួយទសភាគពីរខ្ទង់។'
                : 'Scores accept 0 to 100 with up to two decimals.'}
            </p>
          </div>
        </div>
      </section>

      {/* Band 4: Daily Study Presence */}
      <section className="section">
        <div className="section-head">
          <h2 className="font-khmer-heading flex items-center gap-2">
            <Clock className="w-4 h-4" style={{ color: 'var(--accent-text)' }} />
            <span>
              {language === 'km'
                ? 'វត្តមានសិក្សាប្រចាំថ្ងៃ (> 30 នាទី = វត្តមាន)'
                : 'Daily Study Presence (> 30m = Present)'}
            </span>
          </h2>
          <span className="chip coral">
            <MathText
              text={`$${Math.floor(activeSecondsToday / 60)}:${String(activeSecondsToday % 60).padStart(2, '0')} / 30:00$`}
            />
          </span>
        </div>

        <div className="card">
          <div className="row between wrap gap-2">
            <div>
              <div className="small semibold">
                {todayAttendance.status === 'present'
                  ? language === 'km'
                    ? 'វត្តមានថ្ងៃនេះ ✓'
                    : 'Present Today ✓'
                  : todayAttendance.status === 'absent'
                  ? language === 'km'
                    ? 'អវត្តមាន'
                    : 'Absent'
                  : language === 'km'
                  ? 'កំពុងរាប់វត្តមាន'
                  : 'Counting Active Time'}
              </div>
              <div className="tiny muted">
                <MathText
                  text={
                    language === 'km'
                      ? `កាលកំណត់មុខវិជ្ជាបន្ទាប់៖ ${nextSubjectCutoff.labelKm} (${nextSubjectCutoff.cutoffTimeStr})`
                      : `Next Subject Cutoff: ${nextSubjectCutoff.labelEn} (${nextSubjectCutoff.cutoffTimeStr})`
                  }
                />
              </div>
            </div>
            <span className="chip mono">
              <MathText text={`$${attendancePct}\\%$`} />
            </span>
          </div>

          <div className="mt-2 progress">
            <span style={{ transform: `scaleX(${attendancePct / 100})` }} />
          </div>

          {attendanceRecords.length > 0 && (
            <div className="presence-strip">
              {attendanceRecords.slice(0, 7).map((rec) => {
                const cls =
                  rec.status === 'present'
                    ? 'present'
                    : rec.status === 'absent'
                    ? 'absent'
                    : 'pending';
                const statusLabel =
                  rec.status === 'present'
                    ? language === 'km'
                      ? 'វត្តមាន'
                      : 'Present'
                    : rec.status === 'absent'
                    ? language === 'km'
                      ? 'អវត្តមាន'
                      : 'Absent'
                    : language === 'km'
                    ? 'រង់ចាំ'
                    : 'Pending';
                return (
                  <div key={rec.dateKey} className={`presence-cell ${cls}`}>
                    <span className="mono">{rec.dateKey.slice(5)}</span>
                    <span className="mono">
                      <MathText text={`$${Math.floor(rec.activeSeconds / 60)}$m`} />
                    </span>
                    <span className="tiny">{statusLabel}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Band 5: Permanent Exam Results Archive */}
      <section className="section">
        <div className="section-head flex-wrap">
          <h2 className="font-khmer-heading">
            {language === 'km' ? 'ប្រវត្តិលទ្ធផលប្រឡង BACII' : 'Permanent Examination Archive'}{' '}
            <span className="muted small">
              (<MathText text={`$${filteredExamResults.length}/${examResults.length}$`} />)
            </span>
          </h2>

          <div className="row wrap" style={{ gap: 6 }}>
            <button
              type="button"
              onClick={() => setExamFilterSubject('all')}
              className={`chip ${examFilterSubject === 'all' ? 'active' : ''}`}
            >
              {language === 'km' ? 'ទាំងអស់' : 'All'}
            </button>
            {subjectsData.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setExamFilterSubject(s.id)}
                className={`chip ${examFilterSubject === s.id ? 'active' : ''}`}
              >
                {language === 'km' ? s.nameKm : s.nameEn}
              </button>
            ))}
          </div>
        </div>

        {filteredExamResults.length === 0 ? (
          <div className="card empty-state">
            <p className="small muted">
              {examResults.length === 0
                ? language === 'km'
                  ? 'មិនទាន់មានកំណត់ត្រាប្រឡងនៅឡើយទេ។ សូមចូលទៅផ្ទាំងប្រឡងដើម្បីសាកល្បងវិញ្ញាសាដំបូង!'
                  : 'No exam attempts recorded yet. Launch a BACII simulation from the Exam tab!'
                : language === 'km'
                ? 'គ្មានកំណត់ត្រាប្រឡងសម្រាប់មុខវិជ្ជានេះទេ។'
                : 'No exam records match this subject filter.'}
            </p>
            {onNavigateTab && examResults.length === 0 && (
              <button
                type="button"
                onClick={() => onNavigateTab('exam')}
                className="btn btn-sm btn-accent"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>{language === 'km' ? 'ចាប់ផ្តើមប្រឡង' : 'Go to Exam Tab'}</span>
              </button>
            )}
          </div>
        ) : (
          <div className="col gap-2">
            {filteredExamResults.map((res, i) => {
              const feedbackText = language === 'km' ? res.feedbackKm : res.feedbackEn;
              return (
                <details key={res.id} className="archive-row">
                  <summary>
                    <span className="mono muted">
                      #<MathText text={`$${String(i + 1).padStart(2, '0')}$`} />
                    </span>
                    <span className="chip">{res.subjectName}</span>
                    <span className="chip coral">Grade {res.baciiGrade}</span>
                    <span>
                      {res.monthKey} ·{' '}
                      <MathText
                        text={`$${res.earnedPoints}/${res.totalPoints}$ ($${res.scorePercent}\\%$) · $${Math.round(res.durationSeconds / 60)}$ min`}
                      />
                    </span>
                  </summary>
                  <div className="detail">
                    {feedbackText ? (
                      <MathText text={feedbackText} />
                    ) : language === 'km' ? (
                      'គ្មានមតិកែលម្អជាលាយលក្ខណ៍អក្សរ។'
                    ) : (
                      'No written feedback recorded.'
                    )}
                  </div>
                </details>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
