import React, { createContext, useContext, useState, useEffect, useMemo, useRef, ReactNode } from 'react';
import {
  Language,
  CozyTheme,
  FontSizePreference,
  UserProfile,
  ExamResultRecord,
  MonthlySchoolResult,
  CustomLibraryFile,
  CustomStudyLesson,
  SubjectId,
  WeekdayKey,
  EditableScheduleSlot,
  SchoolExamFocusConfig,
  UserScheduleConfig,
  DaySchedule,
  PersonalFormula,
  VariableDefinition,
  ExerciseHelperEntry,
  AttendanceRecord,
  AttendanceStatus,
  ExamGraphSpec,
} from '../types';
import { translations } from '../data/translations';
import { DEFAULT_MONTHLY_SCHOOL_RESULTS, WEEKLY_SCHEDULE } from '../data/extracted';
import { subjectsData } from '../data/curriculum';
import {
  auth,
  db,
  storage,
  googleProvider,
  OperationType,
  handleFirestoreError,
} from '../firebase';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User as FirebaseUser,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  getDocs,
  query,
  where,
  limit,
  serverTimestamp,
  orderBy,
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export type MainPortal = 'dashboard' | 'bacii' | 'scholarship' | 'study-room';
export type BaciiSubTab = 'schedule' | 'study' | 'video' | 'helper' | 'exam' | 'progress';

/** Maps legacy saved theme ids onto the four aurora-era themes. */
export function normalizeTheme(value: unknown): CozyTheme {
  const legacy: Record<string, CozyTheme> = {
    'warm-latte': 'blossom-dusk',
    'matcha-linen': 'aurora-dawn',
    'midnight-mocha': 'midnight-nebula',
    'deep-forest': 'emerald-tide',
    'aurora-dawn': 'aurora-dawn',
    'blossom-dusk': 'blossom-dusk',
    'midnight-nebula': 'midnight-nebula',
    'emerald-tide': 'emerald-tide',
  };
  return legacy[String(value)] || 'aurora-dawn';
}

export function timeStringToMinutes(hhmm: string): number {
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
}

