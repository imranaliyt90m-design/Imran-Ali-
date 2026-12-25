import { useEffect, useRef, useState } from 'react';
import { Phone, Send, X } from 'lucide-react';
import type { AdvisorProfile } from '../data/advisors';
import { AdvisorAvatar } from './AdvisorAvatar';

interface ChatMessage {
  id: number;
  sender: 'advisor' | 'user';
  text: string;
  time: string;
}

interface WhatsAppChatModalProps {
  advisor: AdvisorProfile;
  onClose: () => void;
  onSwitchToCall: (advisor: AdvisorProfile) => void;
}

function currentTimeLabel(): string {
  return new Date().toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
}

function buildReply(advisor: AdvisorProfile, userText: string): string {
  const lower = userText.toLowerCase();
  if (lower.includes('time') || lower.includes('hour') || lower.includes('kab')) {
    return `I am available daily between ${advisor.hours}. Let me know what time works best for you.`;
  }
  if (lower.includes('language') || lower.includes('hindi') || lower.includes('english')) {
    return `We can speak comfortably in ${advisor.languages}. Feel free to tap the call button anytime.`;
  }
  if (lower.includes('call') || lower.includes('slot') || lower.includes('book')) {
    return `Your request is noted. Tap the call icon above to start your quick guidance session with me.`;
  }
  if (lower.includes('network') || lower.includes('sim') || lower.includes('internet')) {
    return `For SIM or network issues, check Airplane Mode, APN settings, and preferred network type. Tap the call icon above and I can walk you through step by step.`;
  }
  if (lower.includes('storage') || lower.includes('battery') || lower.includes('slow') || lower.includes('hang')) {
    return `We can quickly clear cached junk, check background apps, and tune your battery settings. Tap call anytime during ${advisor.hours} for live guidance.`;
  }
  return `Thanks for reaching out to Mobile Call Help Center. I'm happy to help with ${advisor.topics[0].toLowerCase()} and mobile settings whenever you're ready.`;
}

const QUICK_PROMPTS = [
  'Mobile network or SIM issue',
  'Storage / battery problem',
  'Call timings?',
];

export function WhatsAppChatModal({
  advisor,
  onClose,
  onSwitchToCall,
}: WhatsAppChatModalProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      sender: 'advisor',
      text: `Namaste! I am ${advisor.name} (${advisor.role}) from Mobile Call Help Center. I speak ${advisor.languages} and help with ${advisor.topics.join(', ').toLowerCase()}. What mobile issue can I help you solve today?`,
      time: currentTimeLabel(),
    },
  ]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = (text: string) => {
    const clean = text.trim();
    if (!clean) return;

    const userMsg: ChatMessage = {
      id: Date.now(),
      sender: 'user',
      text: clean,
      time: currentTimeLabel(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: 'advisor',
          text: buildReply(advisor, clean),
          time: currentTimeLabel(),
        },
      ]);
    }, 650);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-[2px] p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`WhatsApp chat with ${advisor.name}`}
    >
      <div
        className="animate-sheet-up w-full sm:max-w-[420px] h-[82vh] sm:h-[580px] rounded-t-[24px] sm:rounded-[24px] overflow-hidden shadow-2xl flex flex-col bg-[#efeae2]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#075e54] text-white px-4 py-3 flex items-center gap-3 shrink-0">
          <AdvisorAvatar
            advisor={advisor}
            size="sm"
            className="w-10 h-10 rounded-full shrink-0"
          />
          <div className="min-w-0 flex-1">
            <h2 className="font-display font-bold text-base leading-tight truncate">
              {advisor.name}
            </h2>
            <p className="text-[11px] text-emerald-100 truncate">
              {advisor.hours}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSwitchToCall(advisor)}
            className="w-9 h-9 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
            aria-label={`Call ${advisor.name}`}
          >
            <Phone className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-white/15 flex items-center justify-center transition-colors"
            aria-label="Close chat"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-2.5">
          <p className="mx-auto max-w-[90%] text-center text-[11px] text-[#5c5347] bg-[#fff8dc] rounded-lg px-3 py-1.5 shadow-sm">
            Preview chat with {advisor.name} · {advisor.demoPhone}
          </p>

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex ${
                msg.sender === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              <div
                className={`max-w-[82%] rounded-xl px-3.5 py-2 text-sm shadow-sm ${
                  msg.sender === 'user'
                    ? 'bg-[#d9fdd3] text-[#111b21] rounded-tr-none'
                    : 'bg-white text-[#111b21] rounded-tl-none'
                }`}
              >
                <p className="leading-relaxed">{msg.text}</p>
                <span className="mt-1 block text-right text-[10px] text-[#667781] tabular-nums">
                  {msg.time}
                </span>
              </div>
            </div>
          ))}
          <div ref={endRef} />
        </div>

        {/* Quick prompts */}
        <div className="px-3 py-2 flex items-center gap-2 overflow-x-auto no-scrollbar bg-[#f6f3ee]">
          {QUICK_PROMPTS.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => sendMessage(prompt)}
              className="whitespace-nowrap shrink-0 rounded-full bg-white hover:bg-emerald-50 border border-[#d6dfd6] px-3 py-1.5 text-xs font-medium text-[#0f5132] transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="px-3 py-2.5 bg-[#f0f2f5] flex items-center gap-2 shrink-0"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 min-h-[42px] rounded-full bg-white px-4 text-sm text-[#111b21] placeholder:text-[#667781] focus:outline-none focus:ring-2 focus:ring-[#128c7e]/30"
          />
          <button
            type="submit"
            className="w-11 h-11 rounded-full bg-[#128c7e] hover:bg-[#0c6e63] text-white flex items-center justify-center shrink-0 transition-colors"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
