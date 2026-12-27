import React, { useMemo, useState, useEffect } from 'react';
import { ALL_EXTRACTED_LESSONS } from '../../data/extracted';
import { subjectsData } from '../../data/curriculum';
import { CustomStudyLesson, StudyLesson, SubjectId } from '../../types';
import { MathText } from '../MathText';
import { Reveal } from '../Reveal';
import { playSanctuaryChime } from '../../utils/sanctuaryEffects';
import {
  BookOpen,
  Video,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Calculator,
  Zap,
  FlaskConical,
  Dna,
  Hourglass,
  Languages,
  Sparkles,
} from 'lucide-react';

const SUBJECT_TINT: Record<SubjectId, [string, string]> = {
  math: ['rgba(242,112,74,0.20)', 'rgba(242,112,74,0.34)'],
  physics: ['rgba(156,196,255,0.28)', 'rgba(156,196,255,0.40)'],
  chemistry: ['rgba(143,224,196,0.28)', 'rgba(143,224,196,0.40)'],
  biology: ['rgba(126,214,140,0.26)', 'rgba(126,214,140,0.38)'],
  khmer: ['rgba(243,160,190,0.28)', 'rgba(243,160,190,0.40)'],
  english: ['rgba(245,196,81,0.30)', 'rgba(245,196,81,0.40)'],
};

interface SubjectLessonPickerProps {
  mode: 'study' | 'video';
  language: 'km' | 'en';
  completedLessons: string[];
  customLessons: CustomStudyLesson[];
  scheduledSubjectsToday?: SubjectId[];
  todayLabel?: string;
  initialSubjectId?: SubjectId | null;
  initialStep?: 'subjects' | 'lessons';
  personalFormulasByLesson?: Record<string, number>;
  onSelectLesson: (subjectId: SubjectId, lessonId: string) => void;
}

