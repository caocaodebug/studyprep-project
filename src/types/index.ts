export type Language = 'km' | 'en';

export type StreamType = 'science' | 'social';

export type SubjectId =
  | 'math'
  | 'physics'
  | 'chemistry'
  | 'biology'
  | 'khmer'
  | 'english';

// 2 medium-bright lofty aurora themes + 2 dark lofty aurora themes
export type CozyTheme =
  | 'aurora-dawn'
  | 'blossom-dusk'
  | 'midnight-nebula'
  | 'emerald-tide';

export type FontSizePreference = 'small' | 'normal' | 'large' | 'xlarge';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  avatar: string;
  school: string;
  stream: StreamType;
  targetGrade: 'A' | 'B' | 'C';
  studyGoalMinutes: number;
  streakDays: number;
  studyMinutesToday: number;
  isLoggedIn: boolean;
  theme: CozyTheme;
  fontSize: FontSizePreference;
  language: Language;
  masteredCards: string[];
  completedWarmups: string[]; // legacy compatibility
  completedLessons: string[];
  progressResetEpoch?: string;
}

export interface Subject {
  id: SubjectId;
  nameKm: string;
  nameEn: string;
  code: string;
  stream: StreamType | 'both';
  coefficient: number;
  examMinutes: number;
  icon: string;
  color: string;
  bgLight: string;
  borderColor: string;
  totalLessons: number;
  completedLessons: number;
  descriptionKm: string;
  descriptionEn: string;
  highYieldTopicsKm: string[];
  highYieldTopicsEn: string[];
  pastExamsCount: number;
  flashcardDeckCount: number;
}

export interface Flashcard {
  id: string;
  subjectId: SubjectId;
  questionKm: string;
  questionEn: string;
  answerKm: string;
  answerEn: string;
  formulaOrHint?: string;
  categoryKm: string;
  categoryEn: string;
}

export interface VariableDefinition {
  symbol: string;
  meaningKm: string;
  meaningEn: string;
  unit?: string;
}

export interface FormulaItem {
  id: string;
  nameKm: string;
  nameEn: string;
  expression: string;
  explanationKm: string;
  explanationEn: string;
  variables?: VariableDefinition[];
  sourcePage: string;
  sourceNote?: string;
  directExercise?: ExerciseItem;
  mediumExercise?: ExerciseItem;
  criticalExercise?: ExerciseItem;
}

export interface ExerciseItem {
  id: string;
  titleKm: string;
  titleEn: string;
  promptKm: string;
  promptEn: string;
  stepsKm: string[];
  stepsEn: string[];
  answerKm: string;
  answerEn: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  sourcePage: string;
  isOriginalFromPdf: boolean;
  options?: { label: 'A' | 'B' | 'C' | 'D'; text: string }[];
  correctOption?: 'A' | 'B' | 'C' | 'D';
}

export interface HumanitiesNote {
  id: string;
  headingKm: string;
  headingEn: string;
  pointsKm: string[];
  pointsEn: string[];
}

export interface ReferenceTable {
  id: string;
  titleKm: string;
  titleEn: string;
  sourcePage: string;
  headers: string[];
  rows: string[][];
}

export interface StudyLesson {
  id: string;
  subjectId: SubjectId;
  mathCategory?: 'algebra' | 'geometry';
  chapterKm: string;
  chapterEn: string;
  titleKm: string;
  titleEn: string;
  sourceFileName: string;
  sourceFileUrl?: string;
  sourcePages: string;
  isStem: boolean;
  isCustomUploaded?: boolean;
  overviewKm: string;
  overviewEn: string;
  formulas?: FormulaItem[];
  exercises?: ExerciseItem[];
  referenceTables?: ReferenceTable[];
  sourceAnomalies?: string[];
  summaryNotes?: HumanitiesNote[];
  examStrategiesKm?: string[];
  examStrategiesEn?: string[];
  tipsAndTricksKm?: string[];
  tipsAndTricksEn?: string[];
}

export interface WeeklyScheduleSlot {
  slotOrder: 1 | 2;
  timeRange: string;
  startTime?: string; // "HH:MM" 24-hour
  endTime?: string;   // "HH:MM" 24-hour
  subjectIds: SubjectId[];
  labelKm: string;
  labelEn: string;
}

