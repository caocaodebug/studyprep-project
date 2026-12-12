import { StudyLesson, SubjectId } from '../../types';
import { mathExtractedLessons } from './mathExtracted';
import { physicsExtractedLessons } from './physicsExtracted';
import { chemistryExtractedLessons } from './chemistryExtracted';
import { biologyExtractedLessons } from './biologyExtracted';
import { humanitiesExtractedLessons } from './humanitiesExtracted';

export * from './scheduleAndLibrary';
export { mathExtractedLessons } from './mathExtracted';
export { physicsExtractedLessons } from './physicsExtracted';
export { chemistryExtractedLessons } from './chemistryExtracted';
export { biologyExtractedLessons } from './biologyExtracted';
export { humanitiesExtractedLessons } from './humanitiesExtracted';

export const ALL_EXTRACTED_LESSONS: StudyLesson[] = [
  ...mathExtractedLessons,
  ...physicsExtractedLessons,
  ...chemistryExtractedLessons,
  ...biologyExtractedLessons,
  ...humanitiesExtractedLessons,
];

export function getLessonsBySubject(subjectId: SubjectId): StudyLesson[] {
  return ALL_EXTRACTED_LESSONS.filter((l) => l.subjectId === subjectId);
}
