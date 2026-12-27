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
import { Reveal } from '../Reveal';
import { playSanctuaryChime } from '../../utils/sanctuaryEffects';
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

  const todayIdx = new Date().getDay();
  const examMode = scheduleConfig.schoolExamMode;

  const [editingDayKey, setEditingDayKey] = useState<WeekdayKey | null>(null);
  const [draftSlots, setDraftSlots] = useState<EditableScheduleSlot[]>([]);
  const [editError, setEditError] = useState<string | null>(null);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);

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
    playSanctuaryChime('tick');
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
    playSanctuaryChime('complete');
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
    playSanctuaryChime('tab');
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

  const todaySchedule = effectiveWeeklySchedule.find((d) => d.dayIndex === todayIdx);

  return (
    <div className="page-enter">
      <div className="page-head">
        <div>
          <span className="eyebrow">
            <Calendar className="w-3.5 h-3.5" />
            <span>{language === 'km' ? 'កាលវិភាគសិក្សា' : 'Study Schedule'}</span>
          </span>
          <h1 className="font-khmer-heading mt-1.5">
            {language === 'km'
              ? 'កាលវិភាគប្រចាំសប្តាហ៍ & Exam Mode'
              : 'Weekly Study Schedule & Exam Mode'}
          </h1>
          <p>
            {language === 'km'
              ? 'ច័ន្ទ–សុក្រ៖ វគ្គទី១ (7:00–8:15 PM) & វគ្គទី២ (8:40–9:55 PM) · សៅរ៍–អាទិត្យ៖ ថ្ងៃប្រឡង'
              : 'Mon–Fri: Slot 1 (7:00–8:15 PM) & Slot 2 (8:40–9:55 PM) · Sat–Sun: Exam Days'}
          </p>
        </div>

        <div className="row wrap">
          <div className="seg" role="tablist" aria-label="Schedule Mode">
            <button
              type="button"
              role="tab"
              aria-selected={!examMode.enabled}
              className={!examMode.enabled ? 'active' : ''}
              onClick={() => updateSchoolExamMode({ enabled: false })}
            >
              {language === 'km' ? 'ធម្មតា' : 'Normal'}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={examMode.enabled}
              className={examMode.enabled ? 'active' : ''}
              onClick={() => updateSchoolExamMode({ enabled: true })}
            >
              {language === 'km' ? 'Exam Mode' : 'Exam Mode'}
            </button>
          </div>

          {!examMode.enabled && (
            <button type="button" onClick={handleResetDefaults} className="btn btn-sm">
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{language === 'km' ? 'ស្តារម៉ោងដើម' : 'Reset Times'}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onNavigateTab('study')}
            className="btn btn-sm btn-primary"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{language === 'km' ? 'ចូលរៀន' : 'Start Study'}</span>
          </button>
        </div>
      </div>

      {/* Today Banner */}
      {todaySchedule && (
        <div className="today-banner glass">
          <div className="row grow">
            <span className="icon-square">
              <Clock className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <strong className="font-khmer-heading">
                {language === 'km' ? 'ថ្ងៃនេះ' : 'Today'} ·{' '}
                {language === 'km' ? todaySchedule.dayNameKm : todaySchedule.dayNameEn}
              </strong>
              <div className="small muted truncate">
                {examMode.enabled
                  ? `${language === 'km' ? examSubMeta.nameKm : examSubMeta.nameEn} (${examMode.startTime}–${examMode.endTime})`
                  : todaySchedule.isExamDay
                  ? language === 'km'
                    ? 'ថ្ងៃប្រឡងសាកល្បងផ្លូវការ'
                    : 'Scheduled Weekend Mock Exam Day'
                  : todaySchedule.slots
                      .map((s) => `${language === 'km' ? s.labelKm : s.labelEn} · ${s.timeRange}`)
                      .join(' | ')}
              </div>
            </div>
          </div>

          <div className="row wrap">
            <button
              type="button"
              onClick={() =>
                onNavigateTab(
                  todaySchedule.isExamDay ? 'exam' : 'study',
                  todaySchedule.slots[0]?.subjectIds[0]
                )
              }
              className="btn btn-sm btn-accent"
            >
              <span>
                {todaySchedule.isExamDay
                  ? language === 'km'
                    ? 'បន្ទប់ប្រឡង'
                    : 'Open Exam'
                  : language === 'km'
                  ? 'ចូលមេរៀនថ្ងៃនេះ'
                  : "Open Today's Lesson"}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {savedNotice && (
        <div className="dim-message" role="status">
          <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-text)' }} />
          <span>{savedNotice}</span>
        </div>
      )}

      {/* School Exam Mode Configuration Card */}
      {examMode.enabled && (
        <div
          className="card mb-4 space-y-4"
          style={{ borderColor: 'var(--accent)', boxShadow: '0 0 0 2px var(--accent-soft), var(--shadow-soft)' }}
        >
          <div className="row between wrap gap-2">
            <div>
              <span className="eyebrow">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>
                  {language === 'km'
                    ? 'កំពុងបើក Exam Mode · កាលវិភាគធម្មតាត្រូវបានរក្សាទុក'
                    : 'Exam Mode Active · Normal Schedule Preserved'}
                </span>
              </span>
              <h3 className="font-khmer-heading mt-2">
                {language === 'km'
                  ? 'កំណត់មុខវិជ្ជា និងមេរៀនសម្រាប់ Exam Mode'
                  : 'Focus Subject, Lesson & Exam Window'}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => updateSchoolExamMode({ enabled: false })}
              className="btn btn-sm"
            >
              <X className="w-3.5 h-3.5" />
              <span>{language === 'km' ? 'បិទ Exam Mode' : 'Turn Off Exam Mode'}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <label className="small semibold">
              <span className="block mb-1 muted">
                {language === 'km' ? '១. មុខវិជ្ជាប្រឡងសាលា' : '1. Focus Subject'}
              </span>
              <select
                value={examMode.subjectId}
                onChange={(e) =>
                  updateSchoolExamMode({
                    subjectId: e.target.value as SubjectId,
                    lessonId: 'all',
                  })
                }
                className="field select"
              >
                {subjectsData.map((s) => (
                  <option key={s.id} value={s.id}>
                    {toPlainText(language === 'km' ? s.nameKm : s.nameEn)}
                  </option>
                ))}
              </select>
            </label>

            <label className="small semibold">
              <span className="block mb-1 muted">
                {language === 'km' ? '២. មេរៀនផ្តោតអារម្មណ៍' : '2. Target Lesson'}
              </span>
              <select
                value={examMode.lessonId}
                onChange={(e) => updateSchoolExamMode({ lessonId: e.target.value })}
                className="field select"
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
            </label>

            <label className="small semibold">
              <span className="block mb-1 muted">
                {language === 'km' ? '៣. ម៉ោងចាប់ផ្តើម' : '3. Start Time'}
              </span>
              <input
                type="time"
                value={examMode.startTime}
                onChange={(e) => updateSchoolExamMode({ startTime: e.target.value })}
                className="field mono"
              />
            </label>

            <label className="small semibold">
              <span className="flex items-center justify-between mb-1 muted">
                <span>{language === 'km' ? '៤. ម៉ោងបញ្ចប់' : '4. End Time'}</span>
                <span className="mono" style={{ color: 'var(--accent-text)' }}>
                  {examDurationMins > 0 ? (
                    <MathText text={`$${examDurationMins}$ min`} />
                  ) : (
                    'Check time'
                  )}
                </span>
              </span>
              <input
                type="time"
                value={examMode.endTime}
                onChange={(e) => updateSchoolExamMode({ endTime: e.target.value })}
                className="field mono"
              />
            </label>
          </div>

          <div className="row between wrap gap-3">
            <div className="row grow" style={{ minWidth: 260 }}>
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
                className="field"
              />
              <button
                type="button"
                onClick={() => updateSchoolExamMode({ note: examNote })}
                className="btn btn-sm"
              >
                <Check className="w-3.5 h-3.5" style={{ color: 'var(--accent-text)' }} />
                <span>{language === 'km' ? 'រក្សាទុក' : 'Save'}</span>
              </button>
            </div>

            <div className="row wrap">
              <button
                type="button"
                onClick={() => onNavigateTab('helper', examMode.subjectId)}
                className="btn btn-sm"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {language === 'km'
                    ? `លំហាត់ ${examSubMeta.nameKm}`
                    : `Practice ${examSubMeta.nameEn}`}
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
                className="btn btn-sm btn-primary"
              >
                <BookOpen className="w-3.5 h-3.5" />
                <span>
                  {language === 'km' ? 'ចូលរៀនមុខវិជ្ជានេះភ្លាម' : 'Open Focus Lesson'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Weekly 7-Day Timetable */}
      <div className={examMode.enabled ? 'school-on' : ''}>
        <div className="week-grid">
          {effectiveWeeklySchedule.map((day, dIdx) => {
            const isToday = day.dayIndex === todayIdx;
            const isWeekday = !day.isExamDay;
            const weekdayKey = day.dayKey as WeekdayKey;
            const isEditingThisDay = !examMode.enabled && isWeekday && editingDayKey === weekdayKey;

            return (
              <Reveal key={day.dayKey} delay={dIdx * 40} className={`day-col ${isToday ? 'today' : ''}`}>
                <div className="day-name items-center gap-1">
                  <span className="truncate font-khmer-heading">
                    {language === 'km' ? day.dayNameKm : day.dayNameEn}
                  </span>
                  <div className="row" style={{ gap: 4 }}>
                    {isToday && (
                      <span className="chip coral" style={{ fontSize: '0.62rem', padding: '1px 7px' }}>
                        {language === 'km' ? 'ថ្ងៃនេះ' : 'Today'}
                      </span>
                    )}
                    {isWeekday && !examMode.enabled && !isEditingThisDay && (
                      <button
                        type="button"
                        onClick={() => startEditingDay(weekdayKey)}
                        className="btn-icon"
                        style={{ width: 26, height: 26, minWidth: 26 }}
                        title={
                          language === 'km'
                            ? 'កែម៉ោង និងប្តូរលំដាប់'
                            : 'Customize Times & Order'
                        }
                        aria-label="Edit day schedule"
                      >
                        <SlidersHorizontal className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>

                {day.isExamDay ? (
                  <>
                    <div className="tiny muted flex items-center gap-1">
                      <FileCheck2 className="w-3 h-3" style={{ color: 'var(--accent-text)' }} />
                      <span>{language === 'km' ? 'ថ្ងៃប្រឡងសាកល្បង' : 'Mock Exam Day'}</span>
                    </div>
                    {(day.examSubjects || []).map((sid) => {
                      const sub = subjectsData.find((s) => s.id === sid);
                      if (!sub) return null;
                      return (
                        <div key={sid} className="block">
                          <div className="blk-head">
                            <span className="truncate">
                              <MathText text={language === 'km' ? sub.nameKm : sub.nameEn} />
                            </span>
                          </div>
                          <div className="mono tiny muted">
                            <MathText text={`$${SUBJECT_TIME_LIMITS[sid]}$ min`} />
                          </div>
                        </div>
                      );
                    })}
                  </>
                ) : isEditingThisDay ? (
                  <div className="col" style={{ gap: 8 }}>
                    <div className="row between wrap" style={{ gap: 4 }}>
                      <span className="tiny muted flex items-center gap-1">
                        <Lock className="w-3 h-3" />
                        <span>{language === 'km' ? 'អប្បបរមា 30m' : 'Min 30m'}</span>
                      </span>
                      <button
                        type="button"
                        onClick={handleSwapSlots}
                        className="btn btn-sm"
                        style={{ padding: '4px 8px', fontSize: '0.68rem' }}
                      >
                        <ArrowUpDown className="w-3 h-3" />
                        <span>{language === 'km' ? 'ប្តូរលំដាប់' : 'Swap'}</span>
                      </button>
                    </div>

                    {draftSlots.map((slot, sIdx) => {
                      const dur =
                        timeStringToMinutes(slot.endTime) - timeStringToMinutes(slot.startTime);
                      return (
                        <div key={slot.id} className="block">
                          <div className="blk-head between">
                            <span className="truncate">
                              {sIdx + 1}. <MathText text={language === 'km' ? slot.labelKm : slot.labelEn} />
                            </span>
                            <span
                              className="mono tiny"
                              style={{ color: dur >= 30 ? 'var(--accent-text)' : '#EA2143' }}
                            >
                              {dur}m
                            </span>
                          </div>
                          <div className="col" style={{ gap: 4 }}>
                            <input
                              type="time"
                              value={slot.startTime}
                              onChange={(e) => handleSlotTimeChange(sIdx, 'startTime', e.target.value)}
                              className="time-input"
                              aria-label={`${slot.labelEn} start time`}
                            />
                            <input
                              type="time"
                              value={slot.endTime}
                              onChange={(e) => handleSlotTimeChange(sIdx, 'endTime', e.target.value)}
                              className="time-input"
                              aria-label={`${slot.labelEn} end time`}
                            />
                          </div>
                          <div className="tiny muted mono">
                            {formatTimeRangeDisplay(slot.startTime, slot.endTime)}
                          </div>
                        </div>
                      );
                    })}

                    {editError && (
                      <div
                        className="tiny"
                        style={{
                          padding: '6px 8px',
                          borderRadius: 10,
                          background: 'rgba(234,33,67,0.12)',
                          color: 'var(--ink)',
                        }}
                      >
                        <AlertCircle className="w-3 h-3 inline mr-1" style={{ color: '#EA2143' }} />
                        {editError}
                      </div>
                    )}

                    <div className="row" style={{ gap: 6 }}>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingDayKey(null);
                          setEditError(null);
                        }}
                        className="btn btn-sm"
                        style={{ flex: 1, padding: '5px 8px', fontSize: '0.7rem' }}
                      >
                        {language === 'km' ? 'បោះបង់' : 'Cancel'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveDaySlots(weekdayKey)}
                        className="btn btn-sm btn-accent"
                        style={{ flex: 1, padding: '5px 8px', fontSize: '0.7rem' }}
                      >
                        <Save className="w-3 h-3" />
                        <span>{language === 'km' ? 'រក្សាទុក' : 'Save'}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    {day.slots.map((slot) => {
                      const durMins =
                        slot.startTime && slot.endTime
                          ? timeStringToMinutes(slot.endTime) - timeStringToMinutes(slot.startTime)
                          : null;
                      return (
                        <div key={slot.slotOrder} className="block fixed">
                          <div className="blk-head">
                            <span className="truncate">
                              <MathText text={language === 'km' ? slot.labelKm : slot.labelEn} />
                            </span>
                            <span className="muted" style={{ marginLeft: 'auto' }} title="Locked subject">
                              <Lock className="w-3 h-3" />
                            </span>
                          </div>
                          <div className="mono tiny muted">
                            {slot.timeRange}
                            {durMins ? (
                              <>
                                {' '}
                                · <MathText text={`$${durMins}$m`} />
                              </>
                            ) : null}
                          </div>
                        </div>
                      );
                    })}
                  </>
                )}

                <div style={{ marginTop: 'auto', paddingTop: 4 }}>
                  <button
                    type="button"
                    onClick={() =>
                      day.isExamDay
                        ? onNavigateTab('exam')
                        : onNavigateTab('study', day.slots[0]?.subjectIds[0])
                    }
                    className="link-btn tiny inline-flex items-center gap-1"
                  >
                    <span>
                      {day.isExamDay
                        ? language === 'km'
                          ? 'បើកតារាងប្រឡង'
                          : 'Open Exam'
                        : language === 'km'
                        ? 'ចូលរៀន'
                        : 'Open Lesson'}
                    </span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
};
