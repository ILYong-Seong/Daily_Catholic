import React, { useState } from 'react';
import { DailyGospel } from '../types';
import { BIBLE_READINGS } from '../data/catholicData';
import { playKoreanSpeech, stopSpeech } from '../utils/speech';

interface BibleTabProps {
  onStartJourneyWithGospel?: (gospel: DailyGospel) => void;
}

export const BibleTab: React.FC<BibleTabProps> = ({ onStartJourneyWithGospel }) => {
  const [selectedGospelId, setSelectedGospelId] = useState<string>(BIBLE_READINGS[0].id);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [copiedNotification, setCopiedNotification] = useState(false);

  const currentReading = BIBLE_READINGS.find((r) => r.id === selectedGospelId) || BIBLE_READINGS[0];

  const handleToggleAudio = () => {
    if (isPlayingAudio) {
      stopSpeech();
      setIsPlayingAudio(false);
    } else {
      setIsPlayingAudio(true);
      playKoreanSpeech(`${currentReading.title}. ${currentReading.reference}. ${currentReading.text}`, () => {
        setIsPlayingAudio(false);
      });
    }
  };

  const handleCopyScripture = () => {
    const text = `[한국 천주교회 공용 성경]\n${currentReading.title} (${currentReading.reference})\n\n${currentReading.text}\n\nAI Catholic Daily Companion`;
    navigator.clipboard?.writeText(text);
    setCopiedNotification(true);
    setTimeout(() => setCopiedNotification(false), 2000);
  };

  return (
    <div className="w-full flex flex-col gap-6 pb-28 animate-fade-in">
      {/* Header */}
      <div className="text-center pt-2">
        <span className="font-label-caps text-[12px] text-[#735c00] tracking-widest uppercase bg-[#efeeeb] px-3.5 py-1 rounded-full border border-[#c5c8b8]/30">
          한국 천주교회 공용 성경
        </span>
        <h1 className="font-liturgical-h1 text-[26px] text-[#3e5219] font-medium mt-1">
          말씀의 샘터
        </h1>
        <p className="font-body-ai text-[14px] text-[#45483c] mt-0.5">
          매일의 복음과 성경 말씀을 묵상하며 하느님의 음성을 듣습니다.
        </p>
      </div>

      {/* Reading Selector Horizontal Pills */}
      <div className="flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
        {BIBLE_READINGS.map((reading) => {
          const isSelected = reading.id === selectedGospelId;
          return (
            <button
              key={reading.id}
              onClick={() => {
                stopSpeech();
                setIsPlayingAudio(false);
                setSelectedGospelId(reading.id);
              }}
              className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                isSelected
                  ? 'bg-[#3e5219] text-white border-transparent shadow-xs'
                  : 'bg-[#efeeeb] text-[#50606f] border-[#c5c8b8]/40 hover:bg-[#e3e2e0]'
              }`}
            >
              {reading.title}
            </button>
          );
        })}
      </div>

      {/* Reading Detail Container */}
      <div className="w-full bg-[#ffffff] p-6 rounded-3xl border border-[#c5c8b8]/60 shadow-sm flex flex-col gap-4 relative paper-texture">
        <div className="flex items-center justify-between border-b border-[#efeeeb] pb-3">
          <div>
            <h2 className="font-liturgical-h1 text-[22px] text-[#3e5219]">
              {currentReading.title}
            </h2>
            <span className="text-xs font-semibold text-[#50606f]">
              {currentReading.reference}
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={handleToggleAudio}
              className={`p-2 rounded-full transition-all ${
                isPlayingAudio
                  ? 'bg-[#ba1a1a] text-white'
                  : 'bg-[#efeeeb] text-[#3e5219] hover:bg-[#e3e2e0]'
              }`}
              title={isPlayingAudio ? '낭독 정지' : '성경 낭독 듣기'}
            >
              <span className="material-symbols-outlined text-[18px]">
                {isPlayingAudio ? 'stop' : 'volume_up'}
              </span>
            </button>

            <button
              onClick={handleCopyScripture}
              className="p-2 rounded-full bg-[#efeeeb] text-[#50606f] hover:bg-[#e3e2e0] transition-colors"
              title="복사하기"
            >
              <span className="material-symbols-outlined text-[18px]">
                {copiedNotification ? 'check' : 'content_copy'}
              </span>
            </button>
          </div>
        </div>

        {/* Highlighted Passage */}
        <div className="bg-[#f4f3f0] p-4 rounded-2xl border border-[#c5c8b8]/40">
          <span className="text-[11px] font-bold text-[#735c00] uppercase tracking-wider block mb-1">
            ✦ 핵심 성구
          </span>
          <p className="font-body-reading text-[16px] text-[#1a1c1a] italic leading-relaxed font-semibold">
            {currentReading.highlightedPassage}
          </p>
        </div>

        {/* Full Scripture Text */}
        <div className="py-2">
          <p className="font-body-reading text-[17px] text-[#1a1c1a] leading-loose whitespace-pre-line">
            {currentReading.text}
          </p>
        </div>

        {/* Reflection Themes Chips */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#efeeeb]">
          <span className="text-[11px] font-semibold text-[#50606f] self-center mr-1">
            묵상 키워드:
          </span>
          {currentReading.reflectionThemes.map((theme, idx) => (
            <span
              key={idx}
              className="text-xs bg-[#efeeeb] text-[#3e5219] px-2.5 py-0.5 rounded-full font-medium"
            >
              #{theme}
            </span>
          ))}
        </div>

        {/* Start journey with this gospel */}
        {onStartJourneyWithGospel && (
          <button
            onClick={() => onStartJourneyWithGospel(currentReading)}
            className="w-full h-12 mt-2 bg-[#3e5219] text-white rounded-full text-xs font-semibold flex items-center justify-center gap-2 shadow-xs hover:bg-[#556b2f] transition-all"
          >
            <span className="material-symbols-outlined text-[16px]">self_improvement</span>
            <span>이 말씀으로 5분 묵상 여정 시작하기</span>
          </button>
        )}
      </div>
    </div>
  );
};
