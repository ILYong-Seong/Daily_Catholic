import React from 'react';
import { JourneyDuration, JourneyMood } from '../types';

interface SpacePrepModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedDuration: JourneyDuration;
  onSelectDuration: (duration: JourneyDuration) => void;
  selectedMood: JourneyMood;
  onSelectMood: (mood: JourneyMood) => void;
  onStartJourney: () => void;
}

export const SpacePreparationModal: React.FC<SpacePrepModalProps> = ({
  isOpen,
  onClose,
  selectedDuration,
  onSelectDuration,
  selectedMood,
  onSelectMood,
  onStartJourney,
}) => {
  if (!isOpen) return null;

  const durationOptions: { duration: JourneyDuration; label: string }[] = [
    { duration: 1, label: '1-3분 (잠시 멈춤)' },
    { duration: 5, label: '5분 (표준 일일 성찰)' },
    { duration: 10, label: '10분 (깊은 렉시오 디비나)' },
  ];

  const moodOptions: JourneyMood[] = [
    '위로가 필요해요',
    '신앙으로 돌아가고 싶어요',
    '성경을 깊이 읽고 싶어요',
    '그저 듣고 싶어요',
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#faf9f6] flex flex-col justify-between items-center px-6 py-10 min-h-screen paper-texture">
      {/* Background soft ambient blur */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-30 z-0">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#d2eca2]/40 rounded-full blur-3xl mix-blend-multiply"></div>
        <div className="absolute top-1/2 -right-32 w-80 h-80 bg-[#d4e4f6]/40 rounded-full blur-3xl mix-blend-multiply"></div>
      </div>

      <div className="w-full max-w-sm flex flex-col items-center z-10 gap-5 relative my-auto">
        {/* Saint Portrait */}
        <div className="relative w-28 h-28 mb-2">
          <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#cba72f]/40 to-[#556b2f]/40 blur-md scale-105"></div>
          <img
            alt="St. Andrew Kim Dae-gon"
            className="w-full h-full object-cover rounded-full shadow-lg relative z-10 border-4 border-[#faf9f6] border-opacity-70"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBswKZYbTuLOxeZ8dSYojeOJ6TR0kaMsePbbuHNRnuE2Dv6qzgF1Z6o874nWM_AoQNaAtCMfFjx54ccPozK0B21FW2B3166_-WBAx3VTXvf7Eo2QPjNJx8R6TMMeghx5t804YOJ5bjhITZhaChtWaInJZPAEBCLeK1rs6LwFtQZSWBlj_8E06OzB9xiZN6hqNjJWLXwVRSY-fC5f2tR9HNgUihS1vSuQ-ErDQ2UNFFZ9AaSP7nFJagwYokMErUJm6LOBw"
          />
        </div>

        {/* Space Prep Intro */}
        <div className="text-center flex flex-col items-center gap-1.5 mb-1">
          <h2 className="font-liturgical-h1 text-[22px] text-[#3e5219] font-medium tracking-tight">
            공간 준비하기
          </h2>
          <p className="font-body-ai text-[15px] text-[#45483c] leading-relaxed max-w-xs">
            이 시간은 오롯이 당신을 위해 마련되었습니다. 평화로운 여정을 시작하기 위해 몇 가지 질문에 답해주세요.
          </p>
        </div>

        {/* Time Dedication */}
        <div className="w-full flex flex-col items-center gap-2.5">
          <span className="font-label-caps text-[12px] text-[#735c00] tracking-widest font-semibold uppercase">
            시간의 봉헌
          </span>
          <h3 className="font-liturgical-h1-mobile text-[19px] text-[#1a1c1a] font-medium text-center">
            오늘은 얼마만큼의 시간을 봉헌하시겠어요?
          </h3>

          <div className="flex flex-col w-full gap-2 mt-1">
            {durationOptions.map((opt) => {
              const isSelected = selectedDuration === opt.duration;
              return (
                <button
                  key={opt.duration}
                  onClick={() => onSelectDuration(opt.duration)}
                  className={`w-full h-[52px] px-5 rounded-2xl text-[15px] font-medium transition-all text-center flex items-center justify-center border active:scale-98 ${
                    isSelected
                      ? 'bg-[#d2eca2] text-[#131f00] border-[#b6d088] shadow-sm font-semibold'
                      : 'bg-[#f4f3f0]/90 text-[#45483c] border-transparent hover:bg-[#efeeeb]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Decorative Divider */}
        <div className="flex items-center justify-center w-full my-1 gap-3">
          <div className="h-[0.5px] w-20 bg-[#c5c8b8]"></div>
          <span className="text-[#cba72f] text-sm">✦</span>
          <div className="h-[0.5px] w-20 bg-[#c5c8b8]"></div>
        </div>

        {/* Mood/Intention Orientation */}
        <div className="w-full flex flex-col items-center gap-2.5">
          <span className="font-label-caps text-[12px] text-[#735c00] tracking-widest font-semibold uppercase">
            마음의 지향
          </span>
          <h3 className="font-liturgical-h1-mobile text-[19px] text-[#1a1c1a] font-medium text-center">
            어떤 마음으로 오셨나요?
          </h3>

          <div className="flex flex-col w-full gap-2 mt-1">
            {moodOptions.map((mood) => {
              const isSelected = selectedMood === mood;
              return (
                <button
                  key={mood}
                  onClick={() => onSelectMood(mood)}
                  className={`w-full h-[48px] px-5 rounded-full text-[15px] transition-all text-center flex items-center justify-center border active:scale-98 ${
                    isSelected
                      ? 'bg-[#d2eca2] text-[#131f00] border-[#b6d088] shadow-sm font-semibold'
                      : 'bg-[#f4f3f0]/90 text-[#45483c] border-transparent hover:bg-[#efeeeb]'
                  }`}
                >
                  {mood}
                </button>
              );
            })}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col w-full gap-2.5 mt-4">
          <button
            onClick={onStartJourney}
            className="w-full h-[56px] flex items-center justify-center gap-2 bg-[#3e5219] text-[#ffffff] rounded-full font-button-text text-[16px] font-medium shadow-md hover:shadow-lg transition-all active:scale-95 group"
          >
            <span>나만의 평화 여정 만들기</span>
            <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </button>

          <button
            onClick={onClose}
            className="w-full h-[48px] flex items-center justify-center text-[#50606f] font-button-text text-[15px] hover:text-[#1a1c1a] transition-colors"
          >
            지금은 건너뛰기
          </button>
        </div>
      </div>
    </div>
  );
};
