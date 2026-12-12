import { StudyLesson, SubjectId, PersonalFormula } from '../types';

export type GameModeId =
  | 'memory-match'
  | 'word-scramble'
  | 'categorize-it'
  | 'missing-pieces'
  | 'sequence-master'
  | 'rapid-recall'
  | 'xo-challenge';

export interface GameInfo {
  id: GameModeId;
  titleKm: string;
  titleEn: string;
  taglineKm: string;
  taglineEn: string;
  badge: string;
  accentColor: string;
  descriptionKm: string;
  descriptionEn: string;
  iconName: string;
  rulesKm: string[];
  rulesEn: string[];
}

export const GAME_CATALOG: GameInfo[] = [
  {
    id: 'memory-match',
    titleKm: 'ផ្គូផ្គងការចងចាំ (Memory Match)',
    titleEn: 'Memory Match',
    taglineKm: 'ត្រឡប់កាតផ្គូផ្គងរូបមន្ត និយមន័យ និងគោលគំនិត',
    taglineEn: 'Flip cards and match formulas, definitions & core concepts',
    badge: 'Card Flip',
    accentColor: '#3B82F6',
    descriptionKm: 'ល្បែងត្រឡប់កាតស្វែងរកគូត្រូវគ្នា រវាងឈ្មោះរូបមន្ត/គោលគំនិត និងកន្សោមគណិត/និយមន័យវិទ្យាសាស្ត្រ។',
    descriptionEn: 'Flip cards to discover paired formulas, scientific meanings, and mathematical expressions.',
    iconName: 'Layers',
    rulesKm: [
      'ត្រឡប់កាតម្តង ២ សន្លឹកដើម្បីផ្គូផ្គងគូដែលត្រូវគ្នា',
      'ផ្គូផ្គងឈ្មោះរូបមន្តជាមួយកន្សោម LaTeX ឬខ្នាត ឬនិយមន័យ',
      'សម្រេច ១០០% ដោយគ្មានការផ្គូផ្គងខុសដើម្បីទទួលបានពិន្ទុ Mastery'
    ],
    rulesEn: [
      'Flip 2 cards at a time to find matching pairs',
      'Match formula names with expressions, units, or definitions',
      'Complete all pairs with 100% accuracy to earn the Mastery point'
    ]
  },
  {
    id: 'word-scramble',
    titleKm: 'ផ្គុំពាក្យវិទ្យាសាស្ត្រ (Word Scramble)',
    titleEn: 'Word Scramble',
    taglineKm: 'រៀបចំតួអក្សរ និងពាក្យគន្លឹះដែលបានច្របល់ឡើងវិញ',
    taglineEn: 'Reconstruct scrambled terminology, scientific names & concepts',
    badge: 'Anagram Solver',
    accentColor: '#10B981',
    descriptionKm: 'ស្វែងយល់ពីពាក្យបច្ចេកទេស និងវាក្យសព្ទសំខាន់ៗ តាមរយៈការតម្រៀបតួអក្សរដែលបានច្របល់ឡើងវិញ។',
    descriptionEn: 'Unscramble mixed letters and syllables to identify essential BACII scientific terms.',
    iconName: 'Shuffle',
    rulesKm: [
      'អានតម្រុយ ឬនិយមន័យសង្ខេបខាងលើ',
      'ចុចលើអក្សរដែលបានច្របល់ដើម្បីផ្គុំជាពាក្យត្រឹមត្រូវ',
      'ឆ្លើយត្រូវទាំង ៥ ជុំដើម្បីទទួលបាន ១០០%'
    ],
    rulesEn: [
      'Read the scientific clue or concept definition',
      'Tap scrambled letter tiles in correct sequence to reconstruct the term',
      'Solve all 5 rounds correctly to reach 100%'
    ]
  },
  {
    id: 'categorize-it',
    titleKm: 'បែងចែកប្រភេទ (Categorize It)',
    titleEn: 'Categorize It',
    taglineKm: 'ចាត់ថ្នាក់រូបមន្ត សារធាតុ និងគោលគំនិតទៅប្រអប់ត្រឹមត្រូវ',
    taglineEn: 'Sort structures, chemical compounds & concepts into proper bins',
    badge: 'Bin Sorter',
    accentColor: '#F59E0B',
    descriptionKm: 'ចាត់ថ្នាក់ទិន្នន័យចម្រុះ ដូចជារូបមន្ត ឈ្មោះសមាសធាតុ ឬដំណាក់កាលជីវវិទ្យា ចូលទៅកាន់ប្រអប់ប្រភេទសមស្រប។',
    descriptionEn: 'Categorize formulas, compounds, and biological processes into correct conceptual buckets.',
    iconName: 'FolderCheck',
    rulesKm: [
      'ជ្រើសរើសទិន្នន័យនីមួយៗ ហើយចុចដាក់ក្នុងប្រអប់ប្រភេទដែលត្រូវ',
      'ផ្ទៀងផ្ទាត់លក្ខណៈសម្បត្តិគីមី រូបវិទ្យា ឬគណិតវិទ្យា',
      'ចាត់ថ្នាក់ត្រូវគ្រប់ ៨ ធាតុ ដើម្បីបាន ១០០%'
    ],
    rulesEn: [
      'Tap an item and place it into its corresponding category container',
      'Verify physical properties, chemical reactions, or calculus concepts',
      'Sort all 8 items with zero mistakes for 100% mastery'
    ]
  },
  {
    id: 'missing-pieces',
    titleKm: 'បំពេញចន្លោះ (Missing Pieces)',
    titleEn: 'Missing Pieces',
    taglineKm: 'បំពេញសញ្ញា រូបមន្ត ឬពាក្យគន្លឹះដែលបាត់បង់',
    taglineEn: 'Fill in missing words, numbers, symbols or formula components',
    badge: 'Cloze Master',
    accentColor: '#8B5CF6',
    descriptionKm: 'ស្វែងរកផ្នែកដែលបានបាត់បង់ក្នុងរូបមន្តគណិត/រូបវិទ្យា ឬពាក្យសំខាន់ក្នុងសេចក្តីពន្យល់វិទ្យាសាស្ត្រ។',
    descriptionEn: 'Fill in the blanks for missing formula operators, variables, or crucial scientific explanation fragments.',
    iconName: 'Puzzle',
    rulesKm: [
      'ពិនិត្យមើលកន្សោមរូបមន្ត ឬល្បះដែលមានចន្លោះ [ ? ]',
      'ជ្រើសរើសជម្រើសត្រឹមត្រូវបំផុតក្នុងចំណោម ៤ ជម្រើស',
      'ឆ្លើយត្រូវទាំងអស់ ៥ ជុំដើម្បីបាន ១០០%'
    ],
    rulesEn: [
      'Examine the incomplete mathematical/scientific statement [ ? ]',
      'Choose the exact missing symbol, variable, or term from 4 choices',
      'Score 5/5 to earn the Progress point'
    ]
  },
  {
    id: 'sequence-master',
    titleKm: 'លំដាប់លំដោយ (Sequence Master)',
    titleEn: 'Sequence Master',
    taglineKm: 'តម្រៀបដំណាក់កាលជីវវិទ្យា ប្រតិកម្មគីមី ឬជំហានដោះស្រាយ',
    taglineEn: 'Arrange biological processes, reaction sequences & algorithms',
    badge: 'Process Ordering',
    accentColor: '#EC4899',
    descriptionKm: 'តម្រៀបជំហាននៃការដោះស្រាយលំហាត់ ដំណាក់កាលបន្តពូជ/ចម្លងកូដ ឬលំដាប់ប្រតិកម្មគីមីឱ្យត្រូវតាមលំដាប់លំដោយ។',
    descriptionEn: 'Arrange multi-step problem solving procedures, genetic transcription, and reaction phases in accurate order.',
    iconName: 'ArrowDownUp',
    rulesKm: [
      'ប្រើប៊ូតុង ឡើង/ចុះ ដើម្បីរៀបចំលំដាប់ពីជំហានទី ១ ដល់ចុងក្រោយ',
      'ពិនិត្យភាពស៊ីសង្វាក់គ្នានៃដំណើរការវិទ្យាសាស្ត្រ',
      'បញ្ចប់ ៣ វគ្គដោយជោគជ័យដើម្បីទទួលបាន ១០០%'
    ],
    rulesEn: [
      'Use Up/Down buttons to reorder cards from step 1 to final step',
      'Verify scientific causality and procedural logic',
      'Complete 3 sequence challenges with 100% accuracy'
    ]
  },
  {
    id: 'rapid-recall',
    titleKm: 'រហ័សទាន់ចិត្ត (Rapid Math & Recall)',
    titleEn: 'Rapid Math / Rapid Recall',
    taglineKm: 'រស់រានជាមួយនាឡិការាប់ថយក្រោយ ឆ្លើយត្រូវបន្ថែមពេល!',
    taglineEn: 'Fast-paced survival game with continuously descending countdown',
    badge: 'Survival Countdown',
    accentColor: '#EF4444',
    descriptionKm: 'ល្បែងប្រណាំងពេលវេលារាប់ថយក្រោយ! ឆ្លើយត្រូវបន្ថែម +1.5s ព្រមទាំងប្រាក់រង្វាន់ streak (1.5 + x/2)s។ ឆ្លើយខុសដក ២ វិនាទី!',
    descriptionEn: 'Survival countdown game. Correct adds +1.5s plus streak bonus 1.5+(x/2)s. Wrong answer subtracts 2 seconds (-2s). Survive 15 questions!',
    iconName: 'Zap',
    rulesKm: [
      'នាឡិការាប់ថយក្រោយចាប់ផ្តើមពី ៣០ វិនាទី',
      'ឆ្លើយត្រូវ៖ បន្ថែម +1.5s + (1.5 + Streak/2)s',
      'ឆ្លើយខុស៖ ដក ២ វិនាទី (-2s) និងកំណត់ Streak មក ០ វិញ',
      'ឆ្លើយត្រូវទាំង ១៥ សំណួរដោយគ្មានកំហុសដើម្បីឈ្នះ ១០០%'
    ],
    rulesEn: [
      'Countdown starts at 30 seconds and continuously ticks down',
      'Correct answer: +1.5s plus streak bonus of 1.5 + (x/2)s',
      'Wrong answer: -2.0s penalty and streak resets to zero',
      'Answer all 15 questions with zero mistakes before time expires'
    ]
  },
  {
    id: 'xo-challenge',
    titleKm: 'XO ប្រាជ្ញា (XO Study Challenge)',
    titleEn: 'XO Challenge',
    taglineKm: 'ប្រកួត Tic-Tac-Toe ប្រឆាំងនឹង Study Bot ដោយឆ្លើយសំណួរដើម្បីដាក់សញ្ញា',
    taglineEn: 'Answer curriculum questions to claim cells in strategic Tic-Tac-Toe',
    badge: 'Intellectual Board',
    accentColor: '#06B6D4',
    descriptionKm: 'ដើម្បីអាចគូសសញ្ញា X ឬ O លើក្រឡា ៣x៣ អ្នកត្រូវឆ្លើយសំណួរមេរៀនឱ្យបានត្រឹមត្រូវ។ បើឆ្លើយខុស អ្នកនឹងបាត់បង់វេន!',
    descriptionEn: 'To place X or O on a cell, you must answer a lesson challenge question. Wrong answer loses the turn!',
    iconName: 'Grid3X3',
    rulesKm: [
      'ចុចលើក្រឡាទទេដើម្បីបើកសំណួរប្រាជ្ញា',
      'ឆ្លើយត្រូវទើបអាចដណ្តើមយកក្រឡានោះបាន',
      'ឆ្លើយខុសនឹងបាត់បង់វេន ហើយ Study Bot នឹងដើរ',
      'ឈ្នះ Study Bot ដោយឆ្លើយត្រូវ ១០០% ដើម្បីទទួលពិន្ទុ'
    ],
    rulesEn: [
      'Tap any available cell to unlock a subject challenge question',
      'Answer correctly to claim the cell with your mark',
      'Wrong answer forfeits the turn to the opponent',
      'Win against Study Bot with 100% quiz accuracy to earn Mastery'
    ]
  }
];

