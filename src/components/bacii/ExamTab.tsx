import React, { useState, useEffect, useMemo } from 'react';
import { useApp, BaciiSubTab } from '../../context/AppContext';
import {
  ALL_EXTRACTED_LESSONS,
  SUBJECT_TIME_LIMITS,
} from '../../data/extracted';
import { subjectsData } from '../../data/curriculum';
import { ExamGraphSpec, GeneratedSubjectExam, KhmerEssayType, SubjectId } from '../../types';
import { MathText } from '../MathText';
import { GraphRevealModal } from '../GraphRevealModal';
import { playSanctuaryChime } from '../../utils/sanctuaryEffects';
import {
  ClipboardCheck,
  Clock,
  ZoomIn,
  ZoomOut,
  AlertCircle,
  Loader2,
  Play,
  ArrowRight,
  Award,
  Check,
  Lock,
  CheckCircle2,
  XCircle,
  CalendarDays,
  Eye,
  EyeOff,
  Printer,
  PenLine,
  Sparkles,
  LineChart,
} from 'lucide-react';

interface Props {
  onNavigateTab: (tab: BaciiSubTab, subjectId?: SubjectId) => void;
}

const ZOOM_LEVELS = [0.6, 0.75, 0.9, 1.0, 1.15, 1.3];

