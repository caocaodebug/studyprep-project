import React, { useState, useMemo, useEffect, useRef } from 'react';
import { useApp, BaciiSubTab } from '../../context/AppContext';
import { ALL_EXTRACTED_LESSONS } from '../../data/extracted';
import { subjectsData } from '../../data/curriculum';
import {
  ExerciseItem,
  FormulaItem,
  LessonVideoCandidate,
  LessonVideoData,
  StudyLesson,
  SubjectId,
  VariableDefinition,
} from '../../types';
import { MathText, toPlainText } from '../MathText';
import { PersonalFormulasCard } from './PersonalFormulasCard';
import { upsertActiveSaveSlot, playSanctuaryChime } from '../../utils/sanctuaryEffects';
import {
  BookOpen,
  Lock,
  Flame,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ChevronLeft,
  ChevronRight,
  FileText,
  Lightbulb,
  Target,
  AlertTriangle,
  Loader2,
  PlusCircle,
  Table as TableIcon,
  Check,
  Layers,
  LayoutList,
  Brain,
  Zap,
  Compass,
  Video,
  RefreshCw,
  BookmarkPlus,
  Trash2,
  ShieldCheck,
  ListVideo,
  Search,
  Hash,
  Pencil,
} from 'lucide-react';

const LOCAL_AI_EXERCISES_KEY = 'bacii_master_lesson_ai_exercises_v1';
const LOCAL_PF_SLIDE_EXERCISES_KEY = 'study_master_pf_slide_exercises_v1';
const LOCAL_LESSON_VIDEOS_KEY = 'bacii_master_lesson_videos_v1';