// -------------------------------------------------------------
// KaTeX-Safe Sanitization & Expression Utilities
// -------------------------------------------------------------
function stripOuterDollars(expr: string): string {
  let s = (expr || '').trim().replace(/\${3,}/g, '$$');
  while (s.startsWith('$$') && s.endsWith('$$') && s.length > 4) {
    s = s.slice(2, -2).trim();
  }
  while (s.startsWith('$') && s.endsWith('$') && s.length > 2 && !s.slice(1, -1).includes('$')) {
    s = s.slice(1, -1).trim();
  }
  return s.replace(/\$/g, '').trim();
}

function toInlineMath(expr: string): string {
  const clean = stripOuterDollars(expr).replace(/\s+/g, ' ').trim();
  if (!clean) return '';
  return `$${clean}$`;
}

function hasBalancedDelimiters(s: string): boolean {
  let braces = 0;
  let parens = 0;
  let brackets = 0;
  for (let i = 0; i < s.length; i++) {
    const ch = s[i];
    if (ch === '\\') {
      i++; // skip escaped delimiter like \{ or \}
      continue;
    }
    if (ch === '{') braces++;
    else if (ch === '}') {
      braces--;
      if (braces < 0) return false;
    } else if (ch === '(') parens++;
    else if (ch === ')') {
      parens--;
      if (parens < 0) return false;
    } else if (ch === '[') brackets++;
    else if (ch === ']') {
      brackets--;
      if (brackets < 0) return false;
    }
  }
  return braces === 0 && parens === 0 && brackets === 0;
}

/**
 * Splits multi-formula strings (e.g. `$$A = B, \qquad C = D$$`) into individual
 * equations strictly at top-level delimiter depth 0.
 */
function splitTopLevelEquations(expr: string): string[] {
  const raw = stripOuterDollars(expr);
  if (!raw) return [];

  const parts: string[] = [];
  let current = '';
  let braceDepth = 0;
  let parenDepth = 0;
  let bracketDepth = 0;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (ch === '\\') {
      if (
        braceDepth === 0 &&
        parenDepth === 0 &&
        bracketDepth === 0 &&
        (raw.startsWith('\\qquad', i) || raw.startsWith('\\quad', i))
      ) {
        if (current.trim()) parts.push(current.replace(/,\s*$/, '').trim());
        current = '';
        i += raw.startsWith('\\qquad', i) ? 5 : 4;
        continue;
      }
      current += ch + (raw[i + 1] || '');
      i++;
      continue;
    }

    if (ch === '{') braceDepth++;
    else if (ch === '}') braceDepth = Math.max(0, braceDepth - 1);
    else if (ch === '(') parenDepth++;
    else if (ch === ')') parenDepth = Math.max(0, parenDepth - 1);
    else if (ch === '[') bracketDepth++;
    else if (ch === ']') bracketDepth = Math.max(0, bracketDepth - 1);

    if (braceDepth === 0 && parenDepth === 0 && bracketDepth === 0 && (ch === ';' || (ch === ',' && raw[i + 1] === ' '))) {
      if (current.trim()) parts.push(current.trim());
      current = '';
      continue;
    }

    current += ch;
  }

  if (current.trim()) {
    parts.push(current.replace(/,\s*$/, '').trim());
  }

  return parts.filter((p) => p.length >= 3 && hasBalancedDelimiters(p));
}

/**
 * Truncates mixed text without ever cutting inside a $...$ or $$...$$ KaTeX block.
 */
function safeTruncatePreservingMath(str: string, maxLen: number): string {
  if (!str || str.length <= maxLen) return str;

  const mathRanges: Array<{ start: number; end: number }> = [];
  const regex = /\$\$[\s\S]+?\$\$|\$[^$\n]+?\$/g;
  let m: RegExpExecArray | null;
  while ((m = regex.exec(str)) !== null) {
    mathRanges.push({ start: m.index, end: m.index + m[0].length });
  }

  let cutAt = maxLen;
  for (const r of mathRanges) {
    if (cutAt > r.start && cutAt < r.end) {
      cutAt = r.end <= maxLen + 28 ? r.end : r.start;
      break;
    }
  }

  const sliced = str.slice(0, cutAt).trimEnd();
  return sliced.length < str.length ? `${sliced}...` : sliced;
}

/**
 * Splits a phrase into whitespace-separated tokens while keeping `$...$` math blocks atomic.
 */
function tokenizePreservingMath(term: string): string[] {
  const tokens: string[] = [];
  let current = '';
  let inMath = false;

  for (let i = 0; i < term.length; i++) {
    const ch = term[i];
    if (ch === '$') {
      inMath = !inMath;
      current += ch;
    } else if (/\s/.test(ch) && !inMath) {
      if (current.trim()) {
        tokens.push(current.trim());
        current = '';
      }
    } else {
      current += ch;
    }
  }
  if (current.trim()) {
    tokens.push(current.trim());
  }
  return tokens;
}

/**
 * Generates up to `targetCount` distinct, syntactically valid KaTeX distractors from a clean formula expression.
 */
