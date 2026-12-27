import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { subjectsData } from '../../data/curriculum';
import { ExerciseHelperEntry, ExamGraphSpec, SubjectId } from '../../types';
import { MathText, toPlainText } from '../MathText';
import { GraphRevealModal } from '../GraphRevealModal';
import { playSanctuaryChime } from '../../utils/sanctuaryEffects';
import {
  Sparkles,
  Send,
  AlertCircle,
  CheckCircle2,
  Trash2,
  Clock,
  Lightbulb,
  Eraser,
  LineChart,
  Calculator,
  ArrowUpRight,
} from 'lucide-react';

export const ExerciseHelperTab: React.FC = () => {
  const {
    language,
    exerciseHelperItems,
    saveToExerciseHelper,
    deleteExerciseHelperItem,
    clearExerciseHelperHistory,
  } = useApp();

  const [exerciseText, setExerciseText] = useState('');
  const [subjectHint, setSubjectHint] = useState<SubjectId | 'auto'>('auto');
  const [isSolving, setIsSolving] = useState(false);
  const [solveError, setSolveError] = useState<string | null>(null);
  const [currentSolution, setCurrentSolution] = useState<ExerciseHelperEntry | null>(
    () => exerciseHelperItems[0] || null
  );
  const [graphModalSpec, setGraphModalSpec] = useState<ExamGraphSpec | null>(null);

  const handleSolve = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = exerciseText.trim();
    if (!cleaned || isSolving) return;

    setIsSolving(true);
    setSolveError(null);

    try {
      const resp = await fetch('/api/ai/exercise-helper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          exerciseText: cleaned,
          subjectHint,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data.error || 'Could not solve exercise.');
      }

      const entry = await saveToExerciseHelper({
        exerciseText: cleaned,
        subjectHint,
        detectedTopicKm: data.detectedTopicKm || 'ប្រធានបទទូទៅ',
        detectedTopicEn: data.detectedTopicEn || 'General Topic',
        essentialStepsKm: Array.isArray(data.essentialStepsKm) ? data.essentialStepsKm : [],
        essentialStepsEn: Array.isArray(data.essentialStepsEn) ? data.essentialStepsEn : [],
        finalAnswerKm: data.finalAnswerKm || '',
        finalAnswerEn: data.finalAnswerEn || '',
        ...(data.graphSpec ? { graphSpec: data.graphSpec } : {}),
      });

      playSanctuaryChime('complete');
      setCurrentSolution(entry);
    } catch (err) {
      setSolveError(err instanceof Error ? err.message : 'Failed to solve exercise.');
    } finally {
      setIsSolving(false);
    }
  };

  const handleDeleteHistoryItem = (id: string) => {
    void deleteExerciseHelperItem(id);
    if (currentSolution?.id === id) {
      setCurrentSolution(null);
    }
  };

  const quickExamples = [
    {
      label: language === 'km' ? 'លីមីត & ក្រាប (Math)' : 'Function & Graph',
      hint: 'math' as SubjectId,
      text: 'Given $f(x) = \\frac{x^2 - 2x}{x - 1}$, find its oblique asymptote, extrema, and draw its graph.',
    },
    {
      label: language === 'km' ? 'គីមី pH (Chem)' : 'pH Sample',
      hint: 'chemistry' as SubjectId,
      text: 'Calculate the $\\text{pH}$ of a $0.005\\;\\text{M}$ $\\text{H}_2\\text{SO}_4$ strong acid solution at $25^\\circ\\text{C}$.',
    },
    {
      label: language === 'km' ? 'រូបវិទ្យា RLC (Phys)' : 'Physics RLC Circuit',
      hint: 'physics' as SubjectId,
      text: 'An $RLC$ series circuit has $R = 30\\;\\Omega$, $L = 0.2\\;\\text{H}$, and $C = 50\\;\\mu\\text{F}$ connected to an AC voltage $u(t) = 120\\sqrt{2}\\cos(100\\pi t)$. Calculate the impedance $Z$, current $I$, and phase angle $\\varphi$.',
    },
  ];

  const stepsList = currentSolution
    ? language === 'km'
      ? currentSolution.essentialStepsKm
      : currentSolution.essentialStepsEn
    : [];

  return (
    <div className="page-enter">
      <div className="page-head">
        <div>
          <span className="eyebrow">
            <Calculator className="w-3.5 h-3.5" />
            <span>{language === 'km' ? 'ជំនួយលំហាត់' : 'Exercise Helper'}</span>
          </span>
          <h1 className="font-khmer-heading mt-1.5">
            {language === 'km' ? 'ជំនួយដោះស្រាយលំហាត់មួយជំហានម្តងៗ' : 'Step-by-step Exercise Solver'}
          </h1>
          <p>
            {language === 'km'
              ? 'បិទភ្ជាប់ ឬវាយលំហាត់វិទ្យាសាស្ត្រ និងភាសា ដើម្បីទទួលបានជំហាន KaTeX ច្បាស់លាស់ និងក្រាបអនុគមន៍។'
              : 'Paste any Math, Physics, Chemistry, Biology, Khmer, or English problem for structured KaTeX steps and interactive graphs.'}
          </p>
        </div>
      </div>

      <div className="ex-grid">
        {/* Left: Composer Card */}
        <form onSubmit={handleSolve} className="card">
          <div className="row between wrap gap-2">
            <label className="small semibold" style={{ flex: '1 1 190px' }}>
              <span className="inline-flex items-center gap-1.5 mb-1">
                <Lightbulb className="w-3.5 h-3.5" style={{ color: 'var(--accent-text)' }} />
                <span>{language === 'km' ? 'មុខវិជ្ជា' : 'Subject Hint'}</span>
              </span>
              <select
                value={subjectHint}
                onChange={(e) => setSubjectHint(e.target.value as SubjectId | 'auto')}
                className="field select"
                aria-label="Subject Hint"
              >
                <option value="auto">
                  {language === 'km' ? 'ស្វ័យប្រវត្តិ (Auto)' : 'Auto-Detect'}
                </option>
                {subjectsData.map((sub) => (
                  <option key={sub.id} value={sub.id}>
                    {toPlainText(language === 'km' ? sub.nameKm : sub.nameEn)}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={() => {
                setExerciseText('');
                setSolveError(null);
              }}
              className="btn btn-sm"
            >
              <Eraser className="w-3.5 h-3.5" />
              <span>{language === 'km' ? 'សម្អាត' : 'Clear'}</span>
            </button>
          </div>

          <textarea
            value={exerciseText}
            onChange={(e) => setExerciseText(e.target.value)}
            rows={7}
            style={{ minHeight: 170 }}
            placeholder={
              language === 'km'
                ? 'បិទភ្ជាប់ ឬវាយលំហាត់គណិត រូបវិទ្យា គីមី ជីវៈ ខ្មែរ ឬអង់គ្លេសនៅទីនេះ...'
                : 'Paste any Math, Physics, Chemistry, Biology, Khmer, or English exercise...'
            }
            className="field mt-3"
          />

          <div className="row wrap mt-3">
            <button
              type="submit"
              disabled={isSolving || !exerciseText.trim()}
              className="btn btn-accent"
            >
              <span>
                {isSolving
                  ? language === 'km'
                    ? 'កំពុងដោះស្រាយ...'
                    : 'Solving...'
                  : language === 'km'
                  ? 'ដោះស្រាយភ្លាមៗ'
                  : 'Solve Now'}
              </span>
              <span className="btn-orb">
                {isSolving ? <Send className="w-3.5 h-3.5 animate-pulse" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
              </span>
            </button>
            <span className="tiny muted">
              <MathText text={`$${exerciseText.length}$`} /> chars
            </span>
          </div>

          <div className="mt-3">
            <div className="tiny upper muted mb-1.5">
              {language === 'km' ? 'ឧទាហរណ៍រហ័ស៖' : 'Quick Samples'}
            </div>
            <div className="preset-row">
              {quickExamples.map((sample, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    setExerciseText(sample.text);
                    setSubjectHint(sample.hint);
                    playSanctuaryChime('tick');
                  }}
                  className="chip"
                >
                  <MathText text={sample.label} />
                </button>
              ))}
            </div>
          </div>

          {solveError && (
            <div
              className="dim-message mt-3"
              role="alert"
              style={{ background: 'rgba(234,33,67,0.12)', color: 'var(--ink)' }}
            >
              <AlertCircle className="w-4 h-4 shrink-0" style={{ color: '#EA2143' }} />
              <span className="small">{solveError}</span>
            </div>
          )}
        </form>

        {/* Right: Stepped Solution Stage */}
        <section className="card" aria-live="polite">
          <div className="card-head flex-wrap">
            <h2 className="card-title font-khmer-heading flex items-center gap-2 min-w-0">
              <Sparkles className="w-4 h-4 shrink-0" style={{ color: 'var(--accent-text)' }} />
              <span className="truncate">
                {currentSolution ? (
                  <MathText
                    text={
                      language === 'km'
                        ? currentSolution.detectedTopicKm
                        : currentSolution.detectedTopicEn
                    }
                  />
                ) : language === 'km' ? (
                  'ដំណោះស្រាយ KaTeX'
                ) : (
                  'Structured Solution'
                )}
              </span>
            </h2>

            {currentSolution && (
              <div className="row wrap" style={{ gap: 6 }}>
                {currentSolution.graphSpec && (
                  <button
                    type="button"
                    onClick={() => setGraphModalSpec(currentSolution.graphSpec!)}
                    className="btn btn-sm btn-primary"
                  >
                    <LineChart className="w-3.5 h-3.5" />
                    <span>{language === 'km' ? 'បង្ហាញក្រាប' : 'Reveal Graph'}</span>
                  </button>
                )}
                <span className="chip mono">
                  <Clock className="w-3 h-3" />
                  {new Date(currentSolution.createdAt).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                </span>
              </div>
            )}
          </div>

          {isSolving ? (
            <div className="col gap-2">
              {[0, 1, 2].map((i) => (
                <div key={i} className="skeleton" style={{ height: 74, borderRadius: 20 }} />
              ))}
            </div>
          ) : currentSolution ? (
            <div className="col gap-2">
              {/* Prompt Echo */}
              <div
                className="step-card"
                style={{ flexDirection: 'column', gap: 4, background: 'var(--glass)' }}
              >
                <span className="tiny upper muted">
                  {language === 'km' ? 'ប្រធានលំហាត់' : 'Exercise Prompt'}
                </span>
                <div className="small leading-relaxed overflow-x-auto">
                  <MathText text={currentSolution.exerciseText} />
                </div>
              </div>

              {/* Essential Steps */}
              {stepsList.map((step, idx) => (
                <div
                  key={idx}
                  className="step-card"
                  style={{ animationDelay: `${idx * 80}ms` }}
                >
                  <span className="step-num">
                    <MathText text={`$${idx + 1}$`} />
                  </span>
                  <div className="min-w-0 flex-1 small leading-relaxed overflow-x-auto">
                    <MathText text={step} />
                  </div>
                </div>
              ))}

              {/* Final Answer Card */}
              <div
                className="answer-card"
                style={{
                  animation: 'pageIn 520ms var(--spring) both',
                  animationDelay: `${stepsList.length * 80}ms`,
                }}
              >
                <div className="tiny upper flex items-center gap-1.5" style={{ opacity: 0.85 }}>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{language === 'km' ? 'ចម្លើយចុងក្រោយ' : 'Final Answer'}</span>
                </div>
                <div className="mt-1 text-base font-bold overflow-x-auto">
                  <MathText
                    text={
                      language === 'km'
                        ? currentSolution.finalAnswerKm
                        : currentSolution.finalAnswerEn
                    }
                  />
                </div>
              </div>
            </div>
          ) : (
            <div className="empty-state">
              <span className="icon-circle" style={{ width: 56, height: 56 }}>
                <Sparkles className="w-6 h-6" style={{ color: 'var(--accent-text)' }} />
              </span>
              <h3 className="font-khmer-heading text-base">
                {language === 'km' ? 'រង់ចាំលំហាត់របស់ប្អូន' : 'Ready to Solve Any Exercise'}
              </h3>
              <p className="small muted max-w-sm leading-relaxed">
                {language === 'km'
                  ? 'បិទភ្ជាប់លំហាត់នៅខាងឆ្វេង ដើម្បីទទួលបានជំហាន KaTeX ខ្លីៗ និងចម្លើយចុងក្រោយ។'
                  : 'Paste any exercise on the left to see step-by-step KaTeX working and the final answer.'}
              </p>
            </div>
          )}
        </section>
      </div>

      {/* Saved History Section */}
      <section className="section">
        <div className="section-head">
          <h2 className="font-khmer-heading">
            {language === 'km' ? 'ប្រវត្តិជំនួយលំហាត់' : 'Solved History'}{' '}
            <span className="muted small">
              (<MathText text={`$${exerciseHelperItems.length}$`} />)
            </span>
          </h2>
          {exerciseHelperItems.length > 0 && (
            <button
              type="button"
              onClick={() => {
                void clearExerciseHelperHistory();
                setCurrentSolution(null);
              }}
              className="btn btn-sm"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{language === 'km' ? 'លុបទាំងអស់' : 'Clear All'}</span>
            </button>
          )}
        </div>

        {exerciseHelperItems.length === 0 ? (
          <div className="card empty-state">
            <p className="small muted">
              {language === 'km'
                ? 'មិនទាន់មានប្រវត្តិដោះស្រាយលំហាត់នៅឡើយទេ។'
                : 'No solved exercises in your archive yet.'}
            </p>
          </div>
        ) : (
          <div className="col gap-2">
            {exerciseHelperItems.map((item, idx) => {
              const isActive = currentSolution?.id === item.id;
              return (
                <div
                  key={item.id}
                  className="archive-item flex items-start justify-between gap-3"
                  style={
                    isActive
                      ? {
                          borderColor: 'var(--accent)',
                          background: 'var(--accent-soft)',
                        }
                      : undefined
                  }
                >
                  <button
                    type="button"
                    onClick={() => setCurrentSolution(item)}
                    className="text-left min-w-0 flex-1 flex items-start gap-3"
                    style={{ background: 'transparent', border: 0, padding: 0 }}
                  >
                    <span className="chip mono shrink-0">
                      <MathText text={`$${idx + 1}$`} />
                    </span>
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="row wrap" style={{ gap: 6 }}>
                        <span className="chip coral">
                          <MathText
                            text={language === 'km' ? item.detectedTopicKm : item.detectedTopicEn}
                          />
                        </span>
                        {item.graphSpec && (
                          <span className="chip">
                            <LineChart className="w-3 h-3" />
                            <span>{language === 'km' ? 'ក្រាប' : 'Graph'}</span>
                          </span>
                        )}
                        <span className="tiny muted mono">
                          {new Date(item.createdAt).toLocaleTimeString([], {
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </span>
                      </div>
                      <div className="small muted line-clamp-2 leading-snug">
                        <MathText text={item.exerciseText} />
                      </div>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteHistoryItem(item.id)}
                    className="btn-icon shrink-0"
                    style={{ width: 32, height: 32, minWidth: 32 }}
                    aria-label="Delete helper history item"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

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
