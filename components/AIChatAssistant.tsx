
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Bot, ShieldCheck, Globe } from 'lucide-react';
import { storeAssistantChat } from '../services/aiHiveService';

export const AIChatAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: "Archive link established. How can I assist your mission today?" }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    
    setIsTyping(true);
    const response = await storeAssistantChat(userMsg, []);
    setMessages(prev => [...prev, { role: 'bot', text: response.text }]);
    setIsTyping(false);
  };

  const MotionDiv = motion.div as any;

  return (
    <>
      <div className="fixed bottom-24 right-6 md:bottom-8 md:right-8 z-[100]">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="w-16 h-16 bg-white text-black rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(255,255,255,0.2)] hover:bg-brand-olive hover:text-white transition-all active:scale-90 group"
        >
          {isOpen ? <X size={24} /> : <MessageSquare size={24} className="group-hover:rotate-12 transition-transform" />}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <MotionDiv 
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-44 right-6 md:bottom-28 md:right-8 w-[90vw] md:w-[400px] h-[600px] bg-black/80 backdrop-blur-3xl border border-white/10 rounded-3xl z-[100] flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="p-6 border-b border-white/5 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-brand-olive rounded-xl flex items-center justify-center">
                  <Bot size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xs font-black text-white uppercase tracking-widest">Neural Assistant</h3>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-1 h-1 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[8px] font-mono text-neutral-500">SECURE_LINK_ACTIVE</span>
                  </div>
                </div>
              </div>
              <Globe size={16} className="text-neutral-600" />
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 rounded-2xl text-xs leading-relaxed ${
                    msg.role === 'user' 
                      ? 'bg-brand-olive text-white font-bold rounded-tr-none' 
                      : 'bg-neutral-900 text-neutral-300 font-light italic rounded-tl-none border border-white/5'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-neutral-900 p-4 rounded-2xl rounded-tl-none border border-white/5 flex gap-1">
                    {[1,2,3].map(i => <div key={i} className="w-1 h-1 bg-neutral-600 rounded-full animate-bounce" style={{animationDelay: `${i*0.2}s`}} />)}
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-6 bg-white/5 border-t border-white/5">
              <div className="relative">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask the archive..."
                  className="w-full bg-black border border-white/10 rounded-2xl py-4 pl-6 pr-14 text-xs text-white placeholder:text-neutral-700 outline-none focus:border-brand-olive transition-all"
                />
                <button 
                  onClick={handleSend}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white text-black rounded-xl flex items-center justify-center hover:bg-brand-olive hover:text-white transition-all"
                >
                  <Send size={16} />
                </button>
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 opacity-30">
                <ShieldCheck size={10} className="text-neutral-500" />
                <span className="text-[8px] font-mono text-neutral-500 uppercase tracking-widest">End-to-End Encryption Secured</span>
              </div>
            </div>
          </MotionDiv>
        )}
      </AnimatePresence>
    </>
  );
};