function buildMathDistractors(cleanExpr: string, targetCount: number): string[] {
  const seen = new Set<string>([cleanExpr.trim()]);
  const out: string[] = [];

  const tryAdd = (candidate: string) => {
    const trimmed = candidate.trim();
    if (!trimmed || seen.has(trimmed) || !hasBalancedDelimiters(trimmed)) return;
    seen.add(trimmed);
    out.push(trimmed);
  };

  // Mutation 1: Flip + <-> -
  if (cleanExpr.includes('+')) {
    tryAdd(cleanExpr.replace(/\+/g, '-'));
  } else if (cleanExpr.includes('-')) {
    tryAdd(cleanExpr.replace(/-(?!\s*\\infty)/g, '+'));
  }

  // Mutation 2: Swap first \frac{A}{B} -> \frac{B}{A}
  const fracIdx = cleanExpr.indexOf('\\frac{');
  if (fracIdx !== -1) {
    const readGroup = (start: number): { content: string; end: number } | null => {
      if (cleanExpr[start] !== '{') return null;
      let depth = 0;
      for (let i = start; i < cleanExpr.length; i++) {
        if (cleanExpr[i] === '{') depth++;
        else if (cleanExpr[i] === '}') {
          depth--;
          if (depth === 0) {
            return { content: cleanExpr.slice(start + 1, i), end: i + 1 };
          }
        }
      }
      return null;
    };
    const num = readGroup(fracIdx + 5);
    const den = num ? readGroup(num.end) : null;
    if (num && den && num.content !== den.content && num.content !== '1') {
      tryAdd(
        cleanExpr.slice(0, fracIdx) +
          `\\frac{${den.content}}{${num.content}}` +
          cleanExpr.slice(den.end)
      );
    }
  }

  // Mutation 3: Power shifts (^2 <-> ^3, or ^2 prefix)
  if (cleanExpr.includes('^2')) {
    tryAdd(cleanExpr.replace(/\^2\b/g, '^3'));
  } else if (cleanExpr.includes('^3')) {
    tryAdd(cleanExpr.replace(/\^3\b/g, '^2'));
  }

  // Mutation 4: Coefficient or sign twist on RHS
  if (cleanExpr.includes('=')) {
    const eqIdx = cleanExpr.indexOf('=');
    const lhs = cleanExpr.slice(0, eqIdx).trim();
    const rhs = cleanExpr.slice(eqIdx + 1).trim();
    if (lhs && rhs) {
      if (rhs.startsWith('-')) {
        tryAdd(`${lhs} = ${rhs.slice(1).trim()}`);
      } else {
        tryAdd(`${lhs} = -${rhs}`);
      }
      if (!rhs.startsWith('2')) {
        tryAdd(`${lhs} = 2\\left(${rhs}\\right)`);
      }
      tryAdd(`${lhs} = \\frac{1}{2}\\left(${rhs}\\right)`);
    }
  } else {
    // RHS-only expression
    if (cleanExpr.startsWith('-')) {
      tryAdd(cleanExpr.slice(1).trim());
    } else {
      tryAdd(`-${cleanExpr}`);
    }
    tryAdd(`2\\left(${cleanExpr}\\right)`);
    if (!cleanExpr.includes('+ C')) {
      tryAdd(`${cleanExpr} + C`);
    } else {
      tryAdd(cleanExpr.replace(/\s*\+\s*C\b/g, ''));
    }
  }

  return out.slice(0, targetCount);
}

// In-memory pool variation tracking to ensure fresh variety without repeats
const usedItemIds = new Set<string>();

function pickFreshItems<T extends { id: string }>(items: T[], count: number): T[] {
  if (items.length <= count) return [...items];

  const unused = items.filter((it) => !usedItemIds.has(it.id));
  let pool = unused;
  if (pool.length < count) {
    items.forEach((it) => usedItemIds.delete(it.id));
    pool = [...items];
  }

  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  const selected = shuffled.slice(0, count);
  selected.forEach((it) => usedItemIds.add(it.id));
  return selected;
}

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// -------------------------------------------------------------
// 1. Memory Match Generator
// -------------------------------------------------------------
export interface MemoryCard {
  uid: string;
  pairId: string;
  side: 'A' | 'B';
  label: string;
  detail?: string;
  isMath: boolean;
  category: string;
  color?: string;
}

export interface MemoryMatchData {
  cards: MemoryCard[];
  totalPairs: number;
}

export function generateMemoryMatch(
  lessons: StudyLesson[],
  personalFormulas: PersonalFormula[]
): MemoryMatchData {
  type CandidatePair = {
    id: string;
    labelA: string;
    isMathA: boolean;
    labelB: string;
    isMathB: boolean;
    category: string;
    detailB?: string;
  };

  const candidatePairs: CandidatePair[] = [];

  lessons.forEach((l) => {
    (l.formulas || []).forEach((f) => {
      if (f.nameKm && f.expression) {
        const eqs = splitTopLevelEquations(f.expression);
        const conciseExpr = eqs.length > 0 ? eqs.slice(0, 2).join(', \\quad ') : stripOuterDollars(f.expression);
        const inlineExpr = toInlineMath(conciseExpr);
        if (inlineExpr) {
          candidatePairs.push({
            id: `f-${f.id}`,
            labelA: f.nameKm,
            isMathA: false,
            labelB: inlineExpr,
            isMathB: true,
            category: l.titleKm,
            detailB: f.explanationKm ? safeTruncatePreservingMath(f.explanationKm, 72) : undefined
          });
        }
      }
      (f.variables || []).forEach((v, idx) => {
        if (v.symbol && (v.meaningKm || v.unit)) {
          candidatePairs.push({
            id: `v-${f.id}-${idx}`,
            labelA: toInlineMath(v.symbol),
            isMathA: true,
            labelB: `${v.meaningKm}${v.unit ? ` (${v.unit})` : ''}`,
            isMathB: false,
            category: 'ខ្នាត និងអថេរ'
          });
        }
      });
    });

    (l.summaryNotes || []).forEach((n, idx) => {
      if (n.headingKm && n.pointsKm?.[0]) {
        candidatePairs.push({
          id: `note-${l.id}-${idx}`,
          labelA: n.headingKm,
          isMathA: false,
          labelB: safeTruncatePreservingMath(n.pointsKm[0], 80),
          isMathB: false,
          category: l.titleKm
        });
      }
    });

    (l.referenceTables || []).forEach((tbl) => {
      (tbl.rows || []).slice(0, 2).forEach((row, rIdx) => {
        if (row[0] && row[1]) {
          candidatePairs.push({
            id: `tbl-${tbl.id}-${rIdx}`,
            labelA: row[0],
            isMathA: row[0].includes('\\') || row[0].includes('='),
            labelB: row[1],
            isMathB: row[1].includes('\\') || row[1].includes('='),
            category: tbl.titleKm
          });
        }
      });
    });
  });

  personalFormulas.forEach((pf) => {
    if (pf.nameKm && pf.latexExpression) {
      const inlineExpr = toInlineMath(pf.latexExpression);
      if (inlineExpr) {
        candidatePairs.push({
          id: `pf-${pf.id}`,
          labelA: pf.nameKm,
          isMathA: false,
          labelB: inlineExpr,
          isMathB: true,
          category: 'រូបមន្តផ្ទាល់ខ្លួន'
        });
      }
    }
  });

  if (candidatePairs.length < 6) {
    candidatePairs.push(
      {
        id: 'fb-1',
        labelA: 'ច្បាប់ទែម៉ូឌីណាមិចទី១',
        isMathA: false,
        labelB: '$\\Delta U = Q + W$',
        isMathB: true,
        category: 'រូបវិទ្យា'
      },
      {
        id: 'fb-2',
        labelA: 'កម្រិត $\\text{pH}$ សូលុយស្យុង',
        isMathA: true,
        labelB: '$\\text{pH} = -\\log[\\text{H}_3\\text{O}^+]$',
        isMathB: true,
        category: 'គីមីវិទ្យា'
      },
      {
        id: 'fb-3',
        labelA: 'ដេរីវេនៃអនុគមន៍ $\\ln x$',
        isMathA: true,
        labelB: '$(\\ln x)\' = \\frac{1}{x}$',
        isMathB: true,
        category: 'គណិតវិទ្យា'
      },
      {
        id: 'fb-4',
        labelA: 'ប្រវែងរលក $\\lambda$',
        isMathA: true,
        labelB: '$\\lambda = \\frac{v}{f}$',
        isMathB: true,
        category: 'រូបវិទ្យា'
      },
      {
        id: 'fb-5',
        labelA: 'សមីការឧស្ម័នបរិសុទ្ធ',
        isMathA: false,
        labelB: '$PV = nRT$',
        isMathB: true,
        category: 'គីមីវិទ្យា'
      },
      {
        id: 'fb-6',
        labelA: 'កូដូនផ្តើម (Start Codon)',
        isMathA: false,
        labelB: 'AUG (Methionine)',
        isMathB: false,
        category: 'ជីវវិទ្យា'
      }
    );
  }

  const selectedPairs = pickFreshItems(candidatePairs, 6);
  const cards: MemoryCard[] = [];

  selectedPairs.forEach((pair) => {
    cards.push({
      uid: `${pair.id}-A`,
      pairId: pair.id,
      side: 'A',
      label: pair.labelA,
      isMath: pair.isMathA,
      category: pair.category
    });
    cards.push({
      uid: `${pair.id}-B`,
      pairId: pair.id,
      side: 'B',
      label: pair.labelB,
      detail: pair.detailB,
      isMath: pair.isMathB,
      category: pair.category
    });
  });

  return {
    cards: shuffleArray(cards),
    totalPairs: selectedPairs.length
  };
}

