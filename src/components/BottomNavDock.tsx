import React from 'react';
import { useApp, BaciiSubTab, MainPortal } from '../context/AppContext';
import { playSanctuaryChime } from '../utils/sanctuaryEffects';
import {
  Home,
  Calendar,
  BookOpen,
  Video,
  Sparkles,
  ClipboardCheck,
  TrendingUp,
} from 'lucide-react';

interface DockItem {
  id: string;
  portal: MainPortal;
  subTab?: BaciiSubTab;
  labelKm: string;
  labelEn: string;
  icon: React.ElementType;
}

const DOCK_ITEMS: DockItem[] = [
  { id: 'home', portal: 'dashboard', labelKm: 'ផ្ទាំងដើម', labelEn: 'Home', icon: Home },
  { id: 'schedule', portal: 'bacii', subTab: 'schedule', labelKm: 'កាលវិភាគ', labelEn: 'Schedule', icon: Calendar },
  { id: 'study', portal: 'bacii', subTab: 'study', labelKm: 'មេរៀន', labelEn: 'Lessons', icon: BookOpen },
  { id: 'video', portal: 'bacii', subTab: 'video', labelKm: 'វីដេអូ', labelEn: 'Video', icon: Video },
  { id: 'helper', portal: 'bacii', subTab: 'helper', labelKm: 'ជំនួយការ', labelEn: 'Exercise', icon: Sparkles },
  { id: 'exam', portal: 'bacii', subTab: 'exam', labelKm: 'ប្រឡង', labelEn: 'Exam', icon: ClipboardCheck },
  { id: 'progress', portal: 'bacii', subTab: 'progress', labelKm: 'វឌ្ឍនភាព', labelEn: 'Progress', icon: TrendingUp },
];

export const BottomNavDock: React.FC = () => {
  const { language, currentPortal, setCurrentPortal, baciiTab, setBaciiTab } = useApp();

  const activeIndex = DOCK_ITEMS.findIndex((item) =>
    item.subTab
      ? currentPortal === 'bacii' && baciiTab === item.subTab
      : currentPortal === item.portal
  );
  const safeIndex = activeIndex >= 0 ? activeIndex : 0;

  const handleSelect = (item: DockItem) => {
    playSanctuaryChime('tab');
    if (item.subTab) {
      setBaciiTab(item.subTab);
    }
    setCurrentPortal(item.portal);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      aria-label={language === 'km' ? 'របាររុករក' : 'Primary Navigation Dock'}
      className="dock-wrap print:hidden"
    >
      <div className="dock" role="tablist">
        <div
          className="dock-ind"
          style={{
            transform: `translateX(${safeIndex * 100}%)`,
          }}
          aria-hidden="true"
        />

        {DOCK_ITEMS.map((item, idx) => {
          const Icon = item.icon;
          const isActive = idx === safeIndex;

          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelect(item)}
              className={`dock-item group ${isActive ? 'active text-white' : ''}`}
            >
              <Icon
                className={`w-4 h-4 transition-transform duration-200 ${
                  isActive ? 'scale-110 text-white' : 'group-hover:scale-110'
                }`}
              />
              <span
                className={`text-[10px] leading-tight whitespace-nowrap transition-colors duration-150 ${
                  isActive ? 'font-bold text-white' : 'font-medium'
                }`}
              >
                {language === 'km' ? item.labelKm : item.labelEn}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNavDock;
