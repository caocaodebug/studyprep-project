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
  RefreshCw,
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

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState<ParsedDraft | null>(null);
  const [isReparsing, setIsReparsing] = useState(false);
  const [editError, setEditError] = useState<string | null>(null);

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
    <section className="section">
      <div className="section-head">
        <h2>
          {language === 'km'
            ? 'បន្ថែមរូបមន្តផ្ទាល់ខ្លួន'
            : 'Personal formulas'}
        </h2>
        <span className="chip coral mono">
          <MathText text={`$${lessonFormulas.length}$`} />{' '}
          {language === 'km' ? 'បានរក្សាទុក' : 'saved'}
        </span>
      </div>

      {/* Composer strip */}
      <form onSubmit={handleUnderstandFormula} className="composer glass no-print">
        <span className="icon-circle" style={{ width: 34, height: 34, minWidth: 34 }}>
          <Sparkles className="w-4 h-4" style={{ color: 'var(--accent-text)' }} />
        </span>
        <input
          type="text"
          value={rawInput}
          onChange={(e) => setRawInput(e.target.value)}
          placeholder={
            language === 'km'
              ? 'វាយរូបមន្តជាអក្សរធម្មតា (ឧ. pH = -log[H3O+], PV = nRT, E = mc^2)...'
              : 'Type a formula, for example PV = nRT, lim (x->0) (e^x-1)/x = 1, pH = -log[H3O+]...'
          }
          className="field"
        />
        <button
          type="submit"
          disabled={isParsing || !rawInput.trim()}
          className="btn btn-accent"
        >
          {isParsing ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>{language === 'km' ? 'កំពុងវិភាគ...' : 'Parsing...'}</span>
            </>
          ) : (
            <span>{language === 'km' ? 'AI បំប្លែង' : 'Parse'}</span>
          )}
        </button>
      </form>

      {parseError && (
        <div className="dim-message" role="alert">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{parseError}</span>
        </div>
      )}

      {/* Live Preview & Edit Before Saving */}
      {parsedDraft && (
        <div className="card mt-2" style={{ borderColor: 'var(--accent)' }}>
          <div className="row between wrap gap-2">
            <span className="eyebrow">
              <Sparkles className="w-3.5 h-3.5" />
              <span>
                {language === 'km'
                  ? 'មើលជាមុន & កែសម្រួលមុនរក្សាទុក'
                  : 'Preview & Edit Before Saving'}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setParsedDraft(null)}
              className="btn btn-sm btn-ghost"
            >
              <X className="w-3.5 h-3.5" />
              <span>{language === 'km' ? 'បោះបង់' : 'Discard'}</span>
            </button>
          </div>

          <div className="formula-stage mt-2">
            <MathText text={parsedDraft.latexExpression} block />
          </div>

          <div className="preview-edit">
            <label>
              {language === 'km' ? 'ឈ្មោះរូបមន្ត' : 'Formula Title'}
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
                className="field"
              />
            </label>

            <label>
              KaTeX Expression
              <input
                type="text"
                value={parsedDraft.latexExpression}
                onChange={(e) =>
                  setParsedDraft((prev) =>
                    prev ? { ...prev, latexExpression: e.target.value } : null
                  )
                }
                className="field mono"
              />
            </label>

            <label>
              {language === 'km' ? 'អត្ថន័យរូបមន្ត' : 'What It Means'}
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
                className="field"
              />
            </label>

            <label>
              {language === 'km' ? 'របៀបដំណើរការ និងប្រើប្រាស់' : 'How It Works'}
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
                className="field"
              />
            </label>

            {parsedDraft.variables.length > 0 && (
              <table className="vtable mt-1">
                <thead>
                  <tr>
                    <th>{language === 'km' ? 'និមិត្តសញ្ញា' : 'Symbol'}</th>
                    <th>{language === 'km' ? 'អត្ថន័យ' : 'Meaning'}</th>
                    <th>{language === 'km' ? 'ឯកតា' : 'Unit'}</th>
                  </tr>
                </thead>
                <tbody>
                  {parsedDraft.variables.map((v, i) => (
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
            )}

            <div className="row mt-2">
              <button
                type="button"
                onClick={handleSaveNewFormula}
                disabled={isSaving}
                className="btn btn-primary"
              >
                {isSaving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
                <span>
                  {language === 'km' ? 'រក្សាទុកក្នុងមេរៀននេះ' : 'Save Formula to Lesson'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Compact management list for saved Personal Formulas */}
      {lessonFormulas.length > 0 && (
        <div className="col mt-3" style={{ gap: 10 }}>
          {lessonFormulas.map((pf, idx) => {
            const isEditing = editingId === pf.id && editDraft !== null;

            if (isEditing && editDraft) {
              return (
                <div key={pf.id} className="card" style={{ borderColor: 'var(--accent)' }}>
                  <div className="row between wrap gap-2">
                    <span className="eyebrow">
                      {language === 'km' ? 'កំពុងកែសម្រួលរូបមន្ត' : 'Editing Personal Formula'}
                    </span>
                    <button
                      type="button"
                      onClick={handleReparseEdit}
                      disabled={isReparsing || !editDraft.rawInput.trim()}
                      className="btn btn-sm"
                    >
                      {isReparsing ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : (
                        <RefreshCw className="w-3.5 h-3.5" />
                      )}
                      <span>{language === 'km' ? 'AI វិភាគឡើងវិញ' : 'Re-parse'}</span>
                    </button>
                  </div>

                  <div className="formula-stage mt-2">
                    <MathText text={editDraft.latexExpression} block />
                  </div>

                  <div className="preview-edit">
                    <label>
                      {language === 'km' ? 'រូបមន្តដើម' : 'Plain text formula'}
                      <input
                        type="text"
                        value={editDraft.rawInput}
                        onChange={(e) =>
                          setEditDraft((prev) =>
                            prev ? { ...prev, rawInput: e.target.value } : null
                          )
                        }
                        className="field"
                      />
                    </label>
                    <label>
                      {language === 'km' ? 'ចំណងជើង' : 'Title'}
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
                        className="field"
                      />
                    </label>
                    <label>
                      KaTeX
                      <input
                        type="text"
                        value={editDraft.latexExpression}
                        onChange={(e) =>
                          setEditDraft((prev) =>
                            prev ? { ...prev, latexExpression: e.target.value } : null
                          )
                        }
                        className="field mono"
                      />
                    </label>
                    <label>
                      {language === 'km' ? 'អត្ថន័យ' : 'Meaning'}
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
                        className="field"
                      />
                    </label>
                    <label>
                      {language === 'km' ? 'របៀបប្រើប្រាស់' : 'How it works'}
                      <textarea
                        rows={2}
                        value={
                          language === 'km' ? editDraft.howItWorksKm : editDraft.howItWorksEn
                        }
                        onChange={(e) =>
                          setEditDraft((prev) =>
                            prev
                              ? language === 'km'
                                ? { ...prev, howItWorksKm: e.target.value }
                                : { ...prev, howItWorksEn: e.target.value }
                              : null
                          )
                        }
                        className="field"
                      />
                    </label>

                    {editError && <div className="tiny text-rose-500">{editError}</div>}

                    <div className="row mt-1">
                      <button
                        type="button"
                        onClick={handleSaveEditedFormula}
                        className="btn btn-sm btn-primary"
                      >
                        <Check className="w-3.5 h-3.5" />
                        <span>{language === 'km' ? 'រក្សាទុកការកែប្រែ' : 'Save Changes'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setEditDraft(null);
                        }}
                        className="btn btn-sm btn-ghost"
                      >
                        {language === 'km' ? 'បោះបង់' : 'Cancel'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            }

            return (
              <div key={pf.id} className="compass-item personal" style={{ marginBottom: 0 }}>
                <div className="row between" style={{ gap: 10 }}>
                  <div className="row grow" style={{ minWidth: 0 }}>
                    <span className="tier-badge mono">
                      <MathText text={`$${idx + 1}$`} />
                    </span>
                    <strong className="small truncate">
                      <MathText text={language === 'km' ? pf.nameKm : pf.nameEn} />
                    </strong>
                  </div>
                  <div className="row shrink-0" style={{ gap: 6 }}>
                    <button
                      type="button"
                      onClick={() => beginEditFormula(pf)}
                      className="btn-icon"
                      style={{ width: 32, height: 32, minWidth: 32 }}
                      title={language === 'km' ? 'កែសម្រួល' : 'Edit Formula'}
                      aria-label="Edit personal formula"
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deletePersonalFormula(pf.id)}
                      className="btn-icon"
                      style={{ width: 32, height: 32, minWidth: 32 }}
                      title={language === 'km' ? 'លុបចោល' : 'Delete Formula'}
                      aria-label="Delete personal formula"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
