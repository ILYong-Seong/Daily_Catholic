import React from 'react';
import { AppTab } from '../types';

interface BottomNavProps {
  currentTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentTab, onSelectTab }) => {
  const tabs: { id: AppTab; label: string; icon: string }[] = [
    { id: 'HOME', label: '홈', icon: 'home' },
    { id: 'BIBLE', label: '성경', icon: 'menu_book' },
    { id: 'GUIDE', label: '가이드', icon: 'auto_awesome' },
    { id: 'PROFILE', label: '프로필', icon: 'person' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 w-full z-40 pb-safe bg-[#faf9f6]/90 backdrop-blur-xl shadow-[0_-1px_8px_rgba(0,0,0,0.04)] border-t border-[#efeeeb]">
      <div className="max-w-md mx-auto flex justify-around items-center h-[76px] px-4">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`flex flex-col items-center justify-center gap-1 min-w-[56px] py-1.5 transition-all active:scale-95 ${
                isActive
                  ? 'text-[#3e5219] font-bold'
                  : 'text-[#50606f] hover:text-[#3e5219]'
              }`}
            >
              <span
                className="material-symbols-outlined text-[24px] transition-transform"
                style={isActive ? { fontVariationSettings: "'FILL' 1, 'wght' 600" } : {}}
              >
                {tab.icon}
              </span>
              <span className="font-label-caps text-[11px] tracking-wider font-semibold">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
