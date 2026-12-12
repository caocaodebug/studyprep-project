import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { PersonalFormula, SubjectId, VariableDefinition } from '../../types';
import { MathText } from '../MathText';
import {
  Sparkles,
  Plus,
  Loader2,
  AlertCircle,
  Pencil,
  Trash2,
  Check,
  X,
  BookmarkPlus,
} from 'lucide-react';

interface Props {
  lessonId: string;
  lessonTitle: string;
  subjectId: SubjectId;
  subjectName: string;
  externalEditFormulaId?: string | null;
  onClearExternalEdit?: () => void;
}

interface ParsedDraft {
  rawInput: string;
  nameKm: string;
  nameEn: string;
  latexExpression: string;
  meaningKm: string;
  meaningEn: string;
  howItWorksKm: string;
  howItWorksEn: string;
  variables: VariableDefinition[];
}

export const PersonalFormulasCard: React.FC<Props> = ({
  lessonId,
  lessonTitle,
  subjectId,
  subjectName,
  externalEditFormulaId,
  onClearExternalEdit,
}) => {
  const {
    language,
    personalFormulas,
    savePersonalFormula,
    updatePersonalFormula,
    deletePersonalFormula,
  } = useApp();

  const lessonFormulas = personalFormulas.filter(
    (pf) =>
      pf.lessonId === lessonId ||
      (lessonId === 'math-derivatives-in-action' &&
        (pf.lessonId === 'math-derivatives' || pf.lessonId === 'math-curve-sketching'))
  );

  const [rawInput, setRawInput] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [parseError, setParseError] = useState<string | null>(null);
  const [parsedDraft, setParsedDraft] = useState<ParsedDraft | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Per-formula inline editing state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<ParsedDraft | null>(null);
  const [isReparsing, setIsReparsing] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

  // Reset draft composer when switching lessons
  useEffect(() => {
    setRawInput('');
    setParsedDraft(null);
    setParseError(null);
    setEditingId(null);
    setEditDraft(null);
    setEditError(null);
  }, [lessonId]);

  useEffect(() => {
    if (!externalEditFormulaId) return;
    const found = lessonFormulas.find((pf) => pf.id === externalEditFormulaId);
    if (found) {
      beginEditFormula(found);
      onClearExternalEdit?.();
    }
  }, [externalEditFormulaId, lessonFormulas]);

  const callParseApi = async (text: string): Promise<ParsedDraft> => {
    const resp = await fetch('/api/ai/personal-formula', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        rawText: text,
        subjectName,
        lessonTitle,
      }),
    });
    const data = await resp.json();
    if (!resp.ok) {
      throw new Error(data.error || 'Could not understand formula.');
    }
    return {
      rawInput: text,
      nameKm: data.nameKm || 'រូបមន្តផ្ទាល់ខ្លួន',
      nameEn: data.nameEn || 'Personal Formula',
      latexExpression: data.latexExpression || `$$${text}$$`,
      meaningKm: data.meaningKm || '',
      meaningEn: data.meaningEn || '',
      howItWorksKm: data.howItWorksKm || '',
      howItWorksEn: data.howItWorksEn || '',
      variables: Array.isArray(data.variables) ? data.variables : [],
    };
  };

  const handleUnderstandFormula = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const cleaned = rawInput.trim();
    if (!cleaned || isParsing) return;

    setIsParsing(true);
    setParseError(null);
    try {
      const draft = await callParseApi(cleaned);
      setParsedDraft(draft);
    } catch (err) {
      setParseError(err instanceof Error ? err.message : 'Failed to analyze formula.');
    } finally {
      setIsParsing(false);
    }
  };

  const handleSaveNewFormula = async () => {
    if (!parsedDraft || isSaving) return;
    setIsSaving(true);
    try {
      await savePersonalFormula({
        lessonId,
        subjectId,
        ...parsedDraft,
      });
      setRawInput('');
      setParsedDraft(null);
      setParseError(null);
    } catch (err) {
      setParseError(err instanceof Error ? err.message : 'Failed to save formula.');
    } finally {
      setIsSaving(false);
    }
  };

  const beginEditFormula = (pf: PersonalFormula) => {
    setEditingId(pf.id);
    setEditError(null);
    setEditDraft({
      rawInput: pf.rawInput,
      nameKm: pf.nameKm,
      nameEn: pf.nameEn,
      latexExpression: pf.latexExpression,
      meaningKm: pf.meaningKm,
      meaningEn: pf.meaningEn,
      howItWorksKm: pf.howItWorksKm,
      howItWorksEn: pf.howItWorksEn,
      variables: pf.variables || [],
    });
  };

  const handleReparseEdit = async () => {
    if (!editDraft || !editDraft.rawInput.trim() || isReparsing) return;
    setIsReparsing(true);
    setEditError(null);
    try {
      const reparsed = await callParseApi(editDraft.rawInput.trim());
      setEditDraft(reparsed);
    } catch (err) {
      setEditError(err instanceof Error ? err.message : 'Failed to re-analyze formula.');
    } finally {
      setIsReparsing(false);
    }
  };

  const handleSaveEditedFormula = async () => {
    if (!editingId || !editDraft) return;
    await updatePersonalFormula(editingId, editDraft);
    setEditingId(null);
    setEditDraft(null);
    setEditError(null);
  };

  return (
    <div className="theme-surface border cozy-card p-6 space-y-4 lofty-elevation">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="font-khmer-heading font-bold text-base sm:text-lg flex items-center gap-2">
          <BookmarkPlus className="w-5 h-5 theme-accent-text" />
          <span>
            {language === 'km'
              ? 'បន្ថែមរូបមន្តផ្ទាល់ខ្លួន (ក្លាយជាស្លាយផ្លូវការក្នុងមេរៀននេះ)'
              : 'Add Personal Formula (Synced as Official Lesson Slide)'}
          </span>
        </h3>

        <span className="text-[11px] font-mono font-semibold px-3 py-1 rounded-full theme-accent-soft theme-accent-text tabular-nums">
          {lessonFormulas.length} {language === 'km' ? 'បានរក្សាទុក' : 'Saved'}
        </span>
      </div>

      {/* Plain-Text Input Composer */}
      <form onSubmit={handleUnderstandFormula} className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <input
            type="text"
            value={rawInput}
            onChange={(e) => setRawInput(e.target.value)}
            placeholder={
              language === 'km'
                ? 'វាយរូបមន្តជាអក្សរធម្មតា (ឧ. pH = -log[H3O+], E = mc^2, z = r(cos(theta)+i sin(theta)))...'
                : 'Paste or type formula (e.g., PV = nRT, lim (x->0) (e^x - 1)/x = 1, pH = -log[H3O+])...'
            }
            className="flex-1 theme-muted border rounded-2xl px-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]"
          />

          <button
            type="submit"
            disabled={isParsing || !rawInput.trim()}
            className="px-4 py-2.5 rounded-2xl theme-accent-bg text-white text-xs font-semibold flex items-center justify-center gap-2 disabled:opacity-50 shrink-0 shadow-xs"
          >
            {isParsing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>{language === 'km' ? 'កំពុងវិភាគ...' : 'Understanding...'}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>{language === 'km' ? 'AI បំប្លែង & ពន្យល់' : 'AI Understand & Render'}</span>
              </>
            )}
          </button>
        </div>

        {parseError && (
          <div className="p-3 rounded-2xl bg-rose-50 dark:bg-rose-950/60 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{parseError}</span>
          </div>
        )}
      </form>

      {/* Live Preview & Edit Before Saving */}
      {parsedDraft && (
        <div className="theme-muted border-2 border-[var(--accent-primary)]/45 rounded-3xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold theme-accent-text flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {language === 'km'
                  ? 'មើលជាមុន & កែសម្រួលមុនរក្សាទុក'
                  : 'Preview & Optional Edit Before Saving'}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setParsedDraft(null)}
              className="text-xs theme-text-muted hover:text-rose-500 flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" />
              <span>{language === 'km' ? 'បោះបង់' : 'Discard'}</span>
            </button>
          </div>

          {/* Live KaTeX Preview Box */}
          <div className="theme-surface border rounded-2xl px-4 py-3 text-base overflow-x-auto">
            <MathText text={parsedDraft.latexExpression} block />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="space-y-1">
              <label className="font-semibold theme-text-muted block">
                {language === 'km' ? 'ឈ្មោះរូបមន្ត (ខ្មែរ/English)' : 'Formula Title'}
              </label>
              <input
                type="text"
                value={language === 'km' ? parsedDraft.nameKm : parsedDraft.nameEn}
                onChange={(e) =>
                  setParsedDraft((prev) =>
                    prev
                      ? language === 'km'
                        ? { ...prev, nameKm: e.target.value }
                        : { ...prev, nameEn: e.target.value }
                      : null
                  )
                }
                className="w-full theme-surface border rounded-xl px-3 py-2 text-xs font-semibold"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold theme-text-muted block">KaTeX Expression</label>
              <input
                type="text"
                value={parsedDraft.latexExpression}
                onChange={(e) =>
                  setParsedDraft((prev) =>
                    prev ? { ...prev, latexExpression: e.target.value } : null
                  )
                }
                className="w-full theme-surface border rounded-xl px-3 py-2 text-xs font-mono"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="space-y-1">
              <label className="font-semibold theme-text-muted block">
                {language === 'km' ? 'អត្ថន័យរូបមន្ត' : 'What It Means'}
              </label>
              <textarea
                rows={2}
                value={language === 'km' ? parsedDraft.meaningKm : parsedDraft.meaningEn}
                onChange={(e) =>
                  setParsedDraft((prev) =>
                    prev
                      ? language === 'km'
                        ? { ...prev, meaningKm: e.target.value }
                        : { ...prev, meaningEn: e.target.value }
                      : null
                  )
                }
                className="w-full theme-surface border rounded-xl px-3 py-2 text-xs leading-relaxed"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold theme-text-muted block">
                {language === 'km' ? 'របៀបដំណើរការ និងប្រើប្រាស់' : 'How It Works'}
              </label>
              <textarea
                rows={2}
                value={language === 'km' ? parsedDraft.howItWorksKm : parsedDraft.howItWorksEn}
                onChange={(e) =>
                  setParsedDraft((prev) =>
                    prev
                      ? language === 'km'
                        ? { ...prev, howItWorksKm: e.target.value }
                        : { ...prev, howItWorksEn: e.target.value }
                      : null
                  )
                }
                className="w-full theme-surface border rounded-xl px-3 py-2 text-xs leading-relaxed"
              />
            </div>
          </div>

          {parsedDraft.variables.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {parsedDraft.variables.map((v, i) => (
                <div
                  key={i}
                  className="theme-surface border rounded-xl px-3 py-2 flex items-center gap-2"
                >
                  <span className="font-bold theme-accent-text shrink-0">
                    <MathText text={v.symbol.includes('$') ? v.symbol : `$${v.symbol}$`} />
                  </span>
                  <span className="theme-text-muted">
                    = <MathText text={language === 'km' ? v.meaningKm : v.meaningEn} />
                    {v.unit ? (
                      <span className="font-mono opacity-80 ml-1">
                        (<MathText text={v.unit} />)
                      </span>
                    ) : null}
                  </span>
                </div>
              ))}
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleSaveNewFormula}
              disabled={isSaving}
              className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold flex items-center gap-1.5 shadow-xs disabled:opacity-50"
            >
              {isSaving ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Plus className="w-4 h-4" />
              )}
              <span>
                {language === 'km' ? 'រក្សាទុកក្នុងមេរៀននេះ' : 'Save Formula to Lesson'}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* Compact management list for saved Personal Formulas (rendered full-size as slides above) */}
      {lessonFormulas.length > 0 && (
        <div className="space-y-2.5 pt-1 border-t border-[var(--border-cozy)]">
          {lessonFormulas.map((pf, idx) => {
            const isEditing = editingId === pf.id && editDraft !== null;

            if (isEditing && editDraft) {
              return (
                <div
                  key={pf.id}
                  className="theme-muted border-2 border-[var(--accent-primary)] rounded-2xl p-4 sm:p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold theme-accent-text">
                      {language === 'km' ? 'កំពុងកែសម្រួលរូបមន្ត' : 'Editing Personal Formula'}
                    </span>
                    <button
                      type="button"
                      onClick={handleReparseEdit}
                      disabled={isReparsing || !editDraft.rawInput.trim()}
                      className="px-3 py-1.5 rounded-xl theme-surface border text-[11px] font-semibold flex items-center gap-1 disabled:opacity-50"
                    >
                      {isReparsing ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Sparkles className="w-3 h-3 theme-accent-text" />
                      )}
                      <span>{language === 'km' ? 'AI វិភាគឡើងវិញ' : 'Re-parse with AI'}</span>
                    </button>
                  </div>

                  <input
                    type="text"
                    value={editDraft.rawInput}
                    onChange={(e) =>
                      setEditDraft((prev) => (prev ? { ...prev, rawInput: e.target.value } : null))
                    }
                    className="w-full theme-surface border rounded-xl px-3 py-2 text-xs"
                    placeholder="Plain text formula..."
                  />

                  <div className="theme-surface border rounded-xl px-4 py-3 text-sm overflow-x-auto">
                    <MathText text={editDraft.latexExpression} block />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    <input
                      type="text"
                      value={language === 'km' ? editDraft.nameKm : editDraft.nameEn}
                      onChange={(e) =>
                        setEditDraft((prev) =>
                          prev
                            ? language === 'km'
                              ? { ...prev, nameKm: e.target.value }
                              : { ...prev, nameEn: e.target.value }
                            : null
                        )
                      }
                      className="theme-surface border rounded-xl px-3 py-2 font-semibold"
                    />
                    <input
                      type="text"
                      value={editDraft.latexExpression}
                      onChange={(e) =>
                        setEditDraft((prev) =>
                          prev ? { ...prev, latexExpression: e.target.value } : null
                        )
                      }
                      className="theme-surface border rounded-xl px-3 py-2 font-mono"
                    />
                    <textarea
                      rows={2}
                      value={language === 'km' ? editDraft.meaningKm : editDraft.meaningEn}
                      onChange={(e) =>
                        setEditDraft((prev) =>
                          prev
                            ? language === 'km'
                              ? { ...prev, meaningKm: e.target.value }
                              : { ...prev, meaningEn: e.target.value }
                            : null
                        )
                      }
                      className="theme-surface border rounded-xl px-3 py-2"
                    />
                    <textarea
                      rows={2}
                      value={language === 'km' ? editDraft.howItWorksKm : editDraft.howItWorksEn}
                      onChange={(e) =>
                        setEditDraft((prev) =>
                          prev
                            ? language === 'km'
                              ? { ...prev, howItWorksKm: e.target.value }
                              : { ...prev, howItWorksEn: e.target.value }
                            : null
                        )
                      }
                      className="theme-surface border rounded-xl px-3 py-2"
                    />
                  </div>

                  {editError && (
                    <div className="text-xs text-rose-600 dark:text-rose-400">{editError}</div>
                  )}

                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(null);
                        setEditDraft(null);
                      }}
                      className="px-3.5 py-1.5 rounded-xl theme-surface border text-xs font-semibold"
                    >
                      {language === 'km' ? 'បោះបង់' : 'Cancel'}
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveEditedFormula}
                      className="px-4 py-1.5 rounded-xl theme-accent-bg text-white text-xs font-semibold flex items-center gap-1"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>{language === 'km' ? 'រក្សាទុកការកែប្រែ' : 'Save Changes'}</span>
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={pf.id}
                className="theme-muted border rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <span className="font-mono font-bold theme-accent-text shrink-0">#{idx + 1}</span>
                  <span className="font-khmer-heading font-semibold truncate">
                    <MathText text={language === 'km' ? pf.nameKm : pf.nameEn} />
                  </span>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => beginEditFormula(pf)}
                    className="p-1.5 rounded-xl theme-surface border theme-text-muted hover:text-[var(--accent-primary)] transition-colors"
                    title={language === 'km' ? 'កែសម្រួល' : 'Edit Formula'}
                    aria-label="Edit personal formula"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deletePersonalFormula(pf.id)}
                    className="p-1.5 rounded-xl theme-surface border theme-text-muted hover:text-rose-500 transition-colors"
                    title={language === 'km' ? 'លុបចោល' : 'Delete Formula'}
                    aria-label="Delete personal formula"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
