import React from 'react';
import { AppTab } from '../types';

interface HeaderProps {
  currentTab: AppTab;
  onOpenProfile?: () => void;
  onOpenSpacePrep?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentTab, onOpenProfile, onOpenSpacePrep }) => {
  const getTabTitle = () => {
    switch (currentTab) {
      case 'HOME':
        return '홈';
      case 'BIBLE':
        return '성경';
      case 'GUIDE':
        return '가이드';
      case 'PROFILE':
        return '프로필';
      default:
        return '홈';
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 w-full z-40 bg-[#faf9f6]/90 backdrop-blur-xl shadow-[0_1px_8px_rgba(0,0,0,0.04)] pt-safe transition-all">
      <div className="max-w-md mx-auto h-[64px] px-6 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <button 
            onClick={onOpenSpacePrep}
            title="공간 준비하기 열기"
            className="flex items-center gap-2 text-left group transition-transform active:scale-95"
          >
            <img
              alt="AI Catholic Daily Companion Logo"
              className="h-8 w-auto object-contain transition-transform group-hover:scale-105"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrN5g59lVb_IXHNF4J7D4RTqLa0UhbiNyc5zksVFi0b6B_GOVG9kgAvy30mq4UKFvKAki9PpQLxZDVWV-RtxuAfOc4K7u2lE9suKxoD2JSO1FGFziDPr0MuAKmECbuqgrlac-xkTZasOUKNXUY8Vh5xOJRmw093v1R_FfztwjInBqjebFUt3kLQj7977Xy5uy7Hc4Ql4wtbknNht8ng-hG0QtwgU8gINnmXQ4hg62RIDLB4KxbuR7H"
            />
            <span className="font-liturgical-h1-mobile text-[22px] font-medium text-[#3e5219] tracking-tight">
              {getTabTitle()}
            </span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenSpacePrep}
            className="text-xs px-2.5 py-1 rounded-full bg-[#efeeeb] text-[#50606f] hover:bg-[#e3e2e0] transition-colors font-medium flex items-center gap-1"
          >
            <span className="material-symbols-outlined text-[16px] text-[#cba72f]">spa</span>
            <span>여정 설정</span>
          </button>
          
          <button
            onClick={onOpenProfile}
            className="w-10 h-10 rounded-full overflow-hidden p-0.5 border-2 border-[#556b2f]/30 hover:border-[#556b2f] transition-all focus:outline-none"
            title="프로필 및 영적 일기"
          >
            <img
              alt="프로필"
              className="w-full h-full rounded-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCy4X9Rhtj2ylKzZEHxLAlBeVKYzNzD4bOOrCrbDeCK_QESCOy2ZFBLSlkKfCJiiZKUThuVf_TvSdNwU9l0ZJy-dXWOnYG7zx_ToAi-fTsQWXqtPLjg-CEyJV8-Ho71EkbhOVbXG7sWlTQNh1Lj6VJ8FIPqqpsqFQzSg7m5QthtNNQrkapQZ8Eob1U9XvMlnaqJhvJU5L4st3BvdKtZPoNTHDwJYlS7Gf0MiZQuPWFE7L02cKPD40afBsYkdW1Az2cUA"
            />
          </button>
        </div>
      </div>
    </header>
  );
};
