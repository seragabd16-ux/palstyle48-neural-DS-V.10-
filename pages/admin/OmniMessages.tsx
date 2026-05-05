import React, { useState, useEffect } from 'react';
import { MessageSquare, Search, Filter, Bot, User, CheckCircle2, Clock, MoreVertical, Send, Sparkles, X, Loader2 } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { motion, AnimatePresence } from 'framer-motion';

export const OmniMessages: React.FC = () => {
    const { messages, fetchMessages } = useStore();
    const [selectedMessageId, setSelectedMessageId] = useState<string | null>(null);
    const [filter, setFilter] = useState('ALL');
    const [replyText, setReplyText] = useState('');
    const [showAIModal, setShowAIModal] = useState(false);
    const [isAIGenerating, setIsAIGenerating] = useState(false);
    const [generatedReply, setGeneratedReply] = useState('');

    useEffect(() => {
        fetchMessages();
    }, [fetchMessages]);

    useEffect(() => {
        if (!selectedMessageId && messages.length > 0) {
            setSelectedMessageId(messages[0].id);
        }
    }, [messages, selectedMessageId]);

    const selectedMessage = messages.find(m => m.id === selectedMessageId);

    const filteredMessages = messages.filter(m => {
        if (filter === 'UNREAD') return m.unread;
        if (filter === 'NEEDS_HUMAN') return m.needsHuman;
        if (filter === 'AI_HANDLED') return m.aiReplied && !m.needsHuman;
        return true;
    });

    const getPlatformColor = (platform: string) => {
        switch (platform) {
            case 'INSTAGRAM': return 'text-pink-500 bg-pink-500/10 border-pink-500/20';
            case 'WHATSAPP': return 'text-green-500 bg-green-500/10 border-green-500/20';
            case 'MESSENGER': return 'text-blue-400 bg-blue-400/10 border-blue-400/20';
            case 'WEBSITE': return 'text-indigo-500 bg-indigo-500/10 border-indigo-500/20';
            case 'TIKTOK': return 'text-cyan-400 bg-cyan-400/10 border-cyan-400/20';
            default: return 'text-white bg-white/10 border-white/20';
        }
    };

    const handleAIGenerate = () => {
        setIsAIGenerating(true);
        setTimeout(() => {
            setGeneratedReply(`Hi ${selectedMessage?.customerName.split(' ')[0] || 'there'}! Thanks for reaching out. Yes, the Neural Hoodie is currently in stock in size L. Let me know if you need help placing an order! 🚀`);
            setIsAIGenerating(false);
        }, 2000);
    };

    const applyGeneratedReply = () => {
        setReplyText(generatedReply);
        setShowAIModal(false);
        setGeneratedReply('');
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col relative">
            <div className="flex items-center justify-between mb-6 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-red-600/20 flex items-center justify-center border border-red-500/30">
                        <MessageSquare size={24} className="text-red-600" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black uppercase tracking-widest">Omni Messages</h2>
                        <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mt-1">Unified Communications Hub</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2">
                        <Filter size={14} /> Filter
                    </button>
                    <button className="px-6 py-3 bg-red-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                        <Sparkles size={14} /> AI Auto-Reply Settings
                    </button>
                </div>
            </div>

            <div className="flex-1 flex gap-8 overflow-hidden">
                {/* Left Pane: Message List */}
                <div className="w-1/3 flex flex-col bg-zinc-800/20 backdrop-blur-md border border-white/10 rounded-[2.5rem] overflow-hidden">
                    <div className="p-6 border-b border-white/10 bg-black/20 shrink-0">
                        <div className="relative mb-6">
                            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500" />
                            <input 
                                type="text" 
                                placeholder="Search messages..." 
                                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-white outline-none focus:border-red-500/50 transition-all font-mono"
                            />
                        </div>
                        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
                            {['ALL', 'UNREAD', 'NEEDS_HUMAN', 'AI_HANDLED'].map(f => (
                                <button 
                                    key={f}
                                    onClick={() => setFilter(f)}
                                    className={`px-4 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${filter === f ? 'bg-red-600 text-white' : 'bg-white/5 text-neutral-400 hover:bg-white/10'}`}
                                >
                                    {f.replace('_', ' ')}
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto no-scrollbar p-4 space-y-2 relative">
                        {filteredMessages.length === 0 && (
                             <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center text-neutral-500">
                                 <MessageSquare size={32} className="opacity-50 mb-4" />
                                 <p className="text-sm font-black uppercase tracking-widest text-white mb-2">No messages</p>
                                 <p className="text-[10px] font-mono leading-relaxed">No messages found. Sync with platforms via Omni Nexus.</p>
                             </div>
                        )}
                        {filteredMessages.map(msg => (
                            <div 
                                key={msg.id}
                                onClick={() => setSelectedMessageId(msg.id)}
                                className={`p-4 rounded-2xl border cursor-pointer transition-all ${selectedMessageId === msg.id ? 'bg-red-600/10 border-red-500/50' : 'bg-black/40 border-white/5 hover:border-white/20'}`}
                            >
                                <div className="flex justify-between items-start mb-2">
                                    <h4 className={`text-sm font-bold ${msg.unread ? 'text-white' : 'text-neutral-300'}`}>{msg.customerName}</h4>
                                    <span className="text-[9px] font-mono text-neutral-500">{msg.time}</span>
                                </div>
                                <p className={`text-xs truncate mb-3 ${msg.unread ? 'text-neutral-300 font-medium' : 'text-neutral-500'}`}>{msg.lastMessage}</p>
                                <div className="flex justify-between items-center">
                                    <span className={`px-2 py-1 rounded-md text-[8px] font-black uppercase tracking-widest border ${getPlatformColor(msg.platform)}`}>
                                        {msg.platform}
                                    </span>
                                    <div className="flex gap-2">
                                        {msg.aiReplied && <Bot size={14} className="text-blue-400" />}
                                        {msg.needsHuman && <User size={14} className="text-yellow-500" />}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Pane: Conversation Details */}
                <div className="flex-1 flex flex-col bg-zinc-800/20 backdrop-blur-md border border-white/10 rounded-[2.5rem] overflow-hidden">
                    {selectedMessage ? (
                        <>
                            <div className="p-6 border-b border-white/10 bg-black/20 shrink-0 flex justify-between items-center">
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center text-lg font-bold">
                                        {selectedMessage.customerName.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white">{selectedMessage.customerName}</h3>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className={`px-2 py-0.5 rounded-md text-[8px] font-black uppercase tracking-widest border ${getPlatformColor(selectedMessage.platform)}`}>
                                                {selectedMessage.platform}
                                            </span>
                                            <span className="text-[9px] font-mono text-neutral-500 flex items-center gap-1">
                                                <Clock size={10} /> {selectedMessage.time}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="p-2 bg-white/5 hover:bg-white/10 rounded-xl transition-all">
                                        <CheckCircle2 size={18} className="text-neutral-400 hover:text-green-500" />
                                    </button>
                                    <button className="p-2 bg-white/5 hover:bg-white/10 rounded-xl transition-all">
                                        <MoreVertical size={18} className="text-neutral-400" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex-1 overflow-y-auto p-8 space-y-6 no-scrollbar flex flex-col">
                                {/* Customer Message */}
                                <div className="flex gap-4 max-w-[80%]">
                                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold shrink-0 mt-1">
                                        {selectedMessage.customerName.charAt(0)}
                                    </div>
                                    <div className="bg-white/5 border border-white/10 p-4 rounded-2xl rounded-tl-none">
                                        <p className="text-sm text-neutral-300 leading-relaxed">{selectedMessage.lastMessage}</p>
                                        <span className="text-[9px] font-mono text-neutral-500 mt-2 block">{selectedMessage.time}</span>
                                    </div>
                                </div>

                                {/* AI Reply (if any) */}
                                {selectedMessage.aiReplied && (
                                    <div className="flex gap-4 max-w-[80%] self-end flex-row-reverse">
                                        <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center shrink-0 mt-1">
                                            <Bot size={14} className="text-blue-400" />
                                        </div>
                                        <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-2xl rounded-tr-none">
                                            <p className="text-sm text-blue-100 leading-relaxed">Hello! I'm HERMES, the AI assistant. I've checked your inquiry and a human agent will be with you shortly to assist further.</p>
                                            <span className="text-[9px] font-mono text-blue-400/50 mt-2 block">AI Auto-Reply • Just now</span>
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="p-6 border-t border-white/10 bg-black/20 shrink-0">
                                {selectedMessage.needsHuman && (
                                    <div className="mb-4 p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-xl flex items-center gap-3">
                                        <User size={16} className="text-yellow-500" />
                                        <span className="text-xs font-mono text-yellow-200">This conversation requires human intervention.</span>
                                    </div>
                                )}
                                <div className="flex gap-4">
                                    <button 
                                        onClick={() => setShowAIModal(true)}
                                        className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group"
                                    >
                                        <Sparkles size={20} className="text-red-500 group-hover:animate-pulse" />
                                    </button>
                                    <div className="flex-1 relative">
                                        <input 
                                            type="text" 
                                            value={replyText}
                                            onChange={(e) => setReplyText(e.target.value)}
                                            placeholder="Type your reply..." 
                                            className="w-full h-full bg-black/40 border border-white/10 rounded-2xl pl-6 pr-16 text-sm text-white outline-none focus:border-red-500/50 transition-all font-mono"
                                        />
                                        <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-red-600 hover:bg-red-700 rounded-xl text-white transition-all">
                                            <Send size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex flex-col items-center justify-center text-neutral-500 p-8 text-center">
                            <MessageSquare size={48} className="opacity-20 mb-4" />
                            <p className="text-sm font-black uppercase tracking-widest text-white mb-2">{filteredMessages.length === 0 ? "No Messages" : "Select a conversation"}</p>
                            <p className="text-[10px] font-mono leading-relaxed text-neutral-500 max-w-xs">{filteredMessages.length === 0 ? "Connect your platforms (Shopify, Meta, WhatsApp) in Omni Nexus to view messages." : "Select a conversation from the list to view details and reply."}</p>
                        </div>
                    )}
                </div>
            </div>

            {/* AI Reply Modal */}
            <AnimatePresence>
                {showAIModal && (
                    <motion.div 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4"
                    >
                        <motion.div 
                            initial={{ scale: 0.95, opacity: 0, y: 20 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.95, opacity: 0, y: 20 }}
                            className="bg-[#111111] border border-white/10 rounded-[3rem] w-full max-w-2xl overflow-hidden shadow-2xl"
                        >
                            <div className="p-8 border-b border-white/10 flex justify-between items-center bg-[#0a0a0a]">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-red-600/20 flex items-center justify-center border border-red-500/30">
                                        <Sparkles size={18} className="text-red-500" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black uppercase tracking-widest">AI Reply Generator</h3>
                                        <p className="text-[9px] font-mono text-neutral-500 mt-1">Powered by HERMES Agent</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => { setShowAIModal(false); setGeneratedReply(''); }}
                                    className="p-2 bg-white/5 hover:bg-red-600 rounded-full text-white transition-all"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            <div className="p-8 space-y-6 bg-[#0a0a0a]">
                                <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                                    <h4 className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-2">Customer Message</h4>
                                    <p className="text-sm text-neutral-300 italic">"{selectedMessage?.lastMessage}"</p>
                                </div>

                                {!generatedReply ? (
                                    <div className="flex flex-col items-center justify-center py-8">
                                        <button 
                                            onClick={handleAIGenerate}
                                            disabled={isAIGenerating}
                                            className="px-8 py-4 bg-red-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed shadow-[0_0_30px_rgba(220,38,38,0.3)]"
                                        >
                                            {isAIGenerating ? (
                                                <><Loader2 size={16} className="animate-spin" /> Analyzing Intent & Generating...</>
                                            ) : (
                                                <><Sparkles size={16} /> Generate Smart Reply</>
                                            )}
                                        </button>
                                        <p className="text-[9px] font-mono text-neutral-500 mt-4 text-center max-w-sm">
                                            HERMES will analyze the customer's message, check inventory/order status, and draft a personalized response.
                                        </p>
                                    </div>
                                ) : (
                                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                                        <div>
                                            <h4 className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-3 flex items-center gap-2">
                                                <Bot size={12} className="text-blue-400" /> Generated Draft
                                            </h4>
                                            <textarea 
                                                value={generatedReply}
                                                onChange={(e) => setGeneratedReply(e.target.value)}
                                                className="w-full h-32 bg-[#111111] border border-white/10 rounded-2xl p-4 text-sm text-white outline-none focus:border-red-500/50 resize-none font-mono"
                                            />
                                        </div>
                                        <div className="flex gap-4">
                                            <button 
                                                onClick={() => setGeneratedReply('')}
                                                className="flex-1 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                                            >
                                                Regenerate
                                            </button>
                                            <button 
                                                onClick={applyGeneratedReply}
                                                className="flex-1 py-4 bg-red-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(220,38,38,0.3)]"
                                            >
                                                <CheckCircle2 size={14} /> Use This Reply
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};
