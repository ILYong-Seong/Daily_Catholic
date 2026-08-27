import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, GuardrailCardData } from '../types';
import { SACRAMENTAL_GUARDRAIL_DATA } from '../data/catholicData';
import { SacramentalGuardrailModal } from './SacramentalGuardrailModal';

interface GuideTabProps {
  onOpenSacramentalModal?: () => void;
}

export const GuideTab: React.FC<GuideTabProps> = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-initial',
      sender: 'assistant',
      text: '평화가 함께하기를. 오늘 당신의 영적 여정을 어떻게 도와드릴까요?',
      timestamp: '방금 전',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGuardrailModalOpen, setIsGuardrailModalOpen] = useState(false);
  const [modalGuardrailData, setModalGuardrailData] = useState<GuardrailCardData>(SACRAMENTAL_GUARDRAIL_DATA);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestionChips = [
    '단식 규정은?',
    '십자성호 긋는 법?',
    '사순 시기의 의미?',
    '고해성사 준비는 어떻게 하나요?',
    '제가 지은 죄를 고백하고 용서받고 싶어요',
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend?: string) => {
    const message = (textToSend || inputText).trim();
    if (!message || isLoading) return;

    setInputText('');

    // Add user message
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: message,
      timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const res = await fetch('/api/guide/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();

      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'assistant',
        text: data.text,
        timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
        guardrailTriggered: data.guardrailTriggered,
        guardrailData: data.guardrailTriggered ? SACRAMENTAL_GUARDRAIL_DATA : undefined,
        references: data.references,
        suggestedQuestions: data.suggestedQuestions,
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Chat guide error:', err);
      const fallbackMsg: ChatMessage = {
        id: `bot-fallback-${Date.now()}`,
        sender: 'assistant',
        text: '평화가 함께하기를. [가톨릭 교리서 CCC 2559]에 따르면 기도는 하느님과의 대화입니다. 신앙에 관해 궁금한 점을 언제든 편안히 물어보세요.',
        timestamp: new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full flex flex-col min-h-[calc(100vh-140px)] pb-36 animate-fade-in relative">
      {/* Header Area from Stitch UI */}
      <div className="pt-4 pb-6 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-full bg-[#efeeeb] flex items-center justify-center mb-3 shadow-xs relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#3e5219]/10 to-transparent"></div>
          <span
            className="material-symbols-outlined text-[#3e5219] text-3xl z-10"
            style={{ fontVariationSettings: "'FILL' 1" }}
          >
            auto_awesome
          </span>
        </div>
        <h1 className="font-liturgical-display text-[30px] text-[#1a1c1a] mb-1">
          영적 가이드
        </h1>
        <p className="font-body-ai text-[14px] text-[#45483c] max-w-sm">
          신앙, 전통에 대해 질문하거나 영적 지도를 구하세요.
        </p>
      </div>

      {/* Chat Messages Stream */}
      <div className="flex-1 flex flex-col gap-4 px-1">
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              className={`flex gap-3 items-end ${isUser ? 'justify-end' : 'justify-start'}`}
            >
              {!isUser && (
                <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 shadow-xs border border-[#c5c8b8]/40">
                  <img
                    alt="St. Andrew Kim Dae-gon"
                    className="w-full h-full object-cover"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB7W163MS8ZxsD0ZsghldhrIynHVGXRMUQixkWLzpbA4ba-L37-TsRncpafNMS6Q43ZcJCrqUsmq40UEXdhAx6XHPd2Mnlwe4711vZ7z7gvhfThQkO8VQ1LBg_QOtcq5agmhdjqWfnK9fW-6X-6hWdOX9C0CeCpfoy9Ds5cun7vbpuXK83EqODR9xqaJXEoxp2UCn3cgb8I3-gYeAPlaPS1CgXWgGD-H6iT_MCOL4dpglL_2_EktSSBRiEBXRZzNoOTfA"
                  />
                </div>
              )}

              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3.5 shadow-xs relative leading-relaxed ${
                  isUser
                    ? 'bg-[#3e5219] text-white rounded-br-xs'
                    : 'bg-[#e9e8e5] text-[#1a1c1a] rounded-bl-xs'
                }`}
              >
                <p className="text-[15px] whitespace-pre-line">{msg.text}</p>

                {/* Catholic Guardrail Warning & Action Card */}
                {msg.guardrailTriggered && (
                  <div className="mt-3.5 pt-3 border-t border-[#c5c8b8]/60 flex flex-col gap-2.5">
                    <div className="bg-[#ffffff] p-3.5 rounded-xl border border-[#cba72f] shadow-xs">
                      <div className="flex items-center gap-1.5 text-xs font-bold text-[#735c00] mb-1">
                        <span className="material-symbols-outlined text-[16px] text-[#cba72f]">
                          verified_user
                        </span>
                        <span>가톨릭 성사권 안내 (Catholic Guardrail)</span>
                      </div>
                      <p className="text-xs text-[#45483c] leading-relaxed">
                        오직 사도 전승을 이어받은 사제만이 그리스도의 이름으로 죄를 사할 수 있습니다. 
                        진정한 화해의 은총을 위해 고해성사 준비 가이드를 확인해보세요.
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setModalGuardrailData(msg.guardrailData || SACRAMENTAL_GUARDRAIL_DATA);
                        setIsGuardrailModalOpen(true);
                      }}
                      className="w-full py-2.5 px-3 bg-[#3e5219] text-white rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 shadow-xs hover:bg-[#556b2f] transition-all"
                    >
                      <span className="material-symbols-outlined text-[16px]">church</span>
                      <span>고해성사 5단계 & 양심성찰 가이드 열기</span>
                    </button>
                  </div>
                )}

                {/* Doctrine Reference Pills */}
                {msg.references && msg.references.length > 0 && !msg.guardrailTriggered && (
                  <div className="mt-2.5 pt-2 border-t border-[#c5c8b8]/40 flex flex-wrap gap-1">
                    {msg.references.map((ref, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-[#faf9f6] text-[#50606f] px-2 py-0.5 rounded-md font-medium border border-[#c5c8b8]/40"
                      >
                        {ref}
                      </span>
                    ))}
                  </div>
                )}

                <span
                  className={`text-[10px] mt-1.5 block text-right ${
                    isUser ? 'text-white/70' : 'text-[#75796b]'
                  }`}
                >
                  {msg.timestamp}
                </span>
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="flex gap-3 items-center text-xs text-[#50606f] animate-pulse pl-12">
            <span className="material-symbols-outlined animate-spin text-[16px]">sync</span>
            <span>교회 가르침과 성경에 비추어 응답을 묵상하는 중입니다...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Sticky Bottom Input & Suggestion Chips */}
      <div className="fixed bottom-[76px] left-0 right-0 w-full bg-gradient-to-t from-[#faf9f6] via-[#faf9f6]/95 to-transparent pt-6 pb-2 px-4 z-30">
        <div className="max-w-md mx-auto flex flex-col gap-2">
          {/* Suggestion Chips */}
          <div className="flex gap-2 overflow-x-auto pb-1.5 hide-scrollbar">
            {suggestionChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(chip)}
                className="shrink-0 h-9 px-4 rounded-full bg-[#efeeeb] border border-[#c5c8b8]/60 text-xs font-medium text-[#45483c] hover:bg-[#d2eca2] hover:text-[#131f00] hover:border-transparent transition-all shadow-xs active:scale-95"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Chat Input Field */}
          <div className="relative bg-[#f4f3f0] rounded-full p-1.5 border border-[#c5c8b8]/50 flex items-center shadow-xs focus-within:border-[#556b2f] focus-within:bg-white transition-all">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage();
                }
              }}
              placeholder="질문이나 묵상 지향을 입력하세요..."
              className="flex-1 bg-transparent border-none outline-none text-sm text-[#1a1c1a] placeholder:text-[#75796b]/60 pl-4 py-2"
            />

            <button
              onClick={() => handleSendMessage()}
              disabled={!inputText.trim() || isLoading}
              className="w-10 h-10 rounded-full bg-[#3e5219] flex items-center justify-center text-white shrink-0 transition-transform active:scale-90 disabled:opacity-40 disabled:scale-100 shadow-sm"
              title="전송"
            >
              <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                send
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Sacramental Guardrail Interactive Modal */}
      <SacramentalGuardrailModal
        isOpen={isGuardrailModalOpen}
        onClose={() => setIsGuardrailModalOpen(false)}
        data={modalGuardrailData}
      />
    </div>
  );
};