interface GeneratedLessonExercise extends ExerciseItem {
  styleUsed?: string;
  groundedFormulas?: string[];
}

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
    saveToExerciseHelper,
  } = useApp();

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

  // Math Mini Category Filter (ពិជគណិត Algebra vs ធរណីមាត្រ Geometry)
  const [mathCategoryFilter, setMathCategoryFilter] = useState<'all' | 'algebra' | 'geometry'>('all');

  // Merge original verified lessons + custom uploaded lessons (both separate & merged)
  const allSubjectLessons = useMemo<StudyLesson[]>(() => {
    const base = ALL_EXTRACTED_LESSONS.filter((l) => l.subjectId === activeSubjectId).map((lesson) => {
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
          ? `${lesson.overviewKm}\n\n[បន្ថែមពីឯកសារប្អូន៖ ${mergedItems.map((m) => m.notesKm).join(' ')}]`
          : lesson.overviewKm,
        overviewEn: extraNotes
          ? `${lesson.overviewEn}\n\n[Integrated Study Material: ${mergedItems.map((m) => m.notesEn).join(' ')}]`
          : lesson.overviewEn,
        formulas: [...(lesson.formulas || []), ...extraFormulas],
        exercises: [...(lesson.exercises || []), ...extraExercises],
      };
    });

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

  // Apply Math mini-bar category filter when active subject is Math
  const mergedLessons = useMemo<StudyLesson[]>(() => {
    if (activeSubjectId !== 'math' || mathCategoryFilter === 'all') {
      return allSubjectLessons;
    }
    return allSubjectLessons.filter((l) => l.mathCategory === mathCategoryFilter);
  }, [activeSubjectId, allSubjectLessons, mathCategoryFilter]);

  const [activeLessonId, setActiveLessonId] = useState<string>(() => mergedLessons[0]?.id || '');
  const [lessonSubTab, setLessonSubTab] = useState<'summary' | 'video'>('summary');
  const [activeFormulaIndex, setActiveFormulaIndex] = useState<number>(0);
  const [formulaViewMode, setFormulaViewMode] = useState<'slide' | 'list'>('slide');
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});
  const [savedHelperIds, setSavedHelperIds] = useState<Record<string, boolean>>({});

  const [aiGeneratedExercises, setAiGeneratedExercises] = useState<Record<string, GeneratedLessonExercise[]>>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_AI_EXERCISES_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [usedStylesByLesson, setUsedStylesByLesson] = useState<Record<string, string[]>>({});
  const [isGeneratingEx, setIsGeneratingEx] = useState(false);
  const [genError, setGenError] = useState<string | null>(null);

  // Per-personal-formula slide practice pair + external edit trigger
  const [personalSlideExercises, setPersonalSlideExercises] = useState<
    Record<string, { direct?: ExerciseItem; critical?: ExerciseItem }>
  >(() => {
    try {
      const saved = localStorage.getItem(LOCAL_PF_SLIDE_EXERCISES_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [generatingPersonalFocusId, setGeneratingPersonalFocusId] = useState<string | null>(null);
  const [personalFocusError, setPersonalFocusError] = useState<string | null>(null);
  const [editingPersonalFormulaId, setEditingPersonalFormulaId] = useState<string | null>(null);
  const personalComposerRef = useRef<HTMLDivElement>(null);

  const [lessonVideos, setLessonVideos] = useState<Record<string, LessonVideoData>>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_LESSON_VIDEOS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });
  const [selectedVideoByLesson, setSelectedVideoByLesson] = useState<Record<string, LessonVideoCandidate>>({});
  const [videoSearchMode, setVideoSearchMode] = useState<'video' | 'playlist'>('video');
  const [videoSearchPrefix, setVideoSearchPrefix] = useState<'auto' | 'bacii' | 'grade12'>('auto');
  const [videoPartInput, setVideoPartInput] = useState<string>('');
  const [activeVideoPart, setActiveVideoPart] = useState<number | null>(null);
  const [isLoadingVideo, setIsLoadingVideo] = useState(false);
  const [videoError, setVideoError] = useState<string | null>(null);

  const getVideoCacheKey = (
    lessonId: string,
    mode: 'video' | 'playlist' = videoSearchMode,
    prefix: 'auto' | 'bacii' | 'grade12' = videoSearchPrefix,
    partNum: number | null = activeVideoPart
  ) => `${lessonId}__${mode}__${prefix}__${partNum ?? 'all'}`;

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_AI_EXERCISES_KEY, JSON.stringify(aiGeneratedExercises));
    } catch {}
  }, [aiGeneratedExercises]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_PF_SLIDE_EXERCISES_KEY, JSON.stringify(personalSlideExercises));
    } catch {}
  }, [personalSlideExercises]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_LESSON_VIDEOS_KEY, JSON.stringify(lessonVideos));
    } catch {}
  }, [lessonVideos]);

  useEffect(() => {
    if (focusedLessonId && mergedLessons.some((l) => l.id === focusedLessonId)) {
      setActiveLessonId(focusedLessonId);
      setFocusedLessonId(null);
    } else if (!mergedLessons.some((l) => l.id === activeLessonId)) {
      setActiveLessonId(mergedLessons[0]?.id || '');
    }
    setGenError(null);
  }, [activeSubjectId, mergedLessons, focusedLessonId]);

  // Reset slide index, part filter, & clear video error when switching lessons
  useEffect(() => {
    setActiveFormulaIndex(0);
    setVideoError(null);
    setPersonalFocusError(null);
    setVideoPartInput('');
    setActiveVideoPart(null);
  }, [activeLessonId]);

  const activeLesson = mergedLessons.find((l) => l.id === activeLessonId) || mergedLessons[0];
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
      criticalExercise: fm.criticalExercise,
    }));

    const personal: CombinedFormulaSlide[] = lessonPersonalFormulas.map((pf) => {
      const pair = personalSlideExercises[pf.id];
      return {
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
        directExercise: pair?.direct,
        criticalExercise: pair?.critical,
      };
    });

    return [...official, ...personal];
  }, [activeLesson?.formulas, lessonPersonalFormulas, personalSlideExercises, language]);

  const safeFormulaIdx =
    combinedFormulaSlides.length > 0
      ? Math.min(activeFormulaIndex, combinedFormulaSlides.length - 1)
      : 0;
  const currentFormulaSlide = combinedFormulaSlides[safeFormulaIdx];

  // Auto-sync Study Bookmark Save Slot 1 with current lesson & formula slide
  useEffect(() => {
    if (!activeLesson) return;
    upsertActiveSaveSlot({
      subjectId: activeSubjectId,
      lessonId: activeLesson.id,
      lessonTitleKm: activeLesson.titleKm,
      lessonTitleEn: activeLesson.titleEn,
      formulaIndex: safeFormulaIdx,
      portal: 'bacii',
    });
  }, [
    activeSubjectId,
    activeLesson?.id,
    activeLesson?.titleKm,
    activeLesson?.titleEn,
    safeFormulaIdx,
  ]);

  const fetchLessonVideo = async (
    lesson: StudyLesson,
    forceRefresh = false,
    overrides?: {
      mode?: 'video' | 'playlist';
      prefix?: 'auto' | 'bacii' | 'grade12';
      partNumber?: number | null;
    }
  ) => {
    if (!lesson) return;
    const targetMode = overrides?.mode ?? videoSearchMode;
    const targetPrefix = overrides?.prefix ?? videoSearchPrefix;
    const targetPart = overrides && 'partNumber' in overrides ? (overrides.partNumber ?? null) : activeVideoPart;
    const cacheKey = getVideoCacheKey(lesson.id, targetMode, targetPrefix, targetPart);

    if (!forceRefresh && lessonVideos[cacheKey]) {
      return;
    }
    setIsLoadingVideo(true);
    setVideoError(null);
    try {
      const currentData = lessonVideos[cacheKey];
      const excludeVideoIds =
        forceRefresh && currentData
          ? [currentData.primaryVideo.videoId, ...currentData.alternatives.map((a) => a.videoId)]
          : [];
      const resp = await fetch('/api/ai/lesson-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonId: lesson.id,
          subjectId: lesson.subjectId,
          lessonTitleKm: lesson.titleKm,
          lessonTitleEn: lesson.titleEn,
          overviewEn: lesson.overviewEn,
          mode: targetMode,
          searchPrefix: targetPrefix,
          partNumber: targetPart,
          forceRefresh,
          excludeVideoIds,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Could not locate a verified video for this lesson.');
      }
      setLessonVideos((prev) => ({ ...prev, [cacheKey]: data }));
      setSelectedVideoByLesson((prev) => ({ ...prev, [cacheKey]: data.primaryVideo }));
    } catch (err) {
      setVideoError(err instanceof Error ? err.message : 'Failed to load lesson video.');
    } finally {
      setIsLoadingVideo(false);
    }
  };

  useEffect(() => {
    if (!activeLesson || lessonSubTab !== 'video' || isLoadingVideo) return;
    const cacheKey = getVideoCacheKey(activeLesson.id, videoSearchMode, videoSearchPrefix, activeVideoPart);
    if (!lessonVideos[cacheKey]) {
      void fetchLessonVideo(activeLesson, false, {
        mode: videoSearchMode,
        prefix: videoSearchPrefix,
        partNumber: activeVideoPart,
      });
    }
  }, [lessonSubTab, activeLesson?.id, videoSearchMode, videoSearchPrefix, activeVideoPart]);

  const applyCustomPartSearch = (partVal: number | null) => {
    if (!activeLesson) return;
    const normalized = partVal !== null && partVal >= 1 ? Math.min(50, Math.round(partVal)) : null;
    setActiveVideoPart(normalized);
    setVideoPartInput(normalized !== null ? String(normalized) : '');
    const cacheKey = getVideoCacheKey(activeLesson.id, videoSearchMode, videoSearchPrefix, normalized);
    if (!lessonVideos[cacheKey]) {
      void fetchLessonVideo(activeLesson, false, {
        mode: videoSearchMode,
        prefix: videoSearchPrefix,
        partNumber: normalized,
      });
    }
  };

  const handleToggleSolution = (exId: string) => {
    setRevealedSolutions((prev) => ({ ...prev, [exId]: !prev[exId] }));
  };

  const handleGenerateMoreExercises = async () => {
    if (!activeLesson) return;
    setIsGeneratingEx(true);
    setGenError(null);
    try {
      const prevForLesson = aiGeneratedExercises[activeLesson.id] || [];
      const trackedStyles = usedStylesByLesson[activeLesson.id] || [];
      const resp = await fetch('/api/ai/study-exercises', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectId: activeSubjectId,
          lessonTitleEn: activeLesson.titleEn,
          lessonTitleKm: activeLesson.titleKm,
          overviewEn: activeLesson.overviewEn,
          overviewKm: activeLesson.overviewKm,
          formulas: (activeLesson.formulas || []).map((f) => ({
            nameEn: f.nameEn,
            expression: f.expression,
            explanationEn: f.explanationEn,
          })),
          personalFormulas: lessonPersonalFormulas.map((pf) => ({
            nameEn: pf.nameEn,
            latexExpression: pf.latexExpression,
            meaningEn: pf.meaningEn,
            howItWorksEn: pf.howItWorksEn,
          })),
          summaryNotes: (activeLesson.summaryNotes || []).map((n) => ({
            headingEn: n.headingEn,
            pointsEn: n.pointsEn,
          })),
          existingExercises: (activeLesson.exercises || []).map((e) => ({
            titleEn: e.titleEn,
            promptEn: e.promptEn,
          })),
          previousStyles: trackedStyles,
          previousTitles: prevForLesson.map((e) => e.titleEn),
          count: 2,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Could not generate additional exercises.');
      }
      const mapped: GeneratedLessonExercise[] = (data.exercises || []).map((ex: any, i: number) => ({
        ...ex,
        id: `ai-ex-${activeLesson.id}-${Date.now()}-${i}`,
        sourcePage: `BACII Smart Generator · ${activeLesson.titleEn}`,
        isOriginalFromPdf: false,
      }));
      const newStyles = mapped.map((m) => m.styleUsed).filter((s): s is string => Boolean(s));
      setUsedStylesByLesson((prev) => ({
        ...prev,
        [activeLesson.id]: data.exhaustedCycleReset
          ? newStyles
          : Array.from(new Set([...(prev[activeLesson.id] || []), ...newStyles])),
      }));
      setAiGeneratedExercises((prev) => ({
        ...prev,
        [activeLesson.id]: [...mapped, ...(prev[activeLesson.id] || [])],
      }));
    } catch (err) {
      setGenError(err instanceof Error ? err.message : 'Failed to generate practice exercises.');
    } finally {
      setIsGeneratingEx(false);
    }
  };

  const handleDeleteGeneratedExercise = (lessonId: string, exId: string) => {
    setAiGeneratedExercises((prev) => ({
      ...prev,
      [lessonId]: (prev[lessonId] || []).filter((item) => item.id !== exId),
    }));
  };

  const handleSaveExerciseToHelper = async (ex: GeneratedLessonExercise, lesson: StudyLesson) => {
    await saveToExerciseHelper({
      exerciseText: language === 'km' ? `${ex.titleKm}\n${ex.promptKm}` : `${ex.titleEn}\n${ex.promptEn}`,
      subjectHint: lesson.subjectId,
      detectedTopicKm: ex.titleKm || lesson.titleKm,
      detectedTopicEn: ex.titleEn || lesson.titleEn,
      essentialStepsKm: ex.stepsKm || [],
      essentialStepsEn: ex.stepsEn || [],
      finalAnswerKm: ex.answerKm || '',
      finalAnswerEn: ex.answerEn || '',
      sourceLessonTitle: language === 'km' ? lesson.titleKm : lesson.titleEn,
    });
    setSavedHelperIds((prev) => ({ ...prev, [ex.id]: true }));
  };

  const handleGeneratePersonalSlidePractice = async (slide: CombinedFormulaSlide) => {
    if (!activeLesson || !slide.personalId) return;
    setGeneratingPersonalFocusId(slide.personalId);
    setPersonalFocusError(null);
    try {
      const resp = await fetch('/api/ai/study-exercises', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectId: activeSubjectId,
          lessonTitleEn: activeLesson.titleEn,
          lessonTitleKm: activeLesson.titleKm,
          overviewEn: activeLesson.overviewEn,
          overviewKm: activeLesson.overviewKm,
          formulas: (activeLesson.formulas || []).map((f) => ({
            nameEn: f.nameEn,
            expression: f.expression,
            explanationEn: f.explanationEn,
          })),
          personalFormulas: lessonPersonalFormulas.map((pf) => ({
            nameEn: pf.nameEn,
            latexExpression: pf.latexExpression,
            meaningEn: pf.meaningEn,
            howItWorksEn: pf.howItWorksEn,
          })),
          summaryNotes: (activeLesson.summaryNotes || []).map((n) => ({
            headingEn: n.headingEn,
            pointsEn: n.pointsEn,
          })),
          focusFormula: {
            nameEn: slide.nameEn,
            expression: slide.expression,
            explanationEn: `${slide.explanationEn} ${slide.howItWorksEn || ''}`.trim(),
          },
          count: 2,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Could not generate practice exercises for this formula.');
      }
      const items: ExerciseItem[] = (data.exercises || []).map((ex: any, i: number) => ({
        ...ex,
        id: `pf-ex-${slide.personalId}-${Date.now()}-${i}`,
        sourcePage: slide.sourceLabel,
        isOriginalFromPdf: false,
      }));
      setPersonalSlideExercises((prev) => ({
        ...prev,
        [slide.personalId!]: {
          direct: items[0],
          critical: items[1],
        },
      }));
    } catch (err) {
      setPersonalFocusError(
        err instanceof Error ? err.message : 'Failed to generate formula practice.'
      );
    } finally {
      setGeneratingPersonalFocusId(null);
    }
  };

  const handleEditPersonalSlide = (personalId: string) => {
    setEditingPersonalFormulaId(personalId);
    setTimeout(() => {
      personalComposerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  const renderPairedExerciseBox = (
    ex: ExerciseItem,
    styleKind: 'direct' | 'critical'
  ) => {
    const showSol = Boolean(revealedSolutions[ex.id]);
    const isDirect = styleKind === 'direct';

    return (
      <div
        key={ex.id}
        className={`rounded-2xl border p-4 sm:p-5 space-y-3 transition-all ${
          isDirect
            ? 'theme-surface border-emerald-500/35'
            : 'theme-surface border-amber-500/40'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
                isDirect
                  ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                  : 'bg-amber-100 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300'
              }`}
            >
              {isDirect ? <Zap className="w-4 h-4" /> : <Brain className="w-4 h-4" />}
            </span>
            <div>
              <div
                className={`text-[10px] font-bold uppercase tracking-wider ${
                  isDirect ? 'text-emerald-700 dark:text-emerald-300' : 'text-amber-700 dark:text-amber-300'
                }`}
              >
                {isDirect
                  ? language === 'km'
                    ? 'រចនាបថទី១ · អនុវត្តផ្ទាល់តាមរូបមន្ត'
                    : 'Style 1 · Direct Formula Application'
                  : language === 'km'
                  ? 'រចនាបថទី២ · ត្រិះរិះវិភាគស៊ីជម្រៅ (BACII)'
                  : 'Style 2 · Critical Thinking Twist'}
              </div>
              <h5 className="font-khmer-heading font-bold text-xs sm:text-sm leading-snug">
                <MathText text={language === 'km' ? ex.titleKm : ex.titleEn} />
              </h5>
            </div>
          </div>

          <span
            className={`px-2 py-0.5 rounded-md font-mono text-[10px] font-semibold ${
              ex.difficulty === 'Hard'
                ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                : ex.difficulty === 'Medium'
                ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
            }`}
          >
            {ex.difficulty}
          </span>
        </div>

        <div className="text-xs sm:text-sm leading-relaxed whitespace-pre-line">
          <MathText text={language === 'km' ? ex.promptKm : ex.promptEn} />
        </div>

        <button
          onClick={() => handleToggleSolution(ex.id)}
          className="text-xs font-semibold theme-accent-text flex items-center gap-1 hover:underline"
        >
          {showSol ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          <span>
            {showSol
              ? language === 'km'
                ? 'លាក់ដំណោះស្រាយ'
                : 'Hide Solution'
              : language === 'km'
              ? 'បង្ហាញដំណោះស្រាយលម្អិត'
              : 'View Step-by-Step Solution'}
          </span>
        </button>

        {showSol && (
          <div className="theme-muted border rounded-xl p-3.5 space-y-2 text-xs">
            <ol className="list-decimal pl-5 space-y-1.5 leading-relaxed">
              {(language === 'km' ? ex.stepsKm : ex.stepsEn).map((st, sIdx) => (
                <li key={sIdx}>
                  <MathText text={st} />
                </li>
              ))}
            </ol>
            <div className="pt-2 border-t border-[var(--border-cozy)] font-semibold text-emerald-700 dark:text-emerald-300">
              <span>{language === 'km' ? 'ចម្លើយ៖ ' : 'Answer: '}</span>
              <MathText text={language === 'km' ? ex.answerKm : ex.answerEn} />
            </div>
          </div>
        )}
      </div>
    );
  };

  const isStemSubject = ['math', 'physics', 'chemistry', 'biology'].includes(activeSubjectId);

  return (
    <div className="space-y-6">
      {/* 6 Subject Selector Strip */}
      <div className="ledger-card">
        <div className="ledger-header flex flex-wrap items-center justify-between gap-2 py-3">
          <span className="text-xs font-bold tracking-wide">
            {language === 'km'
              ? 'មុខវិជ្ជាទាំង ៦ (ថ្នាក់ទី១២ BACII)'
              : 'All 6 Grade 12 BACII Subjects'}
          </span>
          {!todaySchedule.isExamDay && scheduledSubjectsToday.length > 0 && (
            <span className="text-[11px] opacity-85">
              {language === 'km'
                ? `កាលវិភាគថ្ងៃ${todaySchedule.dayNameKm}៖ ${scheduledSubjectsToday
                    .map((sid) => subjectsData.find((s) => s.id === sid)?.nameKm || sid)
                    .join(' · ')}`
                : `${todaySchedule.dayNameEn} Schedule: ${scheduledSubjectsToday
                    .map((sid) => subjectsData.find((s) => s.id === sid)?.nameEn || sid)
                    .join(' · ')}`}
            </span>
          )}
        </div>

        <div className="p-4 sm:p-5 space-y-3">
          <div className="flex flex-wrap gap-2">
            {subjectsData.map((sub) => {
              const isActive = activeSubjectId === sub.id;

              return (
                <button
                  key={sub.id}
                  onClick={() => {
                    playSanctuaryChime('tab');
                    setSelectedSubjectId(sub.id);
                  }}
                  className={`px-3.5 py-2 rounded-2xl border text-xs font-semibold flex items-center gap-2 transition-all ${
                    isActive
                      ? 'theme-accent-bg text-white border-transparent shadow-xs'
                      : 'theme-muted hover:opacity-90'
                  }`}
                >
                  <span>{language === 'km' ? sub.nameKm : sub.nameEn}</span>
                </button>
              );
            })}
          </div>

          {/* Mini Bar for Mathematics: ពិជគណិត (Algebra) vs ធរណីមាត្រ (Geometry) */}
          {activeSubjectId === 'math' && (
            <div className="pt-3 border-t border-[var(--border-cozy)] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold theme-text-muted">
                <Compass className="w-3.5 h-3.5 theme-accent-text" />
                <span>
                  {language === 'km' ? 'បែងចែកផ្នែកគណិតវិទ្យា៖' : 'Math Branch Filter:'}
                </span>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-2xl theme-muted border">
                {[
                  {
                    id: 'all' as const,
                    km: 'ទាំងអស់',
                    en: 'All',
                    count: allSubjectLessons.length,
                  },
                  {
                    id: 'algebra' as const,
                    km: 'ពិជគណិត',
                    en: 'Algebra',
                    count: allSubjectLessons.filter((l) => l.mathCategory === 'algebra').length,
                  },
                  {
                    id: 'geometry' as const,
                    km: 'ធរណីមាត្រ',
                    en: 'Geometry',
                    count: allSubjectLessons.filter((l) => l.mathCategory === 'geometry').length,
                  },
                ].map((cat) => {
                  const selected = mathCategoryFilter === cat.id;
                  return (
                    <button
                      key={cat.id}
                      onClick={() => setMathCategoryFilter(cat.id)}
                      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition-all flex items-center gap-1.5 ${
                        selected
                          ? 'theme-surface border shadow-xs theme-accent-text'
                          : 'theme-text-muted hover:opacity-90'
                      }`}
                    >
                      <span>{language === 'km' ? cat.km : `${cat.km} (${cat.en})`}</span>
                      <span className="font-mono text-[10px] opacity-75">({cat.count})</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Image #4 Numbered Lesson Slots */}
          <div className="lg:col-span-4 space-y-3">
            <div className="ledger-card">
              <div className="ledger-header flex items-center justify-between py-3">
                <h3 className="font-khmer-heading font-bold text-sm">
                  {language === 'km' ? `មេរៀន ${subjectMeta.nameKm}` : `${subjectMeta.nameEn} Lessons`}
                </h3>
                <span className="text-[11px] font-mono opacity-85">
                  {mergedLessons.length} {language === 'km' ? 'មេរៀន' : 'lessons'}
                </span>
              </div>

              <div className="p-3 space-y-2 max-h-[600px] overflow-y-auto">
                {mergedLessons.map((lesson, idx) => {
                  const isSelected = activeLesson?.id === lesson.id;
                  const isDone = completedLessons.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => {
                        playSanctuaryChime('tab');
                        setActiveLessonId(lesson.id);
                      }}
                      className={`w-full text-left p-3 flex items-start gap-3 transition-all ${
                        isSelected ? 'slot-active-banner' : 'slot-idle-row'
                      }`}
                    >
                      <span
                        className={`slot-badge mt-0.5 ${
                          isSelected
                            ? 'bg-white text-slate-900'
                            : isDone
                            ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300'
                            : 'theme-muted theme-text-muted'
                        }`}
                      >
                        {idx + 1}
                      </span>

                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center justify-between gap-2 text-[10px] opacity-75">
                          <span className="font-mono truncate">
                            {lesson.isCustomUploaded ? 'Custom' : lesson.sourcePages}
                          </span>
                          <div className="flex items-center gap-1.5 shrink-0">
                            {lesson.mathCategory && (
                              <span
                                className={`px-1.5 py-0.5 rounded text-[9px] font-semibold ${
                                  isSelected
                                    ? 'bg-white/15 text-white'
                                    : 'theme-muted theme-text-muted'
                                }`}
                              >
                                {lesson.mathCategory === 'algebra' ? 'ពិជគណិត' : 'ធរណីមាត្រ'}
                              </span>
                            )}
                            {isDone && (
                              <CheckCircle2
                                className={`w-3.5 h-3.5 ${
                                  isSelected ? 'text-emerald-300' : 'text-emerald-500'
                                }`}
                              />
                            )}
                          </div>
                        </div>

                        <div className="text-xs sm:text-sm font-semibold leading-snug">
                          <MathText text={language === 'km' ? lesson.titleKm : lesson.titleEn} />
                        </div>
                        <div className="text-[11px] opacity-75 truncate">
                          <MathText text={language === 'km' ? lesson.chapterKm : lesson.chapterEn} />
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Active Lesson Content */}
          {activeLesson && (
            <div className="lg:col-span-8 space-y-6">
              {/* Lesson Header Crest Card */}
              <div className="ledger-card">
                <div className="ledger-header flex flex-wrap items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs opacity-85 font-semibold">
                      <BookOpen className="w-4 h-4" />
                      <span>
                        <MathText text={language === 'km' ? activeLesson.chapterKm : activeLesson.chapterEn} />
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono">
                        {activeLesson.sourceFileName} ({activeLesson.sourcePages})
                      </span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-khmer-heading font-bold">
                      <MathText text={language === 'km' ? activeLesson.titleKm : activeLesson.titleEn} />
                    </h2>
                  </div>

                  <button
                    onClick={() => {
                      const wasDone = completedLessons.includes(activeLesson.id);
                      if (!wasDone) playSanctuaryChime('complete');
                      toggleLessonCompleted(activeLesson.id);
                    }}
                    className={`px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all shrink-0 ${
                      completedLessons.includes(activeLesson.id)
                        ? 'bg-emerald-500 text-white border-transparent shadow-xs'
                        : 'bg-white/15 hover:bg-white/25 text-white border-white/20'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>
                      {completedLessons.includes(activeLesson.id)
                        ? language === 'km'
                          ? 'បានរៀនរួច (Studied)'
                          : 'Studied'
                        : language === 'km'
                        ? 'គូសថាបានរៀន'
                        : 'Mark as Studied'}
                    </span>
                  </button>
                </div>

                <div className="p-5 sm:p-6 space-y-4">
                  <p className="text-xs sm:text-sm theme-text-muted whitespace-pre-line leading-relaxed">
                    <MathText text={language === 'km' ? activeLesson.overviewKm : activeLesson.overviewEn} />
                  </p>

                  {activeLesson.sourceFileUrl && (
                    <div>
                      <a
                        href={activeLesson.sourceFileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold theme-accent-text hover:underline"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>
                          {language === 'km'
                            ? `បើកឯកសារដើម (${activeLesson.sourceFileName})`
                            : `Open Original PDF (${activeLesson.sourceFileName})`}
                        </span>
                      </a>
                    </div>
                  )}

                  {/* Transparent Source PDF Notes / Discrepancies */}
                  {activeLesson.sourceAnomalies && activeLesson.sourceAnomalies.length > 0 && (
                    <div className="p-3.5 rounded-2xl bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-200 text-xs space-y-1">
                      <div className="font-bold flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span>
                          {language === 'km'
                            ? 'កំណត់សម្គាល់តម្លាភាពពីឯកសារ PDF ដើម៖'
                            : 'Verified Source PDF Notes & Errata:'}
                        </span>
                      </div>
                      <ul className="list-disc pl-5 space-y-0.5">
                        {activeLesson.sourceAnomalies.map((note, idx) => (
                          <li key={idx}>
                            <MathText text={note} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Summary vs Video Mini-Tabs Inside Every Lesson */}
                  <div className="pt-3 border-t border-[var(--border-cozy)] flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-1 p-1 rounded-2xl theme-muted border">
                      <button
                        type="button"
                        onClick={() => {
                          playSanctuaryChime('tab');
                          setLessonSubTab('summary');
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                          lessonSubTab === 'summary'
                            ? 'theme-accent-bg text-white shadow-xs'
                            : 'theme-text-muted hover:opacity-90'
                        }`}
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>{language === 'km' ? 'សង្ខេបមេរៀន (Summary)' : 'Summary'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playSanctuaryChime('tab');
                          setLessonSubTab('video');
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                          lessonSubTab === 'video'
                            ? 'theme-accent-bg text-white shadow-xs'
                            : 'theme-text-muted hover:opacity-90'
                        }`}
                      >
                        <Video className="w-3.5 h-3.5" />
                        <span>{language === 'km' ? 'វីដេអូមេរៀន (Video)' : 'Video'}</span>
                      </button>
                    </div>

                    {lessonPersonalFormulas.length > 0 && (
                      <span className="text-[11px] font-semibold theme-accent-text theme-accent-soft px-3 py-1 rounded-xl">
                        {language === 'km'
                          ? `រូបមន្តផ្ទាល់ខ្លួនក្នុងមេរៀននេះ៖ ${lessonPersonalFormulas.length}`
                          : `Personal Formulas in Lesson: ${lessonPersonalFormulas.length}`}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {lessonSubTab === 'video' ? (
                /* Lesson Video Player Tab (Embedded YouTube Video from MoEYS / STARTUP / STEM / Grade 12 Khmer Teachers) */
                <div className="ledger-card">
                  <div className="ledger-header flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-khmer-heading font-bold text-base sm:text-lg flex items-center gap-2">
                      <Video className="w-5 h-5" />
                      <span>
                        {language === 'km'
                          ? 'វីដេអូពន្យល់មេរៀនថ្នាក់ទី១២'
                          : 'Grade 12 Lesson Video'}
                      </span>
                    </h3>

                    <button
                      type="button"
                      onClick={() => void fetchLessonVideo(activeLesson, true)}
                      disabled={isLoadingVideo}
                      className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white border border-white/20 text-xs font-semibold flex items-center gap-1.5 disabled:opacity-50"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isLoadingVideo ? 'animate-spin' : ''}`} />
                      <span>
                        {videoSearchMode === 'playlist'
                          ? language === 'km'
                            ? 'ស្វែងរក Playlist ផ្សេង'
                            : 'Find Another Playlist'
                          : language === 'km'
                          ? 'ស្វែងរកវីដេអូផ្សេង'
                          : 'Find Another Video'}
                      </span>
                    </button>
                  </div>

                  <div className="p-5 sm:p-6 space-y-5">

                  {/* Interactive Search Controls: Single Video vs Full Playlist + "បាក់ឌុប / ថ្នាក់ទី១២" + Part [x] / ភាគ [x] */}
                  <div className="theme-muted border rounded-2xl p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      {/* Single Video vs Full Playlist Mode */}
                      <div className="inline-flex items-center gap-1 p-1 theme-surface border rounded-2xl">
                        <button
                          type="button"
                          onClick={() => setVideoSearchMode('video')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                            videoSearchMode === 'video'
                              ? 'theme-accent-bg text-white shadow-xs'
                              : 'theme-text-muted hover:opacity-90'
                          }`}
                        >
                          <Video className="w-3.5 h-3.5" />
                          <span>{language === 'km' ? 'វីដេអូតាមភាគ' : 'Single Video'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setVideoSearchMode('playlist')}
                          className={`px-3 py-1.5 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                            videoSearchMode === 'playlist'
                              ? 'theme-accent-bg text-white shadow-xs'
                              : 'theme-text-muted hover:opacity-90'
                          }`}
                        >
                          <ListVideo className="w-3.5 h-3.5" />
                          <span>{language === 'km' ? 'បញ្ជីចាក់ពេញ (Playlist)' : 'Full Lesson Playlist'}</span>
                        </button>
                      </div>

                      {/* Search Keyword Prefix: Both / បាក់ឌុប / ថ្នាក់ទី១២ */}
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[11px] font-semibold theme-text-muted">
                          {language === 'km' ? 'ពាក្យគន្លឹះ៖' : 'Search Prefix:'}
                        </span>
                        {(
                          [
                            { id: 'auto', km: 'ទាំងពីរ', en: 'Both' },
                            { id: 'bacii', km: 'បាក់ឌុប', en: 'បាក់ឌុប' },
                            { id: 'grade12', km: 'ថ្នាក់ទី១២', en: 'ថ្នាក់ទី១២' },
                          ] as const
                        ).map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setVideoSearchPrefix(opt.id)}
                            className={`px-2.5 py-1 rounded-xl text-[11px] font-semibold border transition-all ${
                              videoSearchPrefix === opt.id
                                ? 'border-[var(--accent-primary)] theme-accent-soft theme-accent-text'
                                : 'theme-surface theme-text-muted'
                            }`}
                          >
                            {language === 'km' ? opt.km : opt.en}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Part Number [x] Selector (ភាគ [x] / Part [x]) */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[var(--border-cozy)]">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-semibold theme-text-muted flex items-center gap-1 mr-1">
                          <Hash className="w-3.5 h-3.5 theme-accent-text" />
                          <span>{language === 'km' ? 'រើសភាគ (ភាគ x / Part x)៖' : 'Lesson Part (ភាគ x / Part x):'}</span>
                        </span>

                        <button
                          type="button"
                          onClick={() => applyCustomPartSearch(null)}
                          className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                            activeVideoPart === null
                              ? 'theme-accent-bg text-white border-transparent'
                              : 'theme-surface theme-text-muted'
                          }`}
                        >
                          {language === 'km' ? 'ទូទៅ / ទាំងអស់' : 'All / Overview'}
                        </button>

                        {[1, 2, 3, 4, 5].map((p) => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => applyCustomPartSearch(p)}
                            className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                              activeVideoPart === p
                                ? 'theme-accent-bg text-white border-transparent'
                                : 'theme-surface theme-text-muted hover:border-[var(--accent-primary)]'
                            }`}
                          >
                            {language === 'km' ? `ភាគ ${p}` : `Part ${p}`}
                          </button>
                        ))}
                      </div>

                      {/* Custom Part Number Input (1 to n) + Search Button */}
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          const num = Number(videoPartInput.trim());
                          if (!Number.isNaN(num) && num >= 1) {
                            applyCustomPartSearch(num);
                          } else if (videoPartInput.trim() === '') {
                            applyCustomPartSearch(null);
                          }
                        }}
                        className="flex items-center gap-1.5"
                      >
                        <input
                          type="number"
                          min={1}
                          max={50}
                          value={videoPartInput}
                          onChange={(e) => setVideoPartInput(e.target.value)}
                          placeholder={language === 'km' ? 'លេខភាគ (១-n)' : 'Part # (1-n)'}
                          className="w-28 px-3 py-1.5 rounded-xl theme-surface border text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
                        />
                        <button
                          type="submit"
                          disabled={isLoadingVideo}
                          className="px-3 py-1.5 rounded-xl theme-accent-bg text-white text-xs font-semibold flex items-center gap-1 disabled:opacity-50"
                        >
                          <Search className="w-3.5 h-3.5" />
                          <span>{language === 'km' ? 'ស្វែងរកភាគ' : 'Go'}</span>
                        </button>
                      </form>
                    </div>
                  </div>

                  {isLoadingVideo && (
                    <div className="theme-muted border rounded-2xl p-10 text-center space-y-3">
                      <Loader2 className="w-8 h-8 animate-spin theme-accent-text mx-auto" />
                      <div className="text-sm font-semibold">
                        <MathText
                          text={
                            language === 'km'
                          ? `កំពុងស្វែងរក${videoSearchMode === 'playlist' ? 'បញ្ជីចាក់ (Playlist)' : 'វីដេអូ'} "${
                              videoSearchPrefix === 'bacii'
                                ? 'បាក់ឌុប'
                                : videoSearchPrefix === 'grade12'
                                ? 'ថ្នាក់ទី១២'
                                : 'ថ្នាក់ទី១២ / បាក់ឌុប'
                            } ${activeLesson.titleKm}${activeVideoPart ? ` ភាគ ${activeVideoPart}` : ''}"...`
                          : `Searching verified ${videoSearchMode} for "${activeLesson.titleEn}"${
                              activeVideoPart ? ` Part ${activeVideoPart}` : ''
                            }...`
                          }
                        />
                      </div>
                    </div>
                  )}

                  {videoError && !isLoadingVideo && (
                    <div className="p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex flex-wrap items-center justify-between gap-3">
                      <span>{videoError}</span>
                      <div className="flex items-center gap-2">
                        {activeVideoPart !== null && (
                          <button
                            type="button"
                            onClick={() => applyCustomPartSearch(null)}
                            className="px-3 py-1.5 rounded-xl theme-surface border text-xs font-semibold"
                          >
                            {language === 'km' ? 'បង្ហាញមេរៀនទូទៅ' : 'Clear Part Filter'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => void fetchLessonVideo(activeLesson, true)}
                          className="px-3 py-1.5 rounded-xl bg-rose-600 text-white font-semibold"
                        >
                          {language === 'km' ? 'ព្យាយាមម្ដងទៀត' : 'Retry Search'}
                        </button>
                      </div>
                    </div>
                  )}

                  {!isLoadingVideo && (() => {
                    const cacheKey = getVideoCacheKey(activeLesson.id, videoSearchMode, videoSearchPrefix, activeVideoPart);
                    const vData = lessonVideos[cacheKey];
                    if (!vData) return null;
                    const activeVideo = selectedVideoByLesson[cacheKey] || vData.primaryVideo;
                    const allChoices = [vData.primaryVideo, ...(vData.alternatives || [])];
                    return (
                      <div className="space-y-4">
                        {/* Active Query + Quick Prev/Next Part Stepper */}
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl theme-muted border theme-text-muted">
                            <Search className="w-3.5 h-3.5 theme-accent-text" />
                            <span>
                              {language === 'km' ? 'ពាក្យស្វែងរក៖ ' : 'Query: '}
                              <strong className="theme-text">{vData.searchQuery}</strong>
                            </span>
                          </div>

                          {videoSearchMode === 'video' && (
                            <div className="flex items-center gap-1.5">
                              {activeVideoPart !== null && activeVideoPart > 1 && (
                                <button
                                  type="button"
                                  onClick={() => applyCustomPartSearch(activeVideoPart - 1)}
                                  className="px-2.5 py-1 rounded-xl theme-surface border text-xs font-semibold flex items-center gap-1"
                                >
                                  <ChevronLeft className="w-3.5 h-3.5" />
                                  <span>{language === 'km' ? `ភាគ ${activeVideoPart - 1}` : `Part ${activeVideoPart - 1}`}</span>
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => applyCustomPartSearch((activeVideoPart || 0) + 1)}
                                className="px-2.5 py-1 rounded-xl theme-accent-soft border border-[var(--accent-primary)]/40 theme-accent-text text-xs font-semibold flex items-center gap-1"
                              >
                                <span>
                                  {language === 'km'
                                    ? `បន្តទៅ ភាគ ${(activeVideoPart || 0) + 1}`
                                    : `Next: Part ${(activeVideoPart || 0) + 1}`}
                                </span>
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          )}
                        </div>

                        {/* Embedded YouTube Player (Single Video or Full Playlist directly inside app) */}
                        <div className="aspect-video w-full rounded-2xl overflow-hidden border border-[var(--border-cozy)] bg-black shadow-sm">
                          <iframe
                            key={`${activeVideo.videoId}-${activeVideo.isPlaylist ? 'pl' : 'vid'}`}
                            src={activeVideo.embedUrl}
                            title={activeVideo.title}
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                          />
                        </div>

                        <div className="theme-muted border rounded-2xl p-4 space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-bold theme-accent-text">{activeVideo.channelName}</span>
                            <div className="flex flex-wrap items-center gap-1.5">
                              {activeVideo.isPlaylist && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950 text-indigo-700 dark:text-indigo-300">
                                  <ListVideo className="w-3.5 h-3.5" />
                                  {language === 'km'
                                    ? 'បញ្ជីចាក់ពេញ (Playlist — ចុចរូបតំណាងបញ្ជីក្នុងវីដេអូដើម្បីរើសភាគ)'
                                    : 'Full Playlist (Click playlist icon in player corner)'}
                                </span>
                              )}
                              {activeVideo.isTrustedChannel && (
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                                  <ShieldCheck className="w-3.5 h-3.5" />
                                  {language === 'km' ? 'ឆានែលអប់រំកម្ពុជាដែលទុកចិត្តបាន' : 'Trusted Grade 12 Channel'}
                                </span>
                              )}
                            </div>
                          </div>
                          <h4 className="font-khmer-heading font-bold text-sm sm:text-base">{activeVideo.title}</h4>
                          <p className="text-xs theme-text-muted leading-relaxed">
                            {language === 'km' ? activeVideo.relevanceReasonKm : activeVideo.relevanceReasonEn}
                          </p>
                        </div>

                        {allChoices.length > 1 && (
                          <div className="space-y-2">
                            <div className="text-xs font-semibold theme-text-muted">
                              {activeVideo.isPlaylist
                                ? language === 'km'
                                  ? 'ជម្រើសបញ្ជីចាក់ (Playlist) ផ្សេងទៀត៖'
                                  : 'Switch Verified Playlist:'
                                : language === 'km'
                                ? 'ជម្រើសវីដេអូពាក់ព័ន្ធផ្សេងទៀត៖'
                                : 'Switch Verified Video:'}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {allChoices.map((choice) => {
                                const isCurrent = choice.videoId === activeVideo.videoId;
                                return (
                                  <button
                                    key={choice.videoId}
                                    type="button"
                                    onClick={() =>
                                      setSelectedVideoByLesson((prev) => ({
                                        ...prev,
                                        [cacheKey]: choice,
                                      }))
                                    }
                                    className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                                      isCurrent
                                        ? 'border-[var(--accent-primary)] theme-accent-soft'
                                        : 'theme-surface hover:opacity-90'
                                    }`}
                                  >
                                    <img
                                      src={choice.thumbnailUrl}
                                      alt={choice.title}
                                      className="w-16 h-11 object-cover rounded-xl shrink-0 bg-black/20"
                                    />
                                    <div className="min-w-0 flex-1 space-y-0.5">
                                      <div className="text-xs font-semibold line-clamp-1">{choice.title}</div>
                                      <div className="text-[11px] theme-text-muted truncate flex items-center gap-1">
                                        {choice.isPlaylist && <ListVideo className="w-3 h-3 shrink-0" />}
                                        <span className="truncate">{choice.channelName}</span>
                                      </div>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}
                  </div>
                </div>
              ) : (
                /* Summary Mini-Tab: Unified Formula Slide Cards (Official + Personal), Notes/Tips/Strategies, Tables & Exercises */
                <>
                  {combinedFormulaSlides.length > 0 && (
                    <div className="ledger-card">
                      {/* Header + Formula Count + Slide/List View Toggle */}
                      <div className="ledger-header flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <h3 className="font-khmer-heading font-bold text-base sm:text-lg flex items-center gap-2">
                          <Sparkles className="w-5 h-5" />
                          <span>
                            {language === 'km'
                              ? `ស្លាយរូបមន្តមេរៀន (${combinedFormulaSlides.length})`
                              : `Formula Slide Cards (${combinedFormulaSlides.length})`}
                          </span>
                        </h3>

                        <div className="inline-flex items-center gap-1 p-1 bg-white/15 border border-white/20 rounded-xl self-start sm:self-auto shrink-0">
                          <button
                            onClick={() => setFormulaViewMode('slide')}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
                              formulaViewMode === 'slide'
                                ? 'bg-white text-slate-900 shadow-xs'
                                : 'text-white/80 hover:text-white'
                            }`}
                          >
                            <Layers className="w-3.5 h-3.5" />
                            <span>{language === 'km' ? 'ស្លាយ ១-១' : 'Slide Cards'}</span>
                          </button>
                          <button
                            onClick={() => setFormulaViewMode('list')}
                            className={`px-3 py-1.5 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all ${
                              formulaViewMode === 'list'
                                ? 'bg-white text-slate-900 shadow-xs'
                                : 'text-white/80 hover:text-white'
                            }`}
                          >
                            <LayoutList className="w-3.5 h-3.5" />
                            <span>{language === 'km' ? 'បញ្ជីទាំងអស់' : 'All List'}</span>
                          </button>
                        </div>
                      </div>

                      <div className="p-5 sm:p-6 space-y-5">

                      {formulaViewMode === 'slide' && currentFormulaSlide ? (
                        <div className="space-y-4">
                          {/* Slide Stepper Bar */}
                          <div className="flex flex-wrap items-center justify-between gap-3 theme-muted border rounded-2xl px-4 py-2.5">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-xs font-mono font-bold theme-accent-text tabular-nums">
                                {language === 'km'
                                  ? `រូបមន្តទី ${safeFormulaIdx + 1} / ${combinedFormulaSlides.length}`
                                  : `Formula ${safeFormulaIdx + 1} of ${combinedFormulaSlides.length}`}
                              </span>
                              <div className="flex items-center gap-1 flex-wrap">
                                {combinedFormulaSlides.map((fm, idx) => (
                                  <button
                                    key={fm.id}
                                    onClick={() => setActiveFormulaIndex(idx)}
                                    className={`w-6 h-6 rounded-lg text-[11px] font-mono font-bold transition-all ${
                                      idx === safeFormulaIdx
                                        ? 'theme-accent-bg text-white shadow-xs'
                                        : fm.kind === 'personal'
                                        ? 'theme-accent-soft border border-[var(--accent-primary)]/40 theme-accent-text'
                                        : 'theme-surface border theme-text-muted hover:opacity-90'
                                    }`}
                                    title={toPlainText(language === 'km' ? fm.nameKm : fm.nameEn)}
                                  >
                                    {idx + 1}
                                  </button>
                                ))}
                              </div>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => setActiveFormulaIndex((prev) => Math.max(0, prev - 1))}
                                disabled={safeFormulaIdx === 0}
                                className="px-2.5 py-1.5 rounded-xl theme-surface border text-xs font-semibold flex items-center gap-1 disabled:opacity-40"
                              >
                                <ChevronLeft className="w-3.5 h-3.5" />
                                <span className="hidden sm:inline">
                                  {language === 'km' ? 'មុន' : 'Prev'}
                                </span>
                              </button>
                              <button
                                onClick={() =>
                                  setActiveFormulaIndex((prev) =>
                                    Math.min(combinedFormulaSlides.length - 1, prev + 1)
                                  )
                                }
                                disabled={safeFormulaIdx >= combinedFormulaSlides.length - 1}
                                className="px-2.5 py-1.5 rounded-xl theme-accent-bg text-white text-xs font-semibold flex items-center gap-1 disabled:opacity-40"
                              >
                                <span className="hidden sm:inline">
                                  {language === 'km' ? 'បន្ទាប់' : 'Next'}
                                </span>
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          {/* Active Single Formula Slide Card (Official or Personal) */}
                          <div className="theme-muted border-2 border-[var(--accent-primary)]/40 rounded-3xl p-5 sm:p-6 space-y-5">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="space-y-0.5">
                                {currentFormulaSlide.kind === 'personal' && (
                                  <span className="text-[10px] font-bold uppercase tracking-wider theme-accent-text block">
                                    {language === 'km' ? 'រូបមន្តផ្ទាល់ខ្លួន' : 'Personal Formula'}
                                  </span>
                                )}
                                <h4 className="font-khmer-heading font-bold text-base sm:text-lg">
                                  <MathText
                                    text={
                                      language === 'km'
                                        ? currentFormulaSlide.nameKm
                                        : currentFormulaSlide.nameEn
                                    }
                                  />
                                </h4>
                              </div>

                              <div className="flex items-center gap-1.5">
                                {currentFormulaSlide.kind === 'personal' &&
                                  currentFormulaSlide.personalId && (
                                    <>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          handleEditPersonalSlide(currentFormulaSlide.personalId!)
                                        }
                                        className="p-2 rounded-xl theme-surface border theme-text-muted hover:text-[var(--accent-primary)] transition-colors"
                                        title={language === 'km' ? 'កែសម្រួល' : 'Edit Formula'}
                                        aria-label="Edit personal formula slide"
                                      >
                                        <Pencil className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        type="button"
                                        onClick={() =>
                                          void deletePersonalFormula(currentFormulaSlide.personalId!)
                                        }
                                        className="p-2 rounded-xl theme-surface border theme-text-muted hover:text-rose-500 transition-colors"
                                        title={language === 'km' ? 'លុបចោល' : 'Delete Formula'}
                                        aria-label="Delete personal formula slide"
                                      >
                                        <Trash2 className="w-3.5 h-3.5" />
                                      </button>
                                    </>
                                  )}
                                <span className="text-[11px] font-mono theme-surface border px-2.5 py-1 rounded-xl theme-text-muted">
                                  {currentFormulaSlide.sourceLabel}
                                </span>
                              </div>
                            </div>

                            {/* KaTeX Display Formula Box */}
                            <div className="theme-surface border rounded-2xl px-4 py-4 text-sm sm:text-base overflow-x-auto shadow-xs">
                              <MathText text={currentFormulaSlide.expression} block />
                            </div>

                            {/* Formula Explanation (and How It Works for Personal Formulas) */}
                            <div className="space-y-2 text-xs sm:text-sm leading-relaxed">
                              <p>
                                <MathText
                                  text={
                                    language === 'km'
                                      ? currentFormulaSlide.explanationKm
                                      : currentFormulaSlide.explanationEn
                                  }
                                />
                              </p>
                              {(currentFormulaSlide.howItWorksKm ||
                                currentFormulaSlide.howItWorksEn) && (
                                <p className="theme-text-muted">
                                  <MathText
                                    text={
                                      language === 'km'
                                        ? currentFormulaSlide.howItWorksKm || ''
                                        : currentFormulaSlide.howItWorksEn || ''
                                    }
                                  />
                                </p>
                              )}
                            </div>

                            {/* Variables Legend */}
                            {currentFormulaSlide.variables &&
                              currentFormulaSlide.variables.length > 0 && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs theme-text-muted">
                                  {currentFormulaSlide.variables.map((v, i) => (
                                    <div
                                      key={i}
                                      className="theme-surface border rounded-xl px-3 py-2 flex items-center gap-2"
                                    >
                                      <span className="font-bold theme-accent-text shrink-0">
                                        <MathText
                                          text={v.symbol.includes('$') ? v.symbol : `$${v.symbol}$`}
                                        />
                                      </span>
                                      <span>
                                        = <MathText text={language === 'km' ? v.meaningKm : v.meaningEn} />
                                        {v.unit && (
                                          <span className="font-mono opacity-80 ml-1">
                                            (<MathText text={v.unit} />)
                                          </span>
                                        )}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              )}

                            {currentFormulaSlide.sourceNote && (
                              <div className="text-[11px] text-amber-700 dark:text-amber-300 italic">
                                * <MathText text={currentFormulaSlide.sourceNote} />
                              </div>
                            )}

                            {/* Paired 2 Styles of Exercises for This Specific Formula (Official OR Personal) */}
                            {currentFormulaSlide.directExercise ||
                            currentFormulaSlide.criticalExercise ? (
                              <div className="pt-3 border-t border-[var(--border-cozy)] space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="text-xs font-khmer-heading font-bold flex items-center gap-2">
                                    <Target className="w-4 h-4 theme-accent-text" />
                                    <span>
                                      {language === 'km'
                                        ? 'លំហាត់ ២ រចនាបថផ្ទាល់លើរូបមន្តនេះ៖'
                                        : 'Practice This Formula (2 Styles):'}
                                    </span>
                                  </div>
                                  {currentFormulaSlide.kind === 'personal' &&
                                    currentFormulaSlide.personalId && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          void handleGeneratePersonalSlidePractice(currentFormulaSlide)
                                        }
                                        disabled={
                                          generatingPersonalFocusId === currentFormulaSlide.personalId
                                        }
                                        className="px-3 py-1 rounded-xl theme-surface border text-[11px] font-semibold flex items-center gap-1.5 disabled:opacity-50"
                                      >
                                        <RefreshCw
                                          className={`w-3 h-3 ${
                                            generatingPersonalFocusId === currentFormulaSlide.personalId
                                              ? 'animate-spin'
                                              : ''
                                          }`}
                                        />
                                        <span>
                                          {language === 'km' ? 'បង្កើតថ្មី' : 'New Pair'}
                                        </span>
                                      </button>
                                    )}
                                </div>
                                <div className="grid grid-cols-1 gap-3.5">
                                  {currentFormulaSlide.directExercise &&
                                    renderPairedExerciseBox(
                                      currentFormulaSlide.directExercise,
                                      'direct'
                                    )}
                                  {currentFormulaSlide.criticalExercise &&
                                    renderPairedExerciseBox(
                                      currentFormulaSlide.criticalExercise,
                                      'critical'
                                    )}
                                </div>
                              </div>
                            ) : currentFormulaSlide.kind === 'personal' &&
                              currentFormulaSlide.personalId ? (
                              <div className="pt-3 border-t border-[var(--border-cozy)] space-y-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                  <span className="text-xs font-semibold theme-text-muted">
                                    {language === 'km'
                                      ? 'បង្កើតលំហាត់ ២ រចនាបថផ្ទាល់សម្រាប់រូបមន្តនេះ'
                                      : 'Generate 2 paired exercises for this formula'}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      void handleGeneratePersonalSlidePractice(currentFormulaSlide)
                                    }
                                    disabled={
                                      generatingPersonalFocusId === currentFormulaSlide.personalId
                                    }
                                    className="px-4 py-2 rounded-xl theme-accent-bg text-white text-xs font-semibold flex items-center gap-1.5 disabled:opacity-50 shadow-xs"
                                  >
                                    {generatingPersonalFocusId === currentFormulaSlide.personalId ? (
                                      <>
                                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                        <span>
                                          {language === 'km' ? 'កំពុងបង្កើត...' : 'Generating...'}
                                        </span>
                                      </>
                                    ) : (
                                      <>
                                        <Sparkles className="w-3.5 h-3.5" />
                                        <span>
                                          {language === 'km'
                                            ? 'បង្កើតលំហាត់ ២ រចនាបថ'
                                            : 'Practice 2 Styles'}
                                        </span>
                                      </>
                                    )}
                                  </button>
                                </div>
                                {personalFocusError && (
                                  <div className="text-xs text-rose-600 dark:text-rose-400">
                                    {personalFocusError}
                                  </div>
                                )}
                              </div>
                            ) : null}

                            {/* Bottom Slide Footer Navigation */}
                            <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                              <button
                                onClick={() => setActiveFormulaIndex((prev) => Math.max(0, prev - 1))}
                                disabled={safeFormulaIdx === 0}
                                className="px-4 py-2 rounded-2xl theme-surface border text-xs font-semibold flex items-center gap-1.5 disabled:opacity-40"
                              >
                                <ChevronLeft className="w-4 h-4" />
                                <span>{language === 'km' ? 'រូបមន្តមុន' : 'Previous Formula'}</span>
                              </button>

                              {safeFormulaIdx < combinedFormulaSlides.length - 1 ? (
                                <button
                                  onClick={() => setActiveFormulaIndex((prev) => prev + 1)}
                                  className="px-5 py-2.5 rounded-2xl theme-accent-bg text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs"
                                >
                                  <span>
                                    {language === 'km'
                                      ? `បន្តទៅរូបមន្តទី ${safeFormulaIdx + 2}`
                                      : `Next Formula (${safeFormulaIdx + 2}/${combinedFormulaSlides.length})`}
                                  </span>
                                  <ChevronRight className="w-4 h-4" />
                                </button>
                              ) : (
                                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1.5">
                                  <CheckCircle2 className="w-4 h-4" />
                                  <span>
                                    {language === 'km'
                                      ? 'បានសិក្សាដល់រូបមន្តចុងក្រោយនៃមេរៀននេះ'
                                      : 'Reached final formula in this lesson'}
                                  </span>
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      ) : (
                        /* All Formulas List Mode */
                        <div className="space-y-4">
                          {combinedFormulaSlides.map((f, fIdx) => (
                            <div key={f.id} className="theme-muted border rounded-2xl p-4 sm:p-5 space-y-3">
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-khmer-heading font-bold text-sm sm:text-base">
                                  #{fIdx + 1} ·{' '}
                                  <MathText text={language === 'km' ? f.nameKm : f.nameEn} />
                                </span>
                                <span className="text-[11px] font-mono theme-text-muted">
                                  {f.sourceLabel}
                                </span>
                              </div>

                              <div className="theme-surface border rounded-xl px-4 py-3 text-sm overflow-x-auto">
                                <MathText text={f.expression} block />
                              </div>

                              <p className="text-xs sm:text-sm theme-text-muted leading-relaxed">
                                <MathText text={language === 'km' ? f.explanationKm : f.explanationEn} />
                              </p>

                              {f.variables && f.variables.length > 0 && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 pt-1 text-[11px] theme-text-muted">
                                  {f.variables.map((v, i) => (
                                    <div key={i} className="flex items-center gap-1.5">
                                      <span className="font-bold theme-accent-text">
                                        <MathText
                                          text={v.symbol.includes('$') ? v.symbol : `$${v.symbol}$`}
                                        />
                                      </span>
                                      <span>
                                        = <MathText text={language === 'km' ? v.meaningKm : v.meaningEn} />
                                      </span>
                                      {v.unit && (
                                        <span className="font-mono opacity-80">
                                          (<MathText text={v.unit} />)
                                        </span>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}

                              {(f.directExercise || f.criticalExercise) && (
                                <div className="grid grid-cols-1 gap-3 pt-2 border-t border-[var(--border-cozy)]">
                                  {f.directExercise &&
                                    renderPairedExerciseBox(f.directExercise, 'direct')}
                                  {f.criticalExercise &&
                                    renderPairedExerciseBox(f.criticalExercise, 'critical')}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                      </div>
                    </div>
                  )}

                  {/* Summarized Notes, Exam Strategies & BACII Tips/Tricks (Rendered for ALL Subjects) */}
                  {activeLesson.summaryNotes && activeLesson.summaryNotes.length > 0 && (
                    <div className="ledger-card">
                      <div className="ledger-header">
                        <h3 className="font-khmer-heading font-bold text-base sm:text-lg flex items-center gap-2">
                          <BookOpen className="w-5 h-5" />
                          <span>
                            {language === 'km'
                              ? 'ខ្លឹមសារសង្ខេប និងគន្លឹះសំខាន់ៗ'
                              : 'Summary Notes & Key Concepts'}
                          </span>
                        </h3>
                      </div>
                      <div className="p-5 sm:p-6 space-y-3.5">
                        {activeLesson.summaryNotes.map((note) => (
                          <div key={note.id} className="theme-muted border rounded-2xl p-4 space-y-2">
                            <h4 className="font-khmer-heading font-bold text-sm">
                              <MathText text={language === 'km' ? note.headingKm : note.headingEn} />
                            </h4>
                            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm theme-text-muted leading-relaxed">
                              {(language === 'km' ? note.pointsKm : note.pointsEn).map((pt, i) => (
                                <li key={i}>
                                  <MathText text={pt} />
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {((activeLesson.tipsAndTricksKm && activeLesson.tipsAndTricksKm.length > 0) ||
                    (activeLesson.tipsAndTricksEn && activeLesson.tipsAndTricksEn.length > 0)) && (
                    <div className="ledger-card">
                      <div className="ledger-header">
                        <h3 className="font-khmer-heading font-bold text-base sm:text-lg flex items-center gap-2">
                          <Lightbulb className="w-5 h-5" />
                          <span>
                            {language === 'km' ? 'គន្លឹះ និងតិចនិករហ័ស' : 'Shortcuts, Tips & Tricks'}
                          </span>
                        </h3>
                      </div>
                      <ul className="ledger-rows text-xs sm:text-sm">
                        {(language === 'km'
                          ? activeLesson.tipsAndTricksKm || []
                          : activeLesson.tipsAndTricksEn || []
                        ).map((tip, i) => (
                          <li key={i} className="p-4 flex items-start gap-2.5">
                            <Sparkles className="w-4 h-4 theme-accent-text shrink-0 mt-0.5" />
                            <span>
                              <MathText text={tip} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {((activeLesson.examStrategiesKm && activeLesson.examStrategiesKm.length > 0) ||
                    (activeLesson.examStrategiesEn && activeLesson.examStrategiesEn.length > 0)) && (
                    <div className="ledger-card">
                      <div className="ledger-header">
                        <h3 className="font-khmer-heading font-bold text-base sm:text-lg flex items-center gap-2">
                          <Target className="w-5 h-5" />
                          <span>
                            {language === 'km' ? 'យុទ្ធសាស្ត្រប្រឡងបាក់ឌុប' : 'BACII Exam Strategies'}
                          </span>
                        </h3>
                      </div>
                      <ul className="ledger-rows text-xs sm:text-sm">
                        {(language === 'km'
                          ? activeLesson.examStrategiesKm || []
                          : activeLesson.examStrategiesEn || []
                        ).map((str, i) => (
                          <li key={i} className="p-4 flex items-start gap-2.5">
                            <CheckCircle2 className="w-4 h-4 theme-accent-text shrink-0 mt-0.5" />
                            <span>
                              <MathText text={str} />
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Reference Tables (Solubility, Amino Acids, etc.) */}
                  {activeLesson.referenceTables && activeLesson.referenceTables.length > 0 && (
                    <div className="ledger-card">
                      <div className="ledger-header">
                        <h3 className="font-khmer-heading font-bold text-base sm:text-lg flex items-center gap-2">
                          <TableIcon className="w-5 h-5" />
                          <span>
                            {language === 'km' ? 'តារាងឧបសម្ព័ន្ធយោង' : 'Reference Tables'}
                          </span>
                        </h3>
                      </div>

                      <div className="p-5 sm:p-6 space-y-4">
                        {activeLesson.referenceTables.map((tbl) => (
                          <div key={tbl.id} className="space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold">
                                <MathText text={language === 'km' ? tbl.titleKm : tbl.titleEn} />
                              </span>
                              <span className="font-mono theme-text-muted">{tbl.sourcePage}</span>
                            </div>
                            <div className="overflow-x-auto rounded-2xl border border-[var(--border-cozy)]">
                              <table className="w-full text-xs text-left">
                                <thead className="theme-muted font-semibold">
                                  <tr>
                                    {tbl.headers.map((h, i) => (
                                      <th key={i} className="px-3.5 py-2.5 border-b border-[var(--border-cozy)]">
                                        <MathText text={h} />
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {tbl.rows.map((row, rIdx) => (
                                    <tr key={rIdx} className="border-b border-[var(--border-cozy)] last:border-b-0">
                                      {row.map((cell, cIdx) => (
                                        <td key={cIdx} className="px-3.5 py-2">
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
                    </div>
                  )}

                  {/* Lesson Exercises + AI Generator (STEM & Humanities unified) */}
                  {(isStemSubject ||
                    (activeLesson.exercises && activeLesson.exercises.length > 0) ||
                    (aiGeneratedExercises[activeLesson.id]?.length ?? 0) > 0) && (
                    <div className="ledger-card">
                      <div className="ledger-header flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <h3 className="font-khmer-heading font-bold text-base sm:text-lg">
                          {language === 'km'
                            ? 'លំហាត់គំរូ និងលំហាត់បន្ថែម'
                            : 'Lesson Exercises & Practice'}
                        </h3>

                        <button
                          onClick={handleGenerateMoreExercises}
                          disabled={isGeneratingEx}
                          className="px-4 py-2 rounded-xl bg-white text-slate-900 hover:bg-white/90 text-xs font-bold flex items-center gap-2 disabled:opacity-50 shrink-0 self-start sm:self-auto shadow-xs transition-colors"
                        >
                          {isGeneratingEx ? (
                            <>
                              <Loader2 className="w-4 h-4 animate-spin" />
                              <span>{language === 'km' ? 'កំពុងបង្កើត...' : 'Generating...'}</span>
                            </>
                          ) : (
                            <>
                              <PlusCircle className="w-4 h-4" />
                              <span>
                                {language === 'km' ? 'បង្កើតលំហាត់បន្ថែម ២' : 'Generate +2 Exercises'}
                              </span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="p-5 sm:p-6 space-y-4">
                        {genError && (
                          <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs">
                            {genError}
                          </div>
                        )}

                        <div className="space-y-4">
                        {[
                          ...(aiGeneratedExercises[activeLesson.id] || []),
                          ...(activeLesson.exercises || []),
                        ].map((ex, idx) => {
                          const genEx = ex as GeneratedLessonExercise;
                          const showSol = Boolean(revealedSolutions[ex.id]);
                          const isAiGenerated = !ex.isOriginalFromPdf;
                          const isSavedToHelper = Boolean(savedHelperIds[ex.id]);

                          return (
                            <div key={ex.id} className="theme-muted border rounded-2xl p-4 sm:p-5 space-y-3">
                              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                <div className="space-y-1">
                                  <span className="font-khmer-heading font-bold block">
                                    #{idx + 1} · <MathText text={language === 'km' ? ex.titleKm : ex.titleEn} />
                                  </span>
                                  {isAiGenerated && (
                                    <div className="flex flex-wrap items-center gap-1.5">
                                      {genEx.styleUsed && (
                                        <span className="px-2 py-0.5 rounded-full theme-accent-soft theme-accent-text text-[10px] font-semibold">
                                          {genEx.styleUsed}
                                        </span>
                                      )}
                                      {genEx.groundedFormulas && genEx.groundedFormulas.length > 0 && (
                                        <span className="px-2 py-0.5 rounded-full theme-surface border text-[10px] theme-text-muted">
                                          <MathText text={genEx.groundedFormulas.slice(0, 2).join(' + ')} />
                                        </span>
                                      )}
                                    </div>
                                  )}
                                </div>

                                <div className="flex items-center gap-2 font-mono text-[11px]">
                                  <span
                                    className={`px-2 py-0.5 rounded-md font-semibold ${
                                      ex.difficulty === 'Hard'
                                        ? 'bg-rose-100 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                                        : ex.difficulty === 'Medium'
                                        ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                                        : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                                    }`}
                                  >
                                    {ex.difficulty}
                                  </span>
                                  <span className="theme-text-muted hidden sm:inline">{ex.sourcePage}</span>
                                </div>
                              </div>

                              <p className="text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                                <MathText text={language === 'km' ? ex.promptKm : ex.promptEn} />
                              </p>

                              <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                                <button
                                  onClick={() => handleToggleSolution(ex.id)}
                                  className="text-xs font-semibold theme-accent-text flex items-center gap-1 hover:underline"
                                >
                                  {showSol ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                                  <span>
                                    {showSol
                                      ? language === 'km'
                                        ? 'លាក់ដំណោះស្រាយ'
                                        : 'Hide Solution'
                                      : language === 'km'
                                      ? 'បង្ហាញដំណោះស្រាយលម្អិត'
                                      : 'View Step-by-Step Solution'}
                                  </span>
                                </button>

                                {isAiGenerated && (
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => void handleSaveExerciseToHelper(genEx, activeLesson)}
                                      disabled={isSavedToHelper}
                                      className={`px-3 py-1.5 rounded-xl border text-[11px] font-semibold flex items-center gap-1.5 transition-colors ${
                                        isSavedToHelper
                                          ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-400 text-emerald-700 dark:text-emerald-300'
                                          : 'theme-surface hover:border-[var(--accent-primary)]'
                                      }`}
                                    >
                                      {isSavedToHelper ? (
                                        <>
                                          <Check className="w-3.5 h-3.5" />
                                          <span>{language === 'km' ? 'បានរក្សាទុកក្នុង Helper' : 'Saved to Helper'}</span>
                                        </>
                                      ) : (
                                        <>
                                          <BookmarkPlus className="w-3.5 h-3.5 theme-accent-text" />
                                          <span>{language === 'km' ? 'រក្សាទុកទៅ Exercise Helper' : 'Save to Exercise Helper'}</span>
                                        </>
                                      )}
                                    </button>

                                    <button
                                      type="button"
                                      onClick={() => handleDeleteGeneratedExercise(activeLesson.id, ex.id)}
                                      className="p-1.5 rounded-xl theme-surface border theme-text-muted hover:text-rose-500"
                                      title={language === 'km' ? 'លុបលំហាត់នេះ' : 'Delete Exercise'}
                                      aria-label="Delete generated exercise"
                                    >
                                      <Trash2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                )}
                              </div>

                              {showSol && (
                                <div className="theme-surface border rounded-xl p-4 space-y-2 text-xs">
                                  <ol className="list-decimal pl-5 space-y-1.5 leading-relaxed">
                                    {(language === 'km' ? ex.stepsKm : ex.stepsEn).map((st, sIdx) => (
                                      <li key={sIdx}>
                                        <MathText text={st} />
                                      </li>
                                    ))}
                                  </ol>
                                  <div className="pt-2 border-t border-[var(--border-cozy)] font-semibold text-emerald-700 dark:text-emerald-300">
                                    {language === 'km' ? 'ចម្លើយ៖ ' : 'Answer: '}
                                    <MathText text={language === 'km' ? ex.answerKm : ex.answerEn} />
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Personal Formulas Composer — Inside EVERY Lesson */}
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
                </>
              )}
            </div>
          )}
        </div>
    </div>
  );
};
