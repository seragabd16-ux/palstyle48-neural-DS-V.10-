import React, { useState } from 'react';
import { PenTool, Image as ImageIcon, Video, Calendar, Sparkles, Plus, MoreVertical, LayoutTemplate, X, Loader2, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ContentStudio: React.FC = () => {
    const [selectedDay, setSelectedDay] = useState(new Date().getDay());
    const [activeTab, setActiveTab] = useState('CALENDAR');
    const [isAIGenerating, setIsAIGenerating] = useState(false);
    const [showAIModal, setShowAIModal] = useState(false);
    const [aiPrompt, setAiPrompt] = useState('');
    const [generatedContent, setGeneratedContent] = useState<any>(null);

    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    
    const content: any[] = [];

    const getTypeIcon = (type: string) => {
        switch (type.toUpperCase()) {
            case 'IMAGE': return <ImageIcon size={14} className="text-blue-500" />;
            case 'VIDEO': return <Video size={14} className="text-red-500" />;
            case 'CAROUSEL': return <LayoutTemplate size={14} className="text-purple-500" />;
            default: return <PenTool size={14} className="text-neutral-400" />;
        }
    };

    const getStatusColor = (status: string) => {
        switch (status.toUpperCase()) {
            case 'SCHEDULED': return 'text-green-500 bg-green-500/10 border-green-500/20';
            case 'DRAFT': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
            case 'IDEA': return 'text-neutral-400 bg-neutral-500/10 border-neutral-500/20';
            default: return 'text-white bg-white/10 border-white/20';
        }
    };

    const handleAIGenerate = () => {
        setIsAIGenerating(true);
        setTimeout(() => {
            setGeneratedContent({
                caption: "Step into the future of streetwear. 🚀 Our new 'Neural' collection drops this Friday. Limited pieces, unlimited style. #Palstyle48 #Streetwear #Cyberpunk #NewDrop",
                hashtags: ["#Palstyle48", "#Streetwear", "#Cyberpunk", "#NewDrop", "#TechWear"],
                imagePrompt: "A cyberpunk-style streetwear model standing in a neon-lit alleyway, wearing a futuristic black hoodie with glowing red accents, cinematic lighting, 8k resolution, photorealistic.",
                platform: "INSTAGRAM",
                type: "IMAGE"
            });
            setIsAIGenerating(false);
        }, 3000);
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col relative">
            <div className="flex items-center justify-between mb-6 shrink-0">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-red-600/20 flex items-center justify-center border border-red-500/30">
                        <PenTool size={24} className="text-red-600" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-black uppercase tracking-widest">Content Studio</h2>
                        <p className="text-[10px] font-mono text-neutral-500 uppercase tracking-widest mt-1">AI-Powered Content Engine</p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <button 
                        onClick={() => setShowAIModal(true)}
                        className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 hover:border-red-500/50 transition-all flex items-center gap-2 group"
                    >
                        <Sparkles size={14} className="text-red-500 group-hover:animate-pulse" /> AI Generate
                    </button>
                    <button className="px-6 py-3 bg-red-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                        <Plus size={14} /> New Post
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-6 mb-6 shrink-0 border-b border-white/10 pb-4">
                {['CALENDAR', 'ASSETS', 'TEMPLATES'].map(tab => (
                    <button 
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`text-[10px] font-black uppercase tracking-widest pb-4 -mb-4 border-b-2 transition-colors ${activeTab === tab ? 'border-red-600 text-white' : 'border-transparent text-neutral-500 hover:text-neutral-300'}`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <div className="flex-1 flex gap-8 overflow-hidden">
                {activeTab === 'CALENDAR' && (
                    <>
                        {/* Left Pane: Weekly Calendar */}
                        <div className="w-1/3 flex flex-col bg-zinc-800/20 backdrop-blur-md border border-white/10 rounded-[2.5rem] overflow-hidden">
                            <div className="p-6 border-b border-white/10 bg-black/20 shrink-0 flex items-center justify-between">
                                <h3 className="text-[10px] font-black uppercase tracking-widest text-neutral-400 flex items-center gap-2">
                                    <Calendar size={14} className="text-red-500" /> This Week's Schedule
                                </h3>
                            </div>
                            <div className="flex-1 overflow-y-auto no-scrollbar p-6 space-y-4">
                                {days.map((day, index) => {
                                    const dayContent = content.filter(c => c.day === index);
                                    return (
                                        <div 
                                            key={day}
                                            onClick={() => setSelectedDay(index)}
                                            className={`p-5 rounded-2xl border transition-all cursor-pointer group ${selectedDay === index ? 'bg-red-600/10 border-red-500/50' : 'bg-black/40 border-white/5 hover:border-white/20'}`}
                                        >
                                            <div className="flex justify-between items-center mb-4">
                                                <span className={`text-xs font-black uppercase tracking-widest ${selectedDay === index ? 'text-red-500' : 'text-neutral-400 group-hover:text-white'}`}>{day}</span>
                                                <span className="text-[9px] font-mono text-neutral-500 bg-white/5 px-2 py-1 rounded-md">{dayContent.length} posts</span>
                                            </div>
                                            <div className="space-y-2">
                                                {dayContent.map(content => (
                                                    <div key={content.id} className="flex items-center gap-3 p-3 rounded-xl bg-black/40 border border-white/5">
                                                        <div className="p-2 bg-white/5 rounded-lg">
                                                            {getTypeIcon(content.type)}
                                                        </div>
                                                        <span className="text-[10px] font-bold truncate flex-1 text-neutral-300">{content.title}</span>
                                                    </div>
                                                ))}
                                                {dayContent.length === 0 && (
                                                    <div className="text-[9px] font-mono text-neutral-600 italic p-3 text-center border border-dashed border-white/10 rounded-xl">No content scheduled</div>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Right Pane: Day Details & Editor */}
                        <div className="flex-1 flex flex-col bg-zinc-800/20 backdrop-blur-md border border-white/10 rounded-[2.5rem] overflow-hidden">
                            <div className="p-8 border-b border-white/10 flex justify-between items-center bg-black/20 shrink-0">
                                <div>
                                    <h3 className="text-xl font-black uppercase tracking-widest">Schedule for {days[selectedDay]}</h3>
                                    <p className="text-[10px] font-mono text-neutral-500 mt-2">Manage content for this day</p>
                                </div>
                            </div>

                            <div className="flex-1 overflow-y-auto p-8 space-y-6 no-scrollbar">
                                {content.filter(c => c.day === selectedDay).map(cItem => (
                                    <div key={cItem.id} className="p-6 rounded-[2rem] bg-black/40 border border-white/5 group relative hover:border-white/20 transition-all">
                                        <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity">
                                            <button className="p-2 bg-white/5 hover:bg-white/10 rounded-xl transition-all">
                                                <MoreVertical size={16} className="text-neutral-400" />
                                            </button>
                                        </div>
                                        <div className="flex justify-between items-start mb-6 pr-12">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                                                    {getTypeIcon(cItem.type)}
                                                </div>
                                                <div>
                                                    <h4 className="text-base font-bold text-white">{cItem.title}</h4>
                                                    <div className="flex items-center gap-3 mt-2">
                                                        <span className="text-[9px] font-black uppercase tracking-widest text-neutral-400 bg-white/5 px-2 py-1 rounded-md">{cItem.platform}</span>
                                                        <span className="text-[9px] font-mono text-neutral-600">•</span>
                                                        <span className="text-[9px] font-mono text-neutral-400">{cItem.time}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <span className={`px-3 py-1.5 rounded-md text-[8px] font-black uppercase tracking-widest border ${getStatusColor(cItem.status)}`}>
                                                {cItem.status}
                                            </span>
                                        </div>
                                        
                                        {/* Content Preview Placeholder */}
                                        <div className="mt-6 p-6 rounded-2xl bg-[#0a0a0a] border border-white/5 border-dashed flex flex-col items-center justify-center min-h-[160px] group-hover:border-white/20 transition-all">
                                            <ImageIcon size={32} className="text-neutral-600 mb-3" />
                                            <span className="text-[10px] font-mono text-neutral-500">Media Preview Unavailable</span>
                                        </div>
                                        
                                        <div className="mt-6 flex gap-3">
                                            <button className="flex-1 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                                                Edit Post
                                            </button>
                                            <button className="flex-1 py-3 bg-red-600/10 text-red-500 border border-red-600/20 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all flex items-center justify-center gap-2">
                                                <Sparkles size={12} /> AI Rewrite
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                
                                {content.filter(c => c.day === selectedDay).length === 0 && (
                                    <div className="h-full flex flex-col items-center justify-center text-neutral-500">
                                        <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6">
                                            <Calendar size={32} className="opacity-50" />
                                        </div>
                                        <p className="text-sm font-black uppercase tracking-widest mb-2 text-white">No posts scheduled</p>
                                        <p className="text-[10px] font-mono text-neutral-500 mb-8 text-center max-w-xs">Your content calendar is empty for this day. Create a new post or let AI generate one for you.</p>
                                        <div className="flex gap-4">
                                            <button className="px-6 py-3 bg-red-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                                                <Plus size={14} /> Create Post
                                            </button>
                                            <button 
                                                onClick={() => setShowAIModal(true)}
                                                className="px-6 py-3 bg-white/5 border border-white/10 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                                            >
                                                <Sparkles size={14} className="text-red-500" /> Auto-Generate
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </>
                )}

                {activeTab === 'ASSETS' && (
                    <div className="flex-1 bg-zinc-800/20 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-12 flex flex-col items-center justify-center text-center">
                        <div className="w-32 h-32 rounded-full bg-white/5 flex items-center justify-center mb-8">
                            <ImageIcon size={48} className="text-neutral-500" />
                        </div>
                        <h3 className="text-2xl font-black uppercase tracking-widest mb-4 text-white">Asset Library</h3>
                        <p className="text-xs font-mono text-neutral-400 max-w-md mb-8 leading-relaxed">Connect your Canva account or upload media directly to manage your brand assets in one centralized location.</p>
                        <div className="flex gap-4">
                            <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-3">
                                Connect Canva
                            </button>
                            <button className="px-8 py-4 bg-red-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(220,38,38,0.3)]">
                                Upload Media
                            </button>
                        </div>
                    </div>
                )}

                {activeTab === 'TEMPLATES' && (
                    <div className="flex-1 bg-zinc-800/20 backdrop-blur-md border border-white/10 rounded-[2.5rem] p-12 flex flex-col items-center justify-center text-center">
                        <div className="w-32 h-32 rounded-full bg-white/5 flex items-center justify-center mb-8">
                            <LayoutTemplate size={48} className="text-neutral-500" />
                        </div>
                        <h3 className="text-2xl font-black uppercase tracking-widest mb-4 text-white">Post Templates</h3>
                        <p className="text-xs font-mono text-neutral-400 max-w-md mb-8 leading-relaxed">Create reusable templates for common post types to speed up your workflow and maintain brand consistency.</p>
                        <button className="px-8 py-4 bg-red-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-all flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(220,38,38,0.3)]">
                            <Plus size={14} /> Create Template
                        </button>
                    </div>
                )}
            </div>

            {/* AI Generation Modal */}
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
                            className="bg-[#111111] border border-white/10 rounded-[3rem] w-full max-w-3xl overflow-hidden shadow-2xl"
                        >
                            <div className="p-8 border-b border-white/10 flex justify-between items-center bg-[#0a0a0a]">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-xl bg-red-600/20 flex items-center justify-center border border-red-500/30">
                                        <Sparkles size={18} className="text-red-500" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-black uppercase tracking-widest">AI Content Generator</h3>
                                        <p className="text-[9px] font-mono text-neutral-500 mt-1">Powered by Palstyle48 Neural Engine</p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => { setShowAIModal(false); setGeneratedContent(null); setAiPrompt(''); }}
                                    className="p-2 bg-white/5 hover:bg-red-600 rounded-full text-white transition-all"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            <div className="p-8 space-y-6 bg-[#0a0a0a]">
                                {!generatedContent ? (
                                    <>
                                        <div>
                                            <label className="block text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-3">What do you want to post about?</label>
                                            <textarea 
                                                value={aiPrompt}
                                                onChange={(e) => setAiPrompt(e.target.value)}
                                                placeholder="e.g., A new drop for our cyberpunk hoodies, focusing on the futuristic design and limited availability..."
                                                className="w-full h-32 bg-[#111111] border border-white/10 rounded-2xl p-4 text-sm text-white outline-none focus:border-red-500/50 resize-none font-mono"
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-3">Platform</label>
                                                <select className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-xs text-white outline-none focus:border-red-500/50 uppercase tracking-widest font-bold">
                                                    <option>Instagram</option>
                                                    <option>TikTok</option>
                                                    <option>Twitter / X</option>
                                                </select>
                                            </div>
                                            <div>
                                                <label className="block text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-3">Tone</label>
                                                <select className="w-full bg-[#111111] border border-white/10 rounded-xl p-3 text-xs text-white outline-none focus:border-red-500/50 uppercase tracking-widest font-bold">
                                                    <option>Hype & Bold</option>
                                                    <option>Mysterious</option>
                                                    <option>Professional</option>
                                                </select>
                                            </div>
                                        </div>
                                        <button 
                                            onClick={handleAIGenerate}
                                            disabled={isAIGenerating || !aiPrompt.trim()}
                                            className="w-full py-4 bg-red-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                                        >
                                            {isAIGenerating ? (
                                                <><Loader2 size={16} className="animate-spin" /> Generating Neural Content...</>
                                            ) : (
                                                <><Sparkles size={16} /> Generate Content</>
                                            )}
                                        </button>
                                    </>
                                ) : (
                                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
                                        <div className="p-6 bg-[#111111] border border-white/10 rounded-2xl">
                                            <h4 className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-4 flex items-center gap-2">
                                                <PenTool size={12} className="text-red-500" /> Generated Caption
                                            </h4>
                                            <p className="text-sm text-white leading-relaxed mb-4">{generatedContent.caption}</p>
                                            <div className="flex flex-wrap gap-2">
                                                {generatedContent.hashtags.map((tag: string) => (
                                                    <span key={tag} className="text-[10px] font-mono text-blue-400 bg-blue-400/10 px-2 py-1 rounded-md">{tag}</span>
                                                ))}
                                            </div>
                                        </div>
                                        
                                        <div className="p-6 bg-[#111111] border border-white/10 rounded-2xl">
                                            <h4 className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-4 flex items-center gap-2">
                                                <ImageIcon size={12} className="text-red-500" /> Image Generation Prompt
                                            </h4>
                                            <p className="text-xs font-mono text-neutral-300 italic bg-[#0a0a0a] p-4 rounded-xl border border-white/5">
                                                "{generatedContent.imagePrompt}"
                                            </p>
                                            <button className="mt-4 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-white/10 transition-all flex items-center gap-2">
                                                <ImageIcon size={12} /> Send to Image Generator
                                            </button>
                                        </div>

                                        <div className="flex gap-4 pt-4">
                                            <button 
                                                onClick={() => setGeneratedContent(null)}
                                                className="flex-1 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                                            >
                                                Discard & Retry
                                            </button>
                                            <button 
                                                onClick={() => { setShowAIModal(false); setGeneratedContent(null); setAiPrompt(''); }}
                                                className="flex-1 py-4 bg-red-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(220,38,38,0.3)]"
                                            >
                                                <Check size={14} /> Add to Schedule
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
