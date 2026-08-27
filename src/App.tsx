import { useState, useEffect } from 'react';
import { AppTab, DailyGospel, JourneyDuration, JourneyMood, PrayerIntention, SpiritualJournalEntry } from './types';
import { TODAY_LITURGICAL, ST_ANDREW_KIM, TODAY_GOSPEL, INITIAL_INTENTIONS, CATHOLIC_PRAYERS } from './data/catholicData';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { SpacePreparationModal } from './components/SpacePreparationModal';
import { JourneyFlowModal } from './components/JourneyFlowModal';
import { EveningExamenModal } from './components/EveningExamenModal';
import { HomeTab } from './components/HomeTab';
import { BibleTab } from './components/BibleTab';
import { GuideTab } from './components/GuideTab';
import { ProfileTab } from './components/ProfileTab';

export default function App() {
  const [currentTab, setCurrentTab] = useState<AppTab>('HOME');
  const [isSpacePrepOpen, setIsSpacePrepOpen] = useState(false);
  const [isJourneyFlowOpen, setIsJourneyFlowOpen] = useState(false);
  const [isExamenOpen, setIsExamenOpen] = useState(false);

  const [selectedDuration, setSelectedDuration] = useState<JourneyDuration>(5);
  const [selectedMood, setSelectedMood] = useState<JourneyMood>('위로가 필요해요');
  const [activeGospel, setActiveGospel] = useState<DailyGospel>(TODAY_GOSPEL);

  // Local persistence for Prayer Intentions
  const [intentions, setIntentions] = useState<PrayerIntention[]>(() => {
    try {
      const saved = localStorage.getItem('catholic_companion_intentions');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return INITIAL_INTENTIONS;
  });

  // Local persistence for Spiritual Journal entries
  const [journalEntries, setJournalEntries] = useState<SpiritualJournalEntry[]>(() => {
    try {
      const saved = localStorage.getItem('catholic_companion_journal');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    return [
      {
        id: 'journal-seed-1',
        date: '2026-08-26',
        durationMinutes: 5,
        mood: '신앙으로 돌아가고 싶어요',
        gospelReference: '마태오 복음 8,23-27',
        reflectionQuestion: '최근 당신의 마음을 뒤흔드는 일상 속 풍랑이나 두려움은 무엇이었나요?',
        userReflection: '업무와 미래에 대한 불안으로 마음이 많이 흔들렸습니다. 예수님께서 제 배에 함께 계심을 잊고 있었습니다.',
        generatedPrayer: '평화의 주님, 제 연약한 믿음을 불쌍히 여기시고 마음의 풍랑을 잠재워 주소서. 우리 주 예수 그리스도를 통하여 비나이다. 아멘.',
        prayedIntentions: ['intent-1'],
        createdAt: '오후 09:30'
      }
    ];
  });

  // Save to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem('catholic_companion_intentions', JSON.stringify(intentions));
    } catch (e) {
      console.error(e);
    }
  }, [intentions]);

  useEffect(() => {
    try {
      localStorage.setItem('catholic_companion_journal', JSON.stringify(journalEntries));
    } catch (e) {
      console.error(e);
    }
  }, [journalEntries]);

  // Handlers
  const handleStartJourneyFromPrep = () => {
    setIsSpacePrepOpen(false);
    setIsJourneyFlowOpen(true);
  };

  const handleStartJourneyDirect = () => {
    setActiveGospel(TODAY_GOSPEL);
    setIsJourneyFlowOpen(true);
  };

  const handleStartJourneyWithGospel = (gospel: DailyGospel) => {
    setActiveGospel(gospel);
    setIsJourneyFlowOpen(true);
  };

  const handlePrayIntention = (id: string) => {
    setIntentions((prev) =>
      prev.map((intent) =>
        intent.id === id ? { ...intent, count: intent.count + 1 } : intent
      )
    );
  };

  const handleAddIntention = (content: string, category: PrayerIntention['category']) => {
    const newIntention: PrayerIntention = {
      id: `intent-${Date.now()}`,
      content,
      category,
      count: 1,
      isUserCreated: true,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setIntentions([newIntention, ...intentions]);
  };

  const handleDeleteIntention = (id: string) => {
    setIntentions(intentions.filter((i) => i.id !== id));
  };

  const handleSaveJournal = (entry: SpiritualJournalEntry) => {
    setJournalEntries([entry, ...journalEntries]);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-[#1a1c1a] relative flex flex-col items-center">
      {/* Top App Header */}
      <Header
        currentTab={currentTab}
        onOpenProfile={() => setCurrentTab('PROFILE')}
        onOpenSpacePrep={() => setIsSpacePrepOpen(true)}
      />

      {/* Main Screen Container (responsive mobile/tablet frame) */}
      <main className="w-full max-w-md px-6 pt-[74px] pb-6 flex-1 flex flex-col items-center">
        {currentTab === 'HOME' && (
          <HomeTab
            liturgical={TODAY_LITURGICAL}
            saint={ST_ANDREW_KIM}
            gospel={TODAY_GOSPEL}
            prayers={CATHOLIC_PRAYERS}
            selectedDuration={selectedDuration}
            onStartJourney={handleStartJourneyDirect}
            onOpenExamen={() => setIsExamenOpen(true)}
            onSelectPrayer={() => {}}
          />
        )}

        {currentTab === 'BIBLE' && (
          <BibleTab onStartJourneyWithGospel={handleStartJourneyWithGospel} />
        )}

        {currentTab === 'GUIDE' && <GuideTab />}

        {currentTab === 'PROFILE' && (
          <ProfileTab
            journalEntries={journalEntries}
            intentions={intentions}
            prayers={CATHOLIC_PRAYERS}
            onAddIntention={handleAddIntention}
            onDeleteIntention={handleDeleteIntention}
          />
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNav currentTab={currentTab} onSelectTab={(tab) => setCurrentTab(tab)} />

      {/* Space Preparation Modal */}
      <SpacePreparationModal
        isOpen={isSpacePrepOpen}
        onClose={() => setIsSpacePrepOpen(false)}
        selectedDuration={selectedDuration}
        onSelectDuration={setSelectedDuration}
        selectedMood={selectedMood}
        onSelectMood={setSelectedMood}
        onStartJourney={handleStartJourneyFromPrep}
      />

      {/* 5-Minute Journey UX Flow Modal */}
      <JourneyFlowModal
        isOpen={isJourneyFlowOpen}
        onClose={() => setIsJourneyFlowOpen(false)}
        gospel={activeGospel}
        duration={selectedDuration}
        mood={selectedMood}
        intentions={intentions}
        onPrayIntention={handlePrayIntention}
        onSaveJournal={handleSaveJournal}
      />

      {/* Evening Examen Modal */}
      <EveningExamenModal
        isOpen={isExamenOpen}
        onClose={() => setIsExamenOpen(false)}
      />
    </div>
  );
}
