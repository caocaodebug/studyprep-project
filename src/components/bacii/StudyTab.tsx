import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useApp, BaciiSubTab } from '../../context/AppContext';
import { ALL_EXTRACTED_LESSONS } from '../../data/extracted';
import { subjectsData } from '../../data/curriculum';
import {
  ExerciseItem,
  FormulaItem,
  StudyLesson,
  SubjectId,
  VariableDefinition,
} from '../../types';
import { MathText, toPlainText } from '../MathText';
import { PersonalFormulasCard } from './PersonalFormulasCard';
import { SubjectLessonPicker } from './SubjectLessonPicker';
import { upsertActiveSaveSlot, playSanctuaryChime } from '../../utils/sanctuaryEffects';
import {
  BookOpen,
  Sparkles,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Lightbulb,
  Target,
  AlertTriangle,
  Table as TableIcon,
  Check,
  Video,
  Trash2,
  Pencil,
} from 'lucide-react';

interface CombinedFormulaSlide {
  id: string;
  personalId?: string;
  kind: 'official' | 'personal';
  nameKm: string;
  nameEn: string;
  expression: string;
  explanationKm: string;
  explanationEn: string;
  howItWorksKm?: string;
  howItWorksEn?: string;
  variables?: VariableDefinition[];
  sourceLabel: string;
  sourceNote?: string;
  directExercise?: ExerciseItem;
  mediumExercise?: ExerciseItem;
  criticalExercise?: ExerciseItem;
}

interface Props {
  onNavigateTab: (tab: BaciiSubTab, subjectId?: SubjectId) => void;
}

