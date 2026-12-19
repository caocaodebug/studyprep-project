import React from 'react';
import { useApp, BaciiSubTab } from '../context/AppContext';
import { ScheduleOverviewTab } from './bacii/ScheduleOverviewTab';
import { StudyTab } from './bacii/StudyTab';
import { ExerciseHelperTab } from './bacii/ExerciseHelperTab';
import { ExamTab } from './bacii/ExamTab';
import { ProgressTab } from './bacii/ProgressTab';
import { SubjectId } from '../types';
import {
  Calendar,
  BookOpen,
  Sparkles,
  ClipboardCheck,
  TrendingUp,
  Award,
} from 'lucide-react';

export const BaciiPortalView: React.FC = () => {
  const { language, t, baciiTab, setBaciiTab, setSelectedSubjectId } = useApp();

  const handleNavigateTab = (tab: BaciiSubTab, subjectId?: SubjectId) => {
    if (subjectId) {
      setSelectedSubjectId(subjectId);
    }
    setBaciiTab(tab);
  };

  // Dedicated navigation order: Schedule -> Study -> Helper -> Exam -> Progress
  const tabs: Array<{
    id: BaciiSubTab;
    labelKm: string;
    labelEn: string;
    icon: React.ElementType;
  }> = [
    { id: 'schedule', labelKm: 'កាលវិភាគសប្តាហ៍', labelEn: 'Schedule', icon: Calendar },
    { id: 'study', labelKm: 'មេរៀន & រូបមន្ត (Study)', labelEn: 'Study', icon: BookOpen },
    { id: 'helper', labelKm: 'ជំនួយលំហាត់ (Helper)', labelEn: 'Exercise Helper', icon: Sparkles },
    { id: 'exam', labelKm: 'ប្រឡង A4 (Exam)', labelEn: 'Exam', icon: ClipboardCheck },
    { id: 'progress', labelKm: 'លទ្ធផល (Progress)', labelEn: 'Progress', icon: TrendingUp },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-8 space-y-6">
      {/* Compact BACII Portal Header */}
      <div className="game-panel p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold theme-accent-text theme-accent-soft px-3.5 py-1 rounded-full">
            <Award className="w-3.5 h-3.5" />
            <span>
              {language === 'km'
                ? 'Portal ត្រៀមបាក់ឌុប · ៦ មុខវិជ្ជាស្នូល'
                : 'BACII Grade 12 Portal · 6 Core Subjects'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-khmer-heading font-bold leading-tight">
            <span className="aurora-text">{t.baciiPortalTitle}</span>
          </h1>
        </div>
      </div>

      {/* Portal Sub-Navigation Game Dock */}
      <div className="game-panel p-2 flex items-center gap-1.5 overflow-x-auto">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = baciiTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setBaciiTab(tab.id)}
              className={`relative px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-medium flex items-center gap-2 whitespace-nowrap shrink-0 transition-all duration-200 ${
                isActive
                  ? 'theme-accent-bg text-white font-semibold shadow-md -translate-y-0.5'
                  : 'theme-text-muted hover:bg-[var(--bg-muted)] hover:-translate-y-0.5'
              }`}
            >
              <Icon className={`w-4 h-4 ${isActive ? '' : 'theme-accent-text'}`} />
              <span>{language === 'km' ? tab.labelKm : tab.labelEn}</span>
            </button>
          );
        })}
      </div>

      {/* Active Sub-Tab Body with Pop-in Transition */}
      <div key={baciiTab} className="game-pop-in">
        {baciiTab === 'schedule' && <ScheduleOverviewTab onNavigateTab={handleNavigateTab} />}
        {baciiTab === 'study' && <StudyTab onNavigateTab={handleNavigateTab} />}
        {baciiTab === 'helper' && <ExerciseHelperTab />}
        {baciiTab === 'exam' && <ExamTab onNavigateTab={handleNavigateTab} />}
        {baciiTab === 'progress' && <ProgressTab />}
      </div>
    </div>
  );
};
