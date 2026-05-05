import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Send, Cpu, Zap, Activity, Database, ShieldCheck, Globe, Rocket, CheckCircle2, AlertTriangle, Loader2 } from 'lucide-react';

interface Message {
  id: string;
  sender: 'user' | 'pal-agent';
  text: string;
  timestamp: string;
  action?: {
    type: 'marketing' | 'sales' | 'support' | 'system';
    status: 'pending' | 'executing' | 'completed' | 'failed';
    details: string;
  };
}

export const MasterAgentControl: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      sender: 'pal-agent',
      text: 'SYSTEM ONLINE. I am PAL-AGENT, your Master AI Agent. I control all sub-agents (Marketing, Sales, Support, Logistics). Awaiting your command, Commander.',
      timestamp: new Date().toLocaleTimeString(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newUserMsg: Message = {
      id: Date.now().toString(),
      sender: 'user',
      text: inputValue,
      timestamp: new Date().toLocaleTimeString(),
    };

    setMessages(prev => [...prev, newUserMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate HERMES processing and delegating
    setTimeout(() => {
      let responseText = '';
      let actionType: any = null;

      const lowerInput = newUserMsg.text.toLowerCase();
      
      if (lowerInput.includes('campaign') || lowerInput.includes('marketing') || lowerInput.includes('ads')) {
        responseText = 'Acknowledged. Delegating to Marketing Sub-Agent. Generating new campaign parameters and allocating budget across Meta and TikTok.';
        actionType = 'marketing';
      } else if (lowerInput.includes('inventory') || lowerInput.includes('stock') || lowerInput.includes('order')) {
        responseText = 'Acknowledged. Delegating to Logistics Sub-Agent. Scanning global inventory levels and preparing restock orders.';
        actionType = 'system';
      } else if (lowerInput.includes('report') || lowerInput.includes('analytics') || lowerInput.includes('growth')) {
        responseText = 'Acknowledged. Compiling comprehensive growth matrix report. Analyzing CTR, ROAS, and customer lifetime value.';
        actionType = 'sales';
      } else {
        responseText = 'Command received. Analyzing intent and cross-referencing with global operations data. I am optimizing the system for maximum efficiency.';
        actionType = 'system';
      }

      const newHermesMsg: Message = {
        id: (Date.now() + 1).toString(),
        sender: 'pal-agent',
        text: responseText,
        timestamp: new Date().toLocaleTimeString(),
        action: {
          type: actionType,
          status: 'executing',
          details: `Executing protocol: ${actionType.toUpperCase()}_PRIME`
        }
      };

      setMessages(prev => [...prev, newHermesMsg]);
      setIsTyping(false);

      // Simulate action completion
      setTimeout(() => {
        setMessages(prev => prev.map(msg => 
          msg.id === newHermesMsg.id 
            ? { ...msg, action: { ...msg.action!, status: 'completed' } }
            : msg
        ));
      }, 3000);

    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="h-full flex flex-col lg:flex-row gap-6">
      
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-[#111] rounded-3xl border border-white/5 overflow-hidden relative">
        {/* Header */}
        <div className="p-6 border-b border-white/5 bg-black/40 flex items-center justify-between backdrop-blur-md z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-red-600/20 border border-red-500/50 flex items-center justify-center relative">
              <div className="absolute inset-0 bg-red-600/20 blur-xl rounded-full animate-pulse" />
              <Terminal className="text-red-500 relative z-10" size={24} />
            </div>
            <div>
              <h2 className="text-xl font-black uppercase tracking-widest text-white">HERMES PRIME</h2>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-[0_0_10px_rgba(220,38,38,0.8)]" />
                <span className="text-[10px] font-mono text-red-500 uppercase tracking-widest">Master Agent Online</span>
              </div>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-4">
            <div className="px-4 py-2 bg-white/5 rounded-xl border border-white/10 flex items-center gap-2">
              <Cpu size={14} className="text-neutral-400" />
              <span className="text-xs font-mono text-neutral-300">CPU: 12%</span>
            </div>
            <div className="px-4 py-2 bg-white/5 rounded-xl border border-white/10 flex items-center gap-2">
              <Database size={14} className="text-neutral-400" />
              <span className="text-xs font-mono text-neutral-300">MEM: 4.2GB</span>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 no-scrollbar">
          <AnimatePresence initial={false}>
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-[80%] lg:max-w-[70%] ${msg.sender === 'user' ? 'order-1' : 'order-2'}`}>
                  <div className={`flex items-center gap-2 mb-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <span className="text-[10px] font-mono text-neutral-500">{msg.timestamp}</span>
                    <span className={`text-[10px] font-black uppercase tracking-widest ${msg.sender === 'user' ? 'text-blue-400' : 'text-red-500'}`}>
                      {msg.sender === 'user' ? 'COMMANDER' : 'HERMES'}
                    </span>
                  </div>
                  
                  <div className={`p-4 rounded-2xl ${
                    msg.sender === 'user' 
                      ? 'bg-blue-600 text-white rounded-tr-sm' 
                      : 'bg-white/5 border border-white/10 text-neutral-200 rounded-tl-sm'
                  }`}>
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    
                    {/* Action Block */}
                    {msg.action && (
                      <div className="mt-4 p-3 bg-black/40 rounded-xl border border-white/5">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-400">Sub-Agent Task</span>
                          {msg.action.status === 'executing' && <Loader2 size={12} className="text-blue-400 animate-spin" />}
                          {msg.action.status === 'completed' && <CheckCircle2 size={12} className="text-emerald-400" />}
                        </div>
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-lg ${
                            msg.action.status === 'completed' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-blue-500/20 text-blue-400'
                          }`}>
                            {msg.action.type === 'marketing' && <Rocket size={14} />}
                            {msg.action.type === 'sales' && <Activity size={14} />}
                            {msg.action.type === 'support' && <Globe size={14} />}
                            {msg.action.type === 'system' && <Zap size={14} />}
                          </div>
                          <div className="flex-1">
                            <p className="text-xs font-mono text-neutral-300">{msg.action.details}</p>
                            <div className="w-full h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                              <motion.div 
                                initial={{ width: '0%' }}
                                animate={{ width: msg.action.status === 'completed' ? '100%' : '60%' }}
                                transition={{ duration: msg.action.status === 'completed' ? 0.5 : 2, ease: "linear" }}
                                className={`h-full ${msg.action.status === 'completed' ? 'bg-emerald-500' : 'bg-blue-500'}`}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          
          {isTyping && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-sm flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-white/5 bg-black/40 backdrop-blur-md">
          <div className="relative flex items-center">
            <div className="absolute left-4 text-red-500">
              <Terminal size={18} />
            </div>
            <textarea
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Enter command for HERMES..."
              className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-16 py-4 text-sm text-white focus:outline-none focus:border-red-500/50 focus:bg-white/10 transition-all resize-none no-scrollbar"
              rows={1}
              style={{ minHeight: '56px', maxHeight: '120px' }}
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isTyping}
              className="absolute right-2 p-3 bg-red-600 hover:bg-red-700 disabled:bg-neutral-800 disabled:text-neutral-500 text-white rounded-xl transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)] disabled:shadow-none"
            >
              <Send size={16} />
            </button>
          </div>
          <div className="flex items-center justify-between mt-2 px-2">
            <span className="text-[10px] font-mono text-neutral-500">Press ENTER to send, SHIFT+ENTER for new line</span>
            <span className="text-[10px] font-mono text-neutral-500">SECURE CONNECTION</span>
          </div>
        </div>
      </div>

      {/* Sub-Agents Status Panel */}
      <div className="w-full lg:w-80 flex flex-col gap-4">
        <div className="bg-[#111] rounded-3xl border border-white/5 p-6">
          <h3 className="text-xs font-black uppercase tracking-widest text-neutral-400 mb-6 flex items-center gap-2">
            <ShieldCheck size={14} className="text-red-500" />
            Sub-Agents Status
          </h3>
          
          <div className="space-y-4">
            {[
              { name: 'Marketing Agent', status: 'Idle', icon: Rocket, color: 'text-blue-400', bg: 'bg-blue-500/10' },
              { name: 'Sales Agent', status: 'Active', icon: Activity, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
              { name: 'Support Agent', status: 'Processing', icon: Globe, color: 'text-amber-400', bg: 'bg-amber-500/10' },
              { name: 'Logistics Agent', status: 'Idle', icon: Zap, color: 'text-purple-400', bg: 'bg-purple-500/10' },
            ].map((agent, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/5">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${agent.bg} ${agent.color}`}>
                    <agent.icon size={14} />
                  </div>
                  <span className="text-xs font-bold text-neutral-300">{agent.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full ${
                    agent.status === 'Active' ? 'bg-emerald-500 animate-pulse' : 
                    agent.status === 'Processing' ? 'bg-amber-500 animate-pulse' : 
                    'bg-neutral-600'
                  }`} />
                  <span className="text-[9px] font-mono text-neutral-500 uppercase">{agent.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#111] rounded-3xl border border-white/5 p-6 flex-1">
          <h3 className="text-xs font-black uppercase tracking-widest text-neutral-400 mb-4 flex items-center gap-2">
            <AlertTriangle size={14} className="text-amber-500" />
            Active Directives
          </h3>
          <div className="space-y-3">
            <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-center">
              <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block mb-1">Awaiting Commands</span>
              <p className="text-xs text-neutral-400">No active directives. Issue a command to Hermes to assign a new directive.</p>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
