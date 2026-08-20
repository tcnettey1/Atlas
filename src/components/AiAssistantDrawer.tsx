import React, { useState } from 'react';
import { X, Sparkles, Send, Bot, User, ShoppingBag, ArrowRight, RefreshCw, Zap } from 'lucide-react';
import { AiChatMessage, Product, University } from '../types';

interface AiAssistantDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentUniversity: University;
  onAddToCart: (product: Product) => void;
}

export const AiAssistantDrawer: React.FC<AiAssistantDrawerProps> = ({
  isOpen,
  onClose,
  currentUniversity,
  onAddToCart
}) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<AiChatMessage[]>([
    {
      id: 'm1',
      sender: 'assistant',
      text: `Hello! I am your Atlas AI Copilot at ${currentUniversity.name}. How can I assist you today? I can help compare vendor prices, find budget coding laptops, assemble a dorm care package gift, or recommend 15-minute food delivery!`,
      timestamp: 'Just now'
    }
  ]);
  const [isLoading, setIsLoading] = useState(false);

  if (!isOpen) return null;

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || isLoading) return;

    const userMsg: AiChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: query,
          userUniversity: currentUniversity.name
        })
      });

      const data = await res.json();

      const aiMsg: AiChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: data.reply || "I've checked the latest campus vendor listings for you!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch {
      const fallbackMsg: AiChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: `Here are the top deals at ${currentUniversity.name}:\n\n• **Apple MacBook Air M3**: $1,099 at **CampusTech Direct** (15% student discount).\n• **Sony XM5 Noise Canceling**: $329 at CampusTech.\n• **Quad Pizza & Organic Bowls**: Delivered to your dorm in 15-20 min.`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const quickPrompts = [
    "Find me a student laptop under $1,200",
    "Compare Sony XM5 prices across campus stores",
    "Recommend healthy vegan meals with 15-min delivery",
    "Create a $50 exam survival care gift box"
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-[#0A0A0B]/80 backdrop-blur-sm">
      <div className="bg-[#0F0F12] border-l border-white/10 text-white w-full max-w-lg h-full flex flex-col justify-between shadow-2xl relative">
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-white/10 flex items-center justify-between bg-[#0F0F12]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/30 p-0.5 shadow-md flex items-center justify-center">
              <div className="w-full h-full bg-[#0A0A0B] rounded-[10px] flex items-center justify-center text-indigo-400">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
            </div>
            <div>
              <h2 className="font-extrabold text-base text-white flex items-center gap-1.5">
                <span>Atlas AI Copilot</span>
                <span className="text-[10px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-1.5 py-0.5 rounded font-mono">
                  GEMINI 3.6
                </span>
              </h2>
              <p className="text-xs text-slate-400">{currentUniversity.name} Smart Assistant</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-xl bg-white/5 border border-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => {
            const isAss = msg.sender === 'assistant';
            return (
              <div
                key={msg.id}
                className={`flex gap-3 ${isAss ? 'justify-start' : 'justify-end'}`}
              >
                {isAss && (
                  <div className="w-8 h-8 rounded-xl bg-indigo-500 text-white flex items-center justify-center shrink-0 text-xs font-bold shadow-[0_0_10px_rgba(99,102,241,0.3)] mt-1">
                    <Bot className="w-4 h-4" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] p-3.5 rounded-2xl text-xs leading-relaxed ${
                    isAss
                      ? 'bg-[#141418] border border-white/10 text-slate-100 shadow-md'
                      : 'bg-indigo-500 text-white font-medium shadow-md'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                  <span className="text-[9px] opacity-60 block text-right mt-1.5">{msg.timestamp}</span>
                </div>

                {!isAss && (
                  <div className="w-8 h-8 rounded-xl bg-white/5 border border-white/10 text-slate-300 flex items-center justify-center shrink-0 text-xs font-bold mt-1">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            );
          })}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-slate-400 bg-[#141418] p-3 rounded-2xl border border-white/10 w-max">
              <RefreshCw className="w-4 h-4 text-indigo-400 animate-spin" />
              <span>Analyzing global campus vendors & prices...</span>
            </div>
          )}
        </div>

        {/* Quick Prompts */}
        <div className="p-3 border-t border-white/10 bg-[#0F0F12]">
          <span className="text-[11px] font-semibold text-slate-400 block mb-2">Suggested Student Enquiries:</span>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {quickPrompts.map((p, i) => (
              <button
                key={i}
                onClick={() => handleSend(p)}
                className="text-[11px] bg-[#141418] hover:bg-white/10 text-indigo-300 border border-white/10 px-3 py-1.5 rounded-xl shrink-0 whitespace-nowrap transition-colors"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-white/10 bg-[#0F0F12]">
          <div className="relative flex items-center">
            <input
              type="text"
              placeholder="Ask Atlas AI about prices, gifts, rentals..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              className="w-full bg-[#141418] text-sm text-white placeholder-slate-400 pl-4 pr-12 py-3 rounded-2xl border border-white/10 focus:outline-none focus:border-indigo-500"
            />
            <button
              onClick={() => handleSend()}
              disabled={isLoading || !input.trim()}
              className="absolute right-2 bg-indigo-500 hover:bg-indigo-600 disabled:opacity-50 text-white p-2 rounded-xl transition-all shadow-[0_0_8px_rgba(99,102,241,0.3)]"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