export type WeekdayKey = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday';

export interface EditableScheduleSlot {
  id: string;
  subjectIds: SubjectId[];
  labelKm: string;
  labelEn: string;
  startTime: string; // "HH:MM"
  endTime: string;   // "HH:MM"
}

export interface SchoolExamFocusConfig {
  enabled: boolean;
  subjectId: SubjectId;
  lessonId: string; // 'all' or specific StudyLesson.id
  startTime: string; // "HH:MM"
  endTime: string;   // "HH:MM"
  note: string;
}

export interface UserScheduleConfig {
  normalWeekdays: Record<WeekdayKey, EditableScheduleSlot[]>;
  schoolExamMode: SchoolExamFocusConfig;
}

export interface PersonalFormula {
  id: string;
  ownerId: string;
  lessonId: string;
  subjectId: SubjectId;
  rawInput: string;
  nameKm: string;
  nameEn: string;
  latexExpression: string;
  meaningKm: string;
  meaningEn: string;
  howItWorksKm: string;
  howItWorksEn: string;
  variables: VariableDefinition[];
  createdAt: string;
  updatedAt: string;
}

export interface ExamGraphSpec {
  graphType: 'function_2d' | 'thermo_pv' | 'polyline_2d';
  titleKm: string;
  titleEn: string;
  xLabel: string;
  yLabel: string;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  curves?: Array<{
    expressionJs: string;
    label: string;
    color?: string;
    domainMin?: number;
    domainMax?: number;
  }>;
  asymptotes?: Array<{
    kind: 'vertical' | 'horizontal' | 'oblique';
    a: number;
    b?: number;
    label: string;
  }>;
  segments?: Array<{
    x1: number;
    y1: number;
    x2: number;
    y2: number;
    label?: string;
    dashed?: boolean;
    arrow?: boolean;
  }>;
  shadedPolygon?: Array<{ x: number; y: number }>;
  points?: Array<{ x: number; y: number; label: string }>;
}

export interface ExerciseHelperEntry {
  id: string;
  exerciseText: string;
  subjectHint: SubjectId | 'auto';
  detectedTopicKm: string;
  detectedTopicEn: string;
  essentialStepsKm: string[];
  essentialStepsEn: string[];
  finalAnswerKm: string;
  finalAnswerEn: string;
  sourceLessonTitle?: string;
  graphSpec?: ExamGraphSpec;
  createdAt: string;
}

export interface LessonVideoCandidate {
  videoId: string;
  playlistId?: string;
  isPlaylist?: boolean;
  title: string;
  channelName: string;
  thumbnailUrl: string;
  embedUrl: string;
  isTrustedChannel: boolean;
  relevanceReasonKm: string;
  relevanceReasonEn: string;
}

export interface LessonVideoData {
  lessonId: string;
  searchQuery: string;
  partNumber?: number | null;
  mode: 'video' | 'playlist';
  primaryVideo: LessonVideoCandidate;
  alternatives: LessonVideoCandidate[];
  cachedAt: string;
}

export type AttendanceStatus = 'present' | 'absent' | 'pending';

export interface AttendanceRecord {
  dateKey: string; // YYYY-MM-DD
  status: AttendanceStatus;
  activeSeconds: number;
  requiredMinutes: number; // 30
  nextSubjectCutoffTime: string; // e.g. "20:40" or "19:00"
  nextSubjectLabel: string;
  markedAt?: string;
}

export type KhmerEssayType = 'discussion' | 'explanatory';

export interface DaySchedule {
  dayIndex: number; // 0 = Sun, 1 = Mon, ..., 6 = Sat
  dayKey: 'sunday' | 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday';
  dayNameKm: string;
  dayNameEn: string;
  isExamDay: boolean;
  slots: WeeklyScheduleSlot[];
  examSubjects?: SubjectId[];
}

export interface OriginalLibraryFile {
  id: string;
  subjectId: SubjectId;
  titleKm: string;
  titleEn: string;
  author: string;
  fileName: string;
  fileUrl: string;
  pagesCount: number;
  descriptionKm: string;
  descriptionEn: string;
  verifiedNotes: string;
}