// -------------------------------------------------------------
// 2. Word Scramble Generator
// -------------------------------------------------------------
export interface WordScrambleRound {
  id: string;
  subjectId: SubjectId;
  targetTerm: string;
  scrambledTokens: string[];
  hintKm: string;
  hintEn: string;
  explanationKm: string;
  isWordLevel: boolean;
}

export function generateWordScramble(lessons: StudyLesson[]): WordScrambleRound[] {
  type TermCandidate = {
    id: string;
    subjectId: SubjectId;
    term: string;
    hintKm: string;
    hintEn: string;
    explanationKm: string;
    isWordLevel: boolean;
  };

  const pool: TermCandidate[] = [];

  const isCleanWordScramblePhrase = (phrase: string): string[] | null => {
    // Strip outer parenthetical notes OUTSIDE $...$ blocks so $f(x)$ is never mangled into $$
    const mathSaved: string[] = [];
    const masked = phrase.replace(/\$[^$]+\$/g, (m) => {
      const idx = mathSaved.length;
      mathSaved.push(m);
      return `__WS_MATH_${idx}__`;
    });
    const stripped = masked
      .replace(/\s*\([^)]*\)\s*/g, ' ')
      .replace(/__WS_MATH_(\d+)__/g, (_m, i) => mathSaved[Number(i)] || '')
      .replace(/\s+/g, ' ')
      .trim();
    const tokens = tokenizePreservingMath(stripped);
    if (tokens.length < 2 || tokens.length > 4) return null;
    // Reject if any token has odd $, empty $$, or unmatched parentheses/braces
    const valid = tokens.every((tok) => {
      if (tok.includes('$$')) return false;
      if (tok.replace(/\$/g, '').trim().length === 0) return false;
      const dollarCount = (tok.match(/\$/g) || []).length;
      return dollarCount % 2 === 0 && hasBalancedDelimiters(tok);
    });
    return valid ? tokens : null;
  };

  lessons.forEach((l) => {
    (l.formulas || []).forEach((f) => {
      const cleanEn = (f.nameEn || '').replace(/\$[^$]*\$/g, '').trim();
      if (cleanEn.length >= 5 && cleanEn.length <= 15 && /^[a-zA-Z]+$/.test(cleanEn)) {
        pool.push({
          id: `ws-${f.id}-en`,
          subjectId: l.subjectId,
          term: cleanEn.toUpperCase(),
          hintKm: `រូបមន្ត៖ ${f.nameKm} (${l.titleKm})`,
          hintEn: `Formula concept in ${l.titleEn}`,
          explanationKm: f.explanationKm || f.nameKm,
          isWordLevel: false
        });
      }
      const tokens = isCleanWordScramblePhrase(f.nameKm || '');
      if (tokens) {
        pool.push({
          id: `ws-${f.id}-km-words`,
          subjectId: l.subjectId,
          term: tokens.join(' '),
          hintKm: `រៀបចំឈ្មោះរូបមន្តក្នុងមេរៀន ${l.titleKm}`,
          hintEn: `Arrange the formula title in ${l.titleEn}`,
          explanationKm: f.explanationKm || toInlineMath(f.expression),
          isWordLevel: true
        });
      }
    });

    (l.summaryNotes || []).forEach((sn, idx) => {
      const tokens = isCleanWordScramblePhrase(sn.headingKm || '');
      if (tokens) {
        pool.push({
          id: `ws-${l.id}-note-${idx}`,
          subjectId: l.subjectId,
          term: tokens.join(' '),
          hintKm: `គោលគំនិត៖ ${l.titleKm}`,
          hintEn: `Concept from ${l.titleEn}`,
          explanationKm: sn.pointsKm?.[0] || sn.headingKm,
          isWordLevel: true
        });
      }
      const cleanEnHead = (sn.headingEn || '').replace(/\$[^$]*\$/g, '').trim();
      if (cleanEnHead.length >= 5 && cleanEnHead.length <= 14 && /^[a-zA-Z]+$/.test(cleanEnHead)) {
        pool.push({
          id: `ws-${l.id}-note-en-${idx}`,
          subjectId: l.subjectId,
          term: cleanEnHead.toUpperCase(),
          hintKm: `ពាក្យបច្ចេកទេសភាសាអង់គ្លេស៖ ${sn.headingKm}`,
          hintEn: `Scientific terminology: ${sn.headingEn}`,
          explanationKm: sn.pointsKm?.[0] || sn.headingKm,
          isWordLevel: false
        });
      }
    });
  });

  if (pool.length < 5) {
    pool.push(
      {
        id: 'ws-fb-1',
        subjectId: 'physics',
        term: 'CARNOT',
        hintKm: 'ឈ្មោះម៉ាស៊ីនកម្ដៅល្អឥតខ្ចោះដែលមានទិន្នផលអតិបរមា',
        hintEn: 'Ideal thermodynamic heat engine operating between two temperatures',
        explanationKm: 'ម៉ាស៊ីន Carnot ជាម៉ាស៊ីនកម្ដៅឧត្តមគតិ ផ្ដល់ទិន្នផល $\\eta = 1 - \\frac{T_C}{T_H}$',
        isWordLevel: false
      },
      {
        id: 'ws-fb-2',
        subjectId: 'biology',
        term: 'TRANSCRIPTION',
        hintKm: 'ដំណាក់កាលចម្លងក្រមព័ត៌មានពី ADN ទៅជា ARNm ក្នុងស្នូលកោសិកា',
        hintEn: 'The biological process of synthesizing RNA from a DNA template',
        explanationKm: 'ការចម្លងក្រម (Transcription) ប្រើអង់ស៊ីម ARN-polymerase',
        isWordLevel: false
      },
      {
        id: 'ws-fb-3',
        subjectId: 'chemistry',
        term: 'សមតុល្យភាព លំនឹងគីមី',
        hintKm: 'ស្ថានភាពដែលល្បឿនប្រតិកម្មទៅស្មើនឹងល្បឿនប្រតិកម្មមក',
        hintEn: 'Chemical Equilibrium state where forward rate equals reverse rate',
        explanationKm: 'លំនឹងគីមីកើតឡើងនៅពេលកំហាប់អង្គធាតុកើត និងប្រតិករលែងប្រែប្រួល',
        isWordLevel: true
      },
      {
        id: 'ws-fb-4',
        subjectId: 'math',
        term: 'INTEGRAL',
        hintKm: 'ប្រតិបត្តិការគណិតវិទ្យាសម្រាប់គណនាផ្ទៃក្រឡា ឬមាឌរូបរាងមិនទៀងទាត់',
        hintEn: 'Mathematical operation of finding anti-derivatives and areas',
        explanationKm: 'អាំងតេក្រាលជាប្រតិបត្តិការច្រាសនៃដេរីវេ',
        isWordLevel: false
      },
      {
        id: 'ws-fb-5',
        subjectId: 'physics',
        term: 'RESONANCE',
        hintKm: 'បាតុភូតអំព្លីទុតលំយោលកើនដល់តម្លៃអតិបរមាក្នុងសៀគ្វី RLC',
        hintEn: 'Phenomenon when inductive reactance equals capacitive reactance',
        explanationKm: 'រ៉េសូណង់កើតឡើងពេល $\\omega L = \\frac{1}{\\omega C}$ ឬ $\\omega = \\frac{1}{\\sqrt{LC}}$',
        isWordLevel: false
      }
    );
  }

  const selected = pickFreshItems(pool, 5);

  return selected.map((item) => {
    const tokens = item.isWordLevel ? tokenizePreservingMath(item.term) : item.term.split('');

    let scrambled = shuffleArray(tokens);
    let attempts = 0;
    while (scrambled.join('') === tokens.join('') && attempts < 10 && tokens.length > 1) {
      scrambled = shuffleArray(tokens);
      attempts++;
    }

    return {
      id: item.id,
      subjectId: item.subjectId,
      targetTerm: tokens.join(item.isWordLevel ? ' ' : ''),
      scrambledTokens: scrambled,
      hintKm: item.hintKm,
      hintEn: item.hintEn,
      explanationKm: item.explanationKm,
      isWordLevel: item.isWordLevel
    };
  });
}