export const StudyTab: React.FC<Props> = ({ onNavigateTab }) => {
  const {
    language,
    selectedSubjectId,
    setSelectedSubjectId,
    focusedLessonId,
    setFocusedLessonId,
    completedLessons,
    toggleLessonCompleted,
    customLessons,
    effectiveWeeklySchedule,
    scheduleConfig,
    personalFormulas,
    deletePersonalFormula,
  } = useApp();

  const [viewStage, setViewStage] = useState<'picker' | 'formulas' | 'detail'>('picker');
  const [pickerStep, setPickerStep] = useState<'subjects' | 'lessons'>('subjects');
  const [pickerSubjectId, setPickerSubjectId] = useState<SubjectId | null>(null);
  const [activeLessonId, setActiveLessonId] = useState<string>('');
  const [activeFormulaIndex, setActiveFormulaIndex] = useState<number>(0);
  const [editingPersonalFormulaId, setEditingPersonalFormulaId] = useState<string | null>(null);
  const personalComposerRef = useRef<HTMLDivElement>(null);

  const activeSubjectId: SubjectId = (selectedSubjectId as SubjectId) || 'math';
  const subjectMeta = subjectsData.find((s) => s.id === activeSubjectId) || subjectsData[0];

  const todayIdx = new Date().getDay();
  const todaySchedule =
    effectiveWeeklySchedule.find((d) => d.dayIndex === todayIdx) || effectiveWeeklySchedule[1];
  const schoolExamMode = scheduleConfig.schoolExamMode;

  const scheduledSubjectsToday: SubjectId[] = schoolExamMode.enabled
    ? [schoolExamMode.subjectId]
    : todaySchedule.isExamDay
    ? []
    : todaySchedule.slots.flatMap((s) => s.subjectIds);

  const subjectLessons = useMemo<StudyLesson[]>(() => {
    const base = ALL_EXTRACTED_LESSONS.filter((l) => l.subjectId === activeSubjectId).map(
      (lesson) => {
        const mergedItems = customLessons.filter(
          (cl) =>
            cl.subjectId === activeSubjectId &&
            cl.integrationMode === 'merge_lesson' &&
            cl.targetLessonId === lesson.id
        );
        if (mergedItems.length === 0) return lesson;

        const extraFormulas: FormulaItem[] = mergedItems.flatMap((m) => m.formulas || []);
        const extraExercises: ExerciseItem[] = mergedItems.flatMap((m) => m.exercises || []);
        const extraNotes = mergedItems
          .map((m) => (language === 'km' ? m.notesKm : m.notesEn))
          .filter(Boolean)
          .join(' · ');

        return {
          ...lesson,
          overviewKm: extraNotes
            ? `${lesson.overviewKm}\n\n[បន្ថែមពីឯកសារប្អូន៖ ${mergedItems
                .map((m) => m.notesKm)
                .join(' ')}]`
            : lesson.overviewKm,
          overviewEn: extraNotes
            ? `${lesson.overviewEn}\n\n[Integrated Study Material: ${mergedItems
                .map((m) => m.notesEn)
                .join(' ')}]`
            : lesson.overviewEn,
          formulas: [...(lesson.formulas || []), ...extraFormulas],
          exercises: [...(lesson.exercises || []), ...extraExercises],
        };
      }
    );

    const separateCustom: StudyLesson[] = customLessons
      .filter((cl) => cl.subjectId === activeSubjectId && cl.integrationMode === 'separate_lesson')
      .map((cl) => ({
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
      }));

    return [...base, ...separateCustom];
  }, [activeSubjectId, customLessons, language]);

  useEffect(() => {
    if (!focusedLessonId) return;
    const found =
      ALL_EXTRACTED_LESSONS.find((l) => l.id === focusedLessonId) ||
      customLessons.find((cl) => cl.id === focusedLessonId);
    if (found) {
      if (found.subjectId !== activeSubjectId) {
        setSelectedSubjectId(found.subjectId);
      }
      setActiveLessonId(found.id);
      setActiveFormulaIndex(0);
      setViewStage('formulas');
    }
    setFocusedLessonId(null);
  }, [focusedLessonId]);

  useEffect(() => {
    setActiveFormulaIndex(0);
  }, [activeLessonId]);

  const activeLesson =
    subjectLessons.find((l) => l.id === activeLessonId) || subjectLessons[0] || null;

  const personalFormulasByLesson = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const pf of personalFormulas) {
      const targetId =
        pf.lessonId === 'math-derivatives' || pf.lessonId === 'math-curve-sketching'
          ? 'math-derivatives-in-action'
          : pf.lessonId;
      counts[targetId] = (counts[targetId] || 0) + 1;
    }
    return counts;
  }, [personalFormulas]);

  const lessonPersonalFormulas = useMemo(
    () =>
      personalFormulas.filter(
        (pf) =>
          pf.lessonId === activeLesson?.id ||
          (activeLesson?.id === 'math-derivatives-in-action' &&
            (pf.lessonId === 'math-derivatives' || pf.lessonId === 'math-curve-sketching'))
      ),
    [personalFormulas, activeLesson?.id]
  );

  const combinedFormulaSlides = useMemo<CombinedFormulaSlide[]>(() => {
    const official: CombinedFormulaSlide[] = (activeLesson?.formulas || []).map((fm) => ({
      id: fm.id,
      kind: 'official',
      nameKm: fm.nameKm,
      nameEn: fm.nameEn,
      expression: fm.expression,
      explanationKm: fm.explanationKm,
      explanationEn: fm.explanationEn,
      variables: fm.variables,
      sourceLabel: fm.sourcePage || (language === 'km' ? 'ឯកសារមេរៀន' : 'Lesson Formula'),
      sourceNote: fm.sourceNote,
      directExercise: fm.directExercise,
      mediumExercise: fm.mediumExercise,
      criticalExercise: fm.criticalExercise,
    }));

    const personal: CombinedFormulaSlide[] = lessonPersonalFormulas.map((pf) => ({
      id: `pf-slide-${pf.id}`,
      personalId: pf.id,
      kind: 'personal',
      nameKm: pf.nameKm,
      nameEn: pf.nameEn,
      expression: pf.latexExpression,
      explanationKm: pf.meaningKm,
      explanationEn: pf.meaningEn,
      howItWorksKm: pf.howItWorksKm,
      howItWorksEn: pf.howItWorksEn,
      variables: pf.variables,
      sourceLabel: language === 'km' ? 'រូបមន្តផ្ទាល់ខ្លួន' : 'Personal Formula',
    }));

    return [...official, ...personal];
  }, [activeLesson?.formulas, lessonPersonalFormulas, language]);

  const safeFormulaIdx =
    combinedFormulaSlides.length > 0
      ? Math.min(activeFormulaIndex, combinedFormulaSlides.length - 1)
      : 0;
  const currentFormulaSlide = combinedFormulaSlides[safeFormulaIdx];

  useEffect(() => {
    if ((viewStage !== 'detail' && viewStage !== 'formulas') || !activeLesson) return;
    upsertActiveSaveSlot({
      subjectId: activeSubjectId,
      lessonId: activeLesson.id,
      lessonTitleKm: activeLesson.titleKm,
      lessonTitleEn: activeLesson.titleEn,
      formulaIndex: safeFormulaIdx,
      portal: 'bacii',
    });
  }, [
    viewStage,
    activeSubjectId,
    activeLesson?.id,
    activeLesson?.titleKm,
    activeLesson?.titleEn,
    safeFormulaIdx,
  ]);

  const handleEditPersonalSlide = (personalId: string) => {
    setEditingPersonalFormulaId(personalId);
    setViewStage('formulas');
    setTimeout(() => {
      personalComposerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
  };

  const handlePickLesson = (subId: SubjectId, lessonId: string) => {
    setSelectedSubjectId(subId);
    setActiveLessonId(lessonId);
    setActiveFormulaIndex(0);
    setViewStage('formulas');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePickFormula = (idx: number) => {
    playSanctuaryChime('launch');
    setActiveFormulaIndex(idx);
    setViewStage('detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderTierCollapsible = (
    ex: ExerciseItem,
    tierNum: 1 | 2 | 3
  ) => {
    const tierLabel =
      tierNum === 1
        ? language === 'km'
          ? 'កម្រិតទី ១ · ងាយ (អនុវត្តផ្ទាល់)'
          : 'Tier 1 · Direct formula'
        : tierNum === 2
        ? language === 'km'
          ? 'កម្រិតទី ២ · មធ្យម (ភ្ជាប់វិធានបន្ថែម)'
          : 'Tier 2 · Untold rule link'
        : language === 'km'
        ? 'កម្រិតទី ៣ · ពិបាក (វិភាគ BACII)'
        : 'Tier 3 · BACII synthesis';

    return (
      <details key={ex.id} className="tier">
        <summary>
          <span className="tier-badge">
            <MathText text={`$${tierNum}$`} />
          </span>
          <span className="grow">
            {tierLabel} — <MathText text={language === 'km' ? ex.titleKm : ex.titleEn} />
          </span>
          <span className="chev">
            <ChevronRight className="w-4 h-4" />
          </span>
        </summary>

        <div className="tier-body">
          <div className="small" style={{ whiteSpace: 'pre-line', lineHeight: 1.65 }}>
            <MathText text={language === 'km' ? ex.promptKm : ex.promptEn} />
          </div>
          <div className="small semibold mt-1">
            {language === 'km' ? 'ជំហានដំណោះស្រាយ៖' : 'Steps:'}
          </div>
          {(language === 'km' ? ex.stepsKm : ex.stepsEn).map((st, sIdx) => (
            <div key={sIdx} className="row" style={{ alignItems: 'flex-start', gap: 8 }}>
              <span className="tier-badge">
                <MathText text={`$${sIdx + 1}$`} />
              </span>
              <span className="small">
                <MathText text={st} />
              </span>
            </div>
          ))}
          <div className="answer-inline small">
            {language === 'km' ? 'ចម្លើយ៖ ' : 'Answer: '}
            <MathText text={language === 'km' ? ex.answerKm : ex.answerEn} />
          </div>
        </div>
      </details>
    );
  };

  const renderFormulaSlideArticle = (slide: CombinedFormulaSlide, idx: number, total: number) => (
    <article
      key={slide.id}
      className={`fcard glass ${slide.kind === 'personal' ? 'personal' : ''}`}
      style={{ width: '100%' }}
      aria-label={toPlainText(language === 'km' ? slide.nameKm : slide.nameEn)}
    >
      <div className="fcard-top">
        <div>
          {slide.kind === 'personal' && (
            <span className="eyebrow" style={{ marginBottom: 6 }}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'km' ? 'រូបមន្តផ្ទាល់ខ្លួន' : 'Personal Formula'}</span>
            </span>
          )}
          <h3>
            <MathText text={language === 'km' ? slide.nameKm : slide.nameEn} />
          </h3>
          <div className="tiny muted">
            {language === 'km' ? 'ផ្នែក' : 'Part'}{' '}
            <MathText text={`$${idx + 1} / ${total}$`} />
          </div>
        </div>

        <div className="row" style={{ gap: 6 }}>
          {slide.kind === 'personal' && slide.personalId && (
            <>
              <button
                type="button"
                className="btn-icon"
                style={{ width: 34, height: 34, minWidth: 34 }}
                onClick={() => handleEditPersonalSlide(slide.personalId!)}
                aria-label={language === 'km' ? 'កែសម្រួល' : 'Edit'}
              >
                <Pencil className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                className="btn-icon"
                style={{ width: 34, height: 34, minWidth: 34 }}
                onClick={() => void deletePersonalFormula(slide.personalId!)}
                aria-label={language === 'km' ? 'លុប' : 'Delete'}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </>
          )}
          <span className="chip mono">{slide.sourceLabel}</span>
        </div>
      </div>

      <div className="formula-stage">
        <MathText text={slide.expression} block />
      </div>

      <div className="col" style={{ gap: 6 }}>
        <p className="small semibold">
          <MathText text={language === 'km' ? slide.explanationKm : slide.explanationEn} />
        </p>
        {(slide.howItWorksKm || slide.howItWorksEn) && (
          <p className="small muted">
            <MathText
              text={
                language === 'km' ? slide.howItWorksKm || '' : slide.howItWorksEn || ''
              }
            />
          </p>
        )}
      </div>

      {slide.variables && slide.variables.length > 0 && (
        <div>
          <div className="tiny upper muted" style={{ marginBottom: 6 }}>
            {language === 'km' ? 'និមិត្តសញ្ញា និងអត្ថន័យ' : 'Variables'}
          </div>
          <table className="vtable">
            <thead>
              <tr>
                <th>{language === 'km' ? 'និមិត្តសញ្ញា' : 'Symbol'}</th>
                <th>{language === 'km' ? 'អត្ថន័យ' : 'Meaning'}</th>
                <th>{language === 'km' ? 'ឯកតា' : 'Unit'}</th>
              </tr>
            </thead>
            <tbody>
              {slide.variables.map((v, i) => (
                <tr key={i}>
                  <td>
                    <MathText text={v.symbol.includes('$') ? v.symbol : `$${v.symbol}$`} />
                  </td>
                  <td>
                    <MathText text={language === 'km' ? v.meaningKm : v.meaningEn} />
                  </td>
                  <td>{v.unit ? <MathText text={v.unit} /> : '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {(slide.directExercise || slide.mediumExercise || slide.criticalExercise) && (
        <div>
          <div className="tiny upper muted" style={{ marginBottom: 6 }}>
            {language === 'km'
              ? 'លំហាត់គំរូ ៣ កម្រិតប្រចាំរូបមន្តនេះ'
              : '3-Tier Practice Examples'}
          </div>
          <div className="tiers">
            {slide.directExercise && renderTierCollapsible(slide.directExercise, 1)}
            {slide.mediumExercise && renderTierCollapsible(slide.mediumExercise, 2)}
            {slide.criticalExercise && renderTierCollapsible(slide.criticalExercise, 3)}
          </div>
        </div>
      )}

      {slide.sourceNote && (
        <p className="tiny muted">
          * <MathText text={slide.sourceNote} />
        </p>
      )}
    </article>
  );

  // STAGE 1 & 2: Subject -> Lesson picker
  if (viewStage === 'picker' || !activeLesson) {
    return (
      <SubjectLessonPicker
        mode="study"
        language={language}
        completedLessons={completedLessons}
        customLessons={customLessons}
        scheduledSubjectsToday={scheduledSubjectsToday}
        todayLabel={
          !todaySchedule.isExamDay
            ? language === 'km'
              ? `កាលវិភាគថ្ងៃ${todaySchedule.dayNameKm}`
              : `${todaySchedule.dayNameEn} Schedule`
            : undefined
        }
        initialSubjectId={pickerSubjectId}
        initialStep={pickerStep}
        personalFormulasByLesson={personalFormulasByLesson}
        onSelectLesson={handlePickLesson}
      />
    );
  }

  const isLessonDone = completedLessons.includes(activeLesson.id);
  const officialFormulaCount = combinedFormulaSlides.filter((s) => s.kind === 'official').length;
  const personalFormulaCount = combinedFormulaSlides.filter((s) => s.kind === 'personal').length;

  // STAGE 4: Focused Single-Formula Detail Screen
  if (viewStage === 'detail' && currentFormulaSlide) {
    return (
      <div className="page-enter">
        {/* Sticky Detail Toolbar */}
        <div className="reader-toolbar glass no-print">
          <button
            type="button"
            onClick={() => {
              playSanctuaryChime('tab');
              setViewStage('formulas');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="btn btn-sm"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>{language === 'km' ? 'រូបមន្តទាំងអស់' : 'Back to formulas'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              playSanctuaryChime('tab');
              setPickerSubjectId(activeSubjectId);
              setPickerStep('lessons');
              setViewStage('picker');
            }}
            className="btn btn-sm btn-ghost"
          >
            {language === 'km' ? 'មេរៀន' : 'Lessons'}
          </button>

          <span className="grow" />

          <label className="row small" style={{ gap: 6 }}>
            <span className="muted nowrap hidden sm:inline">
              {language === 'km' ? 'ប្ដូររូបមន្ត' : 'Switch formula'}
            </span>
            <select
              aria-label={language === 'km' ? 'ជ្រើសរើសរូបមន្តផ្សេង' : 'Switch formula'}
              value={safeFormulaIdx}
              onChange={(e) => {
                playSanctuaryChime('tab');
                setActiveFormulaIndex(Number(e.target.value));
              }}
              className="field select"
              style={{ padding: '6px 30px 6px 12px', width: 'auto', maxWidth: 230 }}
            >
              {combinedFormulaSlides.map((fm, idx) => (
                <option key={fm.id} value={idx}>
                  {String(idx + 1).padStart(2, '0')}.{' '}
                  {toPlainText(language === 'km' ? fm.nameKm : fm.nameEn)}
                  {fm.kind === 'personal'
                    ? language === 'km'
                      ? ' (ផ្ទាល់ខ្លួន)'
                      : ' (Personal)'
                    : ''}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={() => {
              setFocusedLessonId(activeLesson.id);
              onNavigateTab('video', activeSubjectId);
            }}
            className="btn btn-sm btn-primary"
          >
            <Video className="w-3.5 h-3.5" />
            <span>{language === 'km' ? 'វីដេអូមេរៀន' : 'Lesson video'}</span>
          </button>
        </div>

        {/* Compact Context Header */}
        <section className="card" style={{ marginBottom: 16 }}>
          <div className="row between wrap gap-2">
            <div>
              <span className="eyebrow">
                {language === 'km' ? subjectMeta.nameKm : subjectMeta.nameEn} ·{' '}
                <MathText text={language === 'km' ? activeLesson.titleKm : activeLesson.titleEn} />
              </span>
              <div className="small muted mt-1">
                {language === 'km' ? 'កំពុងសិក្សារូបមន្តទី' : 'Studying formula'}{' '}
                <MathText text={`$${safeFormulaIdx + 1} / ${combinedFormulaSlides.length}$`} />
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                const wasDone = completedLessons.includes(activeLesson.id);
                if (!wasDone) playSanctuaryChime('complete');
                toggleLessonCompleted(activeLesson.id);
              }}
              className={`btn btn-sm ${isLessonDone ? 'btn-accent' : 'btn-primary'}`}
              aria-pressed={isLessonDone}
            >
              <Check className="w-3.5 h-3.5" />
              <span>
                {isLessonDone
                  ? language === 'km'
                    ? 'បានរៀនរួច'
                    : 'Studied'
                  : language === 'km'
                  ? 'គូសថាបានរៀន'
                  : 'Mark as studied'}
              </span>
            </button>
          </div>
        </section>

        {/* Focused Formula Card + Variables + 3-Tier Exercises */}
        <div className="col" style={{ gap: 14 }}>
          {renderFormulaSlideArticle(
            currentFormulaSlide,
            safeFormulaIdx,
            combinedFormulaSlides.length
          )}

          <div className="row between wrap gap-2 no-print">
            <button
              type="button"
              onClick={() => setActiveFormulaIndex((prev) => Math.max(0, prev - 1))}
              disabled={safeFormulaIdx === 0}
              className="btn"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>{language === 'km' ? 'រូបមន្តមុន' : 'Previous formula'}</span>
            </button>

            <div className="dots" role="tablist" aria-label="Formulas" style={{ marginTop: 0 }}>
              {combinedFormulaSlides.map((fm, idx) => (
                <button
                  key={fm.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === safeFormulaIdx}
                  onClick={() => setActiveFormulaIndex(idx)}
                  className={`dot ${idx === safeFormulaIdx ? 'active' : ''} ${
                    fm.kind === 'personal' ? 'personal' : ''
                  }`}
                  title={toPlainText(language === 'km' ? fm.nameKm : fm.nameEn)}
                >
                  <MathText text={`$${idx + 1}$`} />
                </button>
              ))}
            </div>

            {safeFormulaIdx < combinedFormulaSlides.length - 1 ? (
              <button
                type="button"
                onClick={() => setActiveFormulaIndex((prev) => prev + 1)}
                className="btn btn-primary"
              >
                <span>{language === 'km' ? 'រូបមន្តបន្ទាប់' : 'Next formula'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (!isLessonDone) {
                    playSanctuaryChime('complete');
                    toggleLessonCompleted(activeLesson.id);
                  }
                }}
                className="btn btn-accent"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{language === 'km' ? 'បញ្ចប់មេរៀន' : 'Finish lesson'}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  // STAGE 3: Dedicated Formula Selection Page for Selected Lesson (Existing + Personal Formulas)
  return (
    <div className="page-enter">
      {/* Sticky Formula Hub Toolbar */}
      <div className="reader-toolbar glass no-print">
        <button
          type="button"
          onClick={() => {
            playSanctuaryChime('tab');
            setPickerSubjectId(activeSubjectId);
            setPickerStep('lessons');
            setViewStage('picker');
          }}
          className="btn btn-sm"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>{language === 'km' ? 'មេរៀនទាំងអស់' : 'Back to lessons'}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            playSanctuaryChime('tab');
            setPickerSubjectId(null);
            setPickerStep('subjects');
            setViewStage('picker');
          }}
          className="btn btn-sm btn-ghost"
        >
          {language === 'km' ? 'មុខវិជ្ជា' : 'Back to subjects'}
        </button>

        <span className="grow" />

        <label className="row small" style={{ gap: 6 }}>
          <span className="muted nowrap hidden sm:inline">
            {language === 'km' ? 'ប្ដូរមេរៀន' : 'Switch lesson'}
          </span>
          <select
            aria-label={language === 'km' ? 'ជ្រើសរើសមេរៀនផ្សេង' : 'Switch lesson'}
            value={activeLesson.id}
            onChange={(e) => {
              playSanctuaryChime('tab');
              setActiveLessonId(e.target.value);
              setActiveFormulaIndex(0);
            }}
            className="field select"
            style={{ padding: '6px 30px 6px 12px', width: 'auto', maxWidth: 210 }}
          >
            {subjectLessons.map((l, idx) => (
              <option key={l.id} value={l.id}>
                {idx + 1}. {toPlainText(language === 'km' ? l.titleKm : l.titleEn)}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={() => {
            setFocusedLessonId(activeLesson.id);
            onNavigateTab('video', activeSubjectId);
          }}
          className="btn btn-sm btn-primary"
        >
          <Video className="w-3.5 h-3.5" />
          <span>{language === 'km' ? 'វីដេអូមេរៀន' : 'Lesson video'}</span>
        </button>
      </div>

      {/* Lesson Overview Card */}
      <section className="card lesson-head">
        <div className="row between wrap gap-2">
          <div>
            <span className="eyebrow">
              {language === 'km' ? 'ជំហានទី ៣ នៃ ៣' : 'Step 3 of 3'} ·{' '}
              {language === 'km' ? subjectMeta.nameKm : subjectMeta.nameEn} ·{' '}
              <MathText text={language === 'km' ? activeLesson.chapterKm : activeLesson.chapterEn} />
            </span>
            <h1 style={{ marginTop: 8 }}>
              <MathText text={language === 'km' ? activeLesson.titleKm : activeLesson.titleEn} />
            </h1>
          </div>

          <button
            type="button"
            onClick={() => {
              const wasDone = completedLessons.includes(activeLesson.id);
              if (!wasDone) playSanctuaryChime('complete');
              toggleLessonCompleted(activeLesson.id);
            }}
            className={`btn ${isLessonDone ? 'btn-accent' : 'btn-primary'}`}
            aria-pressed={isLessonDone}
          >
            <span
              className="check-btn on"
              style={{
                width: 24,
                height: 24,
                minWidth: 24,
                background: isLessonDone ? 'rgba(255,255,255,0.25)' : 'var(--ink-soft)',
              }}
            >
              {isLessonDone ? <Check className="w-3.5 h-3.5" /> : null}
            </span>
            <span>
              {isLessonDone
                ? language === 'km'
                  ? 'បានរៀនរួច'
                  : 'Studied'
                : language === 'km'
                ? 'គូសថាបានរៀន'
                : 'Mark as studied'}
            </span>
          </button>
        </div>

        <p className="small" style={{ whiteSpace: 'pre-line', lineHeight: 1.7 }}>
          <MathText text={language === 'km' ? activeLesson.overviewKm : activeLesson.overviewEn} />
        </p>

        <div className="source-notes">
          <div className="row" style={{ fontWeight: 700, gap: 6 }}>
            <FileText className="w-4 h-4" />
            <span>{language === 'km' ? 'ឯកសារយោងដើម' : 'Source notes'}</span>
          </div>
          <div className="small muted">
            {activeLesson.sourceFileName} ({activeLesson.sourcePages})
          </div>
          {activeLesson.sourceFileUrl && (
            <div>
              <a
                href={activeLesson.sourceFileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-btn"
                style={{ color: 'var(--accent-text)' }}
              >
                {language === 'km'
                  ? `បើកឯកសារដើម (${activeLesson.sourceFileName})`
                  : `Open Original PDF (${activeLesson.sourceFileName})`}
              </a>
            </div>
          )}

          {activeLesson.sourceAnomalies && activeLesson.sourceAnomalies.length > 0 && (
            <div className="source-notes errata mt-1">
              <div className="row" style={{ fontWeight: 700, gap: 6 }}>
                <AlertTriangle className="w-4 h-4" />
                <span>
                  {language === 'km'
                    ? 'កំណត់សម្គាល់តម្លាភាពពីឯកសារ PDF ដើម'
                    : 'Verified Source PDF Notes & Errata'}
                </span>
              </div>
              {activeLesson.sourceAnomalies.map((note, idx) => (
                <div key={idx} className="small">
                  · <MathText text={note} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Dedicated Formula Selection Page Section */}
      <section className="section">
        <div className="section-head wrap">
          <div>
            <h2>
              {language === 'km' ? 'ជ្រើសរើសរូបមន្តសិក្សា' : 'Choose a formula'}
            </h2>
            <div className="row wrap mt-1" style={{ gap: 6 }}>
              <span className="chip">
                {language === 'km' ? 'រូបមន្តមេរៀន៖ ' : 'Core: '}
                <MathText text={`$${officialFormulaCount}$`} />
              </span>
              <span className="chip coral">
                <Sparkles className="w-3 h-3" />
                <span>
                  {language === 'km' ? 'រូបមន្តផ្ទាល់ខ្លួន៖ ' : 'Personal: '}
                  <MathText text={`$${personalFormulaCount}$`} />
                </span>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              personalComposerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
            }
            className="btn btn-sm"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {language === 'km' ? '+ បន្ថែមរូបមន្តផ្ទាល់ខ្លួន' : '+ Add personal formula'}
            </span>
          </button>
        </div>

        {combinedFormulaSlides.length > 0 ? (
          <div className="formula-pick-grid">
            {combinedFormulaSlides.map((slide, idx) => {
              const tierCount = [
                slide.directExercise,
                slide.mediumExercise,
                slide.criticalExercise,
              ].filter(Boolean).length;

              return (
                <div
                  key={slide.id}
                  className={`formula-pick-card glass ${slide.kind === 'personal' ? 'personal' : ''}`}
                >
                  <div className="row between wrap" style={{ gap: 8 }}>
                    <div className="row" style={{ gap: 8 }}>
                      <span
                        className="lesson-num mono"
                        style={{ fontSize: '1.25rem', minWidth: 32 }}
                      >
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      {slide.kind === 'personal' ? (
                        <span className="chip coral">
                          <Sparkles className="w-3 h-3" />
                          <span>{language === 'km' ? 'ផ្ទាល់ខ្លួន' : 'Personal'}</span>
                        </span>
                      ) : (
                        <span className="chip mono">{slide.sourceLabel}</span>
                      )}
                    </div>

                    {slide.kind === 'personal' && slide.personalId && (
                      <div className="row" style={{ gap: 4 }}>
                        <button
                          type="button"
                          className="btn-icon"
                          style={{ width: 32, height: 32, minWidth: 32 }}
                          onClick={() => handleEditPersonalSlide(slide.personalId!)}
                          aria-label={language === 'km' ? 'កែសម្រួល' : 'Edit'}
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          className="btn-icon"
                          style={{ width: 32, height: 32, minWidth: 32 }}
                          onClick={() => void deletePersonalFormula(slide.personalId!)}
                          aria-label={language === 'km' ? 'លុប' : 'Delete'}
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePickFormula(idx)}
                    className="col"
                    style={{
                      border: 0,
                      background: 'transparent',
                      padding: 0,
                      textAlign: 'left',
                      color: 'inherit',
                      gap: 10,
                      width: '100%',
                      flex: 1,
                    }}
                  >
                    <h3 style={{ fontSize: '1.08rem' }}>
                      <MathText text={language === 'km' ? slide.nameKm : slide.nameEn} />
                    </h3>

                    <div className="formula-pick-preview" style={{ width: '100%' }}>
                      <MathText text={slide.expression} block />
                    </div>

                    <p className="small muted line-clamp-2">
                      <MathText
                        text={language === 'km' ? slide.explanationKm : slide.explanationEn}
                      />
                    </p>

                    <div
                      className="row between wrap"
                      style={{ marginTop: 'auto', width: '100%', paddingTop: 4 }}
                    >
                      <span className="tiny muted inline-flex items-center gap-2 flex-wrap">
                        {slide.variables && slide.variables.length > 0 && (
                          <span>
                            <MathText text={`$${slide.variables.length}$`} />{' '}
                            {language === 'km' ? 'និមិត្តសញ្ញា' : 'vars'}
                          </span>
                        )}
                        {tierCount > 0 && (
                          <span>
                            · <MathText text={`$${tierCount}$`} />{' '}
                            {language === 'km' ? 'លំហាត់គំរូ' : 'examples'}
                          </span>
                        )}
                      </span>

                      <span
                        className="small semibold inline-flex items-center gap-1"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        <span>{language === 'km' ? 'បើករូបមន្ត' : 'Open formula'}</span>
                        <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="card empty-state">
            <BookOpen className="w-7 h-7 text-[var(--muted)]" />
            <p className="small muted">
              {language === 'km'
                ? 'មេរៀននេះផ្តោតលើខ្លឹមសារសង្ខេប តារាង និងលំហាត់គំរូខាងក្រោម។ អ្នកក៏អាចបន្ថែមរូបមន្តផ្ទាល់ខ្លួនខាងក្រោមបានដែរ។'
                : 'This lesson focuses on the summary notes, strategies, and exercises below. You can also add a personal formula below.'}
            </p>
          </div>
        )}
      </section>

      {/* Personal Formulas Composer */}
      <div ref={personalComposerRef}>
        <PersonalFormulasCard
          lessonId={activeLesson.id}
          lessonTitle={language === 'km' ? activeLesson.titleKm : activeLesson.titleEn}
          subjectId={activeSubjectId}
          subjectName={subjectMeta.nameEn}
          externalEditFormulaId={editingPersonalFormulaId}
          onClearExternalEdit={() => setEditingPersonalFormulaId(null)}
        />
      </div>

      {/* Summary Notes */}
      {activeLesson.summaryNotes && activeLesson.summaryNotes.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2>
              {language === 'km'
                ? 'ខ្លឹមសារសង្ខេប និងគន្លឹះសំខាន់ៗ'
                : 'Summary Notes & Key Concepts'}
            </h2>
          </div>
          <div className="prog-grid">
            {activeLesson.summaryNotes.map((note) => (
              <div key={note.id} className="card">
                <h3 className="card-title">
                  <MathText text={language === 'km' ? note.headingKm : note.headingEn} />
                </h3>
                <ul className="col mt-2" style={{ paddingLeft: 18, gap: 6 }}>
                  {(language === 'km' ? note.pointsKm : note.pointsEn).map((pt, i) => (
                    <li key={i} className="small muted">
                      <MathText text={pt} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Tips & BACII Exam Strategies */}
      {((activeLesson.tipsAndTricksKm && activeLesson.tipsAndTricksKm.length > 0) ||
        (activeLesson.tipsAndTricksEn && activeLesson.tipsAndTricksEn.length > 0) ||
        (activeLesson.examStrategiesKm && activeLesson.examStrategiesKm.length > 0) ||
        (activeLesson.examStrategiesEn && activeLesson.examStrategiesEn.length > 0)) && (
        <section className="section">
          <div className="section-head">
            <h2>
              {language === 'km'
                ? 'គន្លឹះរហ័ស & យុទ្ធសាស្ត្រប្រឡងបាក់ឌុប'
                : 'Study tips & Exam strategy'}
            </h2>
          </div>
          <div className="prog-grid">
            {((activeLesson.tipsAndTricksKm && activeLesson.tipsAndTricksKm.length > 0) ||
              (activeLesson.tipsAndTricksEn && activeLesson.tipsAndTricksEn.length > 0)) && (
              <div className="card">
                <div className="row" style={{ gap: 8 }}>
                  <Lightbulb className="w-4 h-4" style={{ color: 'var(--accent-text)' }} />
                  <h3 className="card-title">
                    {language === 'km' ? 'គន្លឹះ និងតិចនិករហ័ស' : 'Shortcuts & Tips'}
                  </h3>
                </div>
                <ul className="col mt-2" style={{ paddingLeft: 18, gap: 8 }}>
                  {(language === 'km'
                    ? activeLesson.tipsAndTricksKm || []
                    : activeLesson.tipsAndTricksEn || []
                  ).map((tip, i) => (
                    <li key={i} className="small">
                      <MathText text={tip} />
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {((activeLesson.examStrategiesKm && activeLesson.examStrategiesKm.length > 0) ||
              (activeLesson.examStrategiesEn && activeLesson.examStrategiesEn.length > 0)) && (
              <div className="card">
                <div className="row" style={{ gap: 8 }}>
                  <Target className="w-4 h-4" style={{ color: 'var(--accent-text)' }} />
                  <h3 className="card-title">
                    {language === 'km' ? 'យុទ្ធសាស្ត្រប្រឡងបាក់ឌុប' : 'BACII Exam Strategy'}
                  </h3>
                </div>
                <ul className="col mt-2" style={{ paddingLeft: 18, gap: 8 }}>
                  {(language === 'km'
                    ? activeLesson.examStrategiesKm || []
                    : activeLesson.examStrategiesEn || []
                  ).map((str, i) => (
                    <li key={i} className="small">
                      <MathText text={str} />
                    </li>
                  ))}
                </ul>
                <div className="row wrap mt-2">
                  <span className="chip">{language === 'km' ? subjectMeta.nameKm : subjectMeta.nameEn}</span>
                  <span className="chip">
                    <MathText text={`$${subjectMeta.id === 'math' ? 125 : subjectMeta.id === 'english' ? 50 : 75}$`} />{' '}
                    {language === 'km' ? 'ពិន្ទុ' : 'pts'}
                  </span>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Reference Tables */}
      {activeLesson.referenceTables && activeLesson.referenceTables.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2 className="row" style={{ gap: 8 }}>
              <TableIcon className="w-4 h-4" style={{ color: 'var(--accent-text)' }} />
              <span>{language === 'km' ? 'តារាងឧបសម្ព័ន្ធយោង' : 'Reference Tables'}</span>
            </h2>
          </div>
          <div className="col" style={{ gap: 14 }}>
            {activeLesson.referenceTables.map((tbl) => (
              <div key={tbl.id} className="card">
                <div className="row between mb-2">
                  <strong className="small">
                    <MathText text={language === 'km' ? tbl.titleKm : tbl.titleEn} />
                  </strong>
                  <span className="tiny mono muted">{tbl.sourcePage}</span>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="vtable">
                    <thead>
                      <tr>
                        {tbl.headers.map((h, i) => (
                          <th key={i}>
                            <MathText text={h} />
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {tbl.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx}>
                              <MathText text={cell} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Static Curriculum Lesson Exercises (No AI Exercise Generator) */}
      {activeLesson.exercises && activeLesson.exercises.length > 0 && (
        <section className="section">
          <div className="section-head">
            <h2>{language === 'km' ? 'លំហាត់គំរូក្នុងមេរៀន' : 'Textbook Lesson Exercises'}</h2>
          </div>
          <div className="tiers">
            {activeLesson.exercises.map((ex, idx) => (
              <details key={ex.id} className="tier">
                <summary>
                  <span className="tier-badge">
                    <MathText text={`$${idx + 1}$`} />
                  </span>
                  <span className="grow">
                    <MathText text={language === 'km' ? ex.titleKm : ex.titleEn} />
                  </span>
                  <span className="chip">{ex.difficulty}</span>
                  <span className="chev">
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </summary>
                <div className="tier-body">
                  <div className="small" style={{ whiteSpace: 'pre-line', lineHeight: 1.65 }}>
                    <MathText text={language === 'km' ? ex.promptKm : ex.promptEn} />
                  </div>
                  {(language === 'km' ? ex.stepsKm : ex.stepsEn).map((st, sIdx) => (
                    <div key={sIdx} className="row" style={{ alignItems: 'flex-start', gap: 8 }}>
                      <span className="tier-badge">
                        <MathText text={`$${sIdx + 1}$`} />
                      </span>
                      <span className="small">
                        <MathText text={st} />
                      </span>
                    </div>
                  ))}
                  <div className="answer-inline small">
                    {language === 'km' ? 'ចម្លើយ៖ ' : 'Answer: '}
                    <MathText text={language === 'km' ? ex.answerKm : ex.answerEn} />
                  </div>
                </div>
              </details>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
