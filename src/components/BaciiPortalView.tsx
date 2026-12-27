import React from 'react';
import { useApp, BaciiSubTab } from '../context/AppContext';
import { ScheduleOverviewTab } from './bacii/ScheduleOverviewTab';
import { StudyTab } from './bacii/StudyTab';
import { VideoTab } from './bacii/VideoTab';
import { ExerciseHelperTab } from './bacii/ExerciseHelperTab';
import { ExamTab } from './bacii/ExamTab';
import { ProgressTab } from './bacii/ProgressTab';
import { SubjectId } from '../types';
import { playSanctuaryChime } from '../utils/sanctuaryEffects';

export const BaciiPortalView: React.FC = () => {
  const { baciiTab, setBaciiTab, setSelectedSubjectId } = useApp();

  const handleNavigateTab = (tab: BaciiSubTab, subjectId?: SubjectId) => {
    playSanctuaryChime('tab');
    if (subjectId) {
      setSelectedSubjectId(subjectId);
    }
    setBaciiTab(tab);
  };

  return (
    <div className="content-stage">
      <div key={baciiTab} className="page-enter">
        {baciiTab === 'schedule' && <ScheduleOverviewTab onNavigateTab={handleNavigateTab} />}
        {baciiTab === 'study' && <StudyTab onNavigateTab={handleNavigateTab} />}
        {baciiTab === 'video' && <VideoTab onNavigateTab={handleNavigateTab} />}
        {baciiTab === 'helper' && <ExerciseHelperTab />}
        {baciiTab === 'exam' && <ExamTab onNavigateTab={handleNavigateTab} />}
        {baciiTab === 'progress' && <ProgressTab onNavigateTab={handleNavigateTab} />}
      </div>
    </div>
  );
};