// -------------------------------------------------------------
// 3. Categorize It Generator
// -------------------------------------------------------------
export interface CategoryBin {
  id: string;
  labelKm: string;
  labelEn: string;
  color: string;
}

export interface CategorizeItem {
  id: string;
  text: string;
  isMath?: boolean;
  correctCategoryId: string;
  hintKm?: string;
}

export interface CategorizeItData {
  categories: CategoryBin[];
  items: CategorizeItem[];
}

export function generateCategorizeIt(
  lessons: StudyLesson[],
  selectedSubjectIds: SubjectId[]
): CategorizeItData {
  let categories: CategoryBin[] = [];
  const candidateItems: CategorizeItem[] = [];

  const hasMath = selectedSubjectIds.includes('math') || lessons.some((l) => l.subjectId === 'math');
  const hasPhysics = selectedSubjectIds.includes('physics') || lessons.some((l) => l.subjectId === 'physics');
  const hasChem = selectedSubjectIds.includes('chemistry') || lessons.some((l) => l.subjectId === 'chemistry');
  const hasBio = selectedSubjectIds.includes('biology') || lessons.some((l) => l.subjectId === 'biology');

  if (selectedSubjectIds.length >= 2 || (hasMath && hasPhysics) || (hasChem && hasBio)) {
    const activeSubs: SubjectId[] = [];
    if (hasMath) activeSubs.push('math');
    if (hasPhysics) activeSubs.push('physics');
    if (hasChem) activeSubs.push('chemistry');
    if (hasBio) activeSubs.push('biology');

    const top2 = activeSubs.slice(0, 3);
    const subMeta: Record<SubjectId, { labelKm: string; labelEn: string; color: string }> = {
      math: { labelKm: 'គណិតវិទ្យា (Math)', labelEn: 'Mathematics', color: '#D97706' },
      physics: { labelKm: 'រូបវិទ្យា (Physics)', labelEn: 'Physics', color: '#2563EB' },
      chemistry: { labelKm: 'គីមីវិទ្យា (Chemistry)', labelEn: 'Chemistry', color: '#059669' },
      biology: { labelKm: 'ជីវវិទ្យា (Biology)', labelEn: 'Biology', color: '#DC2626' },
      khmer: { labelKm: 'អក្សរសាស្ត្រខ្មែរ', labelEn: 'Khmer', color: '#7C3AED' },
      english: { labelKm: 'ភាសាអង់គ្លេស', labelEn: 'English', color: '#0891B2' }
    };

    categories = top2.map((s) => ({
      id: s,
      labelKm: subMeta[s].labelKm,
      labelEn: subMeta[s].labelEn,
      color: subMeta[s].color
    }));

    lessons
      .filter((l) => top2.includes(l.subjectId))
      .forEach((l) => {
        (l.formulas || []).forEach((f) => {
          if (f.nameKm && f.expression) {
            const firstEq = splitTopLevelEquations(f.expression)[0] || stripOuterDollars(f.expression);
            const inlineEq = toInlineMath(firstEq);
            if (inlineEq) {
              candidateItems.push({
                id: `cat-f-${f.id}`,
                text: `${f.nameKm}៖ ${inlineEq}`,
                isMath: true,
                correctCategoryId: l.subjectId,
                hintKm: l.titleKm
              });
            }
          }
        });
        (l.summaryNotes || []).forEach((sn, idx) => {
          if (sn.headingKm) {
            candidateItems.push({
              id: `cat-sn-${l.id}-${idx}`,
              text: sn.headingKm,
              isMath: false,
              correctCategoryId: l.subjectId,
              hintKm: l.titleKm
            });
          }
        });
      });
  } else {
    const singleSub = selectedSubjectIds[0] || lessons[0]?.subjectId || 'physics';

    if (singleSub === 'chemistry') {
      categories = [
        { id: 'acid-base', labelKm: 'អាស៊ីត-បាស & pH', labelEn: 'Acids, Bases & pH', color: '#059669' },
        { id: 'kinetics-eq', labelKm: 'ស៊ីនេទិច & លំនឹងគីមី', labelEn: 'Kinetics & Equilibrium', color: '#D97706' }
      ];
      candidateItems.push(
        { id: 'c-1', text: '$\\text{pH} = -\\log[\\text{H}_3\\text{O}^+]$', isMath: true, correctCategoryId: 'acid-base' },
        { id: 'c-2', text: '$v = -\\frac{d[A]}{dt}$', isMath: true, correctCategoryId: 'kinetics-eq' },
        { id: 'c-3', text: '$K_c = \\frac{[C]^c[D]^d}{[A]^a[B]^b}$', isMath: true, correctCategoryId: 'kinetics-eq' },
        { id: 'c-4', text: '$\\text{pH} + \\text{pOH} = 14$', isMath: true, correctCategoryId: 'acid-base' },
        { id: 'c-5', text: 'កាតាលីករ (Catalyst)', isMath: false, correctCategoryId: 'kinetics-eq' },
        { id: 'c-6', text: 'សូលុយស្យុងប៊ូហ្វ័រ (Buffer)', isMath: false, correctCategoryId: 'acid-base' },
        { id: 'c-7', text: '$K_a \\times K_b = 10^{-14}$', isMath: true, correctCategoryId: 'acid-base' },
        { id: 'c-8', text: 'ច្បាប់ Le Chatelier', isMath: false, correctCategoryId: 'kinetics-eq' }
      );
    } else if (singleSub === 'biology') {
      categories = [
        { id: 'genetics', labelKm: 'សេនេទិច & ADN', labelEn: 'Genetics & DNA', color: '#DC2626' },
        { id: 'nervous', labelKm: 'ប្រព័ន្ធប្រសាទ & អ័រម៉ូន', labelEn: 'Nervous & Hormones', color: '#7C3AED' }
      ];
      candidateItems.push(
        { id: 'b-1', text: 'ADN Polymerase', isMath: false, correctCategoryId: 'genetics' },
        { id: 'b-2', text: 'ណឺរ៉ូន (Neuron)', isMath: false, correctCategoryId: 'nervous' },
        { id: 'b-3', text: 'កូដូនបញ្ចប់ (UAA, UAG, UGA)', isMath: false, correctCategoryId: 'genetics' },
        { id: 'b-4', text: 'ស៊ីណាប់ (Synapse)', isMath: false, correctCategoryId: 'nervous' },
        { id: 'b-5', text: 'ចម្លងក្រម (Transcription)', isMath: false, correctCategoryId: 'genetics' },
        { id: 'b-6', text: 'អាំងស៊ុយលីន (Insulin)', isMath: false, correctCategoryId: 'nervous' },
        { id: 'b-7', text: 'ស្វ័យតម្រង ADN (Replication)', isMath: false, correctCategoryId: 'genetics' },
        { id: 'b-8', text: 'អាកសូន (Axon) & ដង់ឌ្រីត', isMath: false, correctCategoryId: 'nervous' }
      );
    } else if (singleSub === 'physics') {
      categories = [
        { id: 'thermo', labelKm: 'ទែម៉ូឌីណាមិច', labelEn: 'Thermodynamics', color: '#EA580C' },
        { id: 'electromag', labelKm: 'រលក & អគ្គិសនី-ម៉ាញេទិច', labelEn: 'Waves & Electromagnetism', color: '#2563EB' }
      ];
      candidateItems.push(
        { id: 'p-1', text: '$\\Delta U = Q + W$', isMath: true, correctCategoryId: 'thermo' },
        { id: 'p-2', text: '$e = -\\frac{d\\Phi}{dt}$', isMath: true, correctCategoryId: 'electromag' },
        { id: 'p-3', text: '$\\eta = 1 - \\frac{T_C}{T_H}$', isMath: true, correctCategoryId: 'thermo' },
        { id: 'p-4', text: '$Z = \\sqrt{R^2 + (L\\omega - \\frac{1}{C\\omega})^2}$', isMath: true, correctCategoryId: 'electromag' },
        { id: 'p-5', text: '$W = -P\\Delta V$', isMath: true, correctCategoryId: 'thermo' },
        { id: 'p-6', text: '$\\lambda = \\frac{v}{f}$', isMath: true, correctCategoryId: 'electromag' },
        { id: 'p-7', text: '$B = 4\\pi \\times 10^{-7} \\frac{N I}{L}$', isMath: true, correctCategoryId: 'electromag' },
        { id: 'p-8', text: '$Q = mc\\Delta T$', isMath: true, correctCategoryId: 'thermo' }
      );
    } else {
      categories = [
        { id: 'calculus', labelKm: 'វិភាគ (ដេរីវេ & អាំងតេក្រាល)', labelEn: 'Calculus', color: '#D97706' },
        { id: 'algebra-geo', labelKm: 'ពីជគណិត & ធរណីមាត្រ (កុំផ្លិច/កោណិច)', labelEn: 'Algebra & Geometry', color: '#0284C7' }
      ];
      candidateItems.push(
        { id: 'm-1', text: '$(u v)\' = u\'v + uv\'$', isMath: true, correctCategoryId: 'calculus' },
        { id: 'm-2', text: '$z = r(\\cos \\theta + i\\sin \\theta)$', isMath: true, correctCategoryId: 'algebra-geo' },
        { id: 'm-3', text: '$\\int x^n dx = \\frac{x^{n+1}}{n+1} + C$', isMath: true, correctCategoryId: 'calculus' },
        { id: 'm-4', text: '$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$', isMath: true, correctCategoryId: 'algebra-geo' },
        { id: 'm-5', text: '$\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1$', isMath: true, correctCategoryId: 'calculus' },
        { id: 'm-6', text: '$\\vec{u} \\times \\vec{v}$', isMath: true, correctCategoryId: 'algebra-geo' },
        { id: 'm-7', text: '$e^{i\\pi} + 1 = 0$', isMath: true, correctCategoryId: 'algebra-geo' },
        { id: 'm-8', text: '$\\int \\frac{1}{x} dx = \\ln|x| + C$', isMath: true, correctCategoryId: 'calculus' }
      );
    }
  }

  const catIds = categories.map((c) => c.id);
  const validItems = candidateItems.filter((it) => catIds.includes(it.correctCategoryId));
  const picked = pickFreshItems(validItems, Math.min(8, validItems.length));

  return {
    categories,
    items: shuffleArray(picked)
  };
}

