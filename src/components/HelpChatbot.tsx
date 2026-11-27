import { useState, useRef, useEffect, useCallback } from 'react';
import { MessageCircle, X, Send, Sparkles, ChevronDown } from 'lucide-react';
import { getChatbotResponse } from '@/lib/chatbotData';

interface Message {
  id: number;
  role: 'user' | 'bot';
  text: string;
  isGameGuide?: boolean;
}

interface HelpChatbotProps {
  activeGameId: string | null;
  activeGameName: string | null;
}

const quickButtons = [
  { label: 'How to Play', icon: '🎮', query: 'How do I play this game?' },
  { label: 'Game Rules', icon: '📋', query: 'What are the rules?' },
  { label: 'Website Help', icon: '🚢', query: 'What is HEAVEN?' },
  { label: 'Booking Help', icon: '📅', query: 'How do I book?' },
  { label: 'HEAVEN Coins', icon: '🪙', query: 'What are HEAVEN Coins?' },
  { label: 'Game History', icon: '📊', query: 'Where is my game history?' },
];

export default function HelpChatbot({ activeGameId, activeGameName }: HelpChatbotProps) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 0,
      role: 'bot',
      text: "Welcome to HEAVEN! I'm your personal assistant. I can help you explore the website, book experiences, understand HEAVEN Coins, and learn how to play any game. What would you like to know?",
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showGameHelp, setShowGameHelp] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const messageIdRef = useRef(1);

  const scrollToBottom = useCallback(() => {
    requestAnimationFrame(() => {
      if (scrollRef.current) {
        scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
    });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping, scrollToBottom]);

  // Show game help prompt when a game is opened
  useEffect(() => {
    if (activeGameId && activeGameName && !open) {
      setShowGameHelp(true);
    }
  }, [activeGameId, activeGameName, open]);

  const sendMessage = useCallback((text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = { id: messageIdRef.current++, role: 'user', text };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setIsTyping(true);

    const response = getChatbotResponse(text, activeGameId);

    setTimeout(() => {
      const botMsg: Message = {
        id: messageIdRef.current++,
        role: 'bot',
        text: response.text,
        isGameGuide: response.isGameGuide,
      };
      setMessages((m) => [...m, botMsg]);
      setIsTyping(false);
    }, 600 + Math.random() * 400);
  }, [activeGameId]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleQuickButton = (query: string) => {
    sendMessage(query);
  };

  const handleGameHelp = () => {
    setShowGameHelp(false);
    setOpen(true);
    sendMessage('How do I play this game?');
  };

  return (
    <>
      {/* Game help toast — appears when a game is opened */}
      {showGameHelp && activeGameName && !open && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-[150] glass-gold rounded-2xl p-3 pr-4 flex items-center gap-3 max-w-[280px] animate-[slideUp_0.3s_ease-out]">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center flex-shrink-0">
            <Sparkles className="h-5 w-5 text-ocean-950" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-gold-200 font-medium">Need help with {activeGameName}?</p>
            <button
              onClick={handleGameHelp}
              className="text-[11px] text-ivory-200/60 hover:text-gold-300 transition mt-0.5"
            >
              How to Play →
            </button>
          </div>
          <button
            onClick={() => setShowGameHelp(false)}
            className="text-ivory-200/40 hover:text-ivory-50 transition flex-shrink-0"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Floating button */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          className="fixed bottom-6 right-4 sm:right-6 z-[150] h-14 w-14 rounded-full glass-gold border border-gold-400/40 flex items-center justify-center group transition-all duration-300 hover:scale-110 hover:shadow-[0_0_30px_rgba(220,178,74,0.4)]"
          aria-label="Open HEAVEN Assistant"
        >
          <MessageCircle className="h-6 w-6 text-gold-200 transition-transform group-hover:scale-110" />
          <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-gold-400 animate-pulse" />
        </button>
      )}

      {/* Chat panel */}
      {open && (
        <div className="fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 z-[150] sm:w-[400px] sm:h-[600px] sm:max-h-[80vh] flex flex-col glass-dark rounded-none sm:rounded-2xl overflow-hidden border border-white/10 animate-[slideUp_0.3s_ease-out]">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/5 bg-gradient-to-r from-ocean-900/80 to-ocean-800/60">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-gradient-to-br from-gold-400 to-gold-600 flex items-center justify-center">
                <Sparkles className="h-5 w-5 text-ocean-950" />
              </div>
              <div>
                <h3 className="font-display text-base text-ivory-50">HEAVEN Assistant</h3>
                <p className="text-[10px] text-gold-300/60 tracking-wider">
                  {activeGameName ? `Game: ${activeGameName}` : 'Always here to help'}
                </p>
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              className="h-8 w-8 rounded-full glass flex items-center justify-center text-ivory-200/60 hover:text-ivory-50 transition"
              aria-label="Close chat"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth"
            style={{ scrollbarWidth: 'thin' }}
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === 'user'
                      ? 'bg-gradient-to-br from-gold-500/20 to-gold-600/10 border border-gold-400/20 text-ivory-50 rounded-br-sm'
                      : msg.isGameGuide
                      ? 'glass-gold text-ivory-100 rounded-bl-sm'
                      : 'glass text-ivory-200 rounded-bl-sm'
                  }`}
                >
                  {formatMessageText(msg.text)}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="glass rounded-2xl rounded-bl-sm px-4 py-3 flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-gold-400/60 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="h-2 w-2 rounded-full bg-gold-400/60 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="h-2 w-2 rounded-full bg-gold-400/60 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>

          {/* Quick buttons */}
          <div className="px-4 pb-2 flex flex-wrap gap-1.5">
            {quickButtons.map((btn) => (
              <button
                key={btn.label}
                onClick={() => handleQuickButton(btn.query)}
                className="glass rounded-full px-3 py-1.5 text-[11px] text-ivory-200/70 hover:text-gold-300 hover:border-gold-400/30 transition-all flex items-center gap-1"
              >
                <span>{btn.icon}</span>
                {btn.label}
              </button>
            ))}
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-white/5 flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything..."
              className="flex-1 glass rounded-full px-4 py-2.5 text-sm text-ivory-50 placeholder:text-ivory-200/30 outline-none focus:border-gold-400/30 transition"
            />
            <button
              type="submit"
              disabled={!input.trim()}
              className="h-10 w-10 rounded-full btn-gold flex items-center justify-center disabled:opacity-30 disabled:cursor-not-allowed flex-shrink-0"
              aria-label="Send message"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      <style>{`
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </>
  );
}

function formatMessageText(text: string): React.ReactNode {
  const lines = text.split('\n');
  return lines.map((line, i) => {
    if (line.startsWith('**') && line.endsWith('**')) {
      return (
        <div key={i} className="font-display text-gold-200 font-medium mb-1 mt-2 first:mt-0">
          {line.slice(2, -2)}
        </div>
      );
    }
    // Inline bold **text**
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <div key={i} className={line.trim() === '' ? 'h-2' : ''}>
        {parts.map((part, j) => {
          if (part.startsWith('**') && part.endsWith('**')) {
            return <span key={j} className="text-gold-200 font-medium">{part.slice(2, -2)}</span>;
          }
          return <span key={j}>{part}</span>;
        })}
      </div>
    );
  });
}
