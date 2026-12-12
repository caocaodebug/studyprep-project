import {
  CustomStudyLesson,
  Flashcard,
  PersonalFormula,
  StudyLesson,
} from '../types';
import { ALL_EXTRACTED_LESSONS } from '../data/extracted';

const normalizeTextKey = (value: string): string =>
  value
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[$$\\{}()]/g, '')
    .trim();

export function buildMergedCompletedLessons(
  completedLessonIds: string[],
  customLessons: CustomStudyLesson[]
): StudyLesson[] {
  const completedSet = new Set(completedLessonIds);
  const resolvedLessons: StudyLesson[] = [];

  for (const baseLesson of ALL_EXTRACTED_LESSONS) {
    if (!completedSet.has(baseLesson.id)) continue;

    const mergedCustom = customLessons.filter(
      (c) => c.integrationMode === 'merge_lesson' && c.targetLessonId === baseLesson.id
    );

    if (mergedCustom.length === 0) {
      resolvedLessons.push(baseLesson);
      continue;
    }

    const extraNotes = mergedCustom
      .filter((m) => m.notesKm.trim() || m.notesEn.trim())
      .map((m) => ({
        id: `custom-note-${m.id}`,
        headingKm: m.titleKm,
        headingEn: m.titleEn,
        pointsKm: m.notesKm.split('\n').filter((p) => p.trim()),
        pointsEn: m.notesEn.split('\n').filter((p) => p.trim()),
      }));

    resolvedLessons.push({
      ...baseLesson,
      formulas: [
        ...(baseLesson.formulas || []),
        ...mergedCustom.flatMap((m) => m.formulas || []),
      ],
      exercises: [
        ...(baseLesson.exercises || []),
        ...mergedCustom.flatMap((m) => m.exercises || []),
      ],
      summaryNotes: [...(baseLesson.summaryNotes || []), ...extraNotes],
    });
  }

  for (const custom of customLessons) {
    if (custom.integrationMode !== 'separate_lesson') continue;
    if (!completedSet.has(custom.id)) continue;

    resolvedLessons.push({
      id: custom.id,
      subjectId: custom.subjectId,
      chapterKm: 'ឯកសារបញ្ចូលផ្ទាល់ខ្លួន',
      chapterEn: 'Uploaded Custom Lesson',
      titleKm: custom.titleKm,
      titleEn: custom.titleEn,
      sourceFileName: 'Uploaded Document',
      sourcePages: 'Custom',
      isStem: true,
      isCustomUploaded: true,
      overviewKm: custom.notesKm,
      overviewEn: custom.notesEn,
      formulas: custom.formulas,
      exercises: custom.exercises,
      summaryNotes:
        custom.notesKm.trim() || custom.notesEn.trim()
          ? [
              {
                id: `sn-${custom.id}`,
                headingKm: custom.titleKm,
                headingEn: custom.titleEn,
                pointsKm: custom.notesKm.split('\n').filter((x) => x.trim()),
                pointsEn: custom.notesEn.split('\n').filter((x) => x.trim()),
              },
            ]
          : [],
    });
  }

  return resolvedLessons;
}