// -------------------------------------------------------------
// 4. Missing Pieces (Cloze) Generator
// -------------------------------------------------------------
export interface MissingPieceRound {
  id: string;
  subjectId: SubjectId;
  stemWithBlank: string;
  missingPart: string;
  options: string[];
  isMath: boolean;
  explanationKm: string;
  explanationEn: string;
}

export function generateMissingPieces(lessons: StudyLesson[]): MissingPieceRound[] {
  type ClozeCandidate = {
    id: string;
    subjectId: SubjectId;
    stemWithBlank: string;
    missingPart: string;
    distractors: string[];
    isMath: boolean;
    explanationKm: string;
    explanationEn: string;
  };

  const pool: ClozeCandidate[] = [];

  lessons.forEach((l) => {
    (l.formulas || []).forEach((f) => {
      const singleEqs = splitTopLevelEquations(f.expression);
      for (let eqIdx = 0; eqIdx < singleEqs.length; eqIdx++) {
        const eq = singleEqs[eqIdx];
        // Split strictly on standalone '=' (avoid <=, >=, \neq)
        const eqMatch = eq.match(/(?<![<>!\\])=/);
        if (!eqMatch || eqMatch.index === undefined) continue;

        const lhs = eq.slice(0, eqMatch.index).trim();
        const rhs = eq.slice(eqMatch.index + 1).trim();

        // Ensure clean single RHS cloze without inner '=' or long prose
        if (
          lhs.length >= 1 &&
          rhs.length >= 2 &&
          rhs.length <= 36 &&
          !rhs.includes('=') &&
          !lhs.includes('\\text{') &&
          !rhs.includes('\\text{') &&
          hasBalancedDelimiters(lhs) &&
          hasBalancedDelimiters(rhs)
        ) {
          const distractors = buildMathDistractors(rhs, 3);
          if (distractors.length === 3) {
            pool.push({
              id: `cloze-${f.id}-${eqIdx}`,
              subjectId: l.subjectId,
              stemWithBlank: `$${lhs} = [\\,?\\,]$`,
              missingPart: `$${rhs}$`,
              distractors: distractors.map((d) => `$${d}$`),
              isMath: true,
              explanationKm: `${f.nameKm}៖ $${eq}$`,
              explanationEn: `${f.nameEn}: $${eq}$`
            });
            break; // 1 clean cloze per formula to maintain topic diversity
          }
        }
      }
    });

    (l.summaryNotes || []).forEach((sn, idx) => {
      if (sn.pointsKm?.[0]) {
        const point = sn.pointsKm[0];
        const keywords = ['អង់ស៊ីម', 'ស្នូល', 'កាតាលីករ', 'អាំងតេក្រាល', 'ដេរីវេ', 'ប្រូបាប៊ីលីតេ', 'អំព្លីទុត', 'ទិន្នផល'];
        for (const kw of keywords) {
          if (point.includes(kw)) {
            const masked = point.replace(kw, '[ ? ]');
            pool.push({
              id: `cloze-note-${l.id}-${idx}`,
              subjectId: l.subjectId,
              stemWithBlank: safeTruncatePreservingMath(masked, 115),
              missingPart: kw,
              distractors: keywords.filter((k) => k !== kw).slice(0, 3),
              isMath: false,
              explanationKm: point,
              explanationEn: sn.pointsEn?.[0] || point
            });
            break;
          }
        }
      }
    });
  });

  if (pool.length < 5) {
    pool.push(
      {
        id: 'cloze-fb-1',
        subjectId: 'chemistry',
        stemWithBlank: '$\\text{pH} = -\\log([\\,?\\,])$',
        missingPart: '$[\\text{H}_3\\text{O}^+]$',
        distractors: ['$[\\text{OH}^-]$', '$K_w$', '$K_a$'],
        isMath: true,
        explanationKm: 'កម្រិត $\\text{pH}$ នៃសូលុយស្យុងគណនាតាមរូបមន្ត $\\text{pH} = -\\log[\\text{H}_3\\text{O}^+]$',
        explanationEn: '$\\text{pH}$ is defined as $-\\log[\\text{H}_3\\text{O}^+]$'
      },
      {
        id: 'cloze-fb-2',
        subjectId: 'physics',
        stemWithBlank: '$E_c = \\frac{1}{2} m [\\,?\\,]^2$',
        missingPart: '$v$',
        distractors: ['$a$', '$x$', '$t$'],
        isMath: true,
        explanationKm: 'ថាមពលស៊ីនេទិច $E_c = \\frac{1}{2}mv^2$ ដែល $v$ ជាល្បឿន',
        explanationEn: 'Kinetic energy formula is $E_c = \\frac{1}{2}mv^2$'
      },
      {
        id: 'cloze-fb-3',
        subjectId: 'math',
        stemWithBlank: '$\\int \\frac{1}{x}\\,dx = [\\,?\\,] + C$',
        missingPart: '$\\ln|x|$',
        distractors: ['$e^x$', '$\\frac{1}{x^2}$', '$x^2$'],
        isMath: true,
        explanationKm: 'ព្រីមីទីវនៃ $\\frac{1}{x}$ គឺ $\\ln|x| + C$',
        explanationEn: 'The anti-derivative of $\\frac{1}{x}$ is $\\ln|x| + C$'
      },
      {
        id: 'cloze-fb-4',
        subjectId: 'biology',
        stemWithBlank: 'ក្នុងម៉ូលេគុល ADN បាស A ភ្ជាប់ជាមួយបាស [ ? ] ដោយសម្ព័ន្ធអ៊ីដ្រូសែនពីរ',
        missingPart: 'T (Thymine)',
        distractors: ['G (Guanine)', 'C (Cytosine)', 'U (Uracil)'],
        isMath: false,
        explanationKm: 'យោងតាមគោលការណ៍បំពេញបាស A ភ្ជាប់ជាមួយ T (2 សម្ព័ន្ធ) និង G ភ្ជាប់ជាមួយ C (3 សម្ព័ន្ធ)',
        explanationEn: 'A binds to T with 2 hydrogen bonds in DNA'
      },
      {
        id: 'cloze-fb-5',
        subjectId: 'physics',
        stemWithBlank: '$\\eta = 1 - \\frac{[\\,?\\,]}{T_H}$',
        missingPart: '$T_C$',
        distractors: ['$T_H$', '$Q_H$', '$W$'],
        isMath: true,
        explanationKm: 'ទិន្នផលម៉ាស៊ីន Carnot $\\eta = 1 - \\frac{T_C}{T_H}$ ដែល $T_C$ ជាសីតុណ្ហភាពប្រភពត្រជាក់',
        explanationEn: 'Carnot efficiency is $\\eta = 1 - \\frac{T_C}{T_H}$'
      }
    );
  }

  const selected = pickFreshItems(pool, 5);

  return selected.map((item) => {
    const uniqueOptions = Array.from(new Set([item.missingPart, ...item.distractors])).slice(0, 4);
    const shuffledOptions = shuffleArray(uniqueOptions);

    return {
      id: item.id,
      subjectId: item.subjectId,
      stemWithBlank: item.stemWithBlank,
      missingPart: item.missingPart,
      options: shuffledOptions,
      isMath: item.isMath,
      explanationKm: item.explanationKm,
      explanationEn: item.explanationEn
    };
  });
}