export function formatTime12Hour(hhmm: string): string {
  const [hStr, mStr] = hhmm.split(':');
  const h = Number(hStr);
  const m = Number(mStr);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  const period = h >= 12 ? 'PM' : 'AM';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, '0')} ${period}`;
}

export function formatTimeRangeDisplay(startTime: string, endTime: string): string {
  const [sh] = startTime.split(':').map(Number);
  const [eh] = endTime.split(':').map(Number);
  const sPeriod = sh >= 12 ? 'PM' : 'AM';
  const ePeriod = eh >= 12 ? 'PM' : 'AM';
  const sStr = formatTime12Hour(startTime).replace(` ${sPeriod}`, '');
  const eStr = formatTime12Hour(endTime);
  if (sPeriod === ePeriod) {
    return `${sStr}–${eStr}`;
  }
  return `${formatTime12Hour(startTime)}–${eStr}`;
}

export function buildDefaultScheduleConfig(): UserScheduleConfig {
  const normalWeekdays = {} as Record<WeekdayKey, EditableScheduleSlot[]>;
  const weekdayKeys: WeekdayKey[] = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'];
  for (const key of weekdayKeys) {
    const day = WEEKLY_SCHEDULE.find((d) => d.dayKey === key);
    normalWeekdays[key] = (day?.slots || []).map((s, idx) => ({
      id: `${key}-slot-${idx + 1}`,
      subjectIds: [...s.subjectIds],
      labelKm: s.labelKm,
      labelEn: s.labelEn,
      startTime: s.startTime || (idx === 0 ? '19:00' : '20:40'),
      endTime: s.endTime || (idx === 0 ? '20:15' : '21:55'),
    }));
  }
  return {
    normalWeekdays,
    schoolExamMode: {
      enabled: false,
      subjectId: 'chemistry',
      lessonId: 'all',
      startTime: '19:00',
      endTime: '22:00',
      note: '',
    },
  };
}

export function validateNormalDaySlots(
  dayKey: WeekdayKey,
  slots: EditableScheduleSlot[],
  language: Language
): string | null {
  const baseDay = WEEKLY_SCHEDULE.find((d) => d.dayKey === dayKey);
  if (!baseDay) return 'Invalid weekday.';
  const expectedSignatures = baseDay.slots
    .map((s) => [...s.subjectIds].sort().join(','))
    .sort()
    .join('|');
  const incomingSignatures = slots
    .map((s) => [...s.subjectIds].sort().join(','))
    .sort()
    .join('|');

  if (expectedSignatures !== incomingSignatures || slots.length !== baseDay.slots.length) {
    return language === 'km'
      ? 'នៅក្នុង Normal Schedule Mode មិនអាចផ្លាស់ប្តូរ ឬលុបមុខវិជ្ជាដែលបានកំណត់ឡើយ។'
      : 'Assigned subjects cannot be changed or removed in Normal Schedule Mode.';
  }

  const ranges: Array<{ start: number; end: number; label: string }> = [];
  for (const slot of slots) {
    const start = timeStringToMinutes(slot.startTime);
    const end = timeStringToMinutes(slot.endTime);
    const duration = end - start;
    if (duration < 30) {
      return language === 'km'
        ? `មុខវិជ្ជា "${slot.labelKm}" ត្រូវតែមានរយៈពេលយ៉ាងតិច ៣០ នាទី។`
        : `Each subject ("${slot.labelEn}") must have at least 30 minutes.`;
    }
    ranges.push({
      start,
      end,
      label: language === 'km' ? slot.labelKm : slot.labelEn,
    });
  }

  const sorted = [...ranges].sort((a, b) => a.start - b.start);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i].start < sorted[i - 1].end) {
      return language === 'km'
        ? `ម៉ោងសិក្សារវាង "${sorted[i - 1].label}" និង "${sorted[i].label}" ត្រួតស៊ីគ្នា (Overlap)។`
        : `Study sessions "${sorted[i - 1].label}" and "${sorted[i].label}" cannot overlap.`;
    }
  }

  return null;
}

interface AppContextType {
  authReady: boolean;
  firebaseUser: FirebaseUser | null;
  authError: string | null;
  clearAuthError: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: typeof translations['km'];
  user: UserProfile;
  updateProfile: (partial: Partial<UserProfile>) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  theme: CozyTheme;
  setTheme: (theme: CozyTheme) => void;
  fontSize: FontSizePreference;
  setFontSize: (size: FontSizePreference) => void;
  currentPortal: MainPortal;
  setCurrentPortal: (portal: MainPortal) => void;
  baciiTab: BaciiSubTab;
  setBaciiTab: (tab: BaciiSubTab) => void;
  selectedSubjectId: SubjectId | null;
  setSelectedSubjectId: (id: SubjectId | null) => void;
  focusedLessonId: string | null;
  setFocusedLessonId: (lessonId: string | null) => void;
  isAuthModalOpen: boolean;
  setIsAuthModalOpen: (open: boolean) => void;
  isSettingsOpen: boolean;
  setIsSettingsOpen: (open: boolean) => void;
  isScholarshipModalOpen: boolean;
  setIsScholarshipModalOpen: (open: boolean) => void;
  masteredCards: string[];
  markCardMastered: (cardId: string) => void;
  markCardLearning: (cardId: string) => void;
  studyMinutesToday: number;
  addStudyMinutes: (mins: number) => void;
  // Warm-up gating & completion
  completedWarmups: string[];
  isSubjectWarmupCompletedToday: (subjectId: SubjectId) => boolean;
  recordWarmupCompletion: (params: {
    dayKey: string;
    dateKey: string;
    subjectId: SubjectId;
    selectedLessonIds: string[];
    correctCount: number;
    totalCount: number;
  }) => Promise<void>;
  // Studied lessons
  completedLessons: string[];
  toggleLessonCompleted: (lessonId: string) => Promise<void>;
  // Persistent Schedule Config (Normal Mode & School Exam Mode)
  scheduleConfig: UserScheduleConfig;
  effectiveWeeklySchedule: DaySchedule[];
  updateNormalDaySlots: (dayKey: WeekdayKey, slots: EditableScheduleSlot[]) => Promise<{ error: string | null }>;
  resetNormalSchedule: () => Promise<void>;
  updateSchoolExamMode: (partial: Partial<SchoolExamFocusConfig>) => Promise<void>;
  // Personal Formulas inside every lesson
  personalFormulas: PersonalFormula[];
  savePersonalFormula: (params: {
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
  }) => Promise<PersonalFormula>;
  updatePersonalFormula: (
    formulaId: string,
    partial: Partial<
      Pick<
        PersonalFormula,
        | 'rawInput'
        | 'nameKm'
        | 'nameEn'
        | 'latexExpression'
        | 'meaningKm'
        | 'meaningEn'
        | 'howItWorksKm'
        | 'howItWorksEn'
        | 'variables'
      >
    >
  ) => Promise<void>;
  deletePersonalFormula: (formulaId: string) => Promise<void>;
  // Shared Exercise Helper (standalone solver + saved from lessons)
  exerciseHelperItems: ExerciseHelperEntry[];
  saveToExerciseHelper: (
    entry: Omit<ExerciseHelperEntry, 'id' | 'createdAt'> & { id?: string; createdAt?: string }
  ) => Promise<ExerciseHelperEntry>;
  deleteExerciseHelperItem: (itemId: string) => Promise<void>;
  clearExerciseHelperHistory: () => Promise<void>;
  // Attendance-Style Streak System (> 30 min = Present, missed until next subject = Absent)
  activeSecondsToday: number;
  requiredAttendanceSeconds: number;
  todayAttendance: AttendanceRecord;
  attendanceRecords: AttendanceRecord[];
  nextSubjectCutoff: {
    cutoffTimeStr: string;
    dateKey: string;
    labelKm: string;
    labelEn: string;
    secondsUntilCutoff: number;
  };
  // Exam Results & Monthly School Results
  examResults: ExamResultRecord[];
  saveExamResult: (result: Omit<ExamResultRecord, 'id' | 'ownerId' | 'createdAt'>) => Promise<void>;
  schoolResults: MonthlySchoolResult[];
  updateSchoolResult: (monthKey: string, scorePercent: number | null, notes?: string) => Promise<void>;
  // Custom Library Files & Integrated Lessons
  customFiles: CustomLibraryFile[];
  customLessons: CustomStudyLesson[];
  uploadCustomLibraryFile: (params: {
    file: File;
    subjectId: SubjectId;
    title: string;
    integrationMode: 'separate_lesson' | 'merge_lesson' | 'reference_only';
    targetLessonId?: string;
  }) => Promise<{ fileRecord: CustomLibraryFile; lessonRecord?: CustomStudyLesson }>;
}

const FONT_SIZE_PX: Record<FontSizePreference, string> = {
  small: '14px',
  normal: '15.5px',
  large: '17.5px',
  xlarge: '19.5px',
};

const defaultUser: UserProfile = {
  uid: 'guest-local',
  name: 'សិស្សថ្នាក់ទី១២ (Guest Scholar)',
  email: 'Sign in with Google to sync',
  avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=bacii12&backgroundColor=ffdfbf',
  school: 'វិទ្យាល័យ ព្រះស៊ីសុវត្ថិ (Sisowath High School)',
  stream: 'science',
  targetGrade: 'A',
  studyGoalMinutes: 75,
  streakDays: 0,
  studyMinutesToday: 0,
  isLoggedIn: false,
  theme: 'aurora-dawn',
  fontSize: 'normal',
  language: 'km',
  masteredCards: ['fc-1', 'fc-4'],
  completedWarmups: [],
  completedLessons: [
    'math-complex-numbers',
    'math-limits',
    'phys-kinetic-gas',
    'chem-redox',
    'bio-dna-structure',
    'khmer-essay-methodology',
    'eng-grammar-tenses-conditionals',
  ],
  progressResetEpoch: '2026-12-12-v1',
};

function migrateLessonId(lessonId: string): string {
  if (lessonId === 'math-derivatives' || lessonId === 'math-curve-sketching') {
    return 'math-derivatives-in-action';
  }
  return lessonId;
}

function sanitizeCompletedLessons(list: unknown, fallback: string[]): string[] {
  if (!Array.isArray(list)) return fallback;
  const cleaned = list
    .filter((id): id is string => typeof id === 'string' && !id.startsWith('hist-'))
    .map(migrateLessonId);
  return Array.from(new Set(cleaned));
}

function sanitizeCompletedWarmups(list: unknown): string[] {
  if (!Array.isArray(list)) return [];
  return list.filter((w): w is string => typeof w === 'string' && !w.endsWith(':history'));
}

function sanitizeExamResults(records: unknown): ExamResultRecord[] {
  if (!Array.isArray(records)) return [];
  return records.map((rec) => {
    if (!rec || typeof rec !== 'object') return rec as ExamResultRecord;
    let earnedPoints = Number(rec.earnedPoints) || 0;
    let totalPoints = Number(rec.totalPoints) || 0;
    let scorePercent = Number(rec.scorePercent) || 0;
    let baciiGrade = rec.baciiGrade;

    // Khmer BACII scoring standard: total is 75 points.
    // User migration: "Also Khmer score is 75/75. In the test, I got 70/100 originally so turn it into 70/75. Yeah!"
    if (rec.subjectId === 'khmer') {
      if (totalPoints === 100 || (earnedPoints === 70 && totalPoints === 100)) {
        totalPoints = 75;
        earnedPoints = Math.min(earnedPoints, 75);
        scorePercent = Math.round((earnedPoints / 75) * 10000) / 100; // e.g. 70/75 = 93.33%
        baciiGrade = scorePercent >= 90 ? 'A' : scorePercent >= 80 ? 'B' : scorePercent >= 70 ? 'C' : scorePercent >= 60 ? 'D' : scorePercent >= 50 ? 'E' : 'F';
      } else if (totalPoints > 0 && totalPoints !== 75) {
        const ratio = earnedPoints / totalPoints;
        totalPoints = 75;
        earnedPoints = Math.round(ratio * 75 * 10) / 10;
        scorePercent = Math.round((earnedPoints / 75) * 10000) / 100;
        baciiGrade = scorePercent >= 90 ? 'A' : scorePercent >= 80 ? 'B' : scorePercent >= 70 ? 'C' : scorePercent >= 60 ? 'D' : scorePercent >= 50 ? 'E' : 'F';
      }
    }

    return {
      ...rec,
      earnedPoints,
      totalPoints,
      scorePercent,
      baciiGrade,
    } as ExamResultRecord;
  });
}

function sanitizeScheduleConfig(
  raw: Partial<UserScheduleConfig> | undefined,
  defaults: UserScheduleConfig
): UserScheduleConfig {
  const normalWeekdays = {
    ...defaults.normalWeekdays,
    ...(raw?.normalWeekdays || {}),
  };
  // Reset Friday if cached slots still reference removed 'history' subject
  if (
    normalWeekdays.friday?.some((slot) =>
      (slot.subjectIds as unknown as string[])?.includes('history')
    )
  ) {
    normalWeekdays.friday = defaults.normalWeekdays.friday;
  }

  const rawExam = raw?.schoolExamMode;
  const rawSubject = rawExam?.subjectId as unknown as string | undefined;
  const safeSubjectId: SubjectId =
    !rawSubject || rawSubject === 'history' ? defaults.schoolExamMode.subjectId : (rawSubject as SubjectId);
  const rawLesson = rawExam?.lessonId || 'all';
  const safeLessonId =
    rawSubject === 'history' || rawLesson.startsWith('hist-')
      ? 'all'
      : migrateLessonId(rawLesson);

  return {
    normalWeekdays,
    schoolExamMode: {
      ...defaults.schoolExamMode,
      ...(rawExam || {}),
      subjectId: safeSubjectId,
      lessonId: safeLessonId,
    },
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const LOCAL_PREFS_KEY = 'bacii_master_local_prefs_v2';
const LOCAL_EXAMS_KEY = 'bacii_master_local_exams_v2';
const LOCAL_SCHOOL_KEY = 'bacii_master_local_school_v2';
const LOCAL_FILES_KEY = 'bacii_master_local_files_v2';
const LOCAL_CUSTOM_LESSONS_KEY = 'bacii_master_local_custom_lessons_v2';
const LOCAL_SCHEDULE_KEY = 'bacii_master_local_schedule_v1';
const LOCAL_PERSONAL_FORMULAS_KEY = 'bacii_master_local_personal_formulas_v1';
const LOCAL_HELPER_HISTORY_KEY = 'bacii_master_exercise_helper_v1';
const LOCAL_ATTENDANCE_KEY = 'bacii_master_attendance_v1';
const LOCAL_ATTENDANCE_META_KEY = 'bacii_master_attendance_meta_v1';
const LOCAL_PROGRESS_RESET_EPOCH_KEY = 'study_master_progress_reset_epoch_v1';
export const PROGRESS_RESET_EPOCH = '2026-12-12-v1';
export const REQUIRED_ATTENDANCE_SECONDS = 30 * 60; // > 30 minutes presence threshold

let didRunLocalEpochReset = false;
function ensureLocalProgressEpochReset() {
  if (didRunLocalEpochReset || typeof window === 'undefined') return;
  didRunLocalEpochReset = true;
  try {
    const storedEpoch = localStorage.getItem(LOCAL_PROGRESS_RESET_EPOCH_KEY);
    if (storedEpoch !== PROGRESS_RESET_EPOCH) {
      localStorage.removeItem(LOCAL_EXAMS_KEY);
      localStorage.removeItem(LOCAL_SCHOOL_KEY);
      localStorage.removeItem(LOCAL_ATTENDANCE_KEY);
      localStorage.removeItem(LOCAL_ATTENDANCE_META_KEY);
      const rawPrefs = localStorage.getItem(LOCAL_PREFS_KEY);
      if (rawPrefs) {
        const parsed = JSON.parse(rawPrefs);
        parsed.streakDays = 0;
        parsed.studyMinutesToday = 0;
        parsed.progressResetEpoch = PROGRESS_RESET_EPOCH;
        localStorage.setItem(LOCAL_PREFS_KEY, JSON.stringify(parsed));
      }
      localStorage.setItem(LOCAL_PROGRESS_RESET_EPOCH_KEY, PROGRESS_RESET_EPOCH);
    }
  } catch {}
}

export function getDateKeyFromDate(d: Date): string {
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function getTodayDateKey(): string {
  return getDateKeyFromDate(new Date());
}

export function computeNextScheduledCutoff(
  now: Date,
  schedule: DaySchedule[]
): {
  cutoffDate: Date;
  cutoffDateKey: string;
  cutoffTimeStr: string;
  labelKm: string;
  labelEn: string;
} {
  for (let dayOffset = 0; dayOffset <= 7; dayOffset++) {
    const candidateDay = new Date(now);
    candidateDay.setDate(now.getDate() + dayOffset);
    const daySchedule = schedule.find((d) => d.dayIndex === candidateDay.getDay());
    if (!daySchedule) continue;

    if (daySchedule.isExamDay) {
      const cutoffDate = new Date(
        candidateDay.getFullYear(),
        candidateDay.getMonth(),
        candidateDay.getDate(),
        7,
        30,
        0,
        0
      );
      if (cutoffDate.getTime() > now.getTime()) {
        return {
          cutoffDate,
          cutoffDateKey: getDateKeyFromDate(cutoffDate),
          cutoffTimeStr: '07:30',
          labelKm: `ថ្ងៃប្រឡង៖ ${daySchedule.dayNameKm}`,
          labelEn: `Exam Day: ${daySchedule.dayNameEn}`,
        };
      }
      continue;
    }

    const sortedSlots = [...daySchedule.slots].sort(
      (a, b) => timeStringToMinutes(a.startTime || '19:00') - timeStringToMinutes(b.startTime || '19:00')
    );

    for (const slot of sortedSlots) {
      const startStr = slot.startTime || '19:00';
      const [hh, mm] = startStr.split(':').map(Number);
      const cutoffDate = new Date(
        candidateDay.getFullYear(),
        candidateDay.getMonth(),
        candidateDay.getDate(),
        Number.isNaN(hh) ? 19 : hh,
        Number.isNaN(mm) ? 0 : mm,
        0,
        0
      );
      if (cutoffDate.getTime() > now.getTime()) {
        return {
          cutoffDate,
          cutoffDateKey: getDateKeyFromDate(cutoffDate),
          cutoffTimeStr: startStr,
          labelKm: slot.labelKm,
          labelEn: slot.labelEn,
        };
      }
    }
  }

  const fallback = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  fallback.setHours(19, 0, 0, 0);
  return {
    cutoffDate: fallback,
    cutoffDateKey: getDateKeyFromDate(fallback),
    cutoffTimeStr: '19:00',
    labelKm: 'ម៉ោងសិក្សាបន្ទាប់',
    labelEn: 'Next Study Session',
  };
}

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);

  const [user, setUser] = useState<UserProfile>(() => {
    ensureLocalProgressEpochReset();
    try {
      const saved = localStorage.getItem(LOCAL_PREFS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...defaultUser,
          ...parsed,
          theme: normalizeTheme(parsed.theme),
          completedWarmups: sanitizeCompletedWarmups(parsed.completedWarmups),
          completedLessons: sanitizeCompletedLessons(parsed.completedLessons, defaultUser.completedLessons),
          isLoggedIn: false,
        };
      }
    } catch {}
    return defaultUser;
  });

  const [examResults, setExamResults] = useState<ExamResultRecord[]>(() => {
    ensureLocalProgressEpochReset();
    try {
      const saved = localStorage.getItem(LOCAL_EXAMS_KEY);
      if (saved) return sanitizeExamResults(JSON.parse(saved));
    } catch {}
    return [];
  });

  const [schoolResults, setSchoolResults] = useState<MonthlySchoolResult[]>(() => {
    ensureLocalProgressEpochReset();
    try {
      const saved = localStorage.getItem(LOCAL_SCHOOL_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return DEFAULT_MONTHLY_SCHOOL_RESULTS;
  });

  const [customFiles, setCustomFiles] = useState<CustomLibraryFile[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_FILES_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const [customLessons, setCustomLessons] = useState<CustomStudyLesson[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_CUSTOM_LESSONS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const [scheduleConfig, setScheduleConfig] = useState<UserScheduleConfig>(() => {
    const defaults = buildDefaultScheduleConfig();
    try {
      const saved = localStorage.getItem(LOCAL_SCHEDULE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<UserScheduleConfig>;
        return sanitizeScheduleConfig(parsed, defaults);
      }
    } catch {}
    return defaults;
  });

  const [personalFormulas, setPersonalFormulas] = useState<PersonalFormula[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_PERSONAL_FORMULAS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const [exerciseHelperItems, setExerciseHelperItems] = useState<ExerciseHelperEntry[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_HELPER_HISTORY_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return [];
  });

  const [attendanceMap, setAttendanceMap] = useState<Record<string, AttendanceRecord>>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_ATTENDANCE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return {};
  });

  const [nowTickMs, setNowTickMs] = useState<number>(() => Date.now());
  const attendanceMapRef = useRef(attendanceMap);
  attendanceMapRef.current = attendanceMap;
  const userRef = useRef(user);
  userRef.current = user;
  const firebaseUserRef = useRef(firebaseUser);
  firebaseUserRef.current = firebaseUser;

  const [currentPortal, setCurrentPortal] = useState<MainPortal>('dashboard');
  const [baciiTab, setBaciiTab] = useState<BaciiSubTab>('study');
  const [selectedSubjectId, setSelectedSubjectId] = useState<SubjectId | null>('math');
  const [focusedLessonId, setFocusedLessonId] = useState<string | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isScholarshipModalOpen, setIsScholarshipModalOpen] = useState(false);

  // Sync theme, dark variant, font-size, and language onto <html>
  useEffect(() => {
    const root = document.documentElement;
    const norm = normalizeTheme(user.theme);
    root.classList.remove(
      'theme-aurora-dawn',
      'theme-blossom-dusk',
      'theme-midnight-nebula',
      'theme-emerald-tide',
      'dark'
    );
    root.classList.add(`theme-${norm}`);
    if (user.theme === 'midnight-nebula' || user.theme === 'emerald-tide') {
      root.classList.add('dark');
    }
    const themeKey =
      norm === 'aurora-dawn'
        ? 'dawn'
        : norm === 'blossom-dusk'
        ? 'dusk'
        : norm === 'midnight-nebula'
        ? 'nebula'
        : 'emerald';
    root.setAttribute('data-theme', themeKey);
    const fsKey =
      user.fontSize === 'small' ? 'sm' : user.fontSize === 'normal' ? 'md' : user.fontSize === 'large' ? 'lg' : 'xl';
    root.setAttribute('data-fontsize', fsKey);
    root.style.setProperty('--base-font-size', FONT_SIZE_PX[user.fontSize] || '15.5px');
    root.lang = user.language;
  }, [user.theme, user.fontSize, user.language]);

  // Persist local preferences when unauthenticated or as fast cache
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_PREFS_KEY, JSON.stringify(user));
    } catch {}
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_EXAMS_KEY, JSON.stringify(examResults));
    } catch {}
  }, [examResults]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_SCHOOL_KEY, JSON.stringify(schoolResults));
    } catch {}
  }, [schoolResults]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_FILES_KEY, JSON.stringify(customFiles));
    } catch {}
  }, [customFiles]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_CUSTOM_LESSONS_KEY, JSON.stringify(customLessons));
    } catch {}
  }, [customLessons]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_SCHEDULE_KEY, JSON.stringify(scheduleConfig));
    } catch {}
  }, [scheduleConfig]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_PERSONAL_FORMULAS_KEY, JSON.stringify(personalFormulas));
    } catch {}
  }, [personalFormulas]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_HELPER_HISTORY_KEY, JSON.stringify(exerciseHelperItems));
    } catch {}
  }, [exerciseHelperItems]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_ATTENDANCE_KEY, JSON.stringify(attendanceMap));
    } catch {}
  }, [attendanceMap]);

  // Firebase Auth listener & Cloud Sync
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
      setFirebaseUser(fbUser);
      if (fbUser && fbUser.emailVerified) {
        try {
          await loadOrInitializeCloudData(fbUser);
        } catch (err) {
          console.error('Cloud data sync error:', err);
        }
      } else if (!fbUser) {
        setUser((prev) => ({ ...prev, isLoggedIn: false, uid: 'guest-local' }));
      }
      setAuthReady(true);
    });
    return unsubscribe;
  }, []);

  const loadOrInitializeCloudData = async (fbUser: FirebaseUser) => {
    const uid = fbUser.uid;
    const userRef = doc(db, 'users', uid);

    let snap;
    try {
      snap = await getDoc(userRef);
    } catch (err) {
      handleFirestoreError(err, OperationType.GET, `users/${uid}`);
    }

    let didResetCloudProgress = false;

    if (!snap.exists()) {
      const initialProfilePayload = {
        uid,
        name: (fbUser.displayName || 'Grade 12 Scholar').slice(0, 120),
        email: (fbUser.email || 'scholar@gmail.com').slice(0, 160),
        avatar: (fbUser.photoURL || defaultUser.avatar).slice(0, 500),
        school: user.school.slice(0, 160),
        stream: user.stream,
        targetGrade: user.targetGrade,
        studyGoalMinutes: user.studyGoalMinutes,
        streakDays: 0,
        studyMinutesToday: 0,
        theme: user.theme,
        fontSize: user.fontSize,
        language: user.language,
        masteredCards: user.masteredCards.slice(0, 500),
        completedWarmups: user.completedWarmups.slice(0, 200),
        completedLessons: user.completedLessons.slice(0, 300),
        progressResetEpoch: PROGRESS_RESET_EPOCH,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      };
      try {
        await setDoc(userRef, initialProfilePayload);
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `users/${uid}`);
      }
      setUser({
        ...user,
        uid,
        name: initialProfilePayload.name,
        email: initialProfilePayload.email,
        avatar: initialProfilePayload.avatar,
        streakDays: 0,
        studyMinutesToday: 0,
        progressResetEpoch: PROGRESS_RESET_EPOCH,
        isLoggedIn: true,
      });

      // Seed clean monthly school results (no prefilled mock scores)
      for (const m of DEFAULT_MONTHLY_SCHOOL_RESULTS) {
        const mRef = doc(db, 'users', uid, 'schoolResults', m.monthKey);
        const payload: Record<string, unknown> = {
          ownerId: uid,
          monthKey: m.monthKey,
          monthLabel: m.monthLabel,
          notes: m.notes || '',
          updatedAt: serverTimestamp(),
        };
        try {
          await setDoc(mRef, payload);
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `users/${uid}/schoolResults/${m.monthKey}`);
        }
      }
    } else {
      const data = snap.data();
      const needsProgressReset = data.progressResetEpoch !== PROGRESS_RESET_EPOCH;
      didResetCloudProgress = needsProgressReset;

      if (needsProgressReset) {
        try {
          await updateDoc(userRef, {
            streakDays: 0,
            studyMinutesToday: 0,
            progressResetEpoch: PROGRESS_RESET_EPOCH,
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
        }

        // Wipe legacy examResults, schoolResults scores, and attendance records for this account
        try {
          const oldExamsSnap = await getDocs(
            query(collection(db, 'users', uid, 'examResults'), where('ownerId', '==', uid), limit(100))
          );
          await Promise.all(
            oldExamsSnap.docs.map((d) => deleteDoc(doc(db, 'users', uid, 'examResults', d.id)))
          );
        } catch (err) {
          console.warn('Reset examResults cleanup warning:', err);
        }

        try {
          const oldSchoolSnap = await getDocs(
            query(collection(db, 'users', uid, 'schoolResults'), where('ownerId', '==', uid), limit(24))
          );
          await Promise.all(
            oldSchoolSnap.docs.map((d) => deleteDoc(doc(db, 'users', uid, 'schoolResults', d.id)))
          );
          for (const m of DEFAULT_MONTHLY_SCHOOL_RESULTS) {
            await setDoc(doc(db, 'users', uid, 'schoolResults', m.monthKey), {
              ownerId: uid,
              monthKey: m.monthKey,
              monthLabel: m.monthLabel,
              notes: m.notes || '',
              updatedAt: serverTimestamp(),
            });
          }
        } catch (err) {
          console.warn('Reset schoolResults cleanup warning:', err);
        }

        try {
          const oldAttSnap = await getDocs(
            query(collection(db, 'users', uid, 'attendance'), where('ownerId', '==', uid), limit(60))
          );
          await Promise.all(
            oldAttSnap.docs.map((d) => deleteDoc(doc(db, 'users', uid, 'attendance', d.id)))
          );
        } catch (err) {
          console.warn('Reset attendance cleanup warning:', err);
        }

        try {
          localStorage.removeItem(LOCAL_EXAMS_KEY);
          localStorage.removeItem(LOCAL_SCHOOL_KEY);
          localStorage.removeItem(LOCAL_ATTENDANCE_KEY);
          localStorage.removeItem(LOCAL_ATTENDANCE_META_KEY);
        } catch {}
        attendanceMapRef.current = {};
        setAttendanceMap({});
        setExamResults([]);
        setSchoolResults(DEFAULT_MONTHLY_SCHOOL_RESULTS);
      }

      setUser({
        uid,
        name: data.name || fbUser.displayName || 'Scholar',
        email: data.email || fbUser.email || '',
        avatar: data.avatar || fbUser.photoURL || defaultUser.avatar,
        school: data.school || defaultUser.school,
        stream: data.stream || 'science',
        targetGrade: data.targetGrade || 'A',
        studyGoalMinutes: data.studyGoalMinutes ?? 75,
        streakDays: needsProgressReset ? 0 : (data.streakDays ?? 0),
        studyMinutesToday: needsProgressReset ? 0 : (data.studyMinutesToday ?? 0),
        isLoggedIn: true,
        theme: normalizeTheme(data.theme),
        fontSize: data.fontSize || 'normal',
        language: data.language || 'km',
        masteredCards: Array.isArray(data.masteredCards) ? data.masteredCards : [],
        completedWarmups: sanitizeCompletedWarmups(data.completedWarmups),
        completedLessons: sanitizeCompletedLessons(data.completedLessons, defaultUser.completedLessons),
        progressResetEpoch: PROGRESS_RESET_EPOCH,
      });
    }

    // Fetch Exam Results
    if (!didResetCloudProgress) {
      try {
        const examsQ = query(
          collection(db, 'users', uid, 'examResults'),
          where('ownerId', '==', uid),
          orderBy('createdAt', 'desc'),
          limit(100)
        );
        const examsSnap = await getDocs(examsQ);
        const loadedExams: ExamResultRecord[] = examsSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: x.ownerId,
            subjectId: x.subjectId,
            subjectName: x.subjectName,
            lessonIds: x.lessonIds || [],
            earnedPoints: x.earnedPoints,
            totalPoints: x.totalPoints,
            scorePercent: x.scorePercent,
            baciiGrade: x.baciiGrade,
            durationSeconds: x.durationSeconds,
            monthKey: x.monthKey,
            feedbackKm: x.feedbackKm || '',
            feedbackEn: x.feedbackEn || '',
            createdAt: x.createdAt?.toDate ? x.createdAt.toDate().toISOString() : new Date().toISOString(),
          };
        });
        setExamResults(sanitizeExamResults(loadedExams));
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, `users/${uid}/examResults`);
      }

      // Fetch School Results
      try {
        const schoolQ = query(
          collection(db, 'users', uid, 'schoolResults'),
          where('ownerId', '==', uid),
          limit(24)
        );
        const schoolSnap = await getDocs(schoolQ);
        if (!schoolSnap.empty) {
          const mapByMonth = new Map<string, MonthlySchoolResult>();
          DEFAULT_MONTHLY_SCHOOL_RESULTS.forEach((d) => mapByMonth.set(d.monthKey, { ...d }));
          schoolSnap.docs.forEach((d) => {
            const x = d.data();
            const key = x.monthKey as string;
            mapByMonth.set(key, {
              monthKey: key,
              monthLabel: x.monthLabel,
              schoolScorePercent: typeof x.schoolScorePercent === 'number' ? x.schoolScorePercent : null,
              notes: x.notes || '',
              compareWithStudying: key !== '2026-09' && key !== '2026-10',
              updatedAt: x.updatedAt?.toDate ? x.updatedAt.toDate().toISOString() : undefined,
            });
          });
          setSchoolResults(
            Array.from(mapByMonth.values()).sort((a, b) => a.monthKey.localeCompare(b.monthKey))
          );
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, `users/${uid}/schoolResults`);
      }
    }

    // Fetch Custom Files
    try {
      const filesQ = query(
        collection(db, 'users', uid, 'customFiles'),
        where('ownerId', '==', uid),
        limit(50)
      );
      const filesSnap = await getDocs(filesQ);
      setCustomFiles(
        filesSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: x.ownerId,
            subjectId: x.subjectId,
            title: x.title,
            fileName: x.fileName,
            mimeType: x.mimeType || 'application/octet-stream',
            fileSize: x.fileSize,
            fileUrl: x.fileUrl,
            integrationMode: x.integrationMode,
            targetLessonId: x.targetLessonId,
            extractedSummary: x.extractedSummary,
            createdAt: x.createdAt?.toDate ? x.createdAt.toDate().toISOString() : new Date().toISOString(),
          };
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, `users/${uid}/customFiles`);
    }

    // Fetch Custom Lessons
    try {
      const lessonsQ = query(
        collection(db, 'users', uid, 'customLessons'),
        where('ownerId', '==', uid),
        limit(50)
      );
      const lessonsSnap = await getDocs(lessonsQ);
      setCustomLessons(
        lessonsSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: x.ownerId,
            subjectId: x.subjectId,
            titleKm: x.titleKm,
            titleEn: x.titleEn,
            sourceFileId: x.sourceFileId,
            integrationMode: x.integrationMode,
            targetLessonId: x.targetLessonId,
            notesKm: x.notesKm || '',
            notesEn: x.notesEn || '',
            formulas: Array.isArray(x.formulas) ? x.formulas : [],
            exercises: Array.isArray(x.exercises) ? x.exercises : [],
            createdAt: x.createdAt?.toDate ? x.createdAt.toDate().toISOString() : new Date().toISOString(),
            updatedAt: x.updatedAt?.toDate ? x.updatedAt.toDate().toISOString() : new Date().toISOString(),
          };
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, `users/${uid}/customLessons`);
    }

    // Fetch Schedule Preferences (Normal Mode + School Exam Mode)
    try {
      const schedSnap = await getDoc(doc(db, 'users', uid, 'preferences', 'schedule'));
      if (schedSnap.exists()) {
        const sdata = schedSnap.data() as Partial<UserScheduleConfig>;
        const defaults = buildDefaultScheduleConfig();
        setScheduleConfig(sanitizeScheduleConfig(sdata, defaults));
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.GET, `users/${uid}/preferences/schedule`);
    }

    // Fetch Personal Formulas
    try {
      const pfQ = query(
        collection(db, 'users', uid, 'personalFormulas'),
        where('ownerId', '==', uid),
        orderBy('updatedAt', 'desc'),
        limit(200)
      );
      const pfSnap = await getDocs(pfQ);
      setPersonalFormulas(
        pfSnap.docs.map((d) => {
          const x = d.data();
          return {
            id: d.id,
            ownerId: x.ownerId,
            lessonId: x.lessonId,
            subjectId: x.subjectId,
            rawInput: x.rawInput || '',
            nameKm: x.nameKm || '',
            nameEn: x.nameEn || '',
            latexExpression: x.latexExpression || '',
            meaningKm: x.meaningKm || '',
            meaningEn: x.meaningEn || '',
            howItWorksKm: x.howItWorksKm || '',
            howItWorksEn: x.howItWorksEn || '',
            variables: Array.isArray(x.variables) ? x.variables : [],
            createdAt: x.createdAt?.toDate ? x.createdAt.toDate().toISOString() : new Date().toISOString(),
            updatedAt: x.updatedAt?.toDate ? x.updatedAt.toDate().toISOString() : new Date().toISOString(),
          };
        })
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, `users/${uid}/personalFormulas`);
    }

    // Fetch Attendance Records (only if not just reset in this login)
    if (!didResetCloudProgress) {
      try {
        const attQ = query(
          collection(db, 'users', uid, 'attendance'),
          where('ownerId', '==', uid),
          limit(30)
        );
        const attSnap = await getDocs(attQ);
        if (!attSnap.empty) {
          setAttendanceMap((prev) => {
            const merged = { ...prev };
            attSnap.docs.forEach((d) => {
              const x = d.data();
              const existing = merged[x.dateKey];
              const remoteSeconds = typeof x.activeSeconds === 'number' ? x.activeSeconds : 0;
              const localSeconds = existing?.activeSeconds ?? 0;
              const resolvedStatus: AttendanceStatus =
                existing?.status === 'present' || x.status === 'present'
                  ? 'present'
                  : existing?.status === 'absent' || x.status === 'absent'
                  ? 'absent'
                  : 'pending';
              merged[x.dateKey] = {
                dateKey: x.dateKey,
                status: resolvedStatus,
                activeSeconds: Math.max(remoteSeconds, localSeconds),
                requiredMinutes: x.requiredMinutes || 30,
                nextSubjectCutoffTime: x.nextSubjectCutoffTime || existing?.nextSubjectCutoffTime || '19:00',
                nextSubjectLabel: x.nextSubjectLabel || existing?.nextSubjectLabel || '',
                markedAt: x.markedAt || existing?.markedAt,
              };
            });
            return merged;
          });
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.LIST, `users/${uid}/attendance`);
      }
    }

    // Fetch Exercise Helper Items
    try {
      const ehQ = query(
        collection(db, 'users', uid, 'helperItems'),
        where('ownerId', '==', uid),
        orderBy('createdAt', 'desc'),
        limit(40)
      );
      const ehSnap = await getDocs(ehQ);
      if (!ehSnap.empty) {
        setExerciseHelperItems(
          ehSnap.docs.map((d) => {
            const x = d.data();
            return {
              id: d.id,
              exerciseText: x.exerciseText || '',
              subjectHint: x.subjectHint || 'auto',
              detectedTopicKm: x.detectedTopicKm || '',
              detectedTopicEn: x.detectedTopicEn || '',
              essentialStepsKm: Array.isArray(x.essentialStepsKm) ? x.essentialStepsKm : [],
              essentialStepsEn: Array.isArray(x.essentialStepsEn) ? x.essentialStepsEn : [],
              finalAnswerKm: x.finalAnswerKm || '',
              finalAnswerEn: x.finalAnswerEn || '',
              sourceLessonTitle: x.sourceLessonTitle || undefined,
              ...(x.graphSpec ? { graphSpec: x.graphSpec as ExamGraphSpec } : {}),
              createdAt: x.createdAt?.toDate ? x.createdAt.toDate().toISOString() : new Date().toISOString(),
            };
          })
        );
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, `users/${uid}/helperItems`);
    }
  };

  const loginWithGoogle = async () => {
    setAuthError(null);
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      if (cred.user && !cred.user.emailVerified) {
        setAuthError('Please use a Google account with a verified email address.');
        return;
      }
      setIsAuthModalOpen(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google Sign-In failed.';
      setAuthError(msg);
      throw err;
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser((prev) => ({ ...prev, isLoggedIn: false, uid: 'guest-local' }));
  };

  const updateProfile = async (partial: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...partial }));
    if (firebaseUser && firebaseUser.emailVerified) {
      const uid = firebaseUser.uid;
      const allowedFields = [
        'name',
        'avatar',
        'school',
        'stream',
        'targetGrade',
        'studyGoalMinutes',
        'streakDays',
        'studyMinutesToday',
        'theme',
        'fontSize',
        'language',
        'masteredCards',
        'completedWarmups',
        'completedLessons',
      ] as const;

      const updatePayload: Record<string, unknown> = {
        updatedAt: serverTimestamp(),
      };
      for (const key of allowedFields) {
        if (partial[key] !== undefined) {
          updatePayload[key] = partial[key];
        }
      }
      try {
        await updateDoc(doc(db, 'users', uid), updatePayload);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${uid}`);
      }
    }
  };

  const setLanguage = (lang: Language) => {
    void updateProfile({ language: lang });
  };

  const setTheme = (theme: CozyTheme) => {
    void updateProfile({ theme });
  };

  const setFontSize = (fontSize: FontSizePreference) => {
    void updateProfile({ fontSize });
  };

  const markCardMastered = (cardId: string) => {
    if (user.masteredCards.includes(cardId)) return;
    const next = [...user.masteredCards, cardId].slice(0, 500);
    void updateProfile({ masteredCards: next });
  };

  const markCardLearning = (cardId: string) => {
    const next = user.masteredCards.filter((id) => id !== cardId);
    void updateProfile({ masteredCards: next });
  };

  const addStudyMinutes = (mins: number) => {
    const next = Math.min(1440, (user.studyMinutesToday || 0) + mins);
    void updateProfile({ studyMinutesToday: next });
  };

  const isSubjectWarmupCompletedToday = (subjectId: SubjectId) => {
    const todayKey = `${getTodayDateKey()}:${subjectId}`;
    return user.completedWarmups.includes(todayKey);
  };

  const recordWarmupCompletion = async (params: {
    dayKey: string;
    dateKey: string;
    subjectId: SubjectId;
    selectedLessonIds: string[];
    correctCount: number;
    totalCount: number;
  }) => {
    const key = `${params.dateKey}:${params.subjectId}`;
    const nextWarmups = user.completedWarmups.includes(key)
      ? user.completedWarmups
      : [...user.completedWarmups, key].slice(-200);
    await updateProfile({
      completedWarmups: nextWarmups,
      studyMinutesToday: Math.min(1440, (user.studyMinutesToday || 0) + 15),
    });

    if (firebaseUser && firebaseUser.emailVerified) {
      const uid = firebaseUser.uid;
      const warmupId = `wm_${params.dateKey}_${params.subjectId}_${Date.now()}`;
      try {
        await setDoc(doc(db, 'users', uid, 'warmupSessions', warmupId), {
          ownerId: uid,
          dayKey: params.dayKey,
          dateKey: params.dateKey,
          subjectId: params.subjectId,
          selectedLessonIds: params.selectedLessonIds.slice(0, 30),
          correctCount: params.correctCount,
          totalCount: params.totalCount,
          completedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `users/${uid}/warmupSessions/${warmupId}`);
      }
    }
  };

  const toggleLessonCompleted = async (lessonId: string) => {
    const exists = user.completedLessons.includes(lessonId);
    const next = exists
      ? user.completedLessons.filter((id) => id !== lessonId)
      : [...user.completedLessons, lessonId].slice(0, 300);
    await updateProfile({ completedLessons: next });
  };

  const saveExamResult = async (result: Omit<ExamResultRecord, 'id' | 'ownerId' | 'createdAt'>) => {
    const sanitizedRecord = sanitizeExamResults([result as any])[0] as Omit<
      ExamResultRecord,
      'id' | 'ownerId' | 'createdAt'
    >;
    const resultId = `ex_${Date.now()}`;
    const localRecord: ExamResultRecord = {
      ...sanitizedRecord,
      id: resultId,
      ownerId: firebaseUser?.uid || 'guest-local',
      createdAt: new Date().toISOString(),
    };
    setExamResults((prev) => [localRecord, ...prev]);

    if (firebaseUser && firebaseUser.emailVerified) {
      const uid = firebaseUser.uid;
      try {
        await setDoc(doc(db, 'users', uid, 'examResults', resultId), {
          ownerId: uid,
          subjectId: sanitizedRecord.subjectId,
          subjectName: sanitizedRecord.subjectName.slice(0, 120),
          lessonIds: (sanitizedRecord.lessonIds || []).slice(0, 50),
          earnedPoints: sanitizedRecord.earnedPoints,
          totalPoints: sanitizedRecord.totalPoints,
          scorePercent: sanitizedRecord.scorePercent,
          baciiGrade: sanitizedRecord.baciiGrade,
          durationSeconds: sanitizedRecord.durationSeconds,
          monthKey: sanitizedRecord.monthKey,
          feedbackKm: sanitizedRecord.feedbackKm.slice(0, 1000),
          feedbackEn: sanitizedRecord.feedbackEn.slice(0, 1000),
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `users/${uid}/examResults/${resultId}`);
      }
    }
  };

  const updateSchoolResult = async (monthKey: string, scorePercent: number | null, notes?: string) => {
    const target = schoolResults.find((m) => m.monthKey === monthKey);
    const monthLabel = target?.monthLabel || monthKey;
    setSchoolResults((prev) =>
      prev.map((m) =>
        m.monthKey === monthKey
          ? {
              ...m,
              schoolScorePercent: scorePercent,
              notes: notes !== undefined ? notes : m.notes,
              updatedAt: new Date().toISOString(),
            }
          : m
      )
    );

    if (firebaseUser && firebaseUser.emailVerified) {
      const uid = firebaseUser.uid;
      const docRef = doc(db, 'users', uid, 'schoolResults', monthKey);
      const payload: Record<string, unknown> = {
        ownerId: uid,
        monthKey,
        monthLabel,
        notes: (notes ?? target?.notes ?? '').slice(0, 300),
        updatedAt: serverTimestamp(),
      };
      if (scorePercent !== null && !Number.isNaN(scorePercent)) {
        payload.schoolScorePercent = Math.max(0, Math.min(100, Number(scorePercent.toFixed(2))));
      }
      try {
        await setDoc(docRef, payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${uid}/schoolResults/${monthKey}`);
      }
    }
  };

  const uploadCustomLibraryFile = async (params: {
    file: File;
    subjectId: SubjectId;
    title: string;
    integrationMode: 'separate_lesson' | 'merge_lesson' | 'reference_only';
    targetLessonId?: string;
  }) => {
    const formData = new FormData();
    formData.append('file', params.file);
    formData.append('subjectId', params.subjectId);
    formData.append('title', params.title);
    formData.append('integrationMode', params.integrationMode);
    if (params.targetLessonId) {
      formData.append('targetLessonId', params.targetLessonId);
    }

    const resp = await fetch('/api/library/upload', {
      method: 'POST',
      body: formData,
    });
    if (!resp.ok) {
      const errData = await resp.json().catch(() => ({}));
      throw new Error(errData.error || 'Failed to upload file to server.');
    }
    const serverData = await resp.json();

    let cloudUrl = serverData.fileUrl as string;
    const ownerUid = firebaseUser?.uid || 'guest-local';

    // Also store in Firebase Storage when signed in
    if (firebaseUser && firebaseUser.emailVerified) {
      try {
        const storagePath = `users/${firebaseUser.uid}/library/${Date.now()}-${params.file.name.replace(/[^a-zA-Z0-9._-]/g, '_')}`;
        const storageRef = ref(storage, storagePath);
        await uploadBytes(storageRef, params.file);
        cloudUrl = await getDownloadURL(storageRef);
      } catch (storageErr) {
        console.warn('Firebase Storage upload skipped, keeping server URL:', storageErr);
      }
    }

    const fileId = `cf_${Date.now()}`;
    const fileRecord: CustomLibraryFile = {
      id: fileId,
      ownerId: ownerUid,
      subjectId: params.subjectId,
      title: params.title.slice(0, 160),
      fileName: params.file.name.slice(0, 200),
      mimeType: params.file.type || 'application/octet-stream',
      fileSize: params.file.size,
      fileUrl: cloudUrl,
      integrationMode: params.integrationMode,
      targetLessonId: params.targetLessonId,
      extractedSummary: (serverData.extracted?.extractedSummary || '').slice(0, 4000),
      createdAt: new Date().toISOString(),
    };

    setCustomFiles((prev) => [fileRecord, ...prev]);

    if (firebaseUser && firebaseUser.emailVerified) {
      try {
        await setDoc(doc(db, 'users', firebaseUser.uid, 'customFiles', fileId), {
          ownerId: firebaseUser.uid,
          subjectId: fileRecord.subjectId,
          title: fileRecord.title,
          fileName: fileRecord.fileName,
          mimeType: fileRecord.mimeType,
          fileSize: fileRecord.fileSize,
          fileUrl: fileRecord.fileUrl,
          integrationMode: fileRecord.integrationMode,
          ...(fileRecord.targetLessonId ? { targetLessonId: fileRecord.targetLessonId } : {}),
          extractedSummary: fileRecord.extractedSummary || '',
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `users/${firebaseUser.uid}/customFiles/${fileId}`);
      }
    }

    let lessonRecord: CustomStudyLesson | undefined;
    if (params.integrationMode !== 'reference_only' && serverData.extracted) {
      const lessonId = `cl_${Date.now()}`;
      lessonRecord = {
        id: lessonId,
        ownerId: ownerUid,
        subjectId: params.subjectId,
        titleKm: (serverData.extracted.titleKm || params.title).slice(0, 180),
        titleEn: (serverData.extracted.titleEn || params.title).slice(0, 180),
        sourceFileId: fileId,
        integrationMode: params.integrationMode,
        targetLessonId: params.targetLessonId,
        notesKm: (serverData.extracted.notesKm || '').slice(0, 8000),
        notesEn: (serverData.extracted.notesEn || '').slice(0, 8000),
        formulas: (serverData.extracted.formulas || []).slice(0, 50),
        exercises: (serverData.extracted.exercises || []).slice(0, 50),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      setCustomLessons((prev) => [lessonRecord!, ...prev]);

      if (firebaseUser && firebaseUser.emailVerified) {
        try {
          await setDoc(doc(db, 'users', firebaseUser.uid, 'customLessons', lessonId), {
            ownerId: firebaseUser.uid,
            subjectId: lessonRecord.subjectId,
            titleKm: lessonRecord.titleKm,
            titleEn: lessonRecord.titleEn,
            sourceFileId: fileId,
            integrationMode: lessonRecord.integrationMode,
            ...(lessonRecord.targetLessonId ? { targetLessonId: lessonRecord.targetLessonId } : {}),
            notesKm: lessonRecord.notesKm,
            notesEn: lessonRecord.notesEn,
            formulas: lessonRecord.formulas,
            exercises: lessonRecord.exercises,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        } catch (err) {
          handleFirestoreError(err, OperationType.CREATE, `users/${firebaseUser.uid}/customLessons/${lessonId}`);
        }
      }
    }

    return { fileRecord, lessonRecord };
  };

  // --- Schedule Modes Persistence (Normal Mode vs School Exam Mode) ---
  const persistScheduleConfigToCloud = async (nextConfig: UserScheduleConfig) => {
    if (firebaseUser && firebaseUser.emailVerified) {
      const uid = firebaseUser.uid;
      const examPayload: Record<string, unknown> = {
        enabled: Boolean(nextConfig.schoolExamMode.enabled),
        subjectId: nextConfig.schoolExamMode.subjectId,
        lessonId: nextConfig.schoolExamMode.lessonId || 'all',
        startTime: nextConfig.schoolExamMode.startTime,
        endTime: nextConfig.schoolExamMode.endTime,
      };
      if (nextConfig.schoolExamMode.note !== undefined) {
        examPayload.note = nextConfig.schoolExamMode.note.slice(0, 300);
      }

      try {
        await setDoc(doc(db, 'users', uid, 'preferences', 'schedule'), {
          ownerId: uid,
          normalWeekdays: nextConfig.normalWeekdays,
          schoolExamMode: examPayload,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${uid}/preferences/schedule`);
      }
    }
  };

  const updateNormalDaySlots = async (
    dayKey: WeekdayKey,
    slots: EditableScheduleSlot[]
  ): Promise<{ error: string | null }> => {
    const validationErr = validateNormalDaySlots(dayKey, slots, user.language);
    if (validationErr) {
      return { error: validationErr };
    }
    const sortedSlots = [...slots].sort(
      (a, b) => timeStringToMinutes(a.startTime) - timeStringToMinutes(b.startTime)
    );
    const nextConfig: UserScheduleConfig = {
      ...scheduleConfig,
      normalWeekdays: {
        ...scheduleConfig.normalWeekdays,
        [dayKey]: sortedSlots,
      },
    };
    setScheduleConfig(nextConfig);
    await persistScheduleConfigToCloud(nextConfig);
    return { error: null };
  };

  const resetNormalSchedule = async () => {
    const defaults = buildDefaultScheduleConfig();
    const nextConfig: UserScheduleConfig = {
      ...scheduleConfig,
      normalWeekdays: defaults.normalWeekdays,
    };
    setScheduleConfig(nextConfig);
    await persistScheduleConfigToCloud(nextConfig);
  };

  const updateSchoolExamMode = async (partial: Partial<SchoolExamFocusConfig>) => {
    const nextConfig: UserScheduleConfig = {
      ...scheduleConfig,
      // Explicitly preserve normalWeekdays intact when toggling or updating School Exam Mode
      normalWeekdays: scheduleConfig.normalWeekdays,
      schoolExamMode: {
        ...scheduleConfig.schoolExamMode,
        ...partial,
      },
    };
    setScheduleConfig(nextConfig);
    await persistScheduleConfigToCloud(nextConfig);
  };

  const effectiveWeeklySchedule = useMemo<DaySchedule[]>(() => {
    const examMode = scheduleConfig.schoolExamMode;
    const examSubMeta = subjectsData.find((s) => s.id === examMode.subjectId) || subjectsData[0];

    return WEEKLY_SCHEDULE.map((day) => {
      if (day.isExamDay) {
        return day;
      }
      const weekdayKey = day.dayKey as WeekdayKey;
      if (examMode.enabled) {
        return {
          ...day,
          slots: [
            {
              slotOrder: 1,
              timeRange: formatTimeRangeDisplay(examMode.startTime, examMode.endTime),
              startTime: examMode.startTime,
              endTime: examMode.endTime,
              subjectIds: [examMode.subjectId],
              labelKm: `ត្រៀមប្រឡងសាលា៖ ${examSubMeta.nameKm}`,
              labelEn: `School Exam Focus: ${examSubMeta.nameEn}`,
            },
          ],
        };
      }
      const savedSlots = scheduleConfig.normalWeekdays[weekdayKey];
      if (!savedSlots || savedSlots.length === 0) {
        return day;
      }
      return {
        ...day,
        slots: savedSlots.map((s, idx) => ({
          slotOrder: (idx === 0 ? 1 : 2) as 1 | 2,
          timeRange: formatTimeRangeDisplay(s.startTime, s.endTime),
          startTime: s.startTime,
          endTime: s.endTime,
          subjectIds: s.subjectIds,
          labelKm: s.labelKm,
          labelEn: s.labelEn,
        })),
      };
    });
  }, [scheduleConfig]);

  // --- Personal Formulas CRUD (Inside Every Lesson) ---
  const savePersonalFormula = async (params: {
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
  }): Promise<PersonalFormula> => {
    const formulaId = `pf_${Date.now()}`;
    const ownerUid = firebaseUser?.uid || 'guest-local';
    const nowIso = new Date().toISOString();
    const record: PersonalFormula = {
      id: formulaId,
      ownerId: ownerUid,
      lessonId: params.lessonId,
      subjectId: params.subjectId,
      rawInput: params.rawInput.slice(0, 2000),
      nameKm: params.nameKm.slice(0, 200),
      nameEn: params.nameEn.slice(0, 200),
      latexExpression: params.latexExpression.slice(0, 2000),
      meaningKm: params.meaningKm.slice(0, 1500),
      meaningEn: params.meaningEn.slice(0, 1500),
      howItWorksKm: params.howItWorksKm.slice(0, 1500),
      howItWorksEn: params.howItWorksEn.slice(0, 1500),
      variables: (params.variables || []).slice(0, 30),
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    setPersonalFormulas((prev) => [record, ...prev]);

    if (firebaseUser && firebaseUser.emailVerified) {
      const uid = firebaseUser.uid;
      try {
        await setDoc(doc(db, 'users', uid, 'personalFormulas', formulaId), {
          ownerId: uid,
          lessonId: record.lessonId,
          subjectId: record.subjectId,
          rawInput: record.rawInput,
          nameKm: record.nameKm,
          nameEn: record.nameEn,
          latexExpression: record.latexExpression,
          meaningKm: record.meaningKm,
          meaningEn: record.meaningEn,
          howItWorksKm: record.howItWorksKm,
          howItWorksEn: record.howItWorksEn,
          variables: record.variables,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `users/${uid}/personalFormulas/${formulaId}`);
      }
    }

    return record;
  };

  const updatePersonalFormula = async (
    formulaId: string,
    partial: Partial<
      Pick<
        PersonalFormula,
        | 'rawInput'
        | 'nameKm'
        | 'nameEn'
        | 'latexExpression'
        | 'meaningKm'
        | 'meaningEn'
        | 'howItWorksKm'
        | 'howItWorksEn'
        | 'variables'
      >
    >
  ) => {
    const nowIso = new Date().toISOString();
    setPersonalFormulas((prev) =>
      prev.map((pf) => (pf.id === formulaId ? { ...pf, ...partial, updatedAt: nowIso } : pf))
    );

    if (firebaseUser && firebaseUser.emailVerified) {
      const uid = firebaseUser.uid;
      const updatePayload: Record<string, unknown> = {
        updatedAt: serverTimestamp(),
      };
      if (partial.rawInput !== undefined) updatePayload.rawInput = partial.rawInput.slice(0, 2000);
      if (partial.nameKm !== undefined) updatePayload.nameKm = partial.nameKm.slice(0, 200);
      if (partial.nameEn !== undefined) updatePayload.nameEn = partial.nameEn.slice(0, 200);
      if (partial.latexExpression !== undefined) updatePayload.latexExpression = partial.latexExpression.slice(0, 2000);
      if (partial.meaningKm !== undefined) updatePayload.meaningKm = partial.meaningKm.slice(0, 1500);
      if (partial.meaningEn !== undefined) updatePayload.meaningEn = partial.meaningEn.slice(0, 1500);
      if (partial.howItWorksKm !== undefined) updatePayload.howItWorksKm = partial.howItWorksKm.slice(0, 1500);
      if (partial.howItWorksEn !== undefined) updatePayload.howItWorksEn = partial.howItWorksEn.slice(0, 1500);
      if (partial.variables !== undefined) updatePayload.variables = partial.variables.slice(0, 30);

      try {
        await updateDoc(doc(db, 'users', uid, 'personalFormulas', formulaId), updatePayload);
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `users/${uid}/personalFormulas/${formulaId}`);
      }
    }
  };

  const deletePersonalFormula = async (formulaId: string) => {
    setPersonalFormulas((prev) => prev.filter((pf) => pf.id !== formulaId));
    if (firebaseUser && firebaseUser.emailVerified) {
      const uid = firebaseUser.uid;
      try {
        await deleteDoc(doc(db, 'users', uid, 'personalFormulas', formulaId));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `users/${uid}/personalFormulas/${formulaId}`);
      }
    }
  };

  // --- Shared Exercise Helper Actions ---
  const saveToExerciseHelper = async (
    entry: Omit<ExerciseHelperEntry, 'id' | 'createdAt'> & { id?: string; createdAt?: string }
  ): Promise<ExerciseHelperEntry> => {
    const itemId = entry.id || `eh_${Date.now()}`;
    const record: ExerciseHelperEntry = {
      id: itemId,
      exerciseText: entry.exerciseText.slice(0, 4000),
      subjectHint: entry.subjectHint || 'auto',
      detectedTopicKm: (entry.detectedTopicKm || 'លំហាត់').slice(0, 200),
      detectedTopicEn: (entry.detectedTopicEn || 'Exercise').slice(0, 200),
      essentialStepsKm: (entry.essentialStepsKm || []).slice(0, 20),
      essentialStepsEn: (entry.essentialStepsEn || []).slice(0, 20),
      finalAnswerKm: (entry.finalAnswerKm || '').slice(0, 1500),
      finalAnswerEn: (entry.finalAnswerEn || '').slice(0, 1500),
      ...(entry.sourceLessonTitle ? { sourceLessonTitle: entry.sourceLessonTitle.slice(0, 200) } : {}),
      ...(entry.graphSpec ? { graphSpec: entry.graphSpec } : {}),
      createdAt: entry.createdAt || new Date().toISOString(),
    };

    setExerciseHelperItems((prev) => [record, ...prev.filter((x) => x.id !== itemId)].slice(0, 40));

    if (firebaseUser && firebaseUser.emailVerified) {
      const uid = firebaseUser.uid;
      try {
        await setDoc(doc(db, 'users', uid, 'helperItems', itemId), {
          ownerId: uid,
          exerciseText: record.exerciseText,
          subjectHint: record.subjectHint,
          detectedTopicKm: record.detectedTopicKm,
          detectedTopicEn: record.detectedTopicEn,
          essentialStepsKm: record.essentialStepsKm,
          essentialStepsEn: record.essentialStepsEn,
          finalAnswerKm: record.finalAnswerKm,
          finalAnswerEn: record.finalAnswerEn,
          ...(record.sourceLessonTitle ? { sourceLessonTitle: record.sourceLessonTitle } : {}),
          ...(record.graphSpec ? { graphSpec: record.graphSpec } : {}),
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `users/${uid}/helperItems/${itemId}`);
      }
    }
    return record;
  };

  const deleteExerciseHelperItem = async (itemId: string) => {
    setExerciseHelperItems((prev) => prev.filter((item) => item.id !== itemId));
    if (firebaseUser && firebaseUser.emailVerified) {
      const uid = firebaseUser.uid;
      try {
        await deleteDoc(doc(db, 'users', uid, 'helperItems', itemId));
      } catch (err) {
        handleFirestoreError(err, OperationType.DELETE, `users/${uid}/helperItems/${itemId}`);
      }
    }
  };

  const clearExerciseHelperHistory = async () => {
    const itemsToRemove = [...exerciseHelperItems];
    setExerciseHelperItems([]);
    if (firebaseUser && firebaseUser.emailVerified) {
      const uid = firebaseUser.uid;
      for (const item of itemsToRemove) {
        try {
          await deleteDoc(doc(db, 'users', uid, 'helperItems', item.id));
        } catch (err) {
          console.warn('Could not delete cloud helper item:', item.id, err);
        }
      }
    }
  };

  // --- Attendance-Style Streak Engine (> 30 min = Present, not completed until next scheduled subject = Absent) ---
  const effectiveWeeklyScheduleRef = useRef(effectiveWeeklySchedule);
  effectiveWeeklyScheduleRef.current = effectiveWeeklySchedule;

  const syncAttendanceToCloud = async (record: AttendanceRecord) => {
    const activeFbUser = firebaseUserRef.current;
    if (activeFbUser && activeFbUser.emailVerified) {
      const uid = activeFbUser.uid;
      try {
        await setDoc(
          doc(db, 'users', uid, 'attendance', record.dateKey),
          {
            ownerId: uid,
            dateKey: record.dateKey,
            status: record.status,
            activeSeconds: Math.min(86400, Math.max(0, Math.round(record.activeSeconds))),
            requiredMinutes: record.requiredMinutes,
            nextSubjectCutoffTime: record.nextSubjectCutoffTime.slice(0, 20),
            nextSubjectLabel: record.nextSubjectLabel.slice(0, 120),
            ...(record.markedAt ? { markedAt: record.markedAt.slice(0, 64) } : {}),
            updatedAt: serverTimestamp(),
          },
          { merge: true }
        );
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `users/${uid}/attendance/${record.dateKey}`);
      }
    }
  };

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setNowTickMs(now.getTime());
      const currentSchedule = effectiveWeeklyScheduleRef.current;
      const currentUser = userRef.current;
      const todayKey = getDateKeyFromDate(now);
      const nextCutoff = computeNextScheduledCutoff(now, currentSchedule);
      const cutoffLabel = currentUser.language === 'km' ? nextCutoff.labelKm : nextCutoff.labelEn;

      let meta: { trackedCutoffIso?: string; trackedDateKey?: string } = {};
      try {
        const rawMeta = localStorage.getItem(LOCAL_ATTENDANCE_META_KEY);
        if (rawMeta) meta = JSON.parse(rawMeta);
      } catch {}

      let markedAbsentForDateKey: string | null = null;
      if (meta.trackedCutoffIso && meta.trackedDateKey) {
        const prevCutoffMs = Date.parse(meta.trackedCutoffIso);
        if (!Number.isNaN(prevCutoffMs) && now.getTime() >= prevCutoffMs) {
          markedAbsentForDateKey = meta.trackedDateKey;
        }
      }

      if (meta.trackedCutoffIso !== nextCutoff.cutoffDate.toISOString() || meta.trackedDateKey !== todayKey) {
        try {
          localStorage.setItem(
            LOCAL_ATTENDANCE_META_KEY,
            JSON.stringify({
              trackedCutoffIso: nextCutoff.cutoffDate.toISOString(),
              trackedDateKey: todayKey,
            })
          );
        } catch {}
      }

      const prev = attendanceMapRef.current;
      const updated = { ...prev };
      let didReset = false;
      let didIncrement = false;
      const recordsToSync: AttendanceRecord[] = [];

      // 1. Check if previous scheduled window cutoff passed without reaching > 30 mins
      if (markedAbsentForDateKey && markedAbsentForDateKey !== todayKey) {
        const missedRec = updated[markedAbsentForDateKey];
        if (!missedRec || missedRec.status === 'pending') {
          const absentRec: AttendanceRecord = {
            dateKey: markedAbsentForDateKey,
            status: 'absent',
            activeSeconds: missedRec?.activeSeconds || 0,
            requiredMinutes: 30,
            nextSubjectCutoffTime: missedRec?.nextSubjectCutoffTime || nextCutoff.cutoffTimeStr,
            nextSubjectLabel: missedRec?.nextSubjectLabel || cutoffLabel,
            markedAt: now.toISOString(),
          };
          updated[markedAbsentForDateKey] = absentRec;
          didReset = true;
          recordsToSync.push(absentRec);
        }
      }

      // 2. Increment today's presence seconds while app is open
      const prevToday = updated[todayKey] || {
        dateKey: todayKey,
        status: 'pending' as AttendanceStatus,
        activeSeconds: 0,
        requiredMinutes: 30,
        nextSubjectCutoffTime: nextCutoff.cutoffTimeStr,
        nextSubjectLabel: cutoffLabel,
      };
      const nextSeconds = Math.min(86400, prevToday.activeSeconds + 1);
      let nextStatus: AttendanceStatus = prevToday.status;
      let markedAt = prevToday.markedAt;

      if (nextSeconds >= REQUIRED_ATTENDANCE_SECONDS && prevToday.status !== 'present') {
        nextStatus = 'present';
        markedAt = now.toISOString();
        didIncrement = true;
        recordsToSync.push({
          ...prevToday,
          status: nextStatus,
          activeSeconds: nextSeconds,
          nextSubjectCutoffTime: nextCutoff.cutoffTimeStr,
          nextSubjectLabel: cutoffLabel,
          markedAt,
        });
      } else if (
        markedAbsentForDateKey === todayKey &&
        prevToday.status === 'pending' &&
        nextSeconds < REQUIRED_ATTENDANCE_SECONDS
      ) {
        nextStatus = 'absent';
        markedAt = now.toISOString();
        didReset = true;
        recordsToSync.push({
          ...prevToday,
          status: nextStatus,
          activeSeconds: nextSeconds,
          nextSubjectCutoffTime: nextCutoff.cutoffTimeStr,
          nextSubjectLabel: cutoffLabel,
          markedAt,
        });
      }

      const nextToday: AttendanceRecord = {
        ...prevToday,
        status: nextStatus,
        activeSeconds: nextSeconds,
        nextSubjectCutoffTime: nextCutoff.cutoffTimeStr,
        nextSubjectLabel: cutoffLabel,
        ...(markedAt ? { markedAt } : {}),
      };
      updated[todayKey] = nextToday;
      attendanceMapRef.current = updated;
      setAttendanceMap(updated);

      if (didReset && didIncrement) {
        void updateProfile({
          streakDays: 1,
          studyMinutesToday: Math.max(currentUser.studyMinutesToday || 0, Math.floor(nextSeconds / 60)),
        });
      } else if (didIncrement) {
        void updateProfile({
          streakDays: (currentUser.streakDays || 0) + 1,
          studyMinutesToday: Math.max(currentUser.studyMinutesToday || 0, Math.floor(nextSeconds / 60)),
        });
      } else if (didReset) {
        void updateProfile({ streakDays: 0 });
      } else if (nextSeconds % 60 === 0) {
        void updateProfile({
          studyMinutesToday: Math.max(currentUser.studyMinutesToday || 0, Math.floor(nextSeconds / 60)),
        });
      }

      for (const rec of recordsToSync) {
        void syncAttendanceToCloud(rec);
      }
    };

    const timer = window.setInterval(tick, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const nextCutoffMemo = useMemo(() => {
    const now = new Date(nowTickMs);
    const info = computeNextScheduledCutoff(now, effectiveWeeklySchedule);
    return {
      cutoffTimeStr: info.cutoffTimeStr,
      dateKey: info.cutoffDateKey,
      labelKm: info.labelKm,
      labelEn: info.labelEn,
      secondsUntilCutoff: Math.max(0, Math.floor((info.cutoffDate.getTime() - nowTickMs) / 1000)),
    };
  }, [nowTickMs, effectiveWeeklySchedule]);

  const todayDateKey = getDateKeyFromDate(new Date(nowTickMs));
  const todayAttendance: AttendanceRecord = attendanceMap[todayDateKey] || {
    dateKey: todayDateKey,
    status: 'pending',
    activeSeconds: 0,
    requiredMinutes: 30,
    nextSubjectCutoffTime: nextCutoffMemo.cutoffTimeStr,
    nextSubjectLabel: user.language === 'km' ? nextCutoffMemo.labelKm : nextCutoffMemo.labelEn,
  };

  const attendanceRecords = useMemo(() => {
    return Object.values(attendanceMap)
      .sort((a, b) => b.dateKey.localeCompare(a.dateKey))
      .slice(0, 14);
  }, [attendanceMap]);

  const t = translations[user.language];

  return (
    <AppContext.Provider
      value={{
        authReady,
        firebaseUser,
        authError,
        clearAuthError: () => setAuthError(null),
        language: user.language,
        setLanguage,
        t,
        user,
        updateProfile,
        loginWithGoogle,
        logout,
        theme: user.theme,
        setTheme,
        fontSize: user.fontSize,
        setFontSize,
        currentPortal,
        setCurrentPortal,
        baciiTab,
        setBaciiTab,
        selectedSubjectId,
        setSelectedSubjectId,
        focusedLessonId,
        setFocusedLessonId,
        isAuthModalOpen,
        setIsAuthModalOpen,
        isSettingsOpen,
        setIsSettingsOpen,
        isScholarshipModalOpen,
        setIsScholarshipModalOpen,
        masteredCards: user.masteredCards,
        markCardMastered,
        markCardLearning,
        studyMinutesToday: user.studyMinutesToday,
        addStudyMinutes,
        completedWarmups: user.completedWarmups,
        isSubjectWarmupCompletedToday,
        recordWarmupCompletion,
        completedLessons: user.completedLessons,
        toggleLessonCompleted,
        scheduleConfig,
        effectiveWeeklySchedule,
        updateNormalDaySlots,
        resetNormalSchedule,
        updateSchoolExamMode,
        personalFormulas,
        savePersonalFormula,
        updatePersonalFormula,
        deletePersonalFormula,
        exerciseHelperItems,
        saveToExerciseHelper,
        deleteExerciseHelperItem,
        clearExerciseHelperHistory,
        activeSecondsToday: todayAttendance.activeSeconds,
        requiredAttendanceSeconds: REQUIRED_ATTENDANCE_SECONDS,
        todayAttendance,
        attendanceRecords,
        nextSubjectCutoff: nextCutoffMemo,
        examResults,
        saveExamResult,
        schoolResults,
        updateSchoolResult,
        customFiles,
        customLessons,
        uploadCustomLibraryFile,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
