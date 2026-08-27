import React, { useState } from 'react';
import { LiturgicalCalendar, Saint, DailyGospel, CatholicPrayer, JourneyDuration } from '../types';

interface HomeTabProps {
  liturgical: LiturgicalCalendar;
  saint: Saint;
  gospel: DailyGospel;
  prayers: CatholicPrayer[];
  selectedDuration: JourneyDuration;
  onStartJourney: () => void;
  onOpenExamen: () => void;
  onSelectPrayer: (prayer: CatholicPrayer) => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  liturgical,
  saint,
  gospel,
  prayers,
  selectedDuration,
  onStartJourney,
  onOpenExamen,
  onSelectPrayer,
}) => {
  const [activePrayerModal, setActivePrayerModal] = useState<CatholicPrayer | null>(null);

  const morningPrayer = prayers.find((p) => p.category === '아침') || prayers[0];
  const rosaryPrayer = prayers.find((p) => p.category === '묵주기도') || prayers[1];

  return (
    <div className="w-full flex flex-col items-center gap-6 pb-24 animate-fade-in">
      {/* Liturgical Period Header */}
      <div className="flex flex-col items-center gap-2 pt-2 text-center">
        <span className="font-label-caps text-[12px] text-[#735c00] tracking-widest uppercase bg-[#efeeeb] px-3.5 py-1 rounded-full shadow-xs border border-[#c5c8b8]/30">
          {liturgical.season}
        </span>
        <h1 className="font-liturgical-h1 text-[26px] sm:text-[28px] text-[#3e5219] font-medium tracking-tight">
          {liturgical.weekName}
        </h1>
      </div>

      {/* Hero Card with St. Andrew Kim Background */}
      <div className="w-full relative rounded-3xl overflow-hidden shadow-md border border-[#c5c8b8]/40 bg-[#efeeeb]">
        <div className="relative h-64 w-full">
          <img
            alt={saint.name}
            className="w-full h-full object-cover object-top opacity-70 filter contrast-105"
            src={saint.imageUrl}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#faf9f6] via-[#faf9f6]/70 to-transparent"></div>
          
          <div className="absolute inset-0 p-6 flex flex-col justify-end">
            <p className="font-liturgical-h1-mobile text-[19px] text-[#1a1c1a] font-medium leading-snug mb-2">
              "{saint.quote}"
            </p>
            <p className="font-body-ai text-[14px] text-[#45483c] leading-relaxed">
              {saint.modernApplication || '소음에서 잠시 벗어나 보세요. 오늘의 복음과 성찰이 준비되었습니다.'}
            </p>
          </div>
        </div>
      </div>

      {/* Main Journey CTA Button */}
      <button
        onClick={onStartJourney}
        className="w-full h-[56px] flex items-center justify-center gap-2 bg-[#3e5219] text-[#ffffff] rounded-full font-button-text text-[16px] font-medium shadow-md hover:shadow-lg transition-all active:scale-95 group"
      >
        <span>오늘의 {selectedDuration}분 여정 시작하기</span>
        <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">
          arrow_forward
        </span>
      </button>

      {/* Decorative Divider */}
      <div className="flex items-center justify-center w-full my-1 gap-3">
        <div className="h-[0.5px] w-16 bg-[#c5c8b8]"></div>
        <div className="w-2 h-2 rounded-full bg-[#cba72f]"></div>
        <div className="h-[0.5px] w-16 bg-[#c5c8b8]"></div>
      </div>

      {/* Today's Prayers Section */}
      <div className="w-full flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <h2 className="font-liturgical-h1-mobile text-[20px] text-[#1a1c1a] font-medium">
            오늘의 기도
          </h2>
          <span className="material-symbols-outlined text-[#cba72f] text-[20px]">
            wb_sunny
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {/* Morning Prayer Card */}
          <button
            onClick={() => setActivePrayerModal(morningPrayer)}
            className="bg-[#f4f3f0] p-4 rounded-2xl border border-[#c5c8b8]/40 text-left flex flex-col justify-between h-32 hover:bg-[#efeeeb] transition-all active:scale-98 shadow-xs"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[11px] font-bold text-[#735c00] uppercase tracking-wider block">
                  {morningPrayer.category}
                </span>
                <h3 className="text-sm font-semibold text-[#1a1c1a] mt-0.5">
                  {morningPrayer.title}
                </h3>
              </div>
              <span className="material-symbols-outlined text-[#c5c8b8] text-[20px]">
                wb_twilight
              </span>
            </div>

            <div className="flex items-center text-xs font-semibold text-[#3e5219] gap-0.5">
              <span>시작하기</span>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            </div>
          </button>

          {/* Rosary / Evening Prayer Card */}
          <button
            onClick={() => setActivePrayerModal(rosaryPrayer)}
            className="bg-[#f4f3f0] p-4 rounded-2xl border border-[#c5c8b8]/40 text-left flex flex-col justify-between h-32 hover:bg-[#efeeeb] transition-all active:scale-98 shadow-xs"
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-[11px] font-bold text-[#50606f] uppercase tracking-wider block">
                  {rosaryPrayer.category}
                </span>
                <h3 className="text-sm font-semibold text-[#1a1c1a] mt-0.5">
                  {rosaryPrayer.title}
                </h3>
              </div>
              <span className="material-symbols-outlined text-[#c5c8b8] text-[20px]">
                radio_button_checked
              </span>
            </div>

            <div className="flex items-center text-xs font-semibold text-[#50606f] gap-0.5">
              <span>이어하기</span>
              <span className="material-symbols-outlined text-[14px]">chevron_right</span>
            </div>
          </button>
        </div>
      </div>

      {/* AI Guide Reflection Card */}
      <div className="w-full bg-[#d1e1f4]/30 p-5 rounded-3xl border border-[#b8c8da]/60 shadow-xs relative overflow-hidden">
        <div className="flex items-center gap-2 mb-2.5">
          <div className="w-7 h-7 rounded-full bg-[#50606f] text-white flex items-center justify-center">
            <span className="material-symbols-outlined text-[16px]">smart_toy</span>
          </div>
          <span className="text-xs font-bold text-[#394857]">AI 가이드의 성찰</span>
        </div>

        <p className="font-body-reading text-[15px] text-[#0d1d2a] italic leading-relaxed">
          "{gospel.keyMessage}"
        </p>
      </div>

      {/* Evening Examen Entry Banner */}
      <div className="w-full bg-[#2f312f] text-white p-5 rounded-3xl shadow-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-[#ffe088] text-[26px]">
            nights_stay
          </span>
          <div>
            <h3 className="text-sm font-bold text-white">저녁 의식성찰 (Examen)</h3>
            <p className="text-xs text-[#c5c8b8]">하루를 주님의 평화로 마무리하세요</p>
          </div>
        </div>

        <button
          onClick={onOpenExamen}
          className="px-4 py-2 rounded-full bg-[#556b2f] text-white text-xs font-semibold hover:bg-[#3e5219] transition-all"
        >
          시작하기
        </button>
      </div>

      {/* Prayer Modal View */}
      {activePrayerModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#faf9f6] rounded-3xl p-6 shadow-xl border border-[#c5c8b8]/60 space-y-4">
            <div className="flex items-center justify-between border-b border-[#efeeeb] pb-3">
              <span className="font-liturgical-h1 text-[20px] text-[#3e5219]">
                {activePrayerModal.title}
              </span>
              <button
                onClick={() => setActivePrayerModal(null)}
                className="text-[#50606f] hover:text-[#1a1c1a]"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <p className="font-body-reading text-[15px] text-[#1a1c1a] leading-relaxed whitespace-pre-line">
              {activePrayerModal.text}
            </p>

            <button
              onClick={() => setActivePrayerModal(null)}
              className="w-full h-11 bg-[#3e5219] text-white rounded-full text-xs font-semibold"
            >
              아멘 (기도 마침)
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