// -------------------------------------------------------------
// 5. Sequence Master Generator
// -------------------------------------------------------------
export interface SequenceStep {
  id: string;
  text: string;
  correctOrder: number;
  isMath?: boolean;
}

export interface SequenceMasterRound {
  id: string;
  titleKm: string;
  titleEn: string;
  subjectId: SubjectId;
  steps: SequenceStep[];
  explanationKm: string;
}

export function generateSequenceMaster(lessons: StudyLesson[]): SequenceMasterRound[] {
  const curatedSequences: SequenceMasterRound[] = [
    {
      id: 'seq-bio-dna-rep',
      titleKm: 'ដំណាក់កាលស្វ័យតម្រង ADN (DNA Replication)',
      titleEn: 'Steps of DNA Replication',
      subjectId: 'biology',
      steps: [
        { id: 's1', text: 'អង់ស៊ីម Helicase ផ្ដាច់សម្ព័ន្ធអ៊ីដ្រូសែនបើកច្រវាក់ទ្វេ ADN', correctOrder: 1 },
        { id: 's2', text: 'ARN-primer ចាប់ភ្ជាប់ត្រង់ចំណុចផ្ដើមដើម្បីបើកផ្លូវសំយោគ', correctOrder: 2 },
        { id: 's3', text: 'ADN-polymerase បន្ថែមនុយក្លេអូទីតបំពេញតាមទិស $5\'$ ទៅ $3\'$', correctOrder: 3 },
        { id: 's4', text: 'អង់ស៊ីម Ligase ភ្ជាប់កំណាត់ Okazaki លើច្រវាក់យឺត (Lagging strand)', correctOrder: 4 }
      ],
      explanationKm: 'ស្វ័យតម្រង ADN ប្រព្រឹត្តទៅតាមលំដាប់៖ បើកច្រវាក់ -> ដាក់ Primer -> សំយោគ -> ភ្ជាប់កំណាត់ Okazaki។'
    },
    {
      id: 'seq-chem-titration',
      titleKm: 'លំដាប់លំដោយនៃវិធីសាស្ត្រធ្វើអត្រាកម្មអាស៊ីត-បាស (Acid-Base Titration)',
      titleEn: 'Procedure for Acid-Base Titration',
      subjectId: 'chemistry',
      steps: [
        { id: 't1', text: 'វាស់មាឌសូលុយស្យុងអាស៊ីតដែលមិនស្គាល់កំហាប់ដាក់ក្នុងកែវកោណ', correctOrder: 1 },
        { id: 't2', text: 'បន្ថែមអង្គធាតុចង្អុលពណ៌ (Phenolphthalein) ២-៣ ដំណក់', correctOrder: 2 },
        { id: 't3', text: 'បង្ហូរសូលុយស្យុងបាសស្គាល់កំហាប់ពីប៊ុយរ៉ែតយឺតៗចូលកែវកោណ', correctOrder: 3 },
        { id: 't4', text: 'កត់ត្រាមាឌបាសនៅចំណុចសមមូល (ពេលពណ៌ផ្កាឈូកស្រាលលេចឡើងមិនបាត់)', correctOrder: 4 }
      ],
      explanationKm: 'អត្រាកម្មអាស៊ីត-បាស តម្រូវឱ្យដាក់អង្គធាតុចង្អុលពណ៌ រួចបង្ហូរសូលុយស្យុងស្តង់ដារហូតដល់ចំណុចសមមូល។'
    },
    {
      id: 'seq-math-limit',
      titleKm: 'ជំហានគណនាលីមីតរាងមិនកំណត់ $\\frac{0}{0}$ នៃអនុគមន៍សនិទាន',
      titleEn: 'Steps to Evaluate Indeterminate Limit $0/0$',
      subjectId: 'math',
      steps: [
        { id: 'm1', text: 'ជំនួសតម្លៃ $x = a$ ចូលដើម្បីផ្ទៀងផ្ទាត់ឃើញរាងមិនកំណត់ $\\frac{0}{0}$', correctOrder: 1, isMath: true },
        { id: 'm2', text: 'ដាក់ភាគយក និងភាគបែងជាផលគុណកត្តា $(x - a)$', correctOrder: 2, isMath: true },
        { id: 'm3', text: 'សម្រួលកត្តារួម $(x - a)$ ទាំងលើនិងក្រោមដើម្បីបំបាត់ភាពមិនកំណត់', correctOrder: 3, isMath: true },
        { id: 'm4', text: 'ជំនួស $x = a$ ចូលក្នុងកន្សោមថ្មីដើម្បីទាញរកតម្លៃលីមីតពិត', correctOrder: 4, isMath: true }
      ],
      explanationKm: 'ដើម្បីដោះស្រាយរាងមិនកំណត់ $\\frac{0}{0}$ ត្រូវដាក់ជាផលគុណកត្តា សម្រួលកត្តារួម ហើយជំនួសឡើងវិញ។'
    },
    {
      id: 'seq-phys-circuit',
      titleKm: 'លំដាប់ជំហានដោះស្រាយសៀគ្វីចរន្តឆ្លាស់ RLC ស៊េរី',
      titleEn: 'Steps to Solve an AC RLC Series Circuit',
      subjectId: 'physics',
      steps: [
        { id: 'p1', text: 'គណនារេអាក់តង់អាំងឌុចទ័រ $X_L = L\\omega$ និងកាប៉ាស៊ីទ័រ $X_C = \\frac{1}{C\\omega}$', correctOrder: 1, isMath: true },
        { id: 'p2', text: 'គណនាអាំងប៉េដង់សរុប $Z = \\sqrt{R^2 + (X_L - X_C)^2}$', correctOrder: 2, isMath: true },
        { id: 'p3', text: 'គណនាចរន្តអតិបរមា $I_m = \\frac{U_m}{Z}$', correctOrder: 3, isMath: true },
        { id: 'p4', text: 'គណនាគម្លាតផាស $\\tan \\phi = \\frac{X_L - X_C}{R}$ ដើម្បីសរសេរកន្សោម $i(t)$', correctOrder: 4, isMath: true }
      ],
      explanationKm: 'ការដោះស្រាយសៀគ្វី RLC ត្រូវរក $X_L, X_C$ -> អាំងប៉េដង់ $Z$ -> ចរន្ត $I_m$ -> គម្លាតផាស $\\phi$។'
    },
    {
      id: 'seq-bio-protein-synth',
      titleKm: 'ដំណើរការជីវសំយោគប្រូតេអ៊ីន (Translation)',
      titleEn: 'Protein Biosynthesis Process',
      subjectId: 'biology',
      steps: [
        { id: 'pr1', text: 'កូនឯកតាតូចនៃរីបូសូមចាប់ភ្ជាប់នឹង ARNm ត្រង់កូដូនផ្ដើម AUG', correctOrder: 1 },
        { id: 'pr2', text: 'ARNt នាំអាស៊ីតអាមីណូមេត្យូនីន (Met) មកផ្គូផ្គងអង់ទីកូដូន', correctOrder: 2 },
        { id: 'pr3', text: 'រីបូសូមរំកិលតាមបណ្តោយ ARNm បង្កើតសម្ព័ន្ធប៉ិបទីតភ្ជាប់អាស៊ីតអាមីណូ', correctOrder: 3 },
        { id: 'pr4', text: 'រីបូសូមជួបកូដូនបញ្ចប់ (UAA/UAG/UGA) រួចបញ្ចេញច្រវាក់ប៉ូលីប៉ិបទីត', correctOrder: 4 }
      ],
      explanationKm: 'ការបកប្រែក្រម (Translation) មាន ៣ ដំណាក់កាល៖ ផ្ដើម -> ពន្លូត -> បញ្ចប់។'
    }
  ];

  lessons.forEach((l) => {
    (l.exercises || []).forEach((ex) => {
      if (ex.stepsKm && ex.stepsKm.length >= 4 && ex.stepsKm.length <= 5) {
        curatedSequences.push({
          id: `seq-ex-${ex.id}`,
          titleKm: `ជំហានដោះស្រាយ៖ ${ex.titleKm} (${l.titleKm})`,
          titleEn: `Steps: ${ex.titleEn}`,
          subjectId: l.subjectId,
          steps: ex.stepsKm.slice(0, 4).map((st, sIdx) => ({
            id: `st-${ex.id}-${sIdx}`,
            text: st,
            correctOrder: sIdx + 1,
            isMath: st.includes('\\') || st.includes('=') || st.includes('$')
          })),
          explanationKm: `ចម្លើយត្រឹមត្រូវគឺ៖ ${ex.answerKm}`
        });
      }
    });
  });

  const selected = pickFreshItems(curatedSequences, 3);

  return selected.map((round) => ({
    ...round,
    steps: shuffleArray(round.steps)
  }));
}

