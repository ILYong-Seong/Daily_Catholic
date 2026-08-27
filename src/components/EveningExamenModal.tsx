import React, { useState } from 'react';

interface EveningExamenModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EveningExamenModal: React.FC<EveningExamenModalProps> = ({ isOpen, onClose }) => {
  const [isExamenActive, setIsExamenActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [examenNotes, setExamenNotes] = useState<string>('');

  if (!isOpen) return null;

  const examenSteps = [
    {
      step: 1,
      title: '하느님의 현존과 감사',
      subtitle: 'Gratitude',
      desc: '오늘 하루 나에게 베풀어주신 모든 은혜와 따뜻했던 순간들을 하나씩 떠올리며 감사드립니다.',
      prompt: '오늘 감사했던 일 한 가지는 무엇인가요?'
    },
    {
      step: 2,
      title: '성령의 빛 청원',
      subtitle: 'Petition',
      desc: '자신의 눈이 아닌 하느님의 사랑 가득한 시선으로 하루를 돌아볼 수 있는 지혜와 빛을 청합니다.',
      prompt: '주님, 제 마음에 진리의 빛을 비추어 주소서.'
    },
    {
      step: 3,
      title: '하루 검토 (의식 성찰)',
      subtitle: 'Review',
      desc: '아침부터 지금까지 만난 사람들, 나눈 말과 행동, 마음속에 일어났던 감정의 파도를 천천히 살핍니다.',
      prompt: '언제 주님과 가까웠고, 언제 흔들렸나요?'
    },
    {
      step: 4,
      title: '회개와 용서 청원',
      subtitle: 'Forgiveness',
      desc: '부족했던 점, 이웃에게 상처 주었던 말이나 이기심을 솔직히 인정하고 주님의 자비를 청합니다.',
      prompt: '주님, 제 부족함을 용서하시고 마음을 치유해 주소서.'
    },
    {
      step: 5,
      title: '내일을 위한 결심과 희망',
      subtitle: 'Resolution',
      desc: '새로운 내일을 하느님의 손에 맡겨 드리며, 더 큰 사랑으로 살아가겠다는 결심을 바칩니다.',
      prompt: '내일 더 사랑하며 살아가기 위한 작은 다짐을 세웁니다.'
    }
  ];

  const handleNextExamen = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    } else {
      setIsExamenActive(false);
      setCurrentStep(1);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#faf9f6] flex flex-col justify-between items-center px-6 py-10 min-h-screen paper-texture animate-fade-in">
      {/* Background ambient lighting */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-30 z-0">
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#3e5219]/20 rounded-full blur-3xl mix-blend-multiply"></div>
        <div className="absolute top-1/2 -right-32 w-80 h-80 bg-[#50606f]/20 rounded-full blur-3xl mix-blend-multiply"></div>
      </div>

      <div className="w-full max-w-sm flex flex-col items-center z-10 gap-5 relative my-auto">
        {!isExamenActive ? (
          <>
            {/* Saint Image with Ambient Glow */}
            <div className="relative w-32 h-32 mb-4">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-[#cba72f]/30 to-[#556b2f]/30 blur-md scale-105"></div>
              <img
                alt="St. Andrew Kim Dae-gon Profile"
                className="w-full h-full object-cover rounded-full shadow-lg relative z-10 border-4 border-[#faf9f6] border-opacity-50"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBswKZYbTuLOxeZ8dSYojeOJ6TR0kaMsePbbuHNRnuE2Dv6qzgF1Z6o874nWM_AoQNaAtCMfFjx54ccPozK0B21FW2B3166_-WBAx3VTXvf7Eo2QPjNJx8R6TMMeghx5t804YOJ5bjhITZhaChtWaInJZPAEBCLeK1rs6LwFtQZSWBlj_8E06OzB9xiZN6hqNjJWLXwVRSY-fC5f2tR9HNgUihS1vSuQ-ErDQ2UNFFZ9AaSP7nFJagwYokMErUJm6LOBw"
              />
            </div>

            {/* Header info */}
            <div className="flex flex-col items-center gap-2 mb-2 text-center">
              <span className="font-label-caps text-[12px] text-[#735c00] uppercase tracking-widest bg-[#e9e8e5] px-3 py-1 rounded-full shadow-xs">
                저녁 성찰
              </span>
              <h1 className="font-liturgical-h1-mobile text-[24px] text-[#3e5219]">
                마음을 뉘이는 밤
              </h1>
            </div>

            {/* Quote Card */}
            <div className="w-full relative px-4 py-8 mb-2">
              <div className="absolute inset-0 bg-[#f4f3f0] rounded-2xl shadow-xs mix-blend-multiply opacity-70 border border-[#c5c8b8]/30"></div>
              <p className="font-body-reading text-[17px] text-[#45483c] relative z-10 text-center leading-relaxed italic">
                "고단했던 마음에 주님의 평화를 덮어주는 시간입니다."
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col w-full gap-3 mt-4">
              <button
                onClick={() => setIsExamenActive(true)}
                className="w-full h-[56px] flex items-center justify-center gap-2 bg-[#3e5219] text-[#ffffff] rounded-full font-button-text text-[16px] shadow-md hover:shadow-lg transition-all active:scale-95 group"
              >
                <span className="material-symbols-outlined text-[20px] group-hover:rotate-12 transition-transform">
                  nights_stay
                </span>
                <span>저녁 의식성찰(Examen)로 비워내기</span>
              </button>

              <button
                onClick={onClose}
                className="w-full h-[56px] flex items-center justify-center gap-2 bg-transparent text-[#50606f] border border-[#c5c8b8] rounded-full font-button-text text-[16px] hover:bg-[#efeeeb] transition-colors active:scale-95"
              >
                오늘은 건너뛰기
              </button>
            </div>
          </>
        ) : (
          /* Step-by-step Examen Interactive Flow */
          <div className="w-full flex flex-col items-center gap-5 animate-fade-in text-center">
            <div className="flex items-center justify-between w-full">
              <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#efeeeb] text-[#3e5219]">
                이냐시오식 의식성찰 {currentStep} / 5
              </span>
              <button
                onClick={() => setIsExamenActive(false)}
                className="text-xs text-[#50606f] hover:text-[#1a1c1a]"
              >
                나가기
              </button>
            </div>

            <div className="flex flex-col items-center gap-1">
              <span className="text-xs font-bold text-[#735c00] uppercase tracking-wider">
                {examenSteps[currentStep - 1].subtitle}
              </span>
              <h2 className="font-liturgical-h1 text-[22px] text-[#3e5219]">
                {examenSteps[currentStep - 1].title}
              </h2>
            </div>

            <div className="w-full bg-[#f4f3f0] p-5 rounded-2xl border border-[#c5c8b8]/40 text-left">
              <p className="text-sm text-[#1a1c1a] leading-relaxed mb-3">
                {examenSteps[currentStep - 1].desc}
              </p>
              <div className="bg-white p-3 rounded-xl border border-[#c5c8b8]/30">
                <span className="text-xs font-semibold text-[#735c00] block mb-1">
                  ✦ 성찰의 질문
                </span>
                <p className="text-xs text-[#50606f] italic">
                  "{examenSteps[currentStep - 1].prompt}"
                </p>
              </div>
            </div>

            {/* Note taking input */}
            <div className="w-full text-left">
              <textarea
                value={examenNotes}
                onChange={(e) => setExamenNotes(e.target.value)}
                placeholder="잠시 떠오르는 생각을 메모해 보세요 (선택 사항)..."
                className="w-full h-24 p-3 rounded-xl bg-white border border-[#c5c8b8]/60 text-xs text-[#1a1c1a] resize-none outline-none focus:border-[#556b2f]"
              />
            </div>

            <button
              onClick={handleNextExamen}
              className="w-full h-[54px] flex items-center justify-center gap-2 bg-[#3e5219] text-white rounded-full font-button-text text-[15px] font-medium shadow-md hover:shadow-lg transition-all active:scale-95"
            >
              <span>{currentStep === 5 ? '의식성찰 봉헌 마치기' : '다음 단계로 나아가기'}</span>
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
