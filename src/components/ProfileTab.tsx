import React, { useState } from 'react';
import { SpiritualJournalEntry, PrayerIntention, CatholicPrayer } from '../types';

interface ProfileTabProps {
  journalEntries: SpiritualJournalEntry[];
  intentions: PrayerIntention[];
  prayers: CatholicPrayer[];
  onAddIntention: (content: string, category: PrayerIntention['category']) => void;
  onDeleteIntention: (id: string) => void;
}

export const ProfileTab: React.FC<ProfileTabProps> = ({
  journalEntries,
  intentions,
  prayers,
  onAddIntention,
  onDeleteIntention,
}) => {
  const [selectedJournal, setSelectedJournal] = useState<SpiritualJournalEntry | null>(null);
  const [newIntentionText, setNewIntentionText] = useState('');
  const [newIntentionCategory, setNewIntentionCategory] = useState<PrayerIntention['category']>('가족');
  const [isAddingIntention, setIsAddingIntention] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'JOURNAL' | 'INTENTIONS' | 'PRAYERS'>('JOURNAL');

  const handleCreateIntention = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newIntentionText.trim()) return;
    onAddIntention(newIntentionText.trim(), newIntentionCategory);
    setNewIntentionText('');
    setIsAddingIntention(false);
  };

  const totalMinutes = journalEntries.reduce((acc, curr) => acc + curr.durationMinutes, 25);
  const totalCompleted = journalEntries.length + 5; // Includes initial historical journeys

  return (
    <div className="w-full flex flex-col gap-6 pb-28 animate-fade-in">
      {/* Profile Header Card */}
      <div className="w-full bg-[#efeeeb] p-6 rounded-3xl border border-[#c5c8b8]/50 shadow-xs flex items-center gap-4">
        <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-[#556b2f] shrink-0">
          <img
            alt="User profile"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCCy4X9Rhtj2ylKzZEHxLAlBeVKYzNzD4bOOrCrbDeCK_QESCOy2ZFBLSlkKfCJiiZKUThuVf_TvSdNwU9l0ZJy-dXWOnYG7zx_ToAi-fTsQWXqtPLjg-CEyJV8-Ho71EkbhOVbXG7sWlTQNh1Lj6VJ8FIPqqpsqFQzSg7m5QthtNNQrkapQZ8Eob1U9XvMlnaqJhvJU5L4st3BvdKtZPoNTHDwJYlS7Gf0MiZQuPWFE7L02cKPD40afBsYkdW1Az2cUA"
          />
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h2 className="font-liturgical-h1 text-[20px] text-[#1a1c1a]">
              김 요한
            </h2>
            <span className="text-[10px] bg-[#d2eca2] text-[#131f00] font-bold px-2 py-0.5 rounded-full">
              세례 3년차
            </span>
          </div>
          <p className="text-xs text-[#50606f] mt-0.5">
            본당: 명동 주교좌 대성당 • 수호성인: 사도 요한
          </p>
          <span className="text-xs text-[#735c00] font-medium block mt-1">
            "주님 안에서 자라나는 평화의 순례자"
          </span>
        </div>
      </div>

      {/* Spiritual Progress Stats */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="bg-[#ffffff] p-3.5 rounded-2xl border border-[#c5c8b8]/40 shadow-xs text-center">
          <span className="text-xs text-[#50606f] block">연속 기도</span>
          <span className="font-liturgical-display text-[22px] text-[#3e5219] font-bold">
            7일
          </span>
          <span className="text-[10px] text-[#735c00] block">🔥 지속 중</span>
        </div>

        <div className="bg-[#ffffff] p-3.5 rounded-2xl border border-[#c5c8b8]/40 shadow-xs text-center">
          <span className="text-xs text-[#50606f] block">완료한 여정</span>
          <span className="font-liturgical-display text-[22px] text-[#3e5219] font-bold">
            {totalCompleted}회
          </span>
          <span className="text-[10px] text-[#50606f] block">누적 성찰</span>
        </div>

        <div className="bg-[#ffffff] p-3.5 rounded-2xl border border-[#c5c8b8]/40 shadow-xs text-center">
          <span className="text-xs text-[#50606f] block">봉헌 시간</span>
          <span className="font-liturgical-display text-[22px] text-[#3e5219] font-bold">
            {totalMinutes}분
          </span>
          <span className="text-[10px] text-[#50606f] block">하느님과 대화</span>
        </div>
      </div>

      {/* Sub-Tab Switcher */}
      <div className="flex bg-[#efeeeb] p-1 rounded-2xl">
        <button
          onClick={() => setActiveSubTab('JOURNAL')}
          className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all ${
            activeSubTab === 'JOURNAL'
              ? 'bg-white text-[#3e5219] shadow-xs'
              : 'text-[#50606f] hover:text-[#1a1c1a]'
          }`}
        >
          영적 일기 ({journalEntries.length})
        </button>

        <button
          onClick={() => setActiveSubTab('INTENTIONS')}
          className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all ${
            activeSubTab === 'INTENTIONS'
              ? 'bg-white text-[#3e5219] shadow-xs'
              : 'text-[#50606f] hover:text-[#1a1c1a]'
          }`}
        >
          기도 지향 관리 ({intentions.length})
        </button>

        <button
          onClick={() => setActiveSubTab('PRAYERS')}
          className={`flex-1 py-2 text-xs font-semibold rounded-xl transition-all ${
            activeSubTab === 'PRAYERS'
              ? 'bg-white text-[#3e5219] shadow-xs'
              : 'text-[#50606f] hover:text-[#1a1c1a]'
          }`}
        >
          기도문 서랍
        </button>
      </div>

      {/* TAB 1: SPIRITUAL JOURNAL */}
      {activeSubTab === 'JOURNAL' && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="font-liturgical-h1 text-[18px] text-[#1a1c1a]">
              나의 영적 일기 아카이브
            </h3>
            <span className="text-xs text-[#50606f]">AES-256 비공개 보관</span>
          </div>

          {journalEntries.length === 0 ? (
            <div className="bg-[#f4f3f0] p-8 rounded-2xl border border-[#c5c8b8]/40 text-center flex flex-col items-center gap-2">
              <span className="material-symbols-outlined text-[32px] text-[#50606f]">
                menu_book
              </span>
              <p className="text-sm text-[#45483c]">
                아직 기록된 영적 일기가 없습니다.
              </p>
              <p className="text-xs text-[#75796b]">
                오늘의 5분 여정을 완료하면 성찰과 기도가 자동으로 저장됩니다.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {journalEntries.map((entry) => (
                <button
                  key={entry.id}
                  onClick={() => setSelectedJournal(entry)}
                  className="w-full bg-white p-4 rounded-2xl border border-[#c5c8b8]/40 text-left hover:bg-[#f4f3f0] transition-all shadow-xs flex flex-col gap-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#3e5219]">
                      {entry.gospelReference}
                    </span>
                    <span className="text-[11px] text-[#50606f]">
                      {entry.date} • {entry.createdAt}
                    </span>
                  </div>

                  <span className="text-xs text-[#735c00] font-semibold">
                    지향: "{entry.mood}"
                  </span>

                  <p className="text-xs text-[#45483c] line-clamp-2 leading-relaxed">
                    {entry.userReflection || entry.generatedPrayer}
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: PRAYER INTENTIONS */}
      {activeSubTab === 'INTENTIONS' && (
        <div className="flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <h3 className="font-liturgical-h1 text-[18px] text-[#1a1c1a]">
              나와 공동체의 기도 지향
            </h3>
            <button
              onClick={() => setIsAddingIntention(!isAddingIntention)}
              className="text-xs bg-[#3e5219] text-white px-3 py-1.5 rounded-full font-semibold flex items-center gap-1 hover:bg-[#556b2f]"
            >
              <span className="material-symbols-outlined text-[14px]">add</span>
              <span>지향 등록</span>
            </button>
          </div>

          {isAddingIntention && (
            <form onSubmit={handleCreateIntention} className="bg-white p-4 rounded-2xl border border-[#c5c8b8] shadow-sm flex flex-col gap-3 animate-fade-in">
              <span className="text-xs font-bold text-[#3e5219]">새 기도 지향 작성</span>
              <input
                type="text"
                value={newIntentionText}
                onChange={(e) => setNewIntentionText(e.target.value)}
                placeholder="예: 수술을 앞둔 친구의 빠른 쾌유를 위하여..."
                className="w-full text-xs p-3 rounded-xl bg-[#f4f3f0] border border-[#c5c8b8]/60 outline-none focus:border-[#3e5219]"
                autoFocus
              />

              <div className="flex items-center gap-2">
                <span className="text-xs text-[#50606f]">카테고리:</span>
                {(['가족', '환우', '청년', '평화', '영적성장'] as PrayerIntention['category'][]).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setNewIntentionCategory(cat)}
                    className={`text-xs px-2.5 py-1 rounded-full border ${
                      newIntentionCategory === cat
                        ? 'bg-[#3e5219] text-white border-transparent'
                        : 'bg-[#efeeeb] text-[#50606f] border-[#c5c8b8]/40'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="flex justify-end gap-2 mt-1">
                <button
                  type="button"
                  onClick={() => setIsAddingIntention(false)}
                  className="px-3 py-1.5 text-xs text-[#50606f]"
                >
                  취소
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 bg-[#3e5219] text-white text-xs font-semibold rounded-full"
                >
                  저장하기
                </button>
              </div>
            </form>
          )}

          <div className="flex flex-col gap-2">
            {intentions.map((intent) => (
              <div
                key={intent.id}
                className="bg-white p-3.5 rounded-2xl border border-[#c5c8b8]/40 shadow-xs flex items-center justify-between"
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] font-bold bg-[#efeeeb] text-[#3e5219] px-2 py-0.5 rounded-full">
                    {intent.category}
                  </span>
                  <span className="text-xs font-medium text-[#1a1c1a]">
                    {intent.content}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs text-[#735c00] font-semibold">
                    {intent.count}회 기도됨
                  </span>
                  {intent.isUserCreated && (
                    <button
                      onClick={() => onDeleteIntention(intent.id)}
                      className="text-[#ba1a1a] p-1 rounded-full hover:bg-red-50"
                      title="삭제"
                    >
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: TRADITIONAL PRAYERS */}
      {activeSubTab === 'PRAYERS' && (
        <div className="flex flex-col gap-3">
          <h3 className="font-liturgical-h1 text-[18px] text-[#1a1c1a]">
            가톨릭 주요 공식 기도문
          </h3>
          <div className="flex flex-col gap-3">
            {prayers.map((prayer) => (
              <div key={prayer.id} className="bg-white p-4 rounded-2xl border border-[#c5c8b8]/40 shadow-xs flex flex-col gap-2">
                <div className="flex items-center justify-between border-b border-[#efeeeb] pb-2">
                  <span className="font-bold text-sm text-[#3e5219]">{prayer.title}</span>
                  <span className="text-[11px] text-[#735c00] bg-[#efeeeb] px-2 py-0.5 rounded-full">
                    {prayer.category}
                  </span>
                </div>
                <p className="font-body-reading text-xs text-[#1a1c1a] leading-relaxed whitespace-pre-line">
                  {prayer.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Journal Entry Detail Modal */}
      {selectedJournal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#faf9f6] rounded-3xl p-6 shadow-xl border border-[#c5c8b8] flex flex-col gap-4 max-h-[85vh] overflow-y-auto paper-texture">
            <div className="flex items-center justify-between border-b border-[#efeeeb] pb-3">
              <div>
                <span className="text-xs text-[#50606f]">{selectedJournal.date} • {selectedJournal.createdAt}</span>
                <h3 className="font-liturgical-h1 text-[20px] text-[#3e5219]">
                  {selectedJournal.gospelReference}
                </h3>
              </div>
              <button
                onClick={() => setSelectedJournal(null)}
                className="text-[#50606f] hover:text-[#1a1c1a]"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="bg-[#f4f3f0] p-3.5 rounded-xl border border-[#c5c8b8]/30">
              <span className="text-[11px] font-bold text-[#735c00] block mb-1">
                ✦ 묵상 질문
              </span>
              <p className="text-xs text-[#1a1c1a] italic">
                "{selectedJournal.reflectionQuestion || '오늘 복음 속 말씀에 귀 기울여 보세요.'}"
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-xs font-bold text-[#50606f]">나의 성찰 고백</span>
              <p className="text-xs text-[#1a1c1a] bg-white p-3.5 rounded-xl border border-[#c5c8b8]/40 leading-relaxed whitespace-pre-line">
                {selectedJournal.userReflection || '마음의 평화와 위로를 청하며 주님 앞에 침묵으로 머물렀습니다.'}
              </p>
            </div>

            <div className="space-y-1">
              <span className="text-xs font-bold text-[#50606f]">봉헌된 청원 기도문</span>
              <p className="font-body-reading text-xs text-[#1a1c1a] bg-[#d1e1f4]/30 p-3.5 rounded-xl border border-[#b8c8da]/60 leading-relaxed whitespace-pre-line">
                {selectedJournal.generatedPrayer}
              </p>
            </div>

            <button
              onClick={() => setSelectedJournal(null)}
              className="w-full h-11 bg-[#3e5219] text-white rounded-full text-xs font-semibold mt-2"
            >
              닫기
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
