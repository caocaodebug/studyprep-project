import React, { useState, useEffect } from 'react';
import {
  useApp,
  BaciiSubTab,
  timeStringToMinutes,
  formatTimeRangeDisplay,
} from '../../context/AppContext';
import { SUBJECT_TIME_LIMITS, ALL_EXTRACTED_LESSONS } from '../../data/extracted';
import { subjectsData } from '../../data/curriculum';
import { EditableScheduleSlot, SubjectId, WeekdayKey } from '../../types';
import { MathText, toPlainText } from '../MathText';
import {
  Calendar,
  Clock,
  Sparkles,
  FileCheck2,
  ArrowRight,
  CheckCircle2,
  SlidersHorizontal,
  GraduationCap,
  ArrowUpDown,
  RotateCcw,
  Save,
  AlertCircle,
  Lock,
  BookOpen,
  X,
  Check,
} from 'lucide-react';

interface Props {
  onNavigateTab: (tab: BaciiSubTab, subjectId?: SubjectId) => void;
}

export const ScheduleOverviewTab: React.FC<Props> = ({ onNavigateTab }) => {
  const {
    language,
    scheduleConfig,
    effectiveWeeklySchedule,
    updateNormalDaySlots,
    resetNormalSchedule,
    updateSchoolExamMode,
    setFocusedLessonId,
  } = useApp();

  const todayIdx = new Date().getDay(); // 0=Sun..6=Sat
  const examMode = scheduleConfig.schoolExamMode;

  // Per-day inline editor state for Normal Schedule Mode
  const [editingDayKey, setEditingDayKey] = useState<WeekdayKey | null>(null);
  const [draftSlots, setDraftSlots] = useState<EditableScheduleSlot[]>([]);
  const [editError, setEditError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

  // Local draft for School Exam Mode note/inputs
  const [examNote, setExamNote] = useState(examMode.note || '');
  useEffect(() => {
    setExamNote(examMode.note || '');
  }, [examMode.note]);

  const examSubjectLessons = ALL_EXTRACTED_LESSONS.filter((l) => l.subjectId === examMode.subjectId);
  const examSubMeta = subjectsData.find((s) => s.id === examMode.subjectId) || subjectsData[0];

  const startEditingDay = (dayKey: WeekdayKey) => {
    const saved = scheduleConfig.normalWeekdays[dayKey] || [];
    setDraftSlots(saved.map((s) => ({ ...s, subjectIds: [...s.subjectIds] })));
    setEditingDayKey(dayKey);
    setEditError(null);
    setSavedNotice(null);
  };

  const handleSwapSlots = () => {
    if (draftSlots.length < 2) return;
    // Swap the subject assignments between the 2 time blocks OR swap positions + preserve times cleanly:
    // Moving slot 0 & slot 1 swaps their order and swaps their time windows so order visibly flips without overlapping!
    const [first, second] = draftSlots;
    const swapped: EditableScheduleSlot[] = [
      {
        ...second,
        startTime: first.startTime,
        endTime: first.endTime,
      },
      {
        ...first,
        startTime: second.startTime,
        endTime: second.endTime,
      },
    ];
    setDraftSlots(swapped);
    setEditError(null);
  };

  const handleSlotTimeChange = (idx: number, field: 'startTime' | 'endTime', value: string) => {
    setDraftSlots((prev) =>
      prev.map((slot, i) => (i === idx ? { ...slot, [field]: value } : slot))
    );
    setEditError(null);
  };

  const handleSaveDaySlots = async (dayKey: WeekdayKey) => {
    const res = await updateNormalDaySlots(dayKey, draftSlots);
    if (res.error) {
      setEditError(res.error);
      return;
    }
    setEditingDayKey(null);
    setEditError(null);
    setSavedNotice(
      language === 'km'
        ? 'បានរក្សាទុកកាលវិភាគធម្មតាដោយជោគជ័យ!'
        : 'Normal schedule saved permanently!'
    );
    setTimeout(() => setSavedNotice(null), 3200);
  };

  const handleResetDefaults = async () => {
    await resetNormalSchedule();
    setEditingDayKey(null);
    setEditError(null);
    setSavedNotice(
      language === 'km'
        ? 'បានស្តារម៉ោងដើម (7:00–8:15 & 8:40–9:55 PM) ឡើងវិញ។'
        : 'Reset to default weekday times (7:00–8:15 PM & 8:40–9:55 PM).'
    );
    setTimeout(() => setSavedNotice(null), 3200);
  };

  const examDurationMins = Math.max(
    0,
    timeStringToMinutes(examMode.endTime) - timeStringToMinutes(examMode.startTime)
  );

  return (
    <div className="space-y-6">
      {/* Top Banner + Mode Switcher */}
      <div className="theme-surface border cozy-card p-6 sm:p-8 space-y-6 lofty-elevation">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-semibold theme-accent-text uppercase tracking-wider">
              {language === 'km'
                ? 'កាលវិភាគប្រចាំសប្តាហ៍ (ច័ន្ទ – អាទិត្យ)'
                : 'Weekly Study & Exam Timetable'}
            </span>
            <h2 className="text-xl sm:text-2xl font-khmer-heading font-bold">
              {language === 'km'
                ? 'កាលវិភាគប្រចាំសប្តាហ៍ & Exam Mode'
                : 'Weekly Study Schedule & Exam Mode'}
            </h2>
            <p className="text-xs sm:text-sm theme-text-muted max-w-2xl">
              {language === 'km'
                ? 'ច័ន្ទ–សុក្រ៖ វគ្គទី១ (7:00–8:15 PM) & វគ្គទី២ (8:40–9:55 PM) · សៅរ៍–អាទិត្យ៖ ថ្ងៃប្រឡង។'
                : 'Mon–Fri: Slot 1 (7:00–8:15 PM) & Slot 2 (8:40–9:55 PM) · Sat–Sun: Exam Days.'}
            </p>
          </div>

          <button
            onClick={() => onNavigateTab('study')}
            className="px-5 py-3 rounded-2xl theme-accent-bg text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shrink-0 self-start lg:self-auto shadow-xs"
          >
            <BookOpen className="w-4 h-4" />
            <span>{language === 'km' ? 'ចូលរៀនមេរៀន' : 'Start Study Session'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mode Switcher Bar: Normal Schedule Mode vs School Exam Mode */}
        <div className="pt-4 border-t border-[var(--border-cozy)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="inline-flex flex-wrap items-center gap-1.5 p-1.5 theme-muted border rounded-2xl self-start">
            <button
              type="button"
              onClick={() => updateSchoolExamMode({ enabled: false })}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                !examMode.enabled
                  ? 'theme-surface border shadow-xs theme-accent-text'
                  : 'theme-text-muted hover:opacity-90'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>
                {language === 'km' ? 'Normal Schedule' : 'Normal Schedule'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => updateSchoolExamMode({ enabled: true })}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                examMode.enabled
                  ? 'theme-accent-bg text-white shadow-xs'
                  : 'theme-text-muted hover:opacity-90'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>
                {language === 'km' ? 'Exam Mode (ប្រឡង)' : 'Exam Mode'}
              </span>
            </button>
          </div>

          {!examMode.enabled && (
            <button
              type="button"
              onClick={handleResetDefaults}
              className="px-3.5 py-2 rounded-xl theme-muted border text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 self-start md:self-auto"
            >
              <RotateCcw className="w-3.5 h-3.5 theme-accent-text" />
              <span>
                {language === 'km' ? 'ស្តារម៉ោងដើម (8:40–9:55 PM)' : 'Reset Default Times'}
              </span>
            </button>
          )}
        </div>

        {savedNotice && (
          <div className="p-3 rounded-2xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-300 dark:border-emerald-800 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{savedNotice}</span>
          </div>
        )}
      </div>

      {/* School Exam Mode Configuration Card (Visible when active) */}
      {examMode.enabled && (
        <div className="theme-surface border-2 border-[var(--accent-primary)] cozy-card p-6 sm:p-7 space-y-5 lofty-elevation">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold theme-accent-text">
                <GraduationCap className="w-4 h-4" />
                <span>
                  {language === 'km'
                    ? 'កំពុងបើក Exam Mode · កាលវិភាគធម្មតាត្រូវបានរក្សាទុក'
                    : 'Exam Mode Active · Normal Schedule Saved'}
                </span>
              </div>
              <h3 className="font-khmer-heading font-bold text-lg">
                {language === 'km'
                  ? 'កំណត់មុខវិជ្ជា និងមេរៀនសម្រាប់ Exam Mode'
                  : 'Focus Subject, Lesson & Exam Period'}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => updateSchoolExamMode({ enabled: false })}
              className="px-4 py-2 rounded-2xl theme-muted border text-xs font-semibold flex items-center gap-1.5 hover:opacity-90 self-start sm:self-auto"
            >
              <X className="w-3.5 h-3.5" />
              <span>
                {language === 'km'
                  ? 'បិទ Exam Mode'
                  : 'Turn Off Exam Mode'}
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Subject Pick */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold theme-text-muted block">
                {language === 'km' ? '១. មុខវិជ្ជាប្រឡងសាលា' : '1. Focus Subject'}
              </label>
              <select
                value={examMode.subjectId}
                onChange={(e) =>
                  updateSchoolExamMode({
                    subjectId: e.target.value as SubjectId,
                    lessonId: 'all',
                  })
                }
                className="w-full theme-muted border rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
              >
                {subjectsData.map((s) => (
                  <option key={s.id} value={s.id}>
                    {toPlainText(language === 'km' ? s.nameKm : s.nameEn)}
                  </option>
                ))}
              </select>
            </div>

            {/* Specific Lesson Pick */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold theme-text-muted block">
                {language === 'km' ? '២. មេរៀនផ្តោតអារម្មណ៍' : '2. Target Lesson'}
              </label>
              <select
                value={examMode.lessonId}
                onChange={(e) => updateSchoolExamMode({ lessonId: e.target.value })}
                className="w-full theme-muted border rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
              >
                <option value="all">
                  {language === 'km'
                    ? `គ្រប់មេរៀនទាំងអស់ (${examSubjectLessons.length})`
                    : `All Lessons (${examSubjectLessons.length})`}
                </option>
                {examSubjectLessons.map((lesson, idx) => (
                  <option key={lesson.id} value={lesson.id}>
                    #{idx + 1} · {toPlainText(language === 'km' ? lesson.titleKm : lesson.titleEn)}
                  </option>
                ))}
              </select>
            </div>

            {/* Start Time */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold theme-text-muted block">
                {language === 'km' ? '៣. ម៉ោងចាប់ផ្តើម' : '3. Start Time'}
              </label>
              <input
                type="time"
                value={examMode.startTime}
                onChange={(e) => updateSchoolExamMode({ startTime: e.target.value })}
                className="w-full theme-muted border rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-mono font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
              />
            </div>

            {/* End Time */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold theme-text-muted flex items-center justify-between">
                <span>{language === 'km' ? '៤. ម៉ោងបញ្ចប់' : '4. End Time'}</span>
                <span className="font-mono text-[11px] theme-accent-text">
                  {examDurationMins > 0 ? `${examDurationMins} min` : 'Check time'}
                </span>
              </label>
              <input
                type="time"
                value={examMode.endTime}
                onChange={(e) => updateSchoolExamMode({ endTime: e.target.value })}
                className="w-full theme-muted border rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm font-mono font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
              />
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-2">
            <div className="flex-1 flex items-center gap-2">
              <input
                type="text"
                value={examNote}
                onChange={(e) => setExamNote(e.target.value)}
                onBlur={() => updateSchoolExamMode({ note: examNote })}
                placeholder={
                  language === 'km'
                    ? 'កំណត់សម្គាល់ប្រឡងសាលា (ឧ. ប្រឡងប្រចាំខែគីមីវិទ្យា ថ្ងៃស្អែក)...'
                    : 'Optional focus note (e.g. Tomorrow morning Chemistry quiz on pH & Esters)...'
                }
                className="flex-1 theme-muted border rounded-2xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
              />
              <button
                type="button"
                onClick={() => updateSchoolExamMode({ note: examNote })}
                className="px-3.5 py-2.5 rounded-2xl theme-muted border text-xs font-semibold flex items-center gap-1"
              >
                <Check className="w-3.5 h-3.5 theme-accent-text" />
                <span>{language === 'km' ? 'រក្សាទុក' : 'Save'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onNavigateTab('helper', examMode.subjectId)}
                className="px-4 py-2.5 rounded-2xl theme-muted border text-xs font-semibold flex items-center gap-1.5"
              >
                <Sparkles className="w-4 h-4 theme-accent-text" />
                <span>
                  {language === 'km'
                    ? `លំហាត់ជំនួយ ${examSubMeta.nameKm}`
                    : `Practice ${examSubMeta.nameEn} Exercises`}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  if (examMode.lessonId && examMode.lessonId !== 'all') {
                    setFocusedLessonId(examMode.lessonId);
                  }
                  onNavigateTab('study', examMode.subjectId);
                }}
                className="px-4 py-2.5 rounded-2xl theme-accent-bg text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs"
              >
                <BookOpen className="w-4 h-4" />
                <span>
                  {language === 'km' ? 'ចូលរៀនមុខវិជ្ជានេះភ្លាម' : 'Open Focus Lesson in Study'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Weekly Timetable Grid (Monday – Sunday) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {effectiveWeeklySchedule.map((day) => {
          const isToday = day.dayIndex === todayIdx;
          const isWeekday = !day.isExamDay;
          const weekdayKey = day.dayKey as WeekdayKey;
          const isEditingThisDay = !examMode.enabled && isWeekday && editingDayKey === weekdayKey;

          return (
            <div
              key={day.dayKey}
              className={`theme-surface cozy-card p-5 border flex flex-col justify-between space-y-4 lofty-elevation ${
                isToday ? 'ring-2 ring-[var(--accent-primary)]' : ''
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 theme-accent-text" />
                    <h3 className="font-khmer-heading font-bold text-base">
                      {language === 'km' ? day.dayNameKm : day.dayNameEn}
                    </h3>
                  </div>
                  <div className="flex items-center gap-2">
                    {isToday && (
                      <span className="text-xs font-bold theme-accent-text theme-accent-soft px-2.5 py-0.5 rounded-full">
                        {language === 'km' ? 'ថ្ងៃនេះ' : 'Today'}
                      </span>
                    )}
                    {isWeekday && !examMode.enabled && !isEditingThisDay && (
                      <button
                        type="button"
                        onClick={() => startEditingDay(weekdayKey)}
                        className="text-[11px] font-semibold theme-muted border px-2.5 py-1 rounded-xl flex items-center gap-1 hover:border-[var(--accent-primary)] transition-colors"
                        title={
                          language === 'km'
                            ? 'កែម៉ោង និងប្តូរលំដាប់'
                            : 'Customize Times & Order'
                        }
                      >
                        <SlidersHorizontal className="w-3 h-3 theme-accent-text" />
                        <span>{language === 'km' ? 'កែម៉ោង' : 'Edit'}</span>
                      </button>
                    )}
                  </div>
                </div>

                {day.isExamDay ? (
                  <div className="p-4 theme-accent-soft rounded-2xl space-y-2.5">
                    <div className="flex items-center gap-1.5 text-xs font-bold theme-accent-text">
                      <FileCheck2 className="w-4 h-4" />
                      <span>
                        {language === 'km' ? 'ថ្ងៃប្រឡងសាកល្បង (Exam Day)' : 'Scheduled Exam Day'}
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {(day.examSubjects || []).map((sid) => {
                        const sub = subjectsData.find((s) => s.id === sid);
                        if (!sub) return null;
                        return (
                          <div
                            key={sid}
                            className="flex items-center justify-between text-xs py-1 border-b border-[var(--border-cozy)] last:border-b-0"
                          >
                            <span className="font-medium">
                              <MathText text={language === 'km' ? sub.nameKm : sub.nameEn} />
                            </span>
                            <span className="font-mono text-[11px] theme-text-muted tabular-nums">
                              {SUBJECT_TIME_LIMITS[sid]} min
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : isEditingThisDay ? (
                  /* Inline Normal Mode Day Editor (Times & Order ONLY — Subjects Immutable) */
                  <div className="space-y-3 p-3.5 theme-muted border rounded-2xl">
                    <div className="flex items-center justify-between gap-2 text-[11px] theme-text-muted">
                      <span className="flex items-center gap-1 font-semibold">
                        <Lock className="w-3 h-3 theme-accent-text" />
                        {language === 'km'
                          ? 'មុខវិជ្ជាត្រូវបានចាក់សោ · អប្បបរមា ៣០នាទី'
                          : 'Subjects locked · Min 30m each · No overlap'}
                      </span>
                      <button
                        type="button"
                        onClick={handleSwapSlots}
                        className="px-2 py-1 rounded-lg theme-surface border text-[11px] font-semibold flex items-center gap-1 hover:border-[var(--accent-primary)]"
                      >
                        <ArrowUpDown className="w-3 h-3 theme-accent-text" />
                        <span>{language === 'km' ? 'ប្តូរលំដាប់' : 'Swap Order'}</span>
                      </button>
                    </div>

                    {draftSlots.map((slot, sIdx) => {
                      const dur =
                        timeStringToMinutes(slot.endTime) - timeStringToMinutes(slot.startTime);
                      return (
                        <div key={slot.id} className="theme-surface border rounded-xl p-3 space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold">
                              {sIdx + 1}. <MathText text={language === 'km' ? slot.labelKm : slot.labelEn} />
                            </span>
                            <span
                              className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-md ${
                                dur >= 30
                                  ? 'theme-accent-soft theme-accent-text'
                                  : 'bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300'
                              }`}
                            >
                              {dur} min
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="time"
                              value={slot.startTime}
                              onChange={(e) => handleSlotTimeChange(sIdx, 'startTime', e.target.value)}
                              className="theme-muted border rounded-lg px-2 py-1 text-xs font-mono"
                              aria-label={`${slot.labelEn} start time`}
                            />
                            <input
                              type="time"
                              value={slot.endTime}
                              onChange={(e) => handleSlotTimeChange(sIdx, 'endTime', e.target.value)}
                              className="theme-muted border rounded-lg px-2 py-1 text-xs font-mono"
                              aria-label={`${slot.labelEn} end time`}
                            />
                          </div>
                          <div className="text-[10px] font-mono theme-text-muted">
                            {formatTimeRangeDisplay(slot.startTime, slot.endTime)}
                          </div>
                        </div>
                      );
                    })}

                    {editError && (
                      <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-[11px] flex items-start gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                        <span>{editError}</span>
                      </div>
                    )}

                    <div className="flex items-center justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingDayKey(null);
                          setEditError(null);
                        }}
                        className="px-3 py-1.5 rounded-xl theme-surface border text-xs font-semibold"
                      >
                        {language === 'km' ? 'បោះបង់' : 'Cancel'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveDaySlots(weekdayKey)}
                        className="px-3.5 py-1.5 rounded-xl theme-accent-bg text-white text-xs font-semibold flex items-center gap-1 shadow-xs"
                      >
                        <Save className="w-3.5 h-3.5" />
                        <span>{language === 'km' ? 'រក្សាទុក' : 'Save'}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {day.slots.map((slot) => {
                      const durMins =
                        slot.startTime && slot.endTime
                          ? timeStringToMinutes(slot.endTime) - timeStringToMinutes(slot.startTime)
                          : null;
                      return (
                        <div key={slot.slotOrder} className="p-3.5 theme-muted rounded-2xl border space-y-1.5">
                          <div className="flex items-center justify-between text-[11px] theme-text-muted">
                            <span className="flex items-center gap-1 font-mono tabular-nums">
                              <Clock className="w-3.5 h-3.5 theme-accent-text" />
                              {slot.timeRange}
                              {durMins ? ` (${durMins}m)` : ''}
                            </span>
                          </div>
                          <div className="font-semibold text-sm">
                            <MathText text={language === 'km' ? slot.labelKm : slot.labelEn} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <div className="pt-2 border-t border-[var(--border-cozy)] flex justify-end">
                {day.isExamDay ? (
                  <button
                    onClick={() => onNavigateTab('exam')}
                    className="text-xs font-semibold theme-accent-text hover:underline flex items-center gap-1"
                  >
                    <span>{language === 'km' ? 'បើកតារាងប្រឡង' : 'Open Exam Tab'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    onClick={() => onNavigateTab('study', day.slots[0]?.subjectIds[0])}
                    className="text-xs font-semibold theme-accent-text hover:underline flex items-center gap-1"
                  >
                    <span>{language === 'km' ? 'ចូលរៀន' : 'Open Lesson'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
