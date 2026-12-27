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
  CheckCircle2,
  Eye,
  EyeOff,
  Printer,
  PenLine,
  Sparkles,
  LineChart,
  ArrowLeft,
  Calculator,
  Zap,
  FlaskConical,
  Dna,
  BookOpen,
  Languages,
  CalendarDays,
  ArrowUpRight,
  X,
} from 'lucide-react';

interface Props {
  onNavigateTab: (tab: BaciiSubTab, subjectId?: SubjectId) => void;
}

const ZOOM_LEVELS = [0.6, 0.75, 0.9, 1.0, 1.15, 1.3];

export const ExamTab: React.FC<Props> = ({ onNavigateTab }) => {
  const { language, saveExamResult, customLessons, personalFormulas } = useApp();

  const isExamUnlocked = true;

  const [setupStage, setSetupStage] = useState<'subjects' | 'lessons'>('subjects');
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

  const [queueIndex, setQueueIndex] = useState<number>(0);
  const [isExamFlowActive, setIsExamFlowActive] = useState(false);
  const [activePaper, setActivePaper] = useState<GeneratedSubjectExam | null>(null);
  const [isGeneratingPaper, setIsGeneratingPaper] = useState(false);
  const [paperError, setPaperError] = useState<string | null>(null);

  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const [checkedStages, setCheckedStages] = useState<Record<string, boolean>>({});
  const [manualScoreInput, setManualScoreInput] = useState<string>('');
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [celebrate, setCelebrate] = useState(false);
  const [awaitingNextApproval, setAwaitingNextApproval] = useState(false);
  const [zoomScale, setZoomScale] = useState<number>(0.9);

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

  const [lastOutcome, setLastOutcome] = useState<{
    earnedPoints: number;
    totalPoints: number;
    scorePercent: number;
    baciiGrade: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
    feedbackKm: string;
    feedbackEn: string;
  } | null>(null);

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
      case 'Languages':
        return Languages;
      default:
        return BookOpen;
    }
  };

  const toggleSubject = (subId: SubjectId) => {
    playSanctuaryChime('tick');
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
    setCelebrate(false);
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
      playSanctuaryChime('complete');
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
    setCelebrate(true);
    setTimeout(() => setCelebrate(false), 1800);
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
    <div className="page-enter">
      {celebrate && <div className="celebrate-glow no-print" aria-hidden="true" />}

      {/* SETUP PAGE 1: Select Subjects */}
      {isExamUnlocked && !isExamFlowActive && setupStage === 'subjects' && (
        <div>
          <div className="page-head">
            <div>
              <span className="eyebrow">
                <CalendarDays className="w-3.5 h-3.5" />
                <span>
                  {language === 'km'
                    ? 'ប្រឡងបាក់ឌុប · ជំហាន ១ នៃ ២'
                    : 'Mock Exam Room · Step 1 of 2'}
                </span>
              </span>
              <h1 className="font-khmer-heading mt-1.5">
                {language === 'km'
                  ? 'បន្ទប់ប្រឡងបាក់ឌុប A4 ផ្លូវការ'
                  : 'Printable A4 Mock Exam Room'}
              </h1>
              <p>
                {language === 'km'
                  ? 'ជ្រើសរើសមុខវិជ្ជាតាមទម្រង់ក្រសួងអប់រំ (គ្មានសំណួរជ្រើសរើស) រួចកំណត់មេរៀនសម្រាប់វិញ្ញាសានីមួយៗ។'
                  : 'Written MoEYS examination format with KaTeX typesetting. Choose up to six subjects, then select lessons per paper.'}
              </p>
            </div>

            <div className="row wrap">
              <span className="chip coral">
                <MathText text={`$${selectedSubjects.length}$`} />{' '}
                {language === 'km' ? 'មុខវិជ្ជា' : 'selected'} ·{' '}
                <MathText text={`$${totalPlanMinutes}$`} /> min
              </span>
              <button
                type="button"
                disabled={selectedSubjects.length === 0}
                onClick={() => {
                  playSanctuaryChime('tab');
                  setSetupStage('lessons');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="btn btn-primary"
              >
                <span>
                  {language === 'km' ? 'បន្តទៅមេរៀន' : 'Next: Select Lessons'}
                </span>
                <span className="btn-orb">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>

          <div className="subject-tiles">
            {subjectsData.map((sub) => {
              const Icon = getSubjectIcon(sub.icon);
              const isSelected = selectedSubjects.includes(sub.id);
              const subLessons = lessonsMap[sub.id];
              const chosenIds = selectedLessonsBySub[sub.id] || [];
              const timeLimit = SUBJECT_TIME_LIMITS[sub.id];

              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => toggleSubject(sub.id)}
                  aria-pressed={isSelected}
                  className={`tile-btn glass ${isSelected ? 'selected' : ''}`}
                >
                  <span
                    className="icon-square shrink-0"
                    style={{ background: `${sub.color}24`, color: sub.color }}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="col grow" style={{ gap: 2 }}>
                    <strong className="font-khmer-heading">
                      {language === 'km' ? sub.nameKm : sub.nameEn}
                    </strong>
                    <span className="small muted mono">
                      <MathText text={`$${timeLimit}$`} /> {language === 'km' ? 'នាទី' : 'min'} ·{' '}
                      <MathText text={`$${chosenIds.length}/${subLessons.length}$`} />{' '}
                      {language === 'km' ? 'មេរៀន' : 'lessons'}
                    </span>
                  </span>
                  {isSelected && (
                    <span
                      className="icon-circle shrink-0"
                      style={{ background: 'var(--ink)', color: 'var(--bg-base)' }}
                    >
                      <Check className="w-4 h-4" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {selectedSubjects.includes('khmer') && (
            <div className="card mt-3">
              <div className="row between wrap gap-2">
                <strong className="small font-khmer-heading">
                  {language === 'km'
                    ? 'ប្រភេទតែងសេចក្ដីភាសាខ្មែរ៖'
                    : 'Khmer Essay Format:'}
                </strong>
                <div className="row wrap">
                  <button
                    type="button"
                    onClick={() => setKhmerEssayType('discussion')}
                    className={`chip ${khmerEssayType === 'discussion' ? 'active' : ''}`}
                  >
                    ប្រធានតែងសេចក្ដីបែបពិភាក្សា
                  </button>
                  <button
                    type="button"
                    onClick={() => setKhmerEssayType('explanatory')}
                    className={`chip ${khmerEssayType === 'explanatory' ? 'active' : ''}`}
                  >
                    ប្រធានតែងសេចក្ដីបែបពន្យល់
                  </button>
                </div>
              </div>
            </div>
          )}

          {selectedSubjects.length > 0 ? (
            <div className="card mt-3">
              <div className="card-title font-khmer-heading">
                {language === 'km' ? 'បញ្ជីវិញ្ញាសាដែលបានរើស' : 'Examination Queue'} (
                <MathText text={`$${selectedSubjects.length}$`} />)
              </div>
              <div className="queue-chips">
                {selectedSubjects.map((sid, idx) => {
                  const sub = subjectsData.find((s) => s.id === sid)!;
                  return (
                    <span key={sid} className="queue-chip">
                      <b>
                        <MathText text={`$${idx + 1}$`} />
                      </b>
                      <span>{language === 'km' ? sub.nameKm : sub.nameEn}</span>
                      <span className="tiny muted mono">
                        <MathText text={`$${SUBJECT_TIME_LIMITS[sid]}$m`} />
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSubject(sid)}
                        className="btn-icon"
                        style={{ width: 22, height: 22, minWidth: 22 }}
                        aria-label={`Remove ${sub.nameEn}`}
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  );
                })}
              </div>
            </div>
          ) : (
            <p className="small muted mt-3">
              {language === 'km'
                ? 'សូមជ្រើសរើសមុខវិជ្ជាយ៉ាងតិច ១ ដើម្បីបន្ត។'
                : 'Select at least 1 subject to continue.'}
            </p>
          )}
        </div>
      )}

      {/* SETUP PAGE 2: Select Lessons Per Subject + Review Blueprint */}
      {isExamUnlocked && !isExamFlowActive && setupStage === 'lessons' && (
        <div>
          <div className="page-head">
            <div>
              <span className="eyebrow">
                {language === 'km'
                  ? 'ប្រឡងបាក់ឌុប · ជំហាន ២ នៃ ២'
                  : 'Mock Exam Room · Step 2 of 2'}
              </span>
              <h1 className="font-khmer-heading mt-1.5">
                {language === 'km'
                  ? 'ជ្រើសរើសមេរៀនសម្រាប់មុខវិជ្ជានីមួយៗ'
                  : 'Select Lessons & Review Blueprint'}
              </h1>
              <p>
                {language === 'km'
                  ? 'កំណត់មេរៀនជាក់លាក់សម្រាប់វិញ្ញាសានីមួយៗ ហើយត្រួតពិនិត្យផែនការ A4 មុនពេលបង្កើត។'
                  : 'Choose specific lessons per subject and approve your printable A4 paper plan before generating.'}
              </p>
            </div>

            <div className="row wrap">
              <button
                type="button"
                onClick={() => {
                  playSanctuaryChime('tab');
                  setSetupStage('subjects');
                }}
                className="btn"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>{language === 'km' ? 'ត្រឡប់' : 'Back to Subjects'}</span>
              </button>
              <button
                type="button"
                onClick={handleStartExamSession}
                disabled={selectedSubjects.length === 0}
                className="btn btn-accent"
              >
                <Play className="w-4 h-4" />
                <span>
                  {language === 'km'
                    ? `ចាប់ផ្ដើមប្រឡង (${selectedSubjects.length})`
                    : `Start Examination (${selectedSubjects.length})`}
                </span>
                <span className="btn-orb">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>

          <div className="prog-grid">
            {selectedSubjects.map((subId) => {
              const sub = subjectsData.find((s) => s.id === subId)!;
              const Icon = getSubjectIcon(sub.icon);
              const subLessons = lessonsMap[subId] || [];
              const chosenIds = selectedLessonsBySub[subId] || [];

              return (
                <section key={subId} className="card">
                  <div className="row between wrap gap-2">
                    <div className="row">
                      <span
                        className="icon-square"
                        style={{ background: `${sub.color}24`, color: sub.color }}
                      >
                        <Icon className="w-4 h-4" />
                      </span>
                      <div>
                        <strong className="font-khmer-heading">
                          {language === 'km' ? sub.nameKm : sub.nameEn}
                        </strong>
                        <div className="small muted mono">
                          <MathText text={`$${chosenIds.length}/${subLessons.length}$`} />{' '}
                          {language === 'km' ? 'មេរៀន' : 'lessons'} ·{' '}
                          <MathText text={`$${SUBJECT_TIME_LIMITS[subId]}$`} />{' '}
                          {language === 'km' ? 'នាទី' : 'min'}
                        </div>
                      </div>
                    </div>

                    <div className="row" style={{ gap: 6 }}>
                      <button
                        type="button"
                        onClick={() => setAllLessonsForSubject(subId, true)}
                        className="btn btn-sm"
                      >
                        {language === 'km' ? 'រើសទាំងអស់' : 'Select All'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setAllLessonsForSubject(subId, false)}
                        className="btn btn-sm btn-ghost"
                      >
                        {language === 'km' ? 'សម្អាត' : 'Clear'}
                      </button>
                    </div>
                  </div>

                  {subId === 'khmer' && (
                    <div className="source-notes mt-3">
                      <strong className="small font-khmer-heading">
                        {language === 'km'
                          ? 'ជ្រើសរើសប្រភេទតែងសេចក្ដី៖'
                          : 'Choose Khmer Essay Style:'}
                      </strong>
                      <div className="row wrap" style={{ gap: 8 }}>
                        <button
                          type="button"
                          onClick={() => setKhmerEssayType('discussion')}
                          className={`chip ${khmerEssayType === 'discussion' ? 'active' : ''}`}
                        >
                          ប្រធានតែងសេចក្ដីបែបពិភាក្សា
                        </button>
                        <button
                          type="button"
                          onClick={() => setKhmerEssayType('explanatory')}
                          className={`chip ${khmerEssayType === 'explanatory' ? 'active' : ''}`}
                        >
                          ប្រធានតែងសេចក្ដីបែបពន្យល់
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="exam-lesson-list">
                    {subLessons.map((lesson) => {
                      const checked = chosenIds.includes(lesson.id);
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => toggleLessonForSubject(subId, lesson.id)}
                          aria-pressed={checked}
                          className={`check-chip ${checked ? 'on' : ''}`}
                        >
                          {checked && <Check className="w-3.5 h-3.5 shrink-0" />}
                          <span>
                            <MathText text={language === 'km' ? lesson.titleKm : lesson.titleEn} />
                          </span>
                          {lesson.mathCategory && (
                            <span className="tiny muted mono">
                              ·{' '}
                              {lesson.mathCategory === 'algebra'
                                ? language === 'km'
                                  ? 'ពិជគណិត'
                                  : 'Alg'
                                : language === 'km'
                                ? 'ធរណីមាត្រ'
                                : 'Geo'}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>

          {/* Blueprint Approval Summary */}
          <div className="card mt-4">
            <div className="row between wrap gap-3">
              <div>
                <span className="eyebrow">
                  {language === 'km' ? 'ផែនការវិញ្ញាសា A4' : 'A4 Examination Blueprint'}
                </span>
                <h2 className="font-khmer-heading mt-2">
                  {language === 'km'
                    ? 'អនុម័តផែនការប្រឡងមុនចាប់ផ្តើម'
                    : 'Review & Launch Examination'}
                </h2>
                <p className="tiny muted mt-1 mono">
                  A4 Printable Format · KaTeX Verified ·{' '}
                  <MathText text={`$${totalPlanMinutes}$`} /> min total
                </p>
              </div>

              <button
                type="button"
                onClick={handleStartExamSession}
                disabled={selectedSubjects.length === 0}
                className="btn btn-accent"
              >
                <Play className="w-4 h-4" />
                <span>
                  {language === 'km'
                    ? `ចាប់ផ្ដើមប្រឡង (${selectedSubjects.length} មុខវិជ្ជា)`
                    : `Start Examination (${selectedSubjects.length})`}
                </span>
              </button>
            </div>

            <div className="queue-chips mt-3">
              {selectedSubjects.map((sid, idx) => {
                const sub = subjectsData.find((s) => s.id === sid);
                const count =
                  (selectedLessonsBySub[sid] || []).length || Math.min(2, lessonsMap[sid].length);
                return (
                  <span key={sid} className="queue-chip">
                    <b>
                      <MathText text={`$${idx + 1}$`} />
                    </b>
                    <span>{language === 'km' ? sub?.nameKm : sub?.nameEn}</span>
                    <span className="tiny muted mono">
                      <MathText text={`$${count}$`} /> {language === 'km' ? 'មេរៀន' : 'lessons'} ·{' '}
                      <MathText text={`$${SUBJECT_TIME_LIMITS[sid]}$`} />m
                    </span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ACTIVE EXAMINATION ROOM */}
      {isExamUnlocked && isExamFlowActive && (
        <div className="space-y-4">
          {/* Control Toolbar */}
          <div className="paper-toolbar glass no-print">
            <span className="chip coral mono">
              {language === 'km' ? (
                <>
                  មុខវិជ្ជា <MathText text={`$${queueIndex + 1}/${selectedSubjects.length}$`} />
                </>
              ) : (
                <>
                  Subject <MathText text={`$${queueIndex + 1}/${selectedSubjects.length}$`} />
                </>
              )}
            </span>

            {activePaper && (
              <>
                <span className="chip font-khmer-heading">
                  {language === 'km' ? activePaper.subjectNameKm : activePaper.subjectNameEn}
                </span>
                <span className="chip tiny mono">
                  <MathText
                    text={`$${activePaper.difficultyBreakdown.hardCount}$H · $${activePaper.difficultyBreakdown.mediumCount}$M · $${activePaper.difficultyBreakdown.easyCount}$E`}
                  />
                </span>
              </>
            )}

            <span className="chip coral" role="timer" aria-live="off">
              <Clock className="w-4 h-4" />
              <span className="mono timer-num" style={{ fontSize: '1.05rem' }}>
                {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
              </span>
            </span>

            <span className="grow" />

            <div className="row" style={{ gap: 6 }}>
              <button
                type="button"
                onClick={() => {
                  const idx = ZOOM_LEVELS.indexOf(zoomScale);
                  if (idx > 0) setZoomScale(ZOOM_LEVELS[idx - 1]);
                }}
                className="btn btn-sm"
                aria-label="Zoom out A4 sheet"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <span className="mono tiny font-bold">{Math.round(zoomScale * 100)}%</span>
              <button
                type="button"
                onClick={() => {
                  const idx = ZOOM_LEVELS.indexOf(zoomScale);
                  if (idx < ZOOM_LEVELS.length - 1) setZoomScale(ZOOM_LEVELS[idx + 1]);
                }}
                className="btn btn-sm"
                aria-label="Zoom in A4 sheet"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
            </div>

            {activePaper && (
              <>
                <button
                  type="button"
                  onClick={() => setShowAnswerKey((p) => !p)}
                  className={`btn btn-sm ${showAnswerKey ? 'btn-primary' : ''}`}
                >
                  {showAnswerKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  <span>
                    {showAnswerKey
                      ? language === 'km'
                        ? 'លាក់អត្រាកំណែ'
                        : 'Hide Key'
                      : language === 'km'
                      ? 'អត្រាកំណែ'
                      : 'Answer Key'}
                  </span>
                </button>

                <button type="button" onClick={() => window.print()} className="btn btn-sm">
                  <Printer className="w-3.5 h-3.5" />
                  <span>{language === 'km' ? 'បោះពុម្ព A4' : 'Print'}</span>
                </button>
              </>
            )}

            <button
              type="button"
              onClick={() => {
                setIsExamFlowActive(false);
                setActivePaper(null);
              }}
              className="btn btn-sm btn-ghost"
            >
              {language === 'km' ? 'ចេញ' : 'Exit'}
            </button>
          </div>

          {/* Generating Loading State */}
          {isGeneratingPaper && (
            <div className="card space-y-4">
              <div className="row center gap-2" style={{ justifyContent: 'center' }}>
                <Loader2 className="w-6 h-6 animate-spin" style={{ color: 'var(--accent)' }} />
                <h3 className="font-khmer-heading">
                  {language === 'km'
                    ? 'កំពុងស្កេនមេរៀន និងរៀបចំវិញ្ញាសា A4...'
                    : 'Scanning Selected Lessons & Generating BACII Paper...'}
                </h3>
              </div>
              <div className="col gap-2">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="skeleton" style={{ height: 68, borderRadius: 20 }} />
                ))}
              </div>
            </div>
          )}

          {/* Error State */}
          {paperError && (
            <div
              className="dim-message"
              role="alert"
              style={{ background: 'rgba(234,33,67,0.12)', flexDirection: 'column', alignItems: 'flex-start' }}
            >
              <div className="row">
                <AlertCircle className="w-4 h-4" style={{ color: '#EA2143' }} />
                <strong>{paperError}</strong>
              </div>
              <button
                type="button"
                onClick={() => generatePaperForSubject(selectedSubjects[queueIndex])}
                className="btn btn-sm btn-accent"
              >
                {language === 'km' ? 'សាកល្បងម្តងទៀត' : 'Retry Generating Paper'}
              </button>
            </div>
          )}

          {/* Self-Check & Score Submission Panel */}
          {activePaper && !examSubmitted && (
            <div className="card no-print">
              <div className="row between wrap gap-3">
                <div>
                  <h3 className="font-khmer-heading text-base">
                    {language === 'km'
                      ? 'រក្សាទុកពិន្ទុបន្ទាប់ពីធ្វើលើក្រដាសរួច'
                      : 'Record Your Score After Completing on Paper'}
                  </h3>
                  <p className="small muted mt-1">
                    {activePaper.khmerEssay && totalStageCount === 0
                      ? language === 'km'
                        ? `សរសេរតែងសេចក្ដី ១ ប្រធានខាងក្រោម ឬវាយពិន្ទុដោយផ្ទាល់ (0–${activePaper.totalPoints})៖`
                        : `Write your Khmer essay below or enter your score directly (0–${activePaper.totalPoints}):`
                      : language === 'km'
                      ? `ធីកដំណាក់កាល (${checkedCount}/${totalStageCount}) ឬវាយពិន្ទុដោយផ្ទាល់ (0–${activePaper.totalPoints})៖`
                      : `Checked stages (${checkedCount}/${totalStageCount}) or enter score directly (0–${activePaper.totalPoints}):`}
                  </p>
                </div>

                <div className="row wrap">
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
                    className="field mono font-bold"
                    style={{ width: 120, padding: '8px 12px' }}
                  />
                  <button
                    type="button"
                    onClick={handleFinishAndRecordScore}
                    className="btn btn-accent"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    <span>{language === 'km' ? 'បញ្ចប់ & រក្សាទុក' : 'Finish & Save'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Post-Submission Outcome Crest */}
          {examSubmitted && lastOutcome && (
            <div className="card no-print" style={{ borderColor: 'var(--accent)' }}>
              <div className="row wrap between gap-4">
                <div className="row wrap gap-4">
                  <div className="grade-badge-big">
                    <span className="tiny upper">Grade</span>
                    <span className="g-letter">{lastOutcome.baciiGrade}</span>
                  </div>
                  <div className="col" style={{ gap: 6 }}>
                    <span className="tiny muted font-semibold">
                      {language === 'km'
                        ? 'លទ្ធផលប្រឡងត្រូវបានរក្សាទុកក្នុង Progress Tab រួចរាល់'
                        : 'Result saved permanently to your Progress Tab'}
                    </span>
                    <h2 className="font-mono">
                      <MathText
                        text={`$${lastOutcome.earnedPoints}/${lastOutcome.totalPoints}$ pts ($${lastOutcome.scorePercent}\\%$)`}
                      />
                    </h2>
                    <div className="progress" style={{ maxWidth: 380 }}>
                      <span style={{ transform: `scaleX(${Math.min(1, lastOutcome.scorePercent / 100)})` }} />
                    </div>
                    <p className="small muted">
                      <MathText text={language === 'km' ? lastOutcome.feedbackKm : lastOutcome.feedbackEn} />
                    </p>
                  </div>
                </div>

                {awaitingNextApproval ? (
                  <button
                    type="button"
                    onClick={handleApproveAndMoveNext}
                    className="btn btn-primary"
                  >
                    <Check className="w-4 h-4" />
                    <span>
                      {language === 'km'
                        ? `បន្តទៅមុខវិជ្ជាបន្ទាប់ (${
                            subjectsData.find((s) => s.id === selectedSubjects[queueIndex + 1])?.nameKm
                          })`
                        : `Next Subject (${
                            subjectsData.find((s) => s.id === selectedSubjects[queueIndex + 1])?.nameEn
                          })`}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setIsExamFlowActive(false);
                      onNavigateTab('progress');
                    }}
                    className="btn btn-primary"
                  >
                    <Award className="w-4 h-4" />
                    <span>{language === 'km' ? 'មើល Progress' : 'View Progress'}</span>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* NORMAL PRINTABLE A4 EXAMINATION SHEET */}
          {activePaper && (
            <div className="paper-stage print:p-0 print:bg-transparent">
              <div className="print-area" style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                <article
                  className="paper font-khmer-body"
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
                      <h1 className="font-khmer-heading uppercase">
                        វិញ្ញាសា៖ {activePaper.subjectNameKm} ({activePaper.subjectNameEn})
                      </h1>
                      {(activePaper.examFormatLabelKm || activePaper.examFormatLabelEn) && (
                        <p className="text-xs font-semibold text-neutral-700">
                          {language === 'km'
                            ? activePaper.examFormatLabelKm
                            : activePaper.examFormatLabelEn}
                        </p>
                      )}
                      <div className="paper-meta" style={{ justifyContent: 'center', marginBottom: 4 }}>
                        <span>
                          រយៈពេល៖ <MathText text={`$${activePaper.durationMinutes}$`} /> នាទី
                        </span>
                        <span>
                          ពិន្ទុសរុប៖ <MathText text={`$${activePaper.totalPoints}$`} /> ពិន្ទុ
                        </span>
                      </div>
                      <p className="text-[11px] text-neutral-600">
                        Topics: <MathText text={activePaper.selectedLessonTitles.join(' · ')} />
                      </p>
                    </div>
                  </div>

                  {/* KHMER ESSAY SECTION */}
                  {activePaper.khmerEssay && (
                    <section className="space-y-4 mb-8 border-b-2 border-neutral-300 pb-6">
                      <div className="bg-neutral-100 border border-neutral-300 px-3 py-1.5 flex items-center justify-between text-sm font-khmer-heading font-bold">
                        <span>
                          {language === 'km'
                            ? activePaper.khmerEssay.essayTypeLabelKm
                            : activePaper.khmerEssay.essayTypeLabelEn}
                        </span>
                        <span className="font-mono text-xs">
                          <MathText text={`$${activePaper.khmerEssay.essayPoints}$`} /> pts
                        </span>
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
                        <div className="answer-key space-y-2">
                          <div className="font-bold">
                            {language === 'km'
                              ? 'គម្រោងតែងសេចក្ដី និងគំនិតសំខាន់ៗ៖'
                              : 'Official Outline & Key Arguments:'}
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
                            {language === 'km'
                              ? 'ឧទាហរណ៍ និងគំនិតស្នូល៖'
                              : 'Supporting Literature Evidence:'}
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
                    </section>
                  )}

                  {/* PART I */}
                  {activePaper.part1DoubleStage.length > 0 && (
                    <section className="space-y-5 mb-8">
                      <h2 className="bg-neutral-100 border border-neutral-300 px-3 py-1.5 font-khmer-heading font-bold">
                        {language === 'km'
                          ? `ផ្នែកទី ១៖ សំណួរពីរដំណាក់កាល (${activePaper.part1DoubleStage.length} សំណួរ)`
                          : `Part I — ${activePaper.part1DoubleStage.length} Double-Stage Questions`}
                      </h2>

                      {activePaper.part1DoubleStage.map((q) => (
                        <div key={q.id} className="exercise border-b border-neutral-200 pb-4 space-y-2">
                          <div className="exercise-title flex items-center justify-between text-xs">
                            <span className="font-khmer-heading">
                              សំណួរទី <MathText text={`$${q.number}$`} /> (
                              <MathText text={q.sourceLessonTitle} />)
                            </span>
                            <span className="font-mono text-neutral-600 font-normal">
                              [{q.difficulty} · 2 stages · <MathText text={`$${q.points}$`} /> pts]
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed">
                            <MathText text={language === 'km' ? q.contextKm : q.contextEn} />
                          </p>

                          <div className="pl-4 space-y-1">
                            <div className="stage-line">
                              <span className="stage-text">
                                <b>ក.</b>{' '}
                                <MathText text={language === 'km' ? q.stageA.promptKm : q.stageA.promptEn} />
                              </span>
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
                              <div className="answer-key">
                                <b>{language === 'km' ? 'ចម្លើយ ក៖ ' : 'Key A: '}</b>
                                <MathText
                                  text={language === 'km' ? q.stageA.explanationKm : q.stageA.explanationEn}
                                />
                              </div>
                            )}
                          </div>

                          <div className="pl-4 space-y-1">
                            <div className="stage-line">
                              <span className="stage-text">
                                <b>ខ.</b>{' '}
                                <MathText text={language === 'km' ? q.stageB.promptKm : q.stageB.promptEn} />
                              </span>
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
                              <div className="answer-key">
                                <b>{language === 'km' ? 'ចម្លើយ ខ៖ ' : 'Key B: '}</b>
                                <MathText
                                  text={language === 'km' ? q.stageB.explanationKm : q.stageB.explanationEn}
                                />
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </section>
                  )}

                  {/* PART II */}
                  {activePaper.part2MultiStage.length > 0 && (
                    <section className="space-y-5">
                      <h2 className="bg-neutral-100 border border-neutral-300 px-3 py-1.5 font-khmer-heading font-bold">
                        {activePaper.subjectId === 'math'
                          ? 'លំហាត់គណិតវិទ្យាទាំង ៨ (ងាយ ≥ ២ ដំណាក់កាល · មធ្យម/ពិបាក ៣–៥ ដំណាក់កាល)'
                          : activePaper.subjectId === 'biology' ||
                            activePaper.subjectId === 'chemistry' ||
                            activePaper.subjectId === 'physics'
                          ? 'លំហាត់វិទ្យាសាស្ត្រទាំង ៥ (៣–៥ សំណួរតភ្ជាប់គ្នាក្នុងមួយលំហាត់)'
                          : activePaper.subjectId === 'khmer'
                          ? 'ផ្នែកសំណួរអក្សរសិល្ប៍ និងវេយ្យាករណ៍'
                          : `Part II — ${activePaper.part2MultiStage.length} Multi-Stage Exercises`}
                      </h2>

                      {activePaper.part2MultiStage.map((ex) => (
                        <div key={ex.id} className="exercise border-b border-neutral-200 pb-4 space-y-2">
                          <div className="exercise-title flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-khmer-heading">
                              លំហាត់ទី <MathText text={`$${ex.number}$`} />៖{' '}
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
                                  <span>
                                    {language === 'km' ? 'បង្ហាញក្រាប' : 'Reveal Graph'}
                                  </span>
                                </button>
                              )}
                              <span className="font-mono text-neutral-600 font-normal">
                                [{ex.difficulty} · <MathText text={`$${ex.stages.length}$`} /> stages ·{' '}
                                <MathText text={`$${ex.points}$`} /> pts]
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
                                  <div className="stage-line">
                                    <span className="stage-text">
                                      <b>
                                        <MathText text={language === 'km' ? st.labelKm : st.labelEn} />
                                      </b>{' '}
                                      <MathText text={language === 'km' ? st.promptKm : st.promptEn} />
                                    </span>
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
                                    <div className="answer-key">
                                      <b>{language === 'km' ? 'ដំណោះស្រាយ៖ ' : 'Solution: '}</b>
                                      <MathText
                                        text={language === 'km' ? st.solutionStepKm : st.solutionStepEn}
                                      />
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </section>
                  )}

                  <div
                    className="paper-meta"
                    style={{ borderTop: '1.5px solid #17171F', borderBottom: 0, marginTop: 18, paddingTop: 8 }}
                  >
                    <span>
                      {language === 'km'
                        ? 'វិហារសិក្សា · វិញ្ញាសាសាកល្បង'
                        : 'Study Sanctuary · BACII Mock Paper'}
                    </span>
                    <span>{new Date().toLocaleDateString()}</span>
                  </div>
                </article>
              </div>
            </div>
          )}

          {/* INTERACTIVE KHMER ESSAY WORKSPACE */}
          {activePaper?.khmerEssay && (
            <div className="card no-print space-y-4">
              <div className="row between wrap gap-2">
                <h3 className="font-khmer-heading flex items-center gap-2">
                  <PenLine className="w-4 h-4" style={{ color: 'var(--accent-text)' }} />
                  <span>
                    {language === 'km'
                      ? 'សរសេរ ឬបិទភ្ជាប់តែងសេចក្ដីរបស់ប្អូននៅទីនេះ'
                      : 'Write or Paste Your Khmer Essay Response'}
                  </span>
                </h3>
                <span className="chip mono">
                  <MathText
                    text={`$${khmerEssayText.trim() ? khmerEssayText.trim().split(/\s+/).length : 0}$`}
                  />{' '}
                  {language === 'km' ? 'ពាក្យ' : 'words'} ·{' '}
                  <MathText text={`$${khmerEssayText.length}$`} /> chars
                </span>
              </div>

              <textarea
                value={khmerEssayText}
                onChange={(e) => setKhmerEssayText(e.target.value)}
                rows={8}
                placeholder={
                  language === 'km'
                    ? 'សូមសរសេរ សេចក្ដីផ្ដើម · តួសេចក្ដី · សេចក្ដីបញ្ចប់ នៅទីនេះ...'
                    : 'Write or paste your Khmer essay here (សេចក្ដីផ្ដើម / តួសេចក្ដី / សេចក្ដីបញ្ចប់)...'
                }
                className="essay-textarea-dark"
              />

              {essayGradeError && (
                <div
                  className="dim-message"
                  role="alert"
                  style={{ background: 'rgba(234,33,67,0.12)', color: 'var(--ink)' }}
                >
                  <AlertCircle className="w-4 h-4" style={{ color: '#EA2143' }} />
                  <span>{essayGradeError}</span>
                </div>
              )}

              <div className="row" style={{ justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => void handleEvaluateKhmerEssay()}
                  disabled={isGradingEssay || khmerEssayText.trim().length < 25}
                  className="btn btn-accent"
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
                        {language === 'km'
                          ? 'វាយតម្លៃតែងសេចក្ដីដោយ AI'
                          : 'Evaluate Essay with AI Rubric'}
                      </span>
                    </>
                  )}
                </button>
              </div>

              {essayEvaluation && (
                <div className="card space-y-3" style={{ borderColor: 'var(--accent)' }}>
                  <div className="row between wrap">
                    <strong className="font-khmer-heading" style={{ color: 'var(--accent-text)' }}>
                      {language === 'km' ? 'ពិន្ទុណែនាំសម្រាប់តែងសេចក្ដី៖ ' : 'Suggested Essay Score: '}
                      <MathText
                        text={`$${essayEvaluation.suggestedScore}/${essayEvaluation.maxPoints}$`}
                      />
                    </strong>
                  </div>
                  <p className="small leading-relaxed">
                    <MathText
                      text={
                        language === 'km'
                          ? essayEvaluation.feedbackKm
                          : essayEvaluation.feedbackEn
                      }
                    />
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <div className="small font-bold mb-1" style={{ color: '#07CA6B' }}>
                        {language === 'km' ? 'ចំណុចខ្លាំង៖' : 'Strengths:'}
                      </div>
                      <ul className="list-disc pl-4 space-y-1 small muted">
                        {essayEvaluation.strengthsKm.map((s, i) => (
                          <li key={i}>
                            <MathText text={s} />
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <div className="small font-bold mb-1" style={{ color: 'var(--accent-text)' }}>
                        {language === 'km' ? 'គួរពង្រឹងបន្ថែម៖' : 'To Improve:'}
                      </div>
                      <ul className="list-disc pl-4 space-y-1 small muted">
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
