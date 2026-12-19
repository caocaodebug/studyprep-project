import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { MathText } from '../MathText';
import {
  TrendingUp,
  Award,
  Calendar,
  Save,
  CheckCircle2,
  BarChart3,
  Flame,
  BookOpen,
  Clock,
  XCircle,
  Timer,
} from 'lucide-react';

export const ProgressTab: React.FC = () => {
  const {
    language,
    user,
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

  // Average studying score grouped by monthKey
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

  const handleSaveMonth = async (monthKey: string) => {
    const raw = (draftScores[monthKey] || '').trim();
    const parsed = raw === '' ? null : Number(raw);
    if (parsed !== null && (Number.isNaN(parsed) || parsed < 0 || parsed > 100)) return;
    await updateSchoolResult(monthKey, parsed);
    setSavedMonthToast(monthKey);
    setTimeout(() => setSavedMonthToast(null), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Anchor Timeline Banner */}
      <div className="theme-surface border rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-bold theme-accent-text">
            <Calendar className="w-4 h-4" />
            <span>
              {language === 'km'
                ? 'ចាប់ផ្ដើមសិក្សាតាំងពី ០១ កញ្ញា ២០២៦ · ខែបច្ចុប្បន្ន៖ ធ្នូ ២០២៦'
                : 'Studying Since 01 Sep 2026 · Current Month: December 2026'}
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-khmer-heading font-bold">
            {language === 'km'
              ? 'របាយការណ៍វិវត្តន៍សិក្សា និងលទ្ធផលប្រចាំខែ'
              : 'Monthly School Results & Progress'}
          </h2>
        </div>

        <div className="theme-muted border rounded-2xl px-4 py-3 text-xs font-mono shrink-0 self-start md:self-auto">
          {user.isLoggedIn ? (
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">
              ✓ Cloud Synced ({user.email})
            </span>
          ) : (
            <span className="theme-text-muted">Local Preview · Sign in to sync</span>
          )}
        </div>
      </div>

      {/* Top KPI Cards (Daily Focus, School & Exam Analytics) */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <div className="theme-surface border rounded-3xl p-4 sm:p-5 space-y-1">
          <span className="text-xs theme-text-muted flex items-center gap-1.5">
            <Award className="w-4 h-4 theme-accent-text" />
            {latestSchoolEntry
              ? language === 'km'
                ? `លទ្ធផលសាលា (${latestSchoolEntry.monthLabel})`
                : `School Result (${latestSchoolEntry.monthKey})`
              : language === 'km'
              ? 'លទ្ធផលសាលា'
              : 'School Result'}
          </span>
          <div className="text-2xl font-mono font-bold">
            {latestSchoolEntry?.schoolScorePercent != null
              ? `${latestSchoolEntry.schoolScorePercent}%`
              : '—'}
          </div>
          <span className="text-[11px] theme-text-muted font-semibold truncate block">
            {schoolDeltaVsPrev !== null && previousSchoolEntry
              ? `${schoolDeltaVsPrev >= 0 ? '+' : ''}${schoolDeltaVsPrev}% vs ${previousSchoolEntry.monthKey}`
              : language === 'km'
              ? 'មិនទាន់មានពិន្ទុ'
              : 'No score entered'}
          </span>
        </div>

        <div className="theme-surface border rounded-3xl p-4 sm:p-5 space-y-1">
          <span className="text-xs theme-text-muted flex items-center gap-1.5">
            <BarChart3 className="w-4 h-4 theme-accent-text" />
            {language === 'km' ? 'មធ្យមភាគតេស្ត' : 'Platform Exam Avg'}
          </span>
          <div className="text-2xl font-mono font-bold">
            {overallExamAvg !== null ? `${overallExamAvg}%` : '—'}
          </div>
          <span className="text-[11px] theme-text-muted">
            {examResults.length} {language === 'km' ? 'វិញ្ញាសា' : 'exams completed'}
          </span>
        </div>

        <div className="theme-surface border rounded-3xl p-4 sm:p-5 space-y-1">
          <span className="text-xs theme-text-muted flex items-center gap-1.5">
            <BookOpen className="w-4 h-4 theme-accent-text" />
            {language === 'km' ? 'មេរៀនបានរៀន' : 'Lessons Studied'}
          </span>
          <div className="text-2xl font-mono font-bold">{user.completedLessons.length}</div>
          <span className="text-[11px] theme-text-muted">
            {language === 'km' ? 'មេរៀនក្នុងប្រព័ន្ធ' : 'Curriculum studied'}
          </span>
        </div>

        <div className="theme-surface border rounded-3xl p-4 sm:p-5 space-y-1">
          <span className="text-xs theme-text-muted flex items-center gap-1.5">
            <Flame className="w-4 h-4 theme-accent-text" />
            {language === 'km' ? 'វត្តមានជាប់ៗគ្នា' : 'Attendance Streak'}
          </span>
          <div className="text-2xl font-mono font-bold">{user.streakDays}d</div>
          <span className="text-[11px] theme-text-muted truncate block">
            {todayAttendance.status === 'present'
              ? language === 'km'
                ? 'ថ្ងៃនេះ៖ វត្តមាន ✓'
                : 'Today: Present ✓'
              : language === 'km'
              ? `${Math.floor(activeSecondsToday / 60)}/30 នាទី`
              : `${Math.floor(activeSecondsToday / 60)}/30 min`}
          </span>
        </div>

        <div className="theme-surface border rounded-3xl p-4 sm:p-5 space-y-1 bg-gradient-to-br from-[var(--accent-soft)] to-transparent">
          <span className="text-xs theme-text-muted flex items-center gap-1.5">
            <Timer className="w-4 h-4 theme-accent-text" />
            {language === 'km' ? 'ការផ្តោតថ្ងៃនេះ' : "Today's Focus"}
          </span>
          <div className="text-2xl font-mono font-bold theme-accent-text">
            {studyMinutesToday}{' '}
            <span className="text-xs font-normal theme-text-muted">
              / {user.studyGoalMinutes || 60} {language === 'km' ? 'នាទី' : 'min'}
            </span>
          </div>
          <span className="text-[11px] theme-text-muted">
            {studyMinutesToday >= (user.studyGoalMinutes || 60)
              ? language === 'km'
                ? 'សម្រេចគោលដៅថ្ងៃនេះ ✓'
                : 'Daily goal reached ✓'
              : language === 'km'
              ? `នៅសល់ ${Math.max(0, (user.studyGoalMinutes || 60) - studyMinutesToday)} នាទី`
              : `${Math.max(0, (user.studyGoalMinutes || 60) - studyMinutesToday)} min to goal`}
          </span>
        </div>
      </div>

      {/* Attendance-Style Streak Tracker (> 30 min = Presence, missed until next scheduled subject = Absence) */}
      <div className="theme-surface border cozy-card p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-khmer-heading font-bold text-lg flex items-center gap-2">
              <Clock className="w-5 h-5 theme-accent-text" />
              <span>
                {language === 'km'
                  ? 'ប្រព័ន្ធវត្តមាន និងសន្ទុះសិក្សាប្រចាំថ្ងៃ (Attendance Streak)'
                  : 'Attendance-Style Daily Study Streak'}
              </span>
            </h3>
            <p className="text-xs theme-text-muted">
              {language === 'km'
                ? 'សិក្សា ឬនៅក្នុងគេហទំព័រលើសពី ៣០ នាទី = វត្តមាន (Present) · ប្រសិនបើមិនគ្រប់មុនម៉ោងមុខវិជ្ជាបន្ទាប់ = អវត្តមាន (Absent)'
                : 'Studying or staying active > 30 minutes counts as Presence · Incomplete before next scheduled subject counts as Absence'}
            </p>
          </div>

          <span
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold self-start sm:self-auto shrink-0 ${
              todayAttendance.status === 'present'
                ? 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                : todayAttendance.status === 'absent'
                ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                : 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
            }`}
          >
            {todayAttendance.status === 'present'
              ? language === 'km'
                ? '✓ វត្តមានថ្ងៃនេះ (Present)'
                : '✓ Present Today'
              : todayAttendance.status === 'absent'
              ? language === 'km'
                ? '✕ អវត្តមាន (Absent)'
                : '✕ Absent'
              : language === 'km'
              ? '⏳ កំពុងរាប់វត្តមាន'
              : '⏳ Counting Presence'}
          </span>
        </div>

        <div className="theme-muted border rounded-2xl p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono font-bold">
              {Math.floor(activeSecondsToday / 60)}:{String(activeSecondsToday % 60).padStart(2, '0')} / 30:00 (
              {Math.min(100, Math.round((activeSecondsToday / requiredAttendanceSeconds) * 100))}%)
            </span>
            <span className="theme-text-muted">
              <MathText
                text={
                  language === 'km'
                    ? `កាលកំណត់មុខវិជ្ជាបន្ទាប់៖ ${nextSubjectCutoff.labelKm} (${nextSubjectCutoff.cutoffTimeStr})`
                    : `Next Subject Cutoff: ${nextSubjectCutoff.labelEn} (${nextSubjectCutoff.cutoffTimeStr})`
                }
              />
            </span>
          </div>
          <div className="h-3 rounded-full theme-surface border border-[var(--border-cozy)] overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                todayAttendance.status === 'present' ? 'bg-emerald-500' : 'theme-accent-bg'
              }`}
              style={{
                width: `${Math.min(100, Math.round((activeSecondsToday / requiredAttendanceSeconds) * 100))}%`,
              }}
            />
          </div>
        </div>

        {attendanceRecords.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {attendanceRecords.slice(0, 7).map((rec) => (
              <div
                key={rec.dateKey}
                className={`px-3 py-2 rounded-2xl border text-xs flex items-center gap-2 ${
                  rec.status === 'present'
                    ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-300 dark:border-emerald-800'
                    : rec.status === 'absent'
                    ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-300 dark:border-rose-800'
                    : 'theme-muted'
                }`}
              >
                {rec.status === 'present' ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                ) : rec.status === 'absent' ? (
                  <XCircle className="w-3.5 h-3.5 text-rose-500 shrink-0" />
                ) : (
                  <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                )}
                <span className="font-mono font-semibold">{rec.dateKey.slice(5)}</span>
                <span className="text-[11px] opacity-80">{Math.floor(rec.activeSeconds / 60)}m</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Monthly School Result Table + Studying Comparison */}
      <div className="theme-surface border rounded-3xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-khmer-heading font-bold text-lg flex items-center gap-2">
            <TrendingUp className="w-5 h-5 theme-accent-text" />
            <span>
              {language === 'km'
                ? 'លទ្ធផលប្រចាំខែនៅសាលា ធៀបនឹងពិន្ទុរៀនសូត្រ (Monthly School Result)'
                : 'Monthly School Result vs Studying Score Comparison'}
            </span>
          </h3>
        </div>

        <div className="space-y-3">
          {schoolResults.map((row) => {
            const isNoCompare = row.monthKey === '2026-09' || row.monthKey === '2026-10';
            const schoolVal = row.schoolScorePercent;
            const studyVal = studyingAvgByMonth[row.monthKey] ?? null;
            const delta =
              !isNoCompare && schoolVal !== null && studyVal !== null
                ? Math.round((studyVal - schoolVal) * 100) / 100
                : null;

            return (
              <div
                key={row.monthKey}
                className="theme-muted border rounded-2xl p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-[200px]">
                  <div className="font-khmer-heading font-bold text-sm flex items-center gap-2">
                    <span>{row.monthLabel}</span>
                    {row.monthKey === '2026-12' && (
                      <span className="text-[10px] px-2 py-0.5 rounded-md theme-accent-bg text-white font-mono">
                        Current
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] theme-text-muted">{row.notes}</div>
                </div>

                {/* School Score Input / Display */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs theme-text-muted">
                    {language === 'km' ? 'ពិន្ទុសាលា (%)៖' : 'School (%):'}
                  </span>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    max="100"
                    placeholder="Fill score..."
                    value={draftScores[row.monthKey] ?? ''}
                    onChange={(e) =>
                      setDraftScores((prev) => ({ ...prev, [row.monthKey]: e.target.value }))
                    }
                    className="w-28 px-3 py-1.5 rounded-xl border border-[var(--border-cozy)] theme-surface text-xs font-mono font-bold"
                  />
                  <button
                    onClick={() => handleSaveMonth(row.monthKey)}
                    className="px-3 py-1.5 rounded-xl theme-accent-bg text-white text-xs font-semibold flex items-center gap-1"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>{language === 'km' ? 'រក្សាទុក' : 'Save'}</span>
                  </button>
                  {savedMonthToast === row.monthKey && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  )}
                </div>

                {/* Comparison Column */}
                <div className="lg:text-right min-w-[240px]">
                  {isNoCompare ? (
                    <span className="text-xs italic theme-text-muted">
                      {language === 'km'
                        ? 'មិនបាច់ប្រៀបធៀប (ខែមូលដ្ឋាន កញ្ញា–តុលា)'
                        : 'No comparison needed (Sep–Oct baseline)'}
                    </span>
                  ) : (
                    <div className="space-y-1 text-xs">
                      <div className="font-mono">
                        {language === 'km' ? 'ពិន្ទុសិក្សា៖ ' : 'Study Score: '}
                        <strong>{studyVal !== null ? `${studyVal}%` : 'Pending exam'}</strong>
                      </div>
                      {delta !== null && (
                        <span
                          className={`font-mono font-bold text-[11px] ${
                            delta >= 0
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-amber-600 dark:text-amber-400'
                          }`}
                        >
                          {delta >= 0 ? `+${delta}%` : `${delta}%`}{' '}
                          {language === 'km' ? 'ធៀបនឹងសាលា' : 'vs School'}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Permanent Exam Results History */}
      <div className="theme-surface border rounded-3xl p-6 space-y-4">
        <h3 className="font-khmer-heading font-bold text-lg">
          {language === 'km' ? 'ប្រវត្តិលទ្ធផលប្រឡង BACII' : 'Permanent Examination History'}
        </h3>

        {examResults.length === 0 ? (
          <div className="theme-muted border rounded-2xl p-8 text-center text-xs sm:text-sm theme-text-muted">
            {language === 'km'
              ? 'មិនទាន់មានកំណត់ត្រាប្រឡងនៅឡើយទេ។ សូមចូលទៅ Exam Tab ដើម្បីប្រឡងវិញ្ញាសាដំបូង!'
              : 'No exam attempts recorded yet. Open the Exam Tab to take your first BACII simulation paper!'}
          </div>
        ) : (
          <div className="space-y-3">
            {examResults.map((res) => (
              <div
                key={res.id}
                className="theme-muted border rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm font-bold font-khmer-heading">
                    <span>{res.subjectName}</span>
                    <span className="px-2 py-0.5 rounded-lg theme-accent-bg text-white text-xs font-mono">
                      Grade {res.baciiGrade}
                    </span>
                  </div>
                  <p className="text-xs theme-text-muted">
                    {language === 'km' ? res.feedbackKm : res.feedbackEn}
                  </p>
                </div>

                <div className="text-left sm:text-right font-mono text-xs shrink-0">
                  <div className="text-base font-bold">
                    {res.earnedPoints}/{res.totalPoints} ({res.scorePercent}%)
                  </div>
                  <div className="theme-text-muted">
                    {Math.round(res.durationSeconds / 60)} min · {res.monthKey}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
