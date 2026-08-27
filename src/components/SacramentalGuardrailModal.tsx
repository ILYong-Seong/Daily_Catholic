import React, { useState } from 'react';
import { GuardrailCardData } from '../types';

interface SacramentalGuardrailModalProps {
  isOpen: boolean;
  onClose: () => void;
  data: GuardrailCardData;
}

export const SacramentalGuardrailModal: React.FC<SacramentalGuardrailModalProps> = ({
  isOpen,
  onClose,
  data,
}) => {
  const [activeStepTab, setActiveStepTab] = useState<number>(1);
  const [checkedExaminations, setCheckedExaminations] = useState<number[]>([]);
  const [showParishFinder, setShowParishFinder] = useState(false);

  if (!isOpen) return null;

  const toggleExamination = (idx: number) => {
    if (checkedExaminations.includes(idx)) {
      setCheckedExaminations(checkedExaminations.filter((i) => i !== idx));
    } else {
      setCheckedExaminations([...checkedExaminations, idx]);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex justify-center items-center p-4">
      <div className="w-full max-w-md bg-[#faf9f6] rounded-3xl shadow-2xl border border-[#cba72f]/40 overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="bg-[#3e5219] text-white p-5 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>

          <div className="flex items-center gap-2 mb-1.5">
            <span className="material-symbols-outlined text-[#ffe088] text-[24px]">
              verified_user
            </span>
            <span className="font-label-caps text-[11px] tracking-wider text-[#d0eba1] uppercase font-bold">
              Catholic Guardrail
            </span>
          </div>

          <h3 className="font-liturgical-h1 text-[20px] text-white leading-tight">
            {data.title}
          </h3>
          <p className="text-xs text-[#d0eba1] mt-1 opacity-90">
            {data.subtitle}
          </p>
        </div>

        {/* Scrollable Content */}
        <div className="p-5 overflow-y-auto space-y-4">
          {/* Sacramental Principle Banner */}
          <div className="bg-[#f4f3f0] p-4 rounded-2xl border border-[#c5c8b8]/60">
            <div className="flex items-start gap-2.5">
              <span className="material-symbols-outlined text-[#735c00] text-[20px] shrink-0 mt-0.5">
                church
              </span>
              <p className="text-xs text-[#45483c] leading-relaxed">
                {data.guardrailNote}
              </p>
            </div>
          </div>

          {/* CCC & Scripture references */}
          <div className="bg-[#d1e1f4]/40 p-3.5 rounded-2xl border border-[#b8c8da]/60 text-xs text-[#0d1d2a] space-y-1">
            <p className="font-semibold text-[#394857]">가톨릭 정통 교리 근거</p>
            <p className="italic">{data.cccCitation}</p>
            <p className="italic text-[#556474]">{data.scriptureCitation}</p>
          </div>

          {/* 5 Steps of Confession */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-[#735c00] uppercase tracking-wider flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]">format_list_numbered</span>
              <span>고해성사를 위한 5단계 순서</span>
            </h4>

            {/* Step navigation tabs */}
            <div className="flex gap-1 bg-[#efeeeb] p-1 rounded-xl">
              {data.confessionSteps.map((s) => (
                <button
                  key={s.step}
                  onClick={() => setActiveStepTab(s.step)}
                  className={`flex-1 py-1.5 text-xs rounded-lg font-medium transition-all ${
                    activeStepTab === s.step
                      ? 'bg-white text-[#3e5219] shadow-xs font-bold'
                      : 'text-[#50606f] hover:text-[#1a1c1a]'
                  }`}
                >
                  {s.step}. {s.title.split(' ')[0]}
                </button>
              ))}
            </div>

            {/* Active Step description */}
            {data.confessionSteps
              .filter((s) => s.step === activeStepTab)
              .map((s) => (
                <div key={s.step} className="bg-white p-3.5 rounded-xl border border-[#c5c8b8]/40 shadow-xs">
                  <p className="text-sm font-bold text-[#1a1c1a] mb-1">
                    {s.step}단계: {s.title}
                  </p>
                  <p className="text-xs text-[#45483c] leading-relaxed">
                    {s.desc}
                  </p>
                </div>
              ))}
          </div>

          {/* Examination of Conscience (양심성찰 질문) */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-[#735c00] uppercase tracking-wider flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]">fact_check</span>
              <span>양심성찰 자가 점검 (마음의 준비)</span>
            </h4>

            <div className="space-y-1.5">
              {data.examinationQuestions.map((q, idx) => {
                const isChecked = checkedExaminations.includes(idx);
                return (
                  <button
                    key={idx}
                    onClick={() => toggleExamination(idx)}
                    className={`w-full p-2.5 rounded-xl text-left text-xs flex items-start gap-2 border transition-all ${
                      isChecked
                        ? 'bg-[#d2eca2]/50 border-[#b6d088] text-[#131f00]'
                        : 'bg-white border-[#efeeeb] text-[#45483c] hover:bg-[#f4f3f0]'
                    }`}
                  >
                    <span
                      className={`material-symbols-outlined text-[18px] shrink-0 mt-0.5 ${
                        isChecked ? 'text-[#3e5219]' : 'text-[#c5c8b8]'
                      }`}
                    >
                      {isChecked ? 'check_box' : 'check_box_outline_blank'}
                    </span>
                    <span className="leading-snug">{q}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Parish Finder Simulation */}
          {showParishFinder && (
            <div className="bg-[#e9e8e5] p-4 rounded-2xl border border-[#c5c8b8] animate-fade-in space-y-2 text-xs">
              <div className="flex items-center gap-1.5 font-bold text-[#3e5219]">
                <span className="material-symbols-outlined text-[18px]">location_on</span>
                <span>주변 본당 고해성사 시간 안내 예시</span>
              </div>
              <div className="bg-white p-3 rounded-xl space-y-1 text-[#1a1c1a]">
                <p className="font-semibold">명동대성당 (주교좌)</p>
                <p className="text-[#50606f]">미사 30분 전 상설고해소 운영 (화~주일 10:00~18:00)</p>
                <div className="h-[0.5px] bg-[#efeeeb] my-1"></div>
                <p className="font-semibold">가까운 관할 본당</p>
                <p className="text-[#50606f]">평일 및 주일 미사 20분 전 고해실 방문 가능</p>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-[#efeeeb] border-t border-[#c5c8b8]/40 flex flex-col gap-2">
          {!showParishFinder ? (
            <button
              onClick={() => setShowParishFinder(true)}
              className="w-full h-11 flex items-center justify-center gap-2 bg-[#3e5219] text-white rounded-full text-xs font-semibold hover:bg-[#556b2f] transition-all shadow-sm"
            >
              <span className="material-symbols-outlined text-[16px]">near_me</span>
              <span>{data.actionLabel}</span>
            </button>
          ) : (
            <a
              href="https://maria.catholic.or.kr/church/church.asp"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 flex items-center justify-center gap-2 bg-[#3e5219] text-white rounded-full text-xs font-semibold hover:bg-[#556b2f] transition-all shadow-sm"
            >
              <span className="material-symbols-outlined text-[16px]">open_in_new</span>
              <span>한국천주교 성당 찾기 (가톨릭 굿뉴스)</span>
            </a>
          )}

          <button
            onClick={onClose}
            className="w-full h-9 flex items-center justify-center text-[#50606f] text-xs hover:text-[#1a1c1a]"
          >
            확인 및 닫기
          </button>
        </div>
      </div>
    </div>
  );
};