export const SubjectLessonPicker: React.FC<SubjectLessonPickerProps> = ({
  mode,
  language,
  completedLessons,
  customLessons,
  scheduledSubjectsToday = [],
  todayLabel,
  initialSubjectId = null,
  initialStep = 'subjects',
  personalFormulasByLesson = {},
  onSelectLesson,
}) => {
  const [step, setStep] = useState<'subjects' | 'lessons'>(
    initialStep === 'lessons' && initialSubjectId ? 'lessons' : 'subjects'
  );
  const [pickedSubjectId, setPickedSubjectId] = useState<SubjectId | null>(initialSubjectId);
  const [mathBranch, setMathBranch] = useState<'all' | 'algebra' | 'geometry'>('all');

  useEffect(() => {
    if (initialStep === 'lessons' && initialSubjectId) {
      setPickedSubjectId(initialSubjectId);
      setStep('lessons');
    } else if (initialStep === 'subjects') {
      setStep('subjects');
    }
  }, [initialStep, initialSubjectId]);

  const lessonsBySubject = useMemo(() => {
    const grouped: Record<SubjectId, StudyLesson[]> = {
      math: [],
      physics: [],
      chemistry: [],
      biology: [],
      khmer: [],
      english: [],
    };
    for (const l of ALL_EXTRACTED_LESSONS) {
      grouped[l.subjectId].push(l);
    }
    for (const cl of customLessons) {
      if (cl.integrationMode === 'separate_lesson') {
        grouped[cl.subjectId].push({
          id: cl.id,
          subjectId: cl.subjectId,
          chapterKm: 'មេរៀនបន្ថែមផ្ទាល់ខ្លួន',
          chapterEn: 'Custom Uploaded Lesson',
          titleKm: cl.titleKm,
          titleEn: cl.titleEn,
          sourceFileName: 'Student Upload',
          sourcePages: 'Custom Material',
          isStem: ['math', 'physics', 'chemistry', 'biology'].includes(cl.subjectId),
          isCustomUploaded: true,
          overviewKm: cl.notesKm,
          overviewEn: cl.notesEn,
          formulas: cl.formulas,
          exercises: cl.exercises,
        });
      }
    }
    return grouped;
  }, [customLessons]);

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

  const activeSubjectMeta = pickedSubjectId
    ? subjectsData.find((s) => s.id === pickedSubjectId) || subjectsData[0]
    : null;

  const rawLessons = pickedSubjectId ? lessonsBySubject[pickedSubjectId] || [] : [];
  const filteredLessons = useMemo(() => {
    if (pickedSubjectId !== 'math' || mathBranch === 'all') return rawLessons;
    return rawLessons.filter((l) => l.mathCategory === mathBranch);
  }, [pickedSubjectId, rawLessons, mathBranch]);

  // PAGE 1: DISTINCT SUBJECT SELECTION SCREEN
  if (step === 'subjects' || !pickedSubjectId || !activeSubjectMeta) {
    return (
      <div className="page-enter">
        <div className="page-head">
          <div>
            <span className="eyebrow">
              {mode === 'video' ? <Video className="w-3.5 h-3.5" /> : <BookOpen className="w-3.5 h-3.5" />}
              <span>
                {mode === 'video'
                  ? language === 'km'
                    ? 'ជំហានទី ១ នៃ ២ · មុខវិជ្ជា'
                    : 'Step 1 of 2 · Subject'
                  : language === 'km'
                  ? 'ជំហានទី ១ នៃ ៣ · មុខវិជ្ជា'
                  : 'Step 1 of 3 · Subject'}
              </span>
            </span>
            <h1>
              {mode === 'video'
                ? language === 'km'
                  ? 'ជ្រើសរើសមុខវិជ្ជាសម្រាប់វីដេអូ'
                  : 'Video classroom'
                : language === 'km'
                ? 'ជ្រើសរើសមុខវិជ្ជាសិក្សា'
                : 'Choose a subject'}
            </h1>
            <p>
              {mode === 'video'
                ? language === 'km'
                  ? 'រើសមុខវិជ្ជាមុន រួចជ្រើសរើសមេរៀនដើម្បីបើកវីដេអូ និងបញ្ជីចាក់ពីគ្រូកម្ពុជា។'
                  : 'Select a subject first, then pick any lesson to open curated Grade 12 video explanations.'
                : language === 'km'
                ? 'រើសមុខវិជ្ជាមុន រួចចូលទៅកាន់មេរៀន ស្លាយរូបមន្ត និងលំហាត់គំរូ ៣ កម្រិត។'
                : 'Pick a subject first, then explore structured lesson summaries, formula decks, and 3-tier examples.'}
            </p>
          </div>

          {todayLabel && scheduledSubjectsToday.length > 0 && (
            <div className="chip coral">
              <span>{todayLabel}:</span>
              <span>
                {scheduledSubjectsToday
                  .map((sid) => {
                    const m = subjectsData.find((s) => s.id === sid);
                    return language === 'km' ? m?.nameKm : m?.nameEn;
                  })
                  .filter(Boolean)
                  .join(' · ')}
              </span>
            </div>
          )}
        </div>

        <div className="subject-grid">
          {subjectsData.map((sub, i) => {
            const Icon = getSubjectIcon(sub.icon);
            const subLessons = lessonsBySubject[sub.id] || [];
            const doneCount = subLessons.filter((l) => completedLessons.includes(l.id)).length;
            const formulaTotal = subLessons.reduce((sum, l) => sum + (l.formulas?.length || 0), 0);
            const ratio = subLessons.length > 0 ? doneCount / subLessons.length : 0;
            const isScheduledToday = scheduledSubjectsToday.includes(sub.id);
            const tint = SUBJECT_TINT[sub.id] || SUBJECT_TINT.math;

            return (
              <Reveal key={sub.id} delayMs={i * 55}>
                <button
                  type="button"
                  onClick={() => {
                    playSanctuaryChime('tab');
                    setPickedSubjectId(sub.id);
                    setMathBranch('all');
                    setStep('lessons');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="subject-card w-full"
                  style={
                    {
                      '--tint': tint[1],
                      '--tint-soft': tint[0],
                    } as React.CSSProperties
                  }
                >
                  <span className="glow" aria-hidden="true" />
                  <div className="row between" style={{ width: '100%' }}>
                    <span className="icon-square">
                      <Icon className="w-6 h-6" />
                    </span>
                    {isScheduledToday && (
                      <span className="chip coral">{language === 'km' ? 'ថ្ងៃនេះ' : 'Today'}</span>
                    )}
                  </div>

                  <h3>{language === 'km' ? sub.nameKm : sub.nameEn}</h3>
                  <p>
                    <MathText text={language === 'km' ? sub.descriptionKm : sub.descriptionEn} />
                  </p>

                  <div className="progress">
                    <span style={{ transform: `scaleX(${ratio})` }} />
                  </div>

                  <div className="sc-foot">
                    <span>
                      <MathText text={`$${doneCount}/${subLessons.length}$`} />{' '}
                      {language === 'km' ? 'មេរៀន' : 'lessons'}
                    </span>
                    <span>
                      {formulaTotal > 0 ? (
                        <>
                          <MathText text={`$${formulaTotal}$`} />{' '}
                          {language === 'km' ? 'រូបមន្ត' : 'parts'}
                        </>
                      ) : (
                        language === 'km' ? 'ជ្រើសរើស →' : 'Open →'
                      )}
                    </span>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>
      </div>
    );
  }

  // PAGE 2: DISTINCT FULL-PAGE LESSON LIST FOR SELECTED SUBJECT
  const Icon = getSubjectIcon(activeSubjectMeta.icon);
  const doneInSubject = rawLessons.filter((l) => completedLessons.includes(l.id)).length;
  const subjectRatio = rawLessons.length > 0 ? doneInSubject / rawLessons.length : 0;
  const activeTint = SUBJECT_TINT[activeSubjectMeta.id] || SUBJECT_TINT.math;

  return (
    <div className="page-enter">
      <div className="lesson-toolbar">
        <button
          type="button"
          onClick={() => {
            playSanctuaryChime('tab');
            setStep('subjects');
          }}
          className="btn"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>{language === 'km' ? 'មុខវិជ្ជាទាំងអស់' : 'All Subjects'}</span>
        </button>

        {pickedSubjectId === 'math' && (
          <div className="seg" role="tablist" aria-label={language === 'km' ? 'ផ្នែកគណិតវិទ្យា' : 'Math Branch'}>
            {(
              [
                { id: 'all', km: 'ទាំងអស់', en: 'All' },
                { id: 'algebra', km: 'ពិជគណិត', en: 'Algebra' },
                { id: 'geometry', km: 'ធរណីមាត្រ', en: 'Geometry' },
              ] as const
            ).map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={mathBranch === cat.id}
                className={mathBranch === cat.id ? 'active' : ''}
                onClick={() => setMathBranch(cat.id)}
              >
                {language === 'km' ? cat.km : cat.en}
              </button>
            ))}
          </div>
        )}
      </div>

      <div
        className="card lesson-head"
        style={{
          marginBottom: 18,
          background: `linear-gradient(135deg, ${activeTint[0]}, transparent 70%)`,
        }}
      >
        <div className="row between wrap gap-2">
          <div className="row" style={{ gap: 14 }}>
            <span className="icon-square" style={{ width: 56, height: 56, borderRadius: 20 }}>
              <Icon className="w-7 h-7" />
            </span>
            <div>
              <span className="eyebrow">
                {mode === 'video'
                  ? language === 'km'
                    ? 'ជំហានទី ២ នៃ ២'
                    : 'Step 2 of 2'
                  : language === 'km'
                  ? 'ជំហានទី ២ នៃ ៣'
                  : 'Step 2 of 3'}{' '}
                · {language === 'km' ? activeSubjectMeta.nameKm : activeSubjectMeta.nameEn}
              </span>
              <h1 style={{ fontSize: 'clamp(1.5rem, 2.6vw, 2.2rem)', marginTop: 6 }}>
                {language === 'km' ? 'ជ្រើសរើសមេរៀន' : 'Choose a lesson'}
              </h1>
            </div>
          </div>

          <div className="col" style={{ gap: 6, minWidth: 180 }}>
            <div className="row between small">
              <span>{language === 'km' ? 'វឌ្ឍនភាព' : 'Progress'}</span>
              <b className="mono">
                <MathText text={`$${doneInSubject}/${rawLessons.length}$`} />
              </b>
            </div>
            <div className="progress">
              <span style={{ transform: `scaleX(${subjectRatio})` }} />
            </div>
          </div>
        </div>
      </div>

      <div className="lesson-grid">
        {filteredLessons.map((lesson, idx) => {
          const isDone = completedLessons.includes(lesson.id);
          const formulaCount =
            (lesson.formulas?.length || 0) + (personalFormulasByLesson[lesson.id] || 0);
          const exerciseCount = lesson.exercises?.length || 0;

          return (
            <Reveal key={lesson.id} delayMs={idx * 45} className="lesson-card glass">
              <button
                type="button"
                onClick={() => {
                  playSanctuaryChime('launch');
                  onSelectLesson(pickedSubjectId, lesson.id);
                }}
                className="row grow"
                style={{
                  border: 0,
                  background: 'transparent',
                  textAlign: 'left',
                  gap: 14,
                  padding: 0,
                  color: 'inherit',
                  width: '100%',
                }}
              >
                <span className="lesson-num mono">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <span className="col grow" style={{ gap: 4, minWidth: 0 }}>
                  <span className="tiny upper muted">
                    <MathText text={language === 'km' ? lesson.chapterKm : lesson.chapterEn} />
                    {lesson.mathCategory ? (
                      <>
                        {' · '}
                        {lesson.mathCategory === 'algebra'
                          ? language === 'km'
                            ? 'ពិជគណិត'
                            : 'Algebra'
                          : language === 'km'
                          ? 'ធរណីមាត្រ'
                          : 'Geometry'}
                      </>
                    ) : null}
                  </span>

                  <strong style={{ fontSize: '1rem' }}>
                    <MathText text={language === 'km' ? lesson.titleKm : lesson.titleEn} />
                  </strong>

                  <span className="small muted inline-flex items-center gap-2 flex-wrap">
                    {formulaCount > 0 && (
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="w-3 h-3" style={{ color: 'var(--accent-text)' }} />
                        <MathText text={`$${formulaCount}$`} />{' '}
                        {language === 'km' ? 'រូបមន្ត' : 'parts'}
                      </span>
                    )}
                    {exerciseCount > 0 && (
                      <span>
                        · <MathText text={`$${exerciseCount}$`} />{' '}
                        {language === 'km' ? 'លំហាត់គំរូ' : 'examples'}
                      </span>
                    )}
                    {isDone && (
                      <span className="inline-flex items-center gap-1 font-semibold" style={{ color: 'var(--accent-text)' }}>
                        · <CheckCircle2 className="w-3.5 h-3.5" />{' '}
                        {language === 'km' ? 'បានរៀនរួច' : 'Studied'}
                      </span>
                    )}
                  </span>
                </span>

                <ChevronRight className="w-4 h-4 lesson-icon-arrow shrink-0" />
              </button>
            </Reveal>
          );
        })}
      </div>

      {filteredLessons.length === 0 && (
        <div className="empty-state card mt-3">
          <p className="muted small">
            {language === 'km' ? 'មិនមានមេរៀនក្នុងផ្នែកនេះទេ។' : 'No lessons match this filter.'}
          </p>
        </div>
      )}
    </div>
  );
};
