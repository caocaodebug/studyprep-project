import React from 'react';
import { useApp, BaciiSubTab } from '../context/AppContext';
import { ScheduleOverviewTab } from './bacii/ScheduleOverviewTab';
import { StudyTab } from './bacii/StudyTab';
import { ExerciseHelperTab } from './bacii/ExerciseHelperTab';
import { ExamTab } from './bacii/ExamTab';
import { ProgressTab } from './bacii/ProgressTab';
import { SubjectId } from '../types';
import { playSanctuaryChime } from '../utils/sanctuaryEffects';
import {
  Calendar,
  BookOpen,
  Sparkles,
  ClipboardCheck,
  TrendingUp,
  Award,
} from 'lucide-react';

export const BaciiPortalView: React.FC = () => {
  const { language, t, baciiTab, setBaciiTab, setSelectedSubjectId, completedLessons } = useApp();

  const handleNavigateTab = (tab: BaciiSubTab, subjectId?: SubjectId) => {
    playSanctuaryChime('tab');
    if (subjectId) {
      setSelectedSubjectId(subjectId);
    }
    setBaciiTab(tab);
  };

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
      {/* Stepped Ledger Crest + Sub-Navigation Dock */}
      <div className="ledger-card">
        <div className="ledger-header flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-2xl font-khmer-heading font-bold truncate">
                {t.baciiPortalTitle}
              </h1>
              <p className="text-[11px] opacity-80 truncate">
                {language === 'km'
                  ? `ថ្នាក់ទី១២ · ៦ មុខវិជ្ជា · បានរៀនរួច ${completedLessons.length} មេរៀន`
                  : `Grade 12 Sanctuary · 6 Core Subjects · ${completedLessons.length} Lessons Completed`}
              </p>
            </div>
          </div>
        </div>

        <div className="p-2.5 flex items-center gap-1.5 overflow-x-auto bg-[var(--bg-surface)]">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = baciiTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  playSanctuaryChime('tab');
                  setBaciiTab(tab.id);
                }}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium flex items-center gap-2 whitespace-nowrap shrink-0 transition-all duration-200 ${
                  isActive
                    ? 'theme-accent-bg text-white font-semibold shadow-sm'
                    : 'theme-text-muted hover:bg-[var(--bg-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? '' : 'theme-accent-text'}`} />
                <span>{language === 'km' ? tab.labelKm : tab.labelEn}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Sub-Tab Body */}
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