export function generateFlashcardsFromCompletedLessons(
  completedLessonIds: string[],
  customLessons: CustomStudyLesson[] = [],
  personalFormulas: PersonalFormula[] = []
): Flashcard[] {
  const completedSet = new Set(completedLessonIds);
  if (completedSet.size === 0) return [];

  const lessons = buildMergedCompletedLessons(completedLessonIds, customLessons);
  const cards: Flashcard[] = [];
  const seenKeys = new Set<string>();

  const pushUniqueCard = (card: Flashcard) => {
    const dedupKey = `${card.subjectId}::${normalizeTextKey(card.questionEn || card.questionKm)}::${normalizeTextKey(card.answerEn || card.answerKm)}`;
    if (!card.questionKm.trim() && !card.questionEn.trim()) return;
    if (!card.answerKm.trim() && !card.answerEn.trim()) return;
    if (seenKeys.has(dedupKey)) return;
    seenKeys.add(dedupKey);
    cards.push(card);
  };

  const wrapSym = (sym: string) => (sym.includes('$') ? sym : `$${sym}$`);

  for (const lesson of lessons) {
    // 1. Official lesson formulas
    for (const formula of lesson.formulas || []) {
      const varLinesKm = (formula.variables || [])
        .map((v) => `${wrapSym(v.symbol)}: ${v.meaningKm}${v.unit ? ` (${v.unit})` : ''}`)
        .join(' · ');
      const varLinesEn = (formula.variables || [])
        .map((v) => `${wrapSym(v.symbol)}: ${v.meaningEn}${v.unit ? ` (${v.unit})` : ''}`)
        .join(' · ');

      pushUniqueCard({
        id: `fc-formula-${lesson.id}-${formula.id}`,
        subjectId: lesson.subjectId,
        questionKm: `${lesson.titleKm}៖ តើរូបមន្ត «${formula.nameKm}» មានទម្រង់ដូចម្តេច?`,
        questionEn: `${lesson.titleEn}: State the formula for "${formula.nameEn}"`,
        answerKm: `${formula.expression}\n${formula.explanationKm}`,
        answerEn: `${formula.expression}\n${formula.explanationEn}`,
        formulaOrHint: varLinesKm || varLinesEn || formula.sourcePage || undefined,
        categoryKm: lesson.titleKm,
        categoryEn: lesson.titleEn,
      });

      // Separate concept/variable card when variables exist
      if (formula.variables && formula.variables.length > 0) {
        pushUniqueCard({
          id: `fc-vars-${lesson.id}-${formula.id}`,
          subjectId: lesson.subjectId,
          questionKm: `ពន្យល់អត្ថន័យអថេរក្នុងរូបមន្ត៖ ${formula.nameKm}`,
          questionEn: `Explain the variables in: ${formula.nameEn}`,
          answerKm: varLinesKm,
          answerEn: varLinesEn,
          formulaOrHint: formula.expression,
          categoryKm: `${lesson.titleKm} · អថេរ`,
          categoryEn: `${lesson.titleEn} · Variables`,
        });
      }
    }

    // 2. Personal formulas added to this completed lesson
    const lessonPersonal = personalFormulas.filter(
      (pf) => pf.lessonId === lesson.id && completedSet.has(pf.lessonId)
    );
    for (const pf of lessonPersonal) {
      const varHintKm = (pf.variables || [])
        .map((v) => `${wrapSym(v.symbol)}: ${v.meaningKm}`)
        .join(' · ');
      pushUniqueCard({
        id: `fc-personal-${pf.id}`,
        subjectId: pf.subjectId,
        questionKm: `រូបមន្តផ្ទាល់ខ្លួន (${lesson.titleKm})៖ ${pf.nameKm}`,
        questionEn: `Personal Formula (${lesson.titleEn}): ${pf.nameEn}`,
        answerKm: `${pf.latexExpression}\n${pf.meaningKm}`,
        answerEn: `${pf.latexExpression}\n${pf.meaningEn}`,
        formulaOrHint: varHintKm || pf.howItWorksKm || pf.howItWorksEn || undefined,
        categoryKm: `${lesson.titleKm} · រូបមន្តផ្ទាល់ខ្លួន`,
        categoryEn: `${lesson.titleEn} · Personal`,
      });
    }

    // 3. Summary notes (concepts, definitions, rules, grammar points, literature)
    for (const note of lesson.summaryNotes || []) {
      const pointCount = Math.max(note.pointsKm.length, note.pointsEn.length);
      for (let i = 0; i < pointCount; i++) {
        const ptKm = note.pointsKm[i] || note.pointsEn[i] || '';
        const ptEn = note.pointsEn[i] || note.pointsKm[i] || '';
        if (!ptKm.trim() && !ptEn.trim()) continue;

        pushUniqueCard({
          id: `fc-note-${lesson.id}-${note.id}-${i}`,
          subjectId: lesson.subjectId,
          questionKm: `${lesson.titleKm} — ${note.headingKm} (#${i + 1})`,
          questionEn: `${lesson.titleEn} — ${note.headingEn} (#${i + 1})`,
          answerKm: ptKm,
          answerEn: ptEn,
          formulaOrHint: lesson.chapterKm,
          categoryKm: note.headingKm,
          categoryEn: note.headingEn,
        });
      }
    }

    // 4. Tips, Tricks & Shortcuts
    const tipsCount = Math.max(
      (lesson.tipsAndTricksKm || []).length,
      (lesson.tipsAndTricksEn || []).length
    );
    for (let i = 0; i < tipsCount; i++) {
      const tipKm = lesson.tipsAndTricksKm?.[i] || lesson.tipsAndTricksEn?.[i] || '';
      const tipEn = lesson.tipsAndTricksEn?.[i] || lesson.tipsAndTricksKm?.[i] || '';
      if (!tipKm.trim() && !tipEn.trim()) continue;

      pushUniqueCard({
        id: `fc-tip-${lesson.id}-${i}`,
        subjectId: lesson.subjectId,
        questionKm: `គន្លឹះ & ល្បិចប្រឡង (${lesson.titleKm})`,
        questionEn: `BACII Shortcut & Tip (${lesson.titleEn})`,
        answerKm: tipKm,
        answerEn: tipEn,
        formulaOrHint: lesson.titleKm,
        categoryKm: `${lesson.titleKm} · គន្លឹះ`,
        categoryEn: `${lesson.titleEn} · Tips`,
      });
    }

    // 5. Exam Strategies
    const stratCount = Math.max(
      (lesson.examStrategiesKm || []).length,
      (lesson.examStrategiesEn || []).length
    );
    for (let i = 0; i < stratCount; i++) {
      const sKm = lesson.examStrategiesKm?.[i] || lesson.examStrategiesEn?.[i] || '';
      const sEn = lesson.examStrategiesEn?.[i] || lesson.examStrategiesKm?.[i] || '';
      if (!sKm.trim() && !sEn.trim()) continue;

      pushUniqueCard({
        id: `fc-strat-${lesson.id}-${i}`,
        subjectId: lesson.subjectId,
        questionKm: `យុទ្ធសាស្ត្រឆ្លើយវិញ្ញាសា៖ ${lesson.titleKm}`,
        questionEn: `Exam Strategy: ${lesson.titleEn}`,
        answerKm: sKm,
        answerEn: sEn,
        formulaOrHint: lesson.chapterEn,
        categoryKm: `${lesson.titleKm} · យុទ្ធសាស្ត្រ`,
        categoryEn: `${lesson.titleEn} · Strategy`,
      });
    }

    // 6. Reference Tables
    for (const tbl of lesson.referenceTables || []) {
      tbl.rows.forEach((row, rIdx) => {
        if (row.length < 2) return;
        const promptHead = tbl.headers[0] || 'Item';
        const valueCols = row
          .slice(1)
          .map((cell, cIdx) => {
            const hdr = tbl.headers[cIdx + 1];
            return hdr ? `${hdr}: ${cell}` : cell;
          })
          .join(' · ');

        pushUniqueCard({
          id: `fc-tbl-${lesson.id}-${tbl.id}-${rIdx}`,
          subjectId: lesson.subjectId,
          questionKm: `${tbl.titleKm} — ${promptHead}: ${row[0]}`,
          questionEn: `${tbl.titleEn} — ${promptHead}: ${row[0]}`,
          answerKm: valueCols,
          answerEn: valueCols,
          formulaOrHint: tbl.sourcePage,
          categoryKm: tbl.titleKm,
          categoryEn: tbl.titleEn,
        });
      });
    }
  }

  return cards;
}