// -------------------------------------------------------------
// 6. Rapid Math / Rapid Recall Generator
// -------------------------------------------------------------
export interface RapidRecallQuestion {
  id: string;
  subjectId: SubjectId;
  promptKm: string;
  promptEn: string;
  mathSnippet?: string;
  options: string[];
  correctIndex: number;
  explanationKm: string;
}

export function generateRapidRecall(lessons: StudyLesson[]): RapidRecallQuestion[] {
  const rapidPool: RapidRecallQuestion[] = [];

  lessons.forEach((l) => {
    (l.formulas || []).forEach((f) => {
      if (f.nameKm && f.expression) {
        const primaryEq = splitTopLevelEquations(f.expression)[0];
        if (primaryEq && primaryEq.length <= 72 && !primaryEq.includes('\\text{')) {
          const distractors = buildMathDistractors(primaryEq, 2);
          if (distractors.length === 2) {
            const correctOpt = `$${primaryEq}$`;
            const opts = shuffleArray([correctOpt, ...distractors.map((d) => `$${d}$`)]);
            rapidPool.push({
              id: `rr-f-${f.id}`,
              subjectId: l.subjectId,
              promptKm: `តើរូបមន្តណាជា "${f.nameKm}"?`,
              promptEn: `Which is the formula for "${f.nameEn || f.nameKm}"?`,
              options: opts,
              correctIndex: opts.indexOf(correctOpt),
              explanationKm: `${f.nameKm}៖ ${correctOpt}`
            });
          }
        }
      }

      (f.variables || []).forEach((v, vIdx) => {
        if (v.unit && v.meaningKm) {
          const unitPool = ['m/s', 'J', 'N', 'W', 'Hz', 'mol/L', 'rad/s', 'Pa', 'K', 'T', 'Wb', 'V', 'A', 'Ω'];
          const wrongUnits = unitPool.filter((u) => u.toLowerCase() !== v.unit!.trim().toLowerCase()).slice(0, 2);
          const opts = shuffleArray([v.unit, ...wrongUnits]);
          rapidPool.push({
            id: `rr-v-${f.id}-${vIdx}`,
            subjectId: l.subjectId,
            promptKm: `តើខ្នាតអន្តរជាតិ (SI) នៃ "${v.meaningKm}" (${toInlineMath(v.symbol)}) ជាអ្វី?`,
            promptEn: `What is the SI unit of "${v.meaningEn || v.meaningKm}" (${toInlineMath(v.symbol)})?`,
            options: opts,
            correctIndex: opts.indexOf(v.unit),
            explanationKm: `ខ្នាតត្រឹមត្រូវគឺ ${v.unit}`
          });
        }
      });
    });
  });

  rapidPool.push(
    {
      id: 'rr-calc-1',
      subjectId: 'math',
      promptKm: 'គណនាដេរីវេ $(\\sin x)\' = ?$',
      promptEn: 'Derivative of $(\\sin x)\' = ?$',
      options: ['$\\cos x$', '$-\\cos x$', '$\\tan x$'],
      correctIndex: 0,
      explanationKm: '$(\\sin x)\' = \\cos x$'
    },
    {
      id: 'rr-calc-2',
      subjectId: 'math',
      promptKm: 'គណនាដេរីវេ $(\\cos x)\' = ?$',
      promptEn: 'Derivative of $(\\cos x)\' = ?$',
      options: ['$-\\sin x$', '$\\sin x$', '$-\\cos x$'],
      correctIndex: 0,
      explanationKm: '$(\\cos x)\' = -\\sin x$'
    },
    {
      id: 'rr-calc-3',
      subjectId: 'math',
      promptKm: 'តម្លៃ $\\lim_{x\\to 0} \\frac{\\sin x}{x} = ?$',
      promptEn: 'Evaluate $\\lim_{x\\to 0} \\frac{\\sin x}{x} = ?$',
      options: ['$1$', '$0$', '$\\infty$'],
      correctIndex: 0,
      explanationKm: '$\\lim_{x\\to 0}\\frac{\\sin x}{x} = 1$'
    },
    {
      id: 'rr-calc-4',
      subjectId: 'math',
      promptKm: 'កុំផ្លិច $i^2$ មានតម្លៃស្មើប៉ុន្មាន?',
      promptEn: 'Value of $i^2 = ?$',
      options: ['$-1$', '$1$', '$i$'],
      correctIndex: 0,
      explanationKm: '$i^2 = -1$ តាមនិយមន័យចំនួនកុំផ្លិច'
    },
    {
      id: 'rr-phys-1',
      subjectId: 'physics',
      promptKm: 'ក្នុងទែម៉ូឌីណាមិច បើឧស្ម័នរីកមាឌ តើកម្មន្ត $W$ មានសញ្ញាអ្វី?',
      promptEn: 'In thermodynamics, if gas expands, what sign is Work $W$?',
      options: ['$W < 0$ (អវិជ្ជមាន)', '$W > 0$ (វិជ្ជមាន)', '$W = 0$'],
      correctIndex: 0,
      explanationKm: 'ពេលរីកមាឌ $\\Delta V > 0$ នាំឱ្យ $W = -P\\Delta V < 0$'
    },
    {
      id: 'rr-chem-1',
      subjectId: 'chemistry',
      promptKm: 'នៅសីតុណ្ហភាព $25^\\circ\\text{C}$ តម្លៃ $\\text{pH}$ នៃទឹកបរិសុទ្ធស្មើនឹងប៉ុន្មាន?',
      promptEn: 'At $25^\\circ\\text{C}$, what is the $\\text{pH}$ of pure water?',
      options: ['$7$', '$14$', '$0$'],
      correctIndex: 0,
      explanationKm: 'ទឹកបរិសុទ្ធជាមជ្ឈដ្ឋានណឺត $\\text{pH} = 7$'
    },
    {
      id: 'rr-chem-2',
      subjectId: 'chemistry',
      promptKm: 'បើ $\\text{pH} = 3$ តើកំហាប់អ៊ីយ៉ុង $[\\text{H}_3\\text{O}^+]$ ស្មើនឹងប៉ុន្មាន?',
      promptEn: 'If $\\text{pH} = 3$, what is $[\\text{H}_3\\text{O}^+]$?',
      options: ['$10^{-3}\\;\\text{M}$', '$10^{-11}\\;\\text{M}$', '$3\\;\\text{M}$'],
      correctIndex: 0,
      explanationKm: '$[\\text{H}_3\\text{O}^+] = 10^{-\\text{pH}} = 10^{-3}\\;\\text{M}$'
    },
    {
      id: 'rr-bio-1',
      subjectId: 'biology',
      promptKm: 'តើបាសអាសូតណាខ្លះជាប្រភេទពួរីន (Purine)?',
      promptEn: 'Which nitrogenous bases are purines?',
      options: ['A និង G', 'C និង T', 'U និង C'],
      correctIndex: 0,
      explanationKm: 'Purine មាន ២ គឺ Adenine (A) និង Guanine (G)'
    },
    {
      id: 'rr-bio-2',
      subjectId: 'biology',
      promptKm: 'តើកូដូនណាជាកូដូនផ្ដើមសំយោគប្រូតេអ៊ីន?',
      promptEn: 'Which codon is the start codon?',
      options: ['AUG', 'UAA', 'UGA'],
      correctIndex: 0,
      explanationKm: 'AUG សម្គាល់អាស៊ីតអាមីណូ Methionine ជាកូដូនផ្ដើម'
    }
  );

  return pickFreshItems(rapidPool, 18);
}

// -------------------------------------------------------------
// 7. XO Challenge Question Generator
// -------------------------------------------------------------
export interface XoQuestion {
  id: string;
  promptKm: string;
  promptEn: string;
  options: string[];
  correctIndex: number;
  explanationKm: string;
}

export function generateXoQuestion(lessons: StudyLesson[]): XoQuestion {
  const rapidList = generateRapidRecall(lessons);
  const q = rapidList[Math.floor(Math.random() * rapidList.length)];
  return {
    id: `xo-q-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    promptKm: q.promptKm,
    promptEn: q.promptEn,
    options: q.options,
    correctIndex: q.correctIndex,
    explanationKm: q.explanationKm
  };
}
