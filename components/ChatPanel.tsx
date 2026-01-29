
import React, { useState, useRef, useEffect } from 'react';
import { Send, User, Bot, Loader2 } from 'lucide-react';
import { getFoodChatResponse } from '../services/geminiService';
import { ChatMessage } from '../types';

interface Props {
  foodName: string;
}

const ChatPanel: React.FC<Props> = ({ foodName }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const response = await getFoodChatResponse(messages, `About ${foodName}: ${input}`);
      setMessages(prev => [...prev, { role: 'model', text: response || "I couldn't process that request." }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I had trouble connecting to the GastronomyAI engine." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-slate-100 flex flex-col h-[500px] overflow-hidden">
      <div className="p-4 border-b border-slate-50 bg-slate-50/50 flex items-center justify-between">
        <h4 className="font-semibold text-slate-700 flex items-center gap-2">
          <Bot size={18} className="text-indigo-500" />
          Ask GastronomyAI
        </h4>
        <span className="text-xs text-slate-400">Context: {foodName}</span>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-2 opacity-60">
            <Bot size={40} className="text-slate-300" />
            <p className="text-slate-500 text-sm">Ask me anything about {foodName}!<br/>E.g., "How should I cook this?" or "Is it keto friendly?"</p>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl p-3 flex gap-3 ${
              m.role === 'user' 
              ? 'bg-indigo-600 text-white rounded-tr-none' 
              : 'bg-slate-100 text-slate-700 rounded-tl-none border border-slate-200'
            }`}>
              <div className="flex-shrink-0 mt-1">
                {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.text}</p>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-slate-100 rounded-2xl p-3 rounded-tl-none border border-slate-200 flex items-center gap-2">
              <Loader2 size={16} className="animate-spin text-indigo-500" />
              <span className="text-xs text-slate-500">Thinking...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-slate-50 border-t border-slate-100">
        <div className="relative">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your question..."
            className="w-full bg-white border border-slate-200 rounded-xl py-2.5 pl-4 pr-12 focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none text-sm transition-all shadow-sm"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="absolute right-2 top-1.5 p-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatPanel;