export const ExamTab: React.FC<Props> = ({ onNavigateTab }) => {
  const { language, saveExamResult, customLessons, personalFormulas, scheduleConfig } = useApp();

  const dayOfWeek = new Date().getDay();
  const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
  const isExamModeEnabled = Boolean(scheduleConfig.schoolExamMode?.enabled);
  const isExamUnlocked = isWeekend && isExamModeEnabled;
  const todayDayLabel = new Date().toLocaleDateString(language === 'km' ? 'km-KH' : 'en-US', {
    weekday: 'long',
  });

  // Multi-subject selection & specific lessons per subject
  const [selectedSubjects, setSelectedSubjects] = useState<SubjectId[]>(['math']);
  const [khmerEssayType, setKhmerEssayType] = useState<KhmerEssayType>('discussion');
  const [selectedLessonsBySub, setSelectedLessonsBySub] = useState<Record<SubjectId, string[]>>(() => {
    const init: Record<SubjectId, string[]> = {
      math: ALL_EXTRACTED_LESSONS.filter((l) => l.subjectId === 'math').slice(0, 2).map((l) => l.id),
      physics: ALL_EXTRACTED_LESSONS.filter((l) => l.subjectId === 'physics').slice(0, 2).map((l) => l.id),
      chemistry: ALL_EXTRACTED_LESSONS.filter((l) => l.subjectId === 'chemistry').slice(0, 2).map((l) => l.id),
      biology: ALL_EXTRACTED_LESSONS.filter((l) => l.subjectId === 'biology').slice(0, 2).map((l) => l.id),
      khmer: ALL_EXTRACTED_LESSONS.filter((l) => l.subjectId === 'khmer').map((l) => l.id),
      english: ALL_EXTRACTED_LESSONS.filter((l) => l.subjectId === 'english').map((l) => l.id),
    };
    return init;
  });

  const [graphModalSpec, setGraphModalSpec] = useState<ExamGraphSpec | null>(null);

  // Exam runner state
  const [queueIndex, setQueueIndex] = useState<number>(0);
  const [isExamFlowActive, setIsExamFlowActive] = useState(false);
  const [activePaper, setActivePaper] = useState<GeneratedSubjectExam | null>(null);
  const [isGeneratingPaper, setIsGeneratingPaper] = useState(false);
  const [paperError, setPaperError] = useState<string | null>(null);

  // Normal A4 paper view controls & self-check rubric
  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const [checkedStages, setCheckedStages] = useState<Record<string, boolean>>({});
  const [manualScoreInput, setManualScoreInput] = useState<string>('');
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [awaitingNextApproval, setAwaitingNextApproval] = useState(false);
  const [zoomScale, setZoomScale] = useState<number>(0.9);

  // Khmer essay interactive writing / pasting & AI rubric evaluation
  const [khmerEssayText, setKhmerEssayText] = useState('');
  const [isGradingEssay, setIsGradingEssay] = useState(false);
  const [essayGradeError, setEssayGradeError] = useState<string | null>(null);
  const [essayEvaluation, setEssayEvaluation] = useState<{
    suggestedScore: number;
    maxPoints: number;
    feedbackKm: string;
    feedbackEn: string;
    strengthsKm: string[];
    improvementsKm: string[];
  } | null>(null);

  // Evaluation summary for current submitted paper
  const [lastOutcome, setLastOutcome] = useState<{
    earnedPoints: number;
    totalPoints: number;
    scorePercent: number;
    baciiGrade: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
    feedbackKm: string;
    feedbackEn: string;
  } | null>(null);

  // Countdown timer while taking active exam
  useEffect(() => {
    if (!isExamFlowActive || !activePaper || examSubmitted || secondsLeft <= 0) return;
    const t = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [isExamFlowActive, activePaper, examSubmitted, secondsLeft]);

  const lessonsMap = useMemo(() => {
    const map: Record<SubjectId, typeof ALL_EXTRACTED_LESSONS> = {
      math: [],
      physics: [],
      chemistry: [],
      biology: [],
      khmer: [],
      english: [],
    };
    ALL_EXTRACTED_LESSONS.forEach((l) => map[l.subjectId].push(l));
    customLessons.forEach((cl) => {
      if (cl.integrationMode === 'separate_lesson') {
        map[cl.subjectId].push({
          id: cl.id,
          subjectId: cl.subjectId,
          chapterKm: 'មេរៀនបន្ថែម',
          chapterEn: 'Custom Lesson',
          titleKm: cl.titleKm,
          titleEn: cl.titleEn,
          sourceFileName: 'Student Upload',
          sourcePages: 'Custom',
          isStem: ['math', 'physics', 'chemistry', 'biology'].includes(cl.subjectId),
          overviewKm: cl.notesKm,
          overviewEn: cl.notesEn,
          formulas: cl.formulas,
          exercises: cl.exercises,
        });
      }
    });
    return map;
  }, [customLessons]);

  const toggleSubject = (subId: SubjectId) => {
    setSelectedSubjects((prev) =>
      prev.includes(subId) ? prev.filter((s) => s !== subId) : [...prev, subId]
    );
  };

  const toggleLessonForSubject = (subId: SubjectId, lessonId: string) => {
    setSelectedLessonsBySub((prev) => {
      const current = prev[subId] || [];
      const next = current.includes(lessonId)
        ? current.filter((x) => x !== lessonId)
        : [...current, lessonId];
      return { ...prev, [subId]: next };
    });
  };

  const setAllLessonsForSubject = (subId: SubjectId, selectAll: boolean) => {
    setSelectedLessonsBySub((prev) => ({
      ...prev,
      [subId]: selectAll ? lessonsMap[subId].map((l) => l.id) : [],
    }));
  };

  const generatePaperForSubject = async (subId: SubjectId) => {
    setIsGeneratingPaper(true);
    setPaperError(null);
    setActivePaper(null);
    setShowAnswerKey(false);
    setCheckedStages({});
    setManualScoreInput('');
    setExamSubmitted(false);
    setLastOutcome(null);
    setAwaitingNextApproval(false);
    setKhmerEssayText('');
    setEssayEvaluation(null);
    setEssayGradeError(null);

    try {
      const subMeta = subjectsData.find((s) => s.id === subId)!;
      const available = lessonsMap[subId];
      const chosenIds = selectedLessonsBySub[subId] || [];
      const chosenLessons =
        chosenIds.length > 0
          ? available.filter((l) => chosenIds.includes(l.id))
          : available.slice(0, 2);

      const durationMinutes = SUBJECT_TIME_LIMITS[subId];

      const resp = await fetch('/api/ai/generate-exam', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subjectId: subId,
          subjectNameKm: subMeta.nameKm,
          subjectNameEn: subMeta.nameEn,
          durationMinutes,
          ...(subId === 'khmer' ? { khmerEssayType } : {}),
          lessons: chosenLessons.map((l) => ({
            id: l.id,
            titleKm: l.titleKm,
            titleEn: l.titleEn,
            overviewKm: l.overviewKm,
            overviewEn: l.overviewEn,
            formulas: (l.formulas || []).map((f) => ({
              nameEn: f.nameEn,
              expression: f.expression,
              explanationEn: f.explanationEn,
            })),
            personalFormulas: personalFormulas
              .filter(
                (pf) =>
                  pf.lessonId === l.id ||
                  (l.id === 'math-derivatives-in-action' &&
                    (pf.lessonId === 'math-derivatives' || pf.lessonId === 'math-curve-sketching'))
              )
              .map((pf) => ({
                nameEn: pf.nameEn,
                latexExpression: pf.latexExpression,
                meaningEn: pf.meaningEn,
              })),
            summaryNotes: (l.summaryNotes || []).map((n) => ({
              headingEn: n.headingEn,
              pointsEn: n.pointsEn,
              pointsKm: n.pointsKm,
            })),
            referenceTables: (l.referenceTables || []).map((tb) => ({
              titleEn: tb.titleEn,
              headers: tb.headers,
              rows: tb.rows,
            })),
            exercises: (l.exercises || []).slice(0, 3).map((e) => ({
              titleEn: e.titleEn,
              promptEn: e.promptEn,
            })),
          })),
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || `Failed to generate ${subMeta.nameEn} examination.`);
      }

      setActivePaper(data as GeneratedSubjectExam);
      setSecondsLeft(durationMinutes * 60);
    } catch (err) {
      setPaperError(err instanceof Error ? err.message : 'Exam generation error.');
    } finally {
      setIsGeneratingPaper(false);
    }
  };

  const handleEvaluateKhmerEssay = async () => {
    if (!activePaper?.khmerEssay || !khmerEssayText.trim() || isGradingEssay) return;
    setIsGradingEssay(true);
    setEssayGradeError(null);
    try {
      const resp = await fetch('/api/ai/grade-khmer-essay', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          essayType: activePaper.khmerEssay.essayType,
          topicPrompt: activePaper.khmerEssay.topicPromptKm,
          essayText: khmerEssayText,
          maxPoints: activePaper.khmerEssay.essayPoints,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Could not evaluate Khmer essay.');
      }
      setEssayEvaluation(data);
      if (typeof data.suggestedScore === 'number') {
        setManualScoreInput(String(data.suggestedScore));
      }
    } catch (err) {
      setEssayGradeError(err instanceof Error ? err.message : 'Essay evaluation failed.');
    } finally {
      setIsGradingEssay(false);
    }
  };

  const handleStartExamSession = async () => {
    if (!isExamUnlocked || selectedSubjects.length === 0) return;
    playSanctuaryChime('launch');
    setQueueIndex(0);
    setIsExamFlowActive(true);
    await generatePaperForSubject(selectedSubjects[0]);
  };

  const computeGrade = (percent: number): 'A' | 'B' | 'C' | 'D' | 'E' | 'F' => {
    if (percent >= 90) return 'A';
    if (percent >= 80) return 'B';
    if (percent >= 70) return 'C';
    if (percent >= 60) return 'D';
    if (percent >= 50) return 'E';
    return 'F';
  };

  const totalStageCount = useMemo(() => {
    if (!activePaper) return 0;
    const p1Count = activePaper.part1DoubleStage.length * 2;
    const p2Count = activePaper.part2MultiStage.reduce((acc, ex) => acc + ex.stages.length, 0);
    return p1Count + p2Count;
  }, [activePaper]);

  const checkedCount = useMemo(
    () => Object.values(checkedStages).filter(Boolean).length,
    [checkedStages]
  );

  const toggleStageCheck = (key: string) => {
    setCheckedStages((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleFinishAndRecordScore = async () => {
    if (!activePaper) return;

    let earnedPoints: number;
    const parsedManual = Number(manualScoreInput);
    if (manualScoreInput.trim() !== '' && !Number.isNaN(parsedManual)) {
      earnedPoints = Math.min(activePaper.totalPoints, Math.max(0, Math.round(parsedManual * 10) / 10));
    } else if (activePaper.khmerEssay && totalStageCount === 0 && essayEvaluation) {
      earnedPoints = Math.min(
        activePaper.totalPoints,
        Math.max(0, Math.round(essayEvaluation.suggestedScore * 10) / 10)
      );
    } else if (totalStageCount > 0 && checkedCount > 0) {
      earnedPoints = Math.round((checkedCount / totalStageCount) * activePaper.totalPoints * 10) / 10;
    } else {
      earnedPoints = Math.round(activePaper.totalPoints * 0.85 * 10) / 10;
    }

    const scorePercent =
      activePaper.totalPoints > 0
        ? Math.round((earnedPoints / activePaper.totalPoints) * 10000) / 100
        : 0;
    const baciiGrade = computeGrade(scorePercent);
    const elapsed = activePaper.durationMinutes * 60 - secondsLeft;

    const feedbackKm =
      scorePercent >= 80
        ? `លទ្ធផលល្អប្រសើរណាស់! ប្អូនទទួលបាន ${earnedPoints}/${activePaper.totalPoints} ពិន្ទុ (${scorePercent}%) — និទ្ទេស ${baciiGrade}។`
        : `ប្អូនទទួលបាន ${earnedPoints}/${activePaper.totalPoints} ពិន្ទុ (${scorePercent}%)។ សូមពិនិត្យអត្រាកំណែខាងក្រោមដើម្បីពង្រឹងចំណុចខ្វះខាត។`;
    const feedbackEn =
      scorePercent >= 80
        ? `Excellent BACII performance! Recorded ${earnedPoints}/${activePaper.totalPoints} pts (${scorePercent}%), achieving Grade ${baciiGrade}.`
        : `Recorded ${earnedPoints}/${activePaper.totalPoints} pts (${scorePercent}%). Review the official answer key below to refine your solution steps.`;

    setShowAnswerKey(true);
    setExamSubmitted(true);
    setLastOutcome({
      earnedPoints,
      totalPoints: activePaper.totalPoints,
      scorePercent,
      baciiGrade,
      feedbackKm,
      feedbackEn,
    });

    const hasMoreSubjects = queueIndex < selectedSubjects.length - 1;
    setAwaitingNextApproval(hasMoreSubjects);
    playSanctuaryChime('complete');

    await saveExamResult({
      subjectId: activePaper.subjectId,
      subjectName: activePaper.subjectNameEn,
      lessonIds: selectedLessonsBySub[activePaper.subjectId] || [],
      earnedPoints,
      totalPoints: activePaper.totalPoints,
      scorePercent,
      baciiGrade,
      durationSeconds: Math.max(1, elapsed),
      monthKey: '2026-12',
      feedbackKm,
      feedbackEn,
    });
  };

  const handleApproveAndMoveNext = async () => {
    playSanctuaryChime('tab');
    const nextIdx = queueIndex + 1;
    if (nextIdx >= selectedSubjects.length) {
      setIsExamFlowActive(false);
      onNavigateTab('progress');
      return;
    }
    setQueueIndex(nextIdx);
    await generatePaperForSubject(selectedSubjects[nextIdx]);
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;

  const totalPlanMinutes = selectedSubjects.reduce(
    (acc, sid) => acc + (SUBJECT_TIME_LIMITS[sid] || 0),
    0
  );

  return (
    <div className="space-y-6">
      {/* Official Weekend & Schedule Mode Rule Crest Header */}
      <div className="ledger-card print:hidden">
        <div className="ledger-header flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-bold opacity-85">
              <CalendarDays className="w-4 h-4" />
              <span>
                {language === 'km'
                  ? 'ថ្ងៃសៅរ៍ (គណិត, គីមី, រូប) · ថ្ងៃអាទិត្យ (ជីវៈ, ខ្មែរ, អង់គ្លេស)'
                  : 'Saturday (Math, Chemistry, Physics) & Sunday (Biology, Khmer, English)'}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-khmer-heading font-bold">
              {language === 'km'
                ? 'បន្ទប់ប្រឡងបាក់ឌុប A4 ផ្លូវការ'
                : 'Printable A4 BACII Examination Room'}
            </h2>
          </div>

          <div
            className={`px-3.5 py-2 rounded-xl border text-xs font-semibold flex items-center gap-2 self-start md:self-auto shrink-0 ${
              isExamUnlocked
                ? 'bg-emerald-500/20 border-emerald-300/40 text-emerald-100'
                : 'bg-white/10 border-white/20 text-white/85'
            }`}
          >
            {isExamUnlocked ? <CheckCircle2 className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
            <span>
              {isExamUnlocked
                ? language === 'km'
                  ? 'បន្ទប់ប្រឡងបើកដំណើរការ'
                  : 'Exam Room Unlocked'
                : language === 'km'
                ? 'បន្ទប់ប្រឡងត្រូវបានចាក់សោ'
                : 'Exam Room Locked'}
            </span>
          </div>
        </div>
      </div>

      {/* LOCK SCREEN when either Weekend or Schedule Exam Mode is not satisfied */}
      {!isExamUnlocked && (
        <div className="ledger-card lofty-elevation">
          <div className="ledger-header flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-khmer-heading font-bold text-base sm:text-lg">
                  {language === 'km'
                    ? 'ការប្រឡង A4 ត្រូវបានបិទជាបណ្ដោះអាសន្ន'
                    : 'Normal Exam Access Locked'}
                </h3>
                <p className="text-xs opacity-80">
                  {language === 'km'
                    ? 'បើកនៅថ្ងៃសៅរ៍ ឬថ្ងៃអាទិត្យ ជាមួយ Exam Mode ក្នុង Schedule'
                    : 'Unlocks Saturday / Sunday when Exam Mode is enabled in Schedule'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                playSanctuaryChime('tab');
                onNavigateTab('schedule');
              }}
              className="px-4 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-white/90 text-xs sm:text-sm font-bold flex items-center gap-2 shrink-0 self-start sm:self-auto shadow-xs transition-colors"
            >
              <CalendarDays className="w-4 h-4" />
              <span>{language === 'km' ? 'បើកផ្ទាំង Schedule' : 'Open Schedule Tab'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="ledger-rows">
            <div className="ledger-row py-4">
              <div className="flex items-center gap-3">
                {isWeekend ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
                )}
                <div className="text-xs sm:text-sm">
                  <div className="font-bold">
                    {language === 'km' ? '១. ថ្ងៃសៅរ៍ ឬថ្ងៃអាទិត្យ' : '1. Weekend Window (Sat / Sun)'}
                  </div>
                  <div className="theme-text-muted text-xs">
                    {isWeekend
                      ? language === 'km'
                        ? `ថ្ងៃនេះគឺ ${todayDayLabel}`
                        : `Today is ${todayDayLabel}`
                      : language === 'km'
                      ? `ថ្ងៃនេះគឺ ${todayDayLabel} — មិនមែនចុងសប្ដាហ៍`
                      : `Today is ${todayDayLabel} — Wait for Sat/Sun`}
                  </div>
                </div>
              </div>
              <span
                className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg ${
                  isWeekend
                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                    : 'theme-muted theme-text-muted'
                }`}
              >
                {isWeekend ? (language === 'km' ? 'រួចរាល់' : 'Active') : language === 'km' ? 'រង់ចាំ' : 'Locked'}
              </span>
            </div>

            <div className="ledger-row py-4">
              <div className="flex items-center gap-3">
                {isExamModeEnabled ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                ) : (
                  <XCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />
                )}
                <div className="text-xs sm:text-sm">
                  <div className="font-bold">
                    {language === 'km' ? '២. បើក Exam Mode ក្នុង Schedule' : '2. Exam Mode Enabled in Schedule'}
                  </div>
                  <div className="theme-text-muted text-xs">
                    {isExamModeEnabled
                      ? language === 'km'
                        ? 'បានបើកដំណើរការក្នុងកាលវិភាគ'
                        : 'Enabled in Schedule'
                      : language === 'km'
                      ? 'កំពុងបិទ — បើកក្នុងផ្ទាំង Schedule'
                      : 'Currently Off — Toggle in Schedule tab'}
                  </div>
                </div>
              </div>
              <span
                className={`text-xs font-mono font-bold px-2.5 py-1 rounded-lg ${
                  isExamModeEnabled
                    ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                    : 'theme-muted theme-text-muted'
                }`}
              >
                {isExamModeEnabled
                  ? language === 'km'
                    ? 'បានបើក'
                    : 'Active'
                  : language === 'km'
                  ? 'បិទ'
                  : 'Off'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* SETUP MODE: Multi-subject selector + Stepped Exam Plan Approval Ledger */}
      {isExamUnlocked && !isExamFlowActive && (
        <div className="space-y-6">
          <div className="ledger-card">
            <div className="ledger-header flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-khmer-heading font-bold text-base sm:text-lg">
                  {language === 'km'
                    ? '១. ជ្រើសរើសមុខវិជ្ជា និងមេរៀនសម្រាប់ប្រឡង'
                    : '1. Select Subjects & Lessons for Examination'}
                </h3>
              </div>
              <span className="text-xs font-mono opacity-85">
                {selectedSubjects.length} {language === 'km' ? 'មុខវិជ្ជា' : 'selected'}
              </span>
            </div>

            <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {subjectsData.map((sub) => {
                const isSelected = selectedSubjects.includes(sub.id);
                const subLessons = lessonsMap[sub.id];
                const chosenIds = selectedLessonsBySub[sub.id] || [];
                const timeLimit = SUBJECT_TIME_LIMITS[sub.id];

                return (
                  <div
                    key={sub.id}
                    className={`rounded-2xl border p-4 sm:p-5 space-y-3 transition-all ${
                      isSelected
                        ? 'border-[var(--accent-primary)] theme-accent-soft shadow-xs'
                        : 'theme-muted opacity-90'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => {
                            playSanctuaryChime('tick');
                            toggleSubject(sub.id);
                          }}
                          className="w-4 h-4 accent-[var(--accent-primary)]"
                        />
                        <div>
                          <span className="font-khmer-heading font-bold text-base block">
                            {language === 'km' ? sub.nameKm : sub.nameEn}
                          </span>
                          <span className="text-[11px] theme-text-muted font-mono">
                            {timeLimit} {language === 'km' ? 'នាទី' : 'minutes'}
                          </span>
                        </div>
                      </label>

                      <div className="flex items-center gap-1.5">
                        {isSelected && (
                          <>
                            <button
                              type="button"
                              onClick={() => setAllLessonsForSubject(sub.id, true)}
                              className="text-[10px] font-semibold px-2 py-1 rounded-lg theme-surface border hover:opacity-80"
                            >
                              {language === 'km' ? 'ទាំងអស់' : 'All'}
                            </button>
                            <button
                              type="button"
                              onClick={() => setAllLessonsForSubject(sub.id, false)}
                              className="text-[10px] font-semibold px-2 py-1 rounded-lg theme-surface border hover:opacity-80"
                            >
                              {language === 'km' ? 'សម្អាត' : 'Clear'}
                            </button>
                          </>
                        )}
                        <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-xl theme-surface border">
                          {chosenIds.length}/{subLessons.length}
                        </span>
                      </div>
                    </div>

                    {isSelected && (
                      <div className="pt-2 border-t border-[var(--border-cozy)] space-y-2.5">
                        {/* Khmer Essay Mode Chooser before Starting Exam */}
                        {sub.id === 'khmer' && (
                          <div className="p-3 rounded-xl theme-surface border space-y-2">
                            <div className="text-[11px] font-khmer-heading font-bold theme-accent-text">
                              {language === 'km'
                                ? 'ជ្រើសរើសប្រភេទតែងសេចក្ដីមុនចាប់ផ្ដើមប្រឡង៖'
                                : 'Choose Khmer Essay Style:'}
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                              <button
                                type="button"
                                onClick={() => setKhmerEssayType('discussion')}
                                className={`px-3 py-2 rounded-xl border text-left text-xs font-semibold transition-all ${
                                  khmerEssayType === 'discussion'
                                    ? 'theme-accent-bg text-white border-transparent shadow-xs'
                                    : 'theme-muted hover:opacity-90'
                                }`}
                              >
                                ប្រធានតែងសេចក្ដីបែបពិភាក្សា
                              </button>
                              <button
                                type="button"
                                onClick={() => setKhmerEssayType('explanatory')}
                                className={`px-3 py-2 rounded-xl border text-left text-xs font-semibold transition-all ${
                                  khmerEssayType === 'explanatory'
                                    ? 'theme-accent-bg text-white border-transparent shadow-xs'
                                    : 'theme-muted hover:opacity-90'
                                }`}
                              >
                                ប្រធានតែងសេចក្ដីបែបពន្យល់
                              </button>
                            </div>
                          </div>
                        )}

                        <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
                          {subLessons.map((lesson) => {
                            const checked = chosenIds.includes(lesson.id);
                            return (
                              <label
                                key={lesson.id}
                                className="flex items-start gap-2 text-xs cursor-pointer py-1"
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleLessonForSubject(sub.id, lesson.id)}
                                  className="mt-0.5 accent-[var(--accent-primary)]"
                                />
                                <span className="leading-snug flex-1">
                                  <MathText text={language === 'km' ? lesson.titleKm : lesson.titleEn} />
                                </span>
                                {lesson.mathCategory && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded-md theme-surface border font-medium shrink-0">
                                    {lesson.mathCategory === 'algebra'
                                      ? language === 'km'
                                        ? 'ពិជគណិត'
                                        : 'Algebra'
                                      : language === 'km'
                                      ? 'ធរណីមាត្រ'
                                      : 'Geometry'}
                                  </span>
                                )}
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Image #3 Stepped Exam Plan Approval Ledger */}
          <div className="ledger-card lofty-elevation">
            <div className="ledger-header flex flex-wrap items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider opacity-80">
                  {language === 'km' ? 'ផែនការវិញ្ញាសា · ត្រួតពិនិត្យមុនបង្កើត' : 'Examination Blueprint · Review Plan'}
                </div>
                <h3 className="font-khmer-heading font-bold text-base sm:text-lg">
                  {language === 'km' ? '២. អនុម័តផែនការប្រឡង A4' : '2. Approve A4 Examination Plan'}
                </h3>
              </div>
              <span className="text-xs font-mono font-bold px-3 py-1 rounded-xl bg-white/15">
                {totalPlanMinutes} {language === 'km' ? 'នាទីសរុប' : 'total min'}
              </span>
            </div>

            {selectedSubjects.length === 0 ? (
              <div className="p-6 text-center text-xs theme-text-muted">
                {language === 'km'
                  ? 'សូមជ្រើសរើសមុខវិជ្ជាយ៉ាងតិច ១ ខាងលើ ដើម្បីត្រួតពិនិត្យផែនការវិញ្ញាសា។'
                  : 'Select at least 1 subject above to preview your examination blueprint.'}
              </div>
            ) : (
              <div className="ledger-rows">
                {selectedSubjects.map((sid) => {
                  const sub = subjectsData.find((s) => s.id === sid);
                  const count = (selectedLessonsBySub[sid] || []).length || Math.min(2, lessonsMap[sid].length);
                  const minsForSub = SUBJECT_TIME_LIMITS[sid];
                  return (
                    <div key={sid} className="ledger-row text-xs sm:text-sm">
                      <div className="flex items-center gap-2.5">
                        <span className="slot-badge theme-accent-soft theme-accent-text">
                          {selectedSubjects.indexOf(sid) + 1}
                        </span>
                        <div>
                          <div className="font-khmer-heading font-bold">
                            {language === 'km' ? sub?.nameKm : sub?.nameEn}
                          </div>
                          {sid === 'khmer' && (
                            <div className="text-[11px] theme-text-muted">
                              {khmerEssayType === 'discussion'
                                ? 'ប្រធានបែបពិភាក្សា · 75 pts'
                                : 'ប្រធានបែបពន្យល់ · 75 pts'}
                            </div>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-4 font-mono text-xs theme-text-muted shrink-0">
                        <span>
                          {count} {language === 'km' ? 'មេរៀន' : 'lessons'}
                        </span>
                        <span className="font-bold theme-text">{minsForSub} min</span>
                      </div>
                    </div>
                  );
                })}

                <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 bg-[var(--bg-muted)]/60">
                  <div className="flex flex-wrap items-center gap-2 text-xs theme-text-muted">
                    <span className="px-2.5 py-1 rounded-lg theme-surface border font-mono font-semibold">
                      A4 Printable Format
                    </span>
                    <span className="px-2.5 py-1 rounded-lg theme-surface border font-mono font-semibold">
                      KaTeX Verified
                    </span>
                  </div>

                  <button
                    onClick={handleStartExamSession}
                    disabled={selectedSubjects.length === 0}
                    className="px-6 py-3 rounded-2xl theme-accent-bg text-white text-sm font-semibold flex items-center gap-2.5 disabled:opacity-50 shadow-sm shrink-0"
                  >
                    <Play className="w-4 h-4" />
                    <span>
                      {language === 'km'
                        ? `ចាប់ផ្ដើមប្រឡង (${selectedSubjects.length} មុខវិជ្ជា)`
                        : `Start Examination (${selectedSubjects.length} Subject${selectedSubjects.length > 1 ? 's' : ''})`}
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ACTIVE EXAMINATION ROOM */}
      {isExamUnlocked && isExamFlowActive && (
        <div className="space-y-4">
          {/* Exam Control Toolbar */}
          <div className="ledger-card p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 sticky top-16 z-30 print:hidden">
            <div className="flex items-center gap-3">
              <div className="theme-accent-soft theme-accent-text px-3 py-1.5 rounded-xl text-xs font-bold font-mono">
                {language === 'km'
                  ? `មុខវិជ្ជាទី ${queueIndex + 1}/${selectedSubjects.length}`
                  : `Subject ${queueIndex + 1} of ${selectedSubjects.length}`}
              </div>
              {activePaper && (
                <div>
                  <div className="font-khmer-heading font-bold text-sm sm:text-base">
                    {language === 'km' ? activePaper.subjectNameKm : activePaper.subjectNameEn}
                  </div>
                  <div className="text-[11px] theme-text-muted font-mono">
                    {activePaper.difficultyBreakdown.hardCount} Hard ·{' '}
                    {activePaper.difficultyBreakdown.mediumCount} Medium ·{' '}
                    {activePaper.difficultyBreakdown.easyCount} Easy
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {/* Zoom Controls */}
              <div className="theme-muted border rounded-2xl px-2.5 py-1.5 flex items-center gap-1.5 text-xs">
                <button
                  onClick={() => {
                    const idx = ZOOM_LEVELS.indexOf(zoomScale);
                    if (idx > 0) setZoomScale(ZOOM_LEVELS[idx - 1]);
                  }}
                  className="p-1 hover:opacity-75"
                  aria-label="Zoom out A4 sheet"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="font-mono font-bold w-11 text-center">
                  {Math.round(zoomScale * 100)}%
                </span>
                <button
                  onClick={() => {
                    const idx = ZOOM_LEVELS.indexOf(zoomScale);
                    if (idx < ZOOM_LEVELS.length - 1) setZoomScale(ZOOM_LEVELS[idx + 1]);
                  }}
                  className="p-1 hover:opacity-75"
                  aria-label="Zoom in A4 sheet"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
              </div>

              {/* Countdown Timer */}
              <div className="theme-muted border rounded-2xl px-3.5 py-1.5 flex items-center gap-2">
                <Clock className="w-4 h-4 theme-accent-text" />
                <span className="font-mono font-bold text-sm tabular-nums">
                  {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
                </span>
              </div>

              {activePaper && (
                <>
                  <button
                    type="button"
                    onClick={() => setShowAnswerKey((p) => !p)}
                    className="px-3.5 py-2 rounded-2xl theme-muted border text-xs font-semibold flex items-center gap-1.5 hover:opacity-90"
                  >
                    {showAnswerKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                    <span>
                      {showAnswerKey
                        ? language === 'km'
                          ? 'លាក់អត្រាកំណែ'
                          : 'Hide Answer Key'
                        : language === 'km'
                        ? 'មើលអត្រាកំណែ'
                        : 'Show Answer Key'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="px-3.5 py-2 rounded-2xl theme-muted border text-xs font-semibold flex items-center gap-1.5 hover:opacity-90"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>{language === 'km' ? 'បោះពុម្ព A4' : 'Print A4'}</span>
                  </button>
                </>
              )}

              <button
                onClick={() => {
                  setIsExamFlowActive(false);
                  setActivePaper(null);
                }}
                className="px-3 py-2 rounded-2xl theme-muted border text-xs font-medium hover:opacity-90"
              >
                {language === 'km' ? 'ចេញពីបន្ទប់ប្រឡង' : 'Exit Room'}
              </button>
            </div>
          </div>

          {/* Loading State */}
          {isGeneratingPaper && (
            <div className="ledger-card p-12 text-center space-y-3">
              <Loader2 className="w-10 h-10 animate-spin theme-accent-text mx-auto" />
              <h4 className="font-khmer-heading font-bold text-lg">
                {language === 'km'
                  ? 'កំពុងស្កេនមេរៀន និងរៀបចំវិញ្ញាសា A4 តាមទម្រង់មុខវិជ្ជា...'
                  : 'Scanning Selected Lessons & Generating Randomized BACII Paper...'}
              </h4>
            </div>
          )}

          {/* Error State */}
          {paperError && (
            <div className="p-6 rounded-3xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200 space-y-3">
              <div className="flex items-center gap-2 font-bold text-sm">
                <AlertCircle className="w-5 h-5" />
                <span>{paperError}</span>
              </div>
              <button
                onClick={() => generatePaperForSubject(selectedSubjects[queueIndex])}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold"
              >
                {language === 'km' ? 'សាកល្បងបង្កើតម្តងទៀត' : 'Retry Generating Paper'}
              </button>
            </div>
          )}

          {/* Self-Check & Score Submission Panel */}
          {activePaper && !examSubmitted && (
            <div className="ledger-card p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden">
              <div className="space-y-1">
                <h4 className="font-khmer-heading font-bold text-sm">
                  {language === 'km'
                    ? 'រក្សាទុកពិន្ទុបន្ទាប់ពីធ្វើលើក្រដាសរួច'
                    : 'Record Your Score After Completing on Paper'}
                </h4>
                <p className="text-xs theme-text-muted">
                  {activePaper.khmerEssay && totalStageCount === 0
                    ? language === 'km'
                      ? `សរសេរតែងសេចក្ដី ១ ប្រធានខាងក្រោម ឬវាយពិន្ទុដោយផ្ទាល់ (០–${activePaper.totalPoints})៖`
                      : `Write your Khmer essay below or enter your score directly (0–${activePaper.totalPoints}):`
                    : language === 'km'
                    ? `ធីកដំណាក់កាល (${checkedCount}/${totalStageCount}) ឬវាយពិន្ទុដោយផ្ទាល់ (០–${activePaper.totalPoints})៖`
                    : `Checked stages (${checkedCount}/${totalStageCount}) or enter score directly (0–${activePaper.totalPoints}):`}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <input
                  type="number"
                  min={0}
                  max={activePaper.totalPoints}
                  step="0.5"
                  value={manualScoreInput}
                  onChange={(e) => setManualScoreInput(e.target.value)}
                  placeholder={
                    totalStageCount > 0 && checkedCount > 0
                      ? `${Math.round((checkedCount / totalStageCount) * activePaper.totalPoints * 10) / 10} pts`
                      : `0–${activePaper.totalPoints}`
                  }
                  className="w-28 px-3 py-2 rounded-xl theme-muted border text-xs font-mono font-bold"
                />
                <button
                  onClick={handleFinishAndRecordScore}
                  className="px-4 py-2.5 rounded-2xl theme-accent-bg text-white text-xs font-semibold flex items-center gap-2 shadow-xs"
                >
                  <ClipboardCheck className="w-4 h-4" />
                  <span>{language === 'km' ? 'បញ្ចប់ & រក្សាទុកពិន្ទុ' : 'Finish & Save Score'}</span>
                </button>
              </div>
            </div>
          )}

          {/* Score & Approval Gate Banner after Submission */}
          {examSubmitted && lastOutcome && (
            <div className="ledger-card border-2 border-[var(--accent-primary)] p-6 space-y-4 print:hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl theme-accent-bg text-white flex flex-col items-center justify-center shadow-sm">
                    <span className="text-[10px] uppercase font-bold">Grade</span>
                    <span className="text-2xl font-mono font-bold leading-none">
                      {lastOutcome.baciiGrade}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs theme-text-muted font-semibold">
                      {language === 'km'
                        ? 'លទ្ធផលប្រឡងត្រូវបានរក្សាទុកក្នុង Progress Tab រួចរាល់'
                        : 'Result saved permanently to your Progress Tab'}
                    </div>
                    <div className="text-xl font-bold font-mono">
                      {lastOutcome.earnedPoints} / {lastOutcome.totalPoints} pts ({lastOutcome.scorePercent}%)
                    </div>
                    <p className="text-xs sm:text-sm theme-text-muted mt-0.5">
                      <MathText text={language === 'km' ? lastOutcome.feedbackKm : lastOutcome.feedbackEn} />
                    </p>
                  </div>
                </div>

                {/* User Approval Gate before next subject */}
                {awaitingNextApproval ? (
                  <button
                    onClick={handleApproveAndMoveNext}
                    className="px-5 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shrink-0 shadow-sm"
                  >
                    <Check className="w-4 h-4" />
                    <span>
                      {language === 'km'
                        ? `យល់ព្រម & បន្តទៅមុខវិជ្ជាបន្ទាប់ (${
                            subjectsData.find((s) => s.id === selectedSubjects[queueIndex + 1])?.nameKm
                          })`
                        : `Approve & Move to Next Subject (${
                            subjectsData.find((s) => s.id === selectedSubjects[queueIndex + 1])?.nameEn
                          })`}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setIsExamFlowActive(false);
                      onNavigateTab('progress');
                    }}
                    className="px-5 py-3 rounded-2xl theme-accent-bg text-white text-xs sm:text-sm font-semibold flex items-center gap-2 shrink-0"
                  >
                    <Award className="w-4 h-4" />
                    <span>{language === 'km' ? 'មើលរបាយការណ៍ Progress' : 'View Full Progress'}</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* NORMAL PRINTABLE A4 EXAMINATION SHEET */}
          {activePaper && (
            <div className="ledger-card p-4 sm:p-6 overflow-x-auto print:border-0 print:p-0 print:bg-white">
              <div className="flex justify-center">
                <div
                  className="a4-paper-sheet rounded-sm font-khmer-body"
                  style={{ zoom: zoomScale } as React.CSSProperties}
                >
                  {/* Official Cambodian MoEYS Printed Header */}
                  <div className="border-b-2 border-neutral-900 pb-4 mb-6">
                    <div className="flex justify-between items-start text-xs leading-relaxed">
                      <div>
                        <p className="font-bold">ក្រសួងអប់រំ យុវជន និងកីឡា</p>
                        <p>ប្រឡងសញ្ញាបត្រមធ្យមសិក្សាទុតិយភូមិ (BACII)</p>
                      </div>
                      <div className="text-center font-bold">
                        <p>ព្រះរាជាណាចក្រកម្ពុជា</p>
                        <p>ជាតិ សាសនា ព្រះមហាក្សត្រ</p>
                      </div>
                    </div>

                    <div className="mt-4 text-center space-y-1">
                      <h3 className="text-xl font-khmer-heading font-bold uppercase">
                        វិញ្ញាសា៖ {activePaper.subjectNameKm} ({activePaper.subjectNameEn})
                      </h3>
                      {(activePaper.examFormatLabelKm || activePaper.examFormatLabelEn) && (
                        <p className="text-xs font-semibold text-neutral-700">
                          {language === 'km' ? activePaper.examFormatLabelKm : activePaper.examFormatLabelEn}
                        </p>
                      )}
                      <p className="text-xs font-mono">
                        រយៈពេល៖ {activePaper.durationMinutes} នាទី · ពិន្ទុសរុប៖ {activePaper.totalPoints} ពិន្ទុ
                      </p>
                      <p className="text-[11px] text-neutral-600">
                        Topics: <MathText text={activePaper.selectedLessonTitles.join(' · ')} />
                      </p>
                    </div>
                  </div>

                  {/* KHMER ESSAY SECTION (Discussion or Explanatory) */}
                  {activePaper.khmerEssay && (
                    <div className="space-y-4 mb-8 border-b-2 border-neutral-300 pb-6">
                      <div className="bg-neutral-100 border border-neutral-300 px-3 py-1.5 flex items-center justify-between text-sm font-khmer-heading font-bold">
                        <span>
                          {language === 'km'
                            ? activePaper.khmerEssay.essayTypeLabelKm
                            : activePaper.khmerEssay.essayTypeLabelEn}
                        </span>
                        <span className="font-mono text-xs">{activePaper.khmerEssay.essayPoints} pts</span>
                      </div>

                      <div className="p-4 border border-neutral-300 bg-neutral-50 rounded text-sm leading-relaxed space-y-2">
                        <p className="font-bold">
                          {language === 'km' ? 'ប្រធាន៖ ' : 'Essay Prompt: '}
                          <MathText text={activePaper.khmerEssay.topicPromptKm} />
                        </p>
                        {language === 'en' && (
                          <p className="text-xs text-neutral-600">
                            <MathText text={activePaper.khmerEssay.topicPromptEn} />
                          </p>
                        )}
                      </div>

                      {showAnswerKey && (
                        <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded text-xs space-y-2 text-emerald-950">
                          <div className="font-bold">
                            {language === 'km' ? 'គម្រោងតែងសេចក្ដី និងគំនិតសំខាន់ៗ៖' : 'Official Outline & Key Arguments:'}
                          </div>
                          <ul className="list-disc pl-5 space-y-1">
                            {(language === 'km'
                              ? activePaper.khmerEssay.outlineGuideKm
                              : activePaper.khmerEssay.outlineGuideEn
                            ).map((g, i) => (
                              <li key={i}>
                                <MathText text={g} />
                              </li>
                            ))}
                          </ul>
                          <div className="font-semibold pt-1">
                            {language === 'km' ? 'ឧទាហរណ៍ និងគំនិតស្នូល៖' : 'Supporting Literature Evidence:'}
                          </div>
                          <ul className="list-disc pl-5 space-y-1">
                            {(language === 'km'
                              ? activePaper.khmerEssay.sampleKeyPointsKm
                              : activePaper.khmerEssay.sampleKeyPointsEn
                            ).map((pt, i) => (
                              <li key={i}>
                                <MathText text={pt} />
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  )}

                  {/* PART I: Rendered when present (English / Humanities drills) */}
                  {activePaper.part1DoubleStage.length > 0 && (
                    <div className="space-y-5 mb-8">
                      <div className="bg-neutral-100 border border-neutral-300 px-3 py-1.5 text-sm font-khmer-heading font-bold">
                        {language === 'km'
                          ? `ផ្នែកទី ១៖ សំណួរពីរដំណាក់កាល (${activePaper.part1DoubleStage.length} សំណួរ)`
                          : `Part I — ${activePaper.part1DoubleStage.length} Double-Stage Questions`}
                      </div>

                      {activePaper.part1DoubleStage.map((q) => (
                        <div key={q.id} className="border-b border-neutral-200 pb-4 space-y-2.5">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-bold font-khmer-heading">
                              សំណួរទី {q.number} (<MathText text={q.sourceLessonTitle} />)
                            </span>
                            <span className="font-mono text-neutral-600">
                              [{q.difficulty} · 2 stages · {q.points} pts]
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed">
                            <MathText text={language === 'km' ? q.contextKm : q.contextEn} />
                          </p>

                          {/* Stage A */}
                          <div className="pl-4 space-y-1">
                            <div className="flex items-start justify-between gap-3 text-xs leading-relaxed">
                              <p>
                                <span className="font-bold">ក.</span>{' '}
                                <MathText text={language === 'km' ? q.stageA.promptKm : q.stageA.promptEn} />
                              </p>
                              {showAnswerKey && !examSubmitted && (
                                <input
                                  type="checkbox"
                                  checked={Boolean(checkedStages[`${q.id}-A`])}
                                  onChange={() => toggleStageCheck(`${q.id}-A`)}
                                  title="Mark Stage A correct"
                                  className="mt-1 shrink-0 accent-emerald-600 print:hidden"
                                />
                              )}
                            </div>
                            {showAnswerKey && (
                              <p className="text-[11px] text-emerald-900 bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 rounded">
                                <span className="font-bold">{language === 'km' ? 'ចម្លើយ ក៖ ' : 'Key A: '}</span>
                                <MathText text={language === 'km' ? q.stageA.explanationKm : q.stageA.explanationEn} />
                              </p>
                            )}
                          </div>

                          {/* Stage B */}
                          <div className="pl-4 space-y-1">
                            <div className="flex items-start justify-between gap-3 text-xs leading-relaxed">
                              <p>
                                <span className="font-bold">ខ.</span>{' '}
                                <MathText text={language === 'km' ? q.stageB.promptKm : q.stageB.promptEn} />
                              </p>
                              {showAnswerKey && !examSubmitted && (
                                <input
                                  type="checkbox"
                                  checked={Boolean(checkedStages[`${q.id}-B`])}
                                  onChange={() => toggleStageCheck(`${q.id}-B`)}
                                  title="Mark Stage B correct"
                                  className="mt-1 shrink-0 accent-emerald-600 print:hidden"
                                />
                              )}
                            </div>
                            {showAnswerKey && (
                              <p className="text-[11px] text-emerald-900 bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 rounded">
                                <span className="font-bold">{language === 'km' ? 'ចម្លើយ ខ៖ ' : 'Key B: '}</span>
                                <MathText text={language === 'km' ? q.stageB.explanationKm : q.stageB.explanationEn} />
                              </p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* PART II / MAIN EXERCISES */}
                  {activePaper.part2MultiStage.length > 0 && (
                    <div className="space-y-5">
                      <div className="bg-neutral-100 border border-neutral-300 px-3 py-1.5 text-sm font-khmer-heading font-bold">
                        {activePaper.subjectId === 'math'
                          ? 'លំហាត់គណិតវិទ្យាទាំង ៨ (៣–៤ ដំណាក់កាលក្នុងមួយលំហាត់)'
                          : activePaper.subjectId === 'biology' ||
                            activePaper.subjectId === 'chemistry' ||
                            activePaper.subjectId === 'physics'
                          ? 'លំហាត់វិទ្យាសាស្ត្រទាំង ៥ (៣–៥ សំណួរតភ្ជាប់គ្នាក្នុងមួយលំហាត់)'
                          : activePaper.subjectId === 'khmer'
                          ? 'ផ្នែកសំណួរអក្សរសិល្ប៍ និងវេយ្យាករណ៍'
                          : `Part II — ${activePaper.part2MultiStage.length} Multi-Stage Exercises`}
                      </div>

                      {activePaper.part2MultiStage.map((ex) => (
                        <div key={ex.id} className="border-b border-neutral-200 pb-4 space-y-2.5">
                          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-bold font-khmer-heading">
                              លំហាត់ទី {ex.number}៖{' '}
                              <MathText text={language === 'km' ? ex.titleKm : ex.titleEn} />
                            </span>
                            <div className="flex items-center gap-2">
                              {ex.graphSpec && (
                                <button
                                  type="button"
                                  onClick={() => setGraphModalSpec(ex.graphSpec!)}
                                  className="px-2.5 py-1 rounded-lg bg-neutral-900 text-white text-[11px] font-semibold inline-flex items-center gap-1 hover:opacity-85 print:hidden"
                                >
                                  <LineChart className="w-3.5 h-3.5" />
                                  <span>{language === 'km' ? 'បង្ហាញក្រាប (Reveal Graph)' : 'Reveal Graph'}</span>
                                </button>
                              )}
                              <span className="font-mono text-neutral-600">
                                [{ex.difficulty} · {ex.stages.length} stages · {ex.points} pts]
                              </span>
                            </div>
                          </div>
                          <p className="text-sm leading-relaxed">
                            <MathText text={language === 'km' ? ex.stemKm : ex.stemEn} />
                          </p>

                          <div className="space-y-1.5 pl-4">
                            {ex.stages.map((st, sIdx) => {
                              const key = `${ex.id}-s${sIdx}`;
                              return (
                                <div key={st.stageId || sIdx} className="space-y-1">
                                  <div className="flex items-start justify-between gap-3 text-xs leading-relaxed">
                                    <p>
                                      <span className="font-bold">
                                        <MathText text={language === 'km' ? st.labelKm : st.labelEn} />
                                      </span>{' '}
                                      <MathText text={language === 'km' ? st.promptKm : st.promptEn} />
                                    </p>
                                    {showAnswerKey && !examSubmitted && (
                                      <input
                                        type="checkbox"
                                        checked={Boolean(checkedStages[key])}
                                        onChange={() => toggleStageCheck(key)}
                                        title="Mark stage correct"
                                        className="mt-1 shrink-0 accent-emerald-600 print:hidden"
                                      />
                                    )}
                                  </div>
                                  {showAnswerKey && (
                                    <p className="text-[11px] text-emerald-900 bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 rounded">
                                      <span className="font-bold">
                                        {language === 'km' ? 'ដំណោះស្រាយ៖ ' : 'Solution: '}
                                      </span>
                                      <MathText text={language === 'km' ? st.solutionStepKm : st.solutionStepEn} />
                                    </p>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* INTERACTIVE KHMER ESSAY WRITING / PASTING WORKSPACE (only for Khmer Essay Exam) */}
          {activePaper?.khmerEssay && (
            <div className="ledger-card print:hidden">
              <div className="ledger-header flex flex-wrap items-center justify-between gap-3">
                <h4 className="font-khmer-heading font-bold text-base flex items-center gap-2">
                  <PenLine className="w-4 h-4" />
                  <span>
                    {language === 'km'
                      ? 'សរសេរ ឬបិទភ្ជាប់តែងសេចក្ដីរបស់ប្អូននៅទីនេះ'
                      : 'Write or Paste Your Khmer Essay Response'}
                  </span>
                </h4>
                <span className="text-xs font-mono opacity-85">
                  {khmerEssayText.trim() ? khmerEssayText.trim().split(/\s+/).length : 0}{' '}
                  {language === 'km' ? 'ពាក្យ / កថាខណ្ឌ' : 'words'} · {khmerEssayText.length} chars
                </span>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <textarea
                  value={khmerEssayText}
                  onChange={(e) => setKhmerEssayText(e.target.value)}
                  rows={8}
                  placeholder={
                    language === 'km'
                      ? 'សូមសរសេរ សេចក្ដីផ្ដើម · តួសេចក្ដី · សេចក្ដីបញ្ចប់ នៅទីនេះ...'
                      : 'Write or paste your Khmer essay here (សេចក្ដីផ្ដើម / តួសេចក្ដី / សេចក្ដីបញ្ចប់)...'
                  }
                  className="w-full theme-muted border rounded-2xl p-4 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] resize-y"
                />

                {essayGradeError && (
                  <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs">
                    {essayGradeError}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-end gap-3">
                  <button
                    type="button"
                    onClick={() => void handleEvaluateKhmerEssay()}
                    disabled={isGradingEssay || khmerEssayText.trim().length < 25}
                    className="px-4 py-2.5 rounded-2xl theme-accent-bg text-white text-xs font-semibold flex items-center gap-2 disabled:opacity-50 shadow-xs"
                  >
                    {isGradingEssay ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>{language === 'km' ? 'កំពុងកែ និងវាយតម្លៃ...' : 'Evaluating Essay...'}</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4" />
                        <span>
                          {language === 'km' ? 'វាយតម្លៃតែងសេចក្ដីដោយ AI' : 'Evaluate Essay with AI Rubric'}
                        </span>
                      </>
                    )}
                  </button>
                </div>

                {essayEvaluation && (
                  <div className="ledger-card border border-[var(--accent-primary)]/40 p-4 space-y-2.5 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-khmer-heading font-bold text-sm theme-accent-text">
                      {language === 'km'
                        ? `ពិន្ទុណែនាំសម្រាប់ផ្នែកតែងសេចក្ដី៖ ${essayEvaluation.suggestedScore} / ${essayEvaluation.maxPoints}`
                        : `Suggested Essay Score: ${essayEvaluation.suggestedScore} / ${essayEvaluation.maxPoints}`}
                    </span>
                  </div>
                  <p className="leading-relaxed">
                    <MathText text={language === 'km' ? essayEvaluation.feedbackKm : essayEvaluation.feedbackEn} />
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                    <div>
                      <div className="font-bold text-emerald-700 dark:text-emerald-300 mb-1">
                        {language === 'km' ? 'ចំណុចខ្លាំង៖' : 'Strengths:'}
                      </div>
                      <ul className="list-disc pl-4 space-y-0.5 theme-text-muted">
                        {essayEvaluation.strengthsKm.map((s, i) => (
                          <li key={i}>
                            <MathText text={s} />
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="font-bold text-amber-700 dark:text-amber-300 mb-1">
                        {language === 'km' ? 'គួរពង្រឹងបន្ថែម៖' : 'To Improve:'}
                      </div>
                      <ul className="list-disc pl-4 space-y-0.5 theme-text-muted">
                        {essayEvaluation.improvementsKm.map((s, i) => (
                          <li key={i}>
                            <MathText text={s} />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
              </div>
            </div>
          )}
        </div>
      )}

      {graphModalSpec && (
        <GraphRevealModal
          spec={graphModalSpec}
          language={language}
          onClose={() => setGraphModalSpec(null)}
        />
      )}
    </div>
  );
};
