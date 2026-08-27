import React, { useState, useEffect } from 'react';
import { DailyGospel, JourneyDuration, JourneyMood, JourneyStep, PrayerIntention, SpiritualJournalEntry } from '../types';
import { playKoreanSpeech, stopSpeech } from '../utils/speech';

interface JourneyFlowModalProps {
  isOpen: boolean;
  onClose: () => void;
  gospel: DailyGospel;
  duration: JourneyDuration;
  mood: JourneyMood;
  intentions: PrayerIntention[];
  onPrayIntention: (id: string) => void;
  onSaveJournal: (entry: SpiritualJournalEntry) => void;
}

export const JourneyFlowModal: React.FC<JourneyFlowModalProps> = ({
  isOpen,
  onClose,
  gospel,
  duration,
  mood,
  intentions,
  onPrayIntention,
  onSaveJournal,
}) => {
  const [step, setStep] = useState<JourneyStep>('START');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [reflectionQuestion, setReflectionQuestion] = useState<string>('');
  const [userReflection, setUserReflection] = useState<string>('');
  const [isLoadingReflection, setIsLoadingReflection] = useState(false);
  const [generatedPrayer, setGeneratedPrayer] = useState<string>('');
  const [isLoadingPrayer, setIsLoadingPrayer] = useState(false);
  const [selectedIntentionIds, setSelectedIntentionIds] = useState<string[]>([]);
  const [breathePhase, setBreathePhase] = useState<'들숨 (들이마심)' | '멈춤 (평화)' | '날숨 (내쉼)'>('들숨 (들이마심)');
  const [copiedCard, setCopiedCard] = useState(false);

  // Breathing loop for START step
  useEffect(() => {
    if (!isOpen || step !== 'START') return;
    const interval = setInterval(() => {
      setBreathePhase((prev) => {
        if (prev === '들숨 (들이마심)') return '멈춤 (평화)';
        if (prev === '멈춤 (평화)') return '날숨 (내쉼)';
        return '들숨 (들이마심)';
      });
    }, 3000);
    return () => clearInterval(interval);
  }, [isOpen, step]);

  // Clean audio on unmount or step change
  useEffect(() => {
    stopSpeech();
    setIsPlayingAudio(false);
  }, [step, isOpen]);

  // Fetch AI Reflection Question when transitioning to REFLECTION
  const handleGoToReflection = async () => {
    setStep('REFLECTION');
    if (!reflectionQuestion) {
      setIsLoadingReflection(true);
      try {
        const res = await fetch('/api/journey/reflection', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            gospelReference: gospel.reference,
            gospelText: gospel.text,
            mood,
            durationMinutes: duration,
          }),
        });
        const data = await res.json();
        setReflectionQuestion(data.question || '오늘 복음의 말씀 속에서 당신의 마음을 울리는 단어나 주님의 음성은 무엇이었나요?');
      } catch (e) {
        console.error('Reflection fetch error:', e);
        setReflectionQuestion('오늘 복음 속에서 예수님께서 당신에게 건네시는 말씀에 귀 기울여 보세요. 지금 마음에 떠오르는 생각은 무엇인가요?');
      } finally {
        setIsLoadingReflection(false);
      }
    }
  };

  // Generate Personalized Prayer
  const handleGoToPrayer = async () => {
    setStep('PRAYER');
    setIsLoadingPrayer(true);
    try {
      const res = await fetch('/api/journey/prayer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userReflection: userReflection.trim() || `${mood}의 지향으로 주님의 평화를 청합니다.`,
          gospelReference: gospel.reference,
          mood,
        }),
      });
      const data = await res.json();
      setGeneratedPrayer(data.prayer || '주 예수님, 제 연약한 마음을 봉헌하오니 당신의 크신 평화로 저를 채워주소서. 아멘.');
    } catch (e) {
      console.error('Prayer fetch error:', e);
      setGeneratedPrayer(`사랑의 주님, 오늘 "${userReflection || mood}"의 마음을 당신 앞에 내려놓습니다. 폭풍우를 가라앉히신 주님의 평화가 제 삶에 머물게 하소서. 우리 주 예수 그리스도를 통하여 비나이다. 아멘.`);
    } finally {
      setIsLoadingPrayer(false);
    }
  };

  // Toggle intention selection & increment prayer count
  const handleToggleIntention = (id: string) => {
    if (selectedIntentionIds.includes(id)) {
      setSelectedIntentionIds(selectedIntentionIds.filter((item) => item !== id));
    } else {
      setSelectedIntentionIds([...selectedIntentionIds, id]);
      onPrayIntention(id);
    }
  };

  // Complete Journey & Save to Journal
  const handleCompleteJourney = () => {
    const journalEntry: SpiritualJournalEntry = {
      id: `journal-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      durationMinutes: duration,
      mood,
      gospelReference: gospel.reference,
      reflectionQuestion,
      userReflection,
      generatedPrayer,
      prayedIntentions: selectedIntentionIds,
      createdAt: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
    };
    onSaveJournal(journalEntry);
    setStep('COMPLETE');
  };

  const handleToggleAudio = (textToRead: string) => {
    if (isPlayingAudio) {
      stopSpeech();
      setIsPlayingAudio(false);
    } else {
      setIsPlayingAudio(true);
      playKoreanSpeech(textToRead, () => setIsPlayingAudio(false));
    }
  };

  const handleCopyCard = () => {
    const shareText = `[AI Catholic Daily Companion 성구 카드]\n\n"${gospel.highlightedPassage}"\n- ${gospel.reference}\n\n오늘 하루, 당신의 마음에 주님의 평화가 머물기를 기도합니다.`;
    navigator.clipboard?.writeText(shareText);
    setCopiedCard(true);
    setTimeout(() => setCopiedCard(false), 2000);
  };

  if (!isOpen) return null;

  const stepsList: JourneyStep[] = ['START', 'GOSPEL', 'REFLECTION', 'PRAYER', 'INTENTION', 'COMPLETE'];
  const currentStepIdx = stepsList.indexOf(step) + 1;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#faf9f6] flex flex-col justify-between items-center px-4 sm:px-6 py-6 min-h-screen paper-texture">
      {/* Top Header & Progress Bar */}
      <div className="w-full max-w-md flex flex-col gap-3 z-10 pt-safe">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#d2eca2] text-[#131f00]">
              {duration}분 여정
            </span>
            <span className="text-xs text-[#50606f] font-medium">
              단계 {currentStepIdx} / 6
            </span>
          </div>

          <button
            onClick={() => {
              stopSpeech();
              onClose();
            }}
            className="p-1.5 rounded-full text-[#50606f] hover:bg-[#efeeeb] transition-colors"
            title="닫기"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </div>

        {/* Progress Line */}
        <div className="w-full h-1.5 bg-[#efeeeb] rounded-full overflow-hidden flex">
          <div
            className="h-full bg-[#556b2f] transition-all duration-500 rounded-full"
            style={{ width: `${(currentStepIdx / 6) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Step Content Area */}
      <div className="w-full max-w-md flex-1 flex flex-col justify-center items-center py-6 z-10">
        {/* STEP 1: START (영적 준비) */}
        {step === 'START' && (
          <div className="w-full flex flex-col items-center text-center gap-6 animate-fade-in">
            <div className="flex flex-col items-center gap-2">
              <span className="font-label-caps text-[12px] text-[#735c00] tracking-widest font-semibold uppercase">
                Step 1. 영적 준비
              </span>
              <h2 className="font-liturgical-display text-[28px] text-[#3e5219]">
                고요히 숨을 고릅니다
              </h2>
              <p className="font-body-ai text-[15px] text-[#45483c]">
                복잡했던 생각과 세상의 소음을 잠시 내려놓고, 하느님의 현존 안으로 들어갑니다.
              </p>
            </div>

            {/* Breathing Animation Circle */}
            <div className="relative w-44 h-44 flex items-center justify-center my-4">
              <div className="absolute inset-0 rounded-full bg-[#d2eca2]/30 animate-breathe"></div>
              <div className="relative z-10 w-32 h-32 rounded-full bg-[#efeeeb] border-2 border-[#556b2f]/30 flex flex-col items-center justify-center shadow-inner p-4">
                <span className="material-symbols-outlined text-[28px] text-[#3e5219] mb-1">
                  air
                </span>
                <span className="text-xs font-semibold text-[#131f00] transition-all">
                  {breathePhase}
                </span>
              </div>
            </div>

            <div className="w-full bg-[#f4f3f0] p-4 rounded-2xl border border-[#c5c8b8]/40 text-left">
              <div className="flex items-center gap-2 mb-1">
                <span className="material-symbols-outlined text-[18px] text-[#735c00]">favorite</span>
                <span className="text-xs font-semibold text-[#735c00]">오늘의 마음 지향</span>
              </div>
              <p className="text-sm text-[#1a1c1a] font-medium">"{mood}"</p>
            </div>

            <button
              onClick={() => setStep('GOSPEL')}
              className="w-full h-[56px] flex items-center justify-center gap-2 bg-[#3e5219] text-[#ffffff] rounded-full font-button-text text-[16px] font-medium shadow-md hover:shadow-lg transition-all active:scale-95"
            >
              <span>말씀 경청하기 (복음)</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        )}

        {/* STEP 2: GOSPEL (말씀 경청) */}
        {step === 'GOSPEL' && (
          <div className="w-full flex flex-col items-center gap-5 animate-fade-in">
            <div className="text-center flex flex-col items-center gap-1">
              <span className="font-label-caps text-[12px] text-[#735c00] tracking-widest font-semibold uppercase">
                Step 2. 말씀 경청 (Lectio)
              </span>
              <h2 className="font-liturgical-h1 text-[24px] text-[#3e5219]">
                {gospel.title}
              </h2>
              <span className="text-xs font-medium text-[#50606f] bg-[#efeeeb] px-3 py-0.5 rounded-full">
                {gospel.reference}
              </span>
            </div>

            {/* Audio Reading Control */}
            <div className="w-full flex justify-end">
              <button
                onClick={() => handleToggleAudio(`${gospel.title}. ${gospel.reference}. ${gospel.text}`)}
                className={`flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-full transition-all border ${
                  isPlayingAudio
                    ? 'bg-[#ba1a1a] text-white border-transparent shadow-sm'
                    : 'bg-[#efeeeb] text-[#3e5219] border-[#c5c8b8]/40 hover:bg-[#e3e2e0]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">
                  {isPlayingAudio ? 'stop' : 'volume_up'}
                </span>
                <span>{isPlayingAudio ? '낭독 중지' : '말씀 낭독 듣기'}</span>
              </button>
            </div>

            {/* Highlighted Passage Callout */}
            <div className="w-full bg-[#d4e4f6]/40 p-4 rounded-2xl border border-[#b8c8da]/60">
              <span className="text-[11px] font-bold text-[#394857] uppercase tracking-wider block mb-1">
                ✦ 오늘의 핵심 구절
              </span>
              <p className="font-body-reading text-[17px] text-[#0d1d2a] italic leading-relaxed font-semibold">
                {gospel.highlightedPassage}
              </p>
            </div>

            {/* Scripture Full Body */}
            <div className="w-full max-h-64 overflow-y-auto bg-white/70 p-5 rounded-2xl border border-[#c5c8b8]/40 shadow-sm">
              <p className="font-body-reading text-[16px] text-[#1a1c1a] leading-relaxed whitespace-pre-line">
                {gospel.text}
              </p>
            </div>

            <button
              onClick={handleGoToReflection}
              className="w-full h-[56px] flex items-center justify-center gap-2 bg-[#3e5219] text-[#ffffff] rounded-full font-button-text text-[16px] font-medium shadow-md hover:shadow-lg transition-all active:scale-95 mt-2"
            >
              <span>내면 성찰로 나아가기</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        )}

        {/* STEP 3: REFLECTION (내면 성찰) */}
        {step === 'REFLECTION' && (
          <div className="w-full flex flex-col items-center gap-5 animate-fade-in">
            <div className="text-center flex flex-col items-center gap-1">
              <span className="font-label-caps text-[12px] text-[#735c00] tracking-widest font-semibold uppercase">
                Step 3. 내면 성찰 (Meditatio)
              </span>
              <h2 className="font-liturgical-h1 text-[24px] text-[#3e5219]">
                말씀을 마음에 새기다
              </h2>
            </div>

            {/* AI Reflection Question Card */}
            <div className="w-full bg-[#efeeeb] p-5 rounded-2xl border border-[#c5c8b8]/50 shadow-sm relative overflow-hidden">
              <div className="flex items-center gap-2 mb-2">
                <span className="material-symbols-outlined text-[18px] text-[#3e5219]">
                  auto_awesome
                </span>
                <span className="text-xs font-semibold text-[#3e5219]">
                  AI 묵상 가이드 질문
                </span>
              </div>

              {isLoadingReflection ? (
                <div className="py-4 flex items-center justify-center gap-2 text-sm text-[#50606f]">
                  <span className="material-symbols-outlined animate-spin text-[18px]">sync</span>
                  <span>묵상 질문을 묵상하며 엮어내는 중입니다...</span>
                </div>
              ) : (
                <p className="font-body-reading text-[16px] text-[#1a1c1a] leading-relaxed">
                  "{reflectionQuestion}"
                </p>
              )}
            </div>

            {/* Reflection Response Input */}
            <div className="w-full flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-[#50606f] flex items-center justify-between">
                <span>나의 솔직한 생각과 마음</span>
                <span className="text-[11px] text-[#75796b]">안전하게 보호됩니다</span>
              </label>
              <textarea
                value={userReflection}
                onChange={(e) => setUserReflection(e.target.value)}
                placeholder="예수님, 제 마음의 불안과 두려움을 당신께 고백합니다..."
                className="w-full h-32 p-4 rounded-2xl bg-white border border-[#c5c8b8]/60 focus:border-[#556b2f] outline-none text-sm text-[#1a1c1a] placeholder:text-[#75796b]/60 resize-none shadow-inner leading-relaxed"
              />
            </div>

            <button
              onClick={handleGoToPrayer}
              className="w-full h-[56px] flex items-center justify-center gap-2 bg-[#3e5219] text-[#ffffff] rounded-full font-button-text text-[16px] font-medium shadow-md hover:shadow-lg transition-all active:scale-95 mt-1"
            >
              <span>주님과 대화하기 (기도문 생성)</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        )}

        {/* STEP 4: PRAYER (주님과 대화) */}
        {step === 'PRAYER' && (
          <div className="w-full flex flex-col items-center gap-5 animate-fade-in">
            <div className="text-center flex flex-col items-center gap-1">
              <span className="font-label-caps text-[12px] text-[#735c00] tracking-widest font-semibold uppercase">
                Step 4. 주님과 대화 (Oratio)
              </span>
              <h2 className="font-liturgical-h1 text-[24px] text-[#3e5219]">
                오늘의 봉헌 기도문
              </h2>
            </div>

            {/* Audio Reading Control */}
            <div className="w-full flex justify-end">
              <button
                onClick={() => handleToggleAudio(generatedPrayer)}
                className={`flex items-center gap-1.5 text-xs px-3.5 py-1.5 rounded-full transition-all border ${
                  isPlayingAudio
                    ? 'bg-[#ba1a1a] text-white border-transparent shadow-sm'
                    : 'bg-[#efeeeb] text-[#3e5219] border-[#c5c8b8]/40 hover:bg-[#e3e2e0]'
                }`}
              >
                <span className="material-symbols-outlined text-[16px]">
                  {isPlayingAudio ? 'stop' : 'volume_up'}
                </span>
                <span>{isPlayingAudio ? '낭독 중지' : '소리 내어 함께 기도하기'}</span>
              </button>
            </div>

            {/* Generated Prayer Card */}
            <div className="w-full bg-[#f4f3f0] p-6 rounded-2xl border border-[#c5c8b8]/60 shadow-sm relative">
              <div className="text-center mb-3">
                <span className="text-[#cba72f] text-sm">✦ ✦ ✦</span>
              </div>

              {isLoadingPrayer ? (
                <div className="py-8 flex flex-col items-center justify-center gap-2 text-sm text-[#50606f]">
                  <span className="material-symbols-outlined animate-spin text-[24px] text-[#556b2f]">
                    sync
                  </span>
                  <span>성찰하신 마음을 담아 기도를 봉헌하는 중입니다...</span>
                </div>
              ) : (
                <p className="font-body-reading text-[16px] text-[#1a1c1a] leading-relaxed whitespace-pre-line text-center">
                  {generatedPrayer}
                </p>
              )}
            </div>

            <button
              onClick={() => setStep('INTENTION')}
              className="w-full h-[56px] flex items-center justify-center gap-2 bg-[#3e5219] text-[#ffffff] rounded-full font-button-text text-[16px] font-medium shadow-md hover:shadow-lg transition-all active:scale-95 mt-1"
            >
              <span>공동체 지향 기억하기</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        )}

        {/* STEP 5: INTENTION (공동체 기억) */}
        {step === 'INTENTION' && (
          <div className="w-full flex flex-col items-center gap-5 animate-fade-in">
            <div className="text-center flex flex-col items-center gap-1">
              <span className="font-label-caps text-[12px] text-[#735c00] tracking-widest font-semibold uppercase">
                Step 5. 공동체 기억 (Contemplatio)
              </span>
              <h2 className="font-liturgical-h1 text-[24px] text-[#3e5219]">
                함께 바치는 기도 지향
              </h2>
              <p className="font-body-ai text-[14px] text-[#45483c]">
                이웃과 교회를 기억하며 하느님께 청원의 기도를 올립니다.
              </p>
            </div>

            {/* Intentions List */}
            <div className="w-full flex flex-col gap-2.5 max-h-64 overflow-y-auto">
              {intentions.map((intent) => {
                const isSelected = selectedIntentionIds.includes(intent.id);
                return (
                  <button
                    key={intent.id}
                    onClick={() => handleToggleIntention(intent.id)}
                    className={`w-full p-3.5 rounded-2xl border text-left flex items-center justify-between transition-all active:scale-98 ${
                      isSelected
                        ? 'bg-[#d2eca2] border-[#b6d088] shadow-sm'
                        : 'bg-white/80 border-[#c5c8b8]/40 hover:bg-[#efeeeb]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 pr-2">
                      <span
                        className={`material-symbols-outlined text-[20px] transition-colors ${
                          isSelected ? 'text-[#3e5219]' : 'text-[#75796b]'
                        }`}
                        style={isSelected ? { fontVariationSettings: "'FILL' 1" } : {}}
                      >
                        {isSelected ? 'favorite' : 'favorite_border'}
                      </span>
                      <span className="text-sm font-medium text-[#1a1c1a] leading-snug">
                        {intent.content}
                      </span>
                    </div>

                    <span className="text-xs text-[#50606f] shrink-0 font-medium bg-black/5 px-2 py-0.5 rounded-full">
                      {intent.count + (isSelected ? 1 : 0)}회 기도
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              onClick={handleCompleteJourney}
              className="w-full h-[56px] flex items-center justify-center gap-2 bg-[#3e5219] text-[#ffffff] rounded-full font-button-text text-[16px] font-medium shadow-md hover:shadow-lg transition-all active:scale-95 mt-1"
            >
              <span>여정 봉헌하기 (완료)</span>
              <span className="material-symbols-outlined text-[18px]">check_circle</span>
            </button>
          </div>
        )}

        {/* STEP 6: COMPLETE (여정 봉헌 완료) */}
        {step === 'COMPLETE' && (
          <div className="w-full flex flex-col items-center text-center gap-5 animate-fade-in">
            {/* Eucharistic Blessing icon */}
            <div className="relative w-20 h-20 rounded-full bg-[#d2eca2] flex items-center justify-center shadow-lg border-2 border-[#b6d088]">
              <span className="material-symbols-outlined text-[36px] text-[#3e5219]" style={{ fontVariationSettings: "'FILL' 1" }}>
                verified
              </span>
            </div>

            <div className="flex flex-col items-center gap-1.5">
              <span className="font-label-caps text-[12px] text-[#735c00] tracking-widest font-semibold uppercase">
                봉헌 완료
              </span>
              <h2 className="font-liturgical-display text-[26px] text-[#3e5219]">
                평화가 당신과 함께
              </h2>
              <p className="font-body-ai text-[14px] text-[#45483c] max-w-xs">
                오늘의 {duration}분 여정이 하느님 앞에 오롯이 봉헌되었습니다. 영적 일기에 기록되었습니다.
              </p>
            </div>

            {/* Issued Holy Card (성구 카드) */}
            <div className="w-full bg-[#ffffff] p-5 rounded-3xl border border-[#cba72f]/40 shadow-md flex flex-col items-center gap-3 relative overflow-hidden paper-texture">
              <div className="absolute top-2 right-2 text-[#cba72f] text-xs">✦ 성구 카드</div>
              <span className="text-xs font-semibold text-[#50606f] bg-[#efeeeb] px-3 py-1 rounded-full">
                {gospel.reference}
              </span>
              <p className="font-body-reading text-[16px] text-[#1a1c1a] italic font-semibold leading-relaxed">
                "{gospel.highlightedPassage}"
              </p>
              <div className="w-12 h-[0.5px] bg-[#c5c8b8]"></div>
              <p className="text-xs text-[#50606f]">
                AI Catholic Daily Companion • {new Date().toLocaleDateString('ko-KR')}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col w-full gap-2.5 mt-2">
              <button
                onClick={handleCopyCard}
                className="w-full h-[48px] flex items-center justify-center gap-2 bg-[#efeeeb] text-[#3e5219] border border-[#c5c8b8]/60 rounded-full font-button-text text-sm hover:bg-[#e3e2e0] transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">
                  {copiedCard ? 'done' : 'share'}
                </span>
                <span>{copiedCard ? '성구 카드가 복사되었습니다!' : '오늘의 성구 카드 복사 및 공유'}</span>
              </button>

              <button
                onClick={() => {
                  stopSpeech();
                  onClose();
                }}
                className="w-full h-[56px] flex items-center justify-center gap-2 bg-[#3e5219] text-[#ffffff] rounded-full font-button-text text-[16px] font-medium shadow-md hover:shadow-lg transition-all active:scale-95"
              >
                <span>평화의 하루 보내기</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer step label */}
      <div className="w-full max-w-md text-center py-2 z-10">
        <span className="text-[11px] text-[#75796b] tracking-wider">
          Sacred Silence • 가톨릭 5분 영적 여정
        </span>
      </div>
    </div>
  );
};