export interface CustomLibraryFile {
  id: string;
  ownerId: string;
  subjectId: SubjectId;
  title: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  fileUrl: string;
  integrationMode: 'separate_lesson' | 'merge_lesson' | 'reference_only';
  targetLessonId?: string;
  extractedSummary?: string;
  createdAt: string;
}

export interface CustomStudyLesson {
  id: string;
  ownerId: string;
  subjectId: SubjectId;
  titleKm: string;
  titleEn: string;
  sourceFileId?: string;
  integrationMode: 'separate_lesson' | 'merge_lesson';
  targetLessonId?: string;
  notesKm: string;
  notesEn: string;
  formulas: FormulaItem[];
  exercises: ExerciseItem[];
  createdAt: string;
  updatedAt: string;
}

export interface McqOption {
  label: 'A' | 'B' | 'C' | 'D';
  textKm: string;
  textEn: string;
}

export interface DoubleStageExamQuestion {
  id: string;
  number: number; // 1..5
  difficulty: 'Easy' | 'Medium' | 'Hard';
  points: number;
  sourceLessonTitle: string;
  contextKm: string;
  contextEn: string;
  stageA: {
    promptKm: string;
    promptEn: string;
    explanationKm: string;
    explanationEn: string;
  };
  stageB: {
    promptKm: string;
    promptEn: string;
    explanationKm: string;
    explanationEn: string;
  };
}

export interface MultiStageExamExercise {
  id: string;
  number: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  points: number;
  sourceLessonTitle: string;
  titleKm: string;
  titleEn: string;
  stemKm: string;
  stemEn: string;
  graphSpec?: ExamGraphSpec;
  stages: {
    stageId: string;
    labelKm: string;
    labelEn: string;
    promptKm: string;
    promptEn: string;
    solutionStepKm: string;
    solutionStepEn: string;
  }[];
}

export interface KhmerEssayExamSection {
  essayType: KhmerEssayType;
  essayTypeLabelKm: string;
  essayTypeLabelEn: string;
  topicPromptKm: string;
  topicPromptEn: string;
  outlineGuideKm: string[];
  outlineGuideEn: string[];
  sampleKeyPointsKm: string[];
  sampleKeyPointsEn: string[];
  essayPoints: number;
}

export interface GeneratedSubjectExam {
  id: string;
  subjectId: SubjectId;
  subjectNameKm: string;
  subjectNameEn: string;
  durationMinutes: number;
  totalPoints: number;
  selectedLessonTitles: string[];
  examFormatLabelKm?: string;
  examFormatLabelEn?: string;
  difficultyBreakdown: {
    hardCount: number;
    mediumCount: number;
    easyCount: number;
  };
  part1DoubleStage: DoubleStageExamQuestion[];
  part2MultiStage: MultiStageExamExercise[];
  khmerEssay?: KhmerEssayExamSection;
  generatedAt: string;
}

export interface ExamResultRecord {
  id: string;
  ownerId: string;
  subjectId: SubjectId;
  subjectName: string;
  lessonIds: string[];
  earnedPoints: number;
  totalPoints: number;
  scorePercent: number;
  baciiGrade: 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
  durationSeconds: number;
  monthKey: string; // e.g., '2026-12'
  feedbackKm: string;
  feedbackEn: string;
  createdAt: string;
}

export interface MonthlySchoolResult {
  monthKey: string; // '2026-09', '2026-10', '2026-11', '2026-12', ...
  monthLabel: string;
  schoolScorePercent: number | null;
  notes?: string;
  compareWithStudying: boolean; // false for Sep & Oct 2026
  updatedAt?: string;
}

export interface PastExam {
  id: string;
  subjectId: SubjectId;
  year: number;
  session: string;
  stream: StreamType | 'both';
  titleKm: string;
  titleEn: string;
  durationMinutes: number;
  totalScore: number;
  pdfAvailable: boolean;
  solutionAvailable: boolean;
  difficulty: 'Medium' | 'Hard' | 'Challenging';
  sampleQuestions: {
    questionNumber: number;
    points: number;
    promptKm: string;
    promptEn: string;
    hintKm: string;
    hintEn: string;
  }[];
}
