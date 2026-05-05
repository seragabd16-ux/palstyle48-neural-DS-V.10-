import React, { useState } from 'react';
import { Settings, Key, Shield, RefreshCw, CheckCircle2, AlertCircle, ExternalLink, Moon, Sun, Monitor, Layout, Sliders, Zap, Link as LinkIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';

export const SystemConfig: React.FC = () => {
    const [activeTab, setActiveTab] = useState('APPEARANCE');
    const { theme, toggleTheme } = useStore();
    const [layout, setLayout] = useState<'comfortable' | 'compact'>('comfortable');

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
                <div className="flex items-center gap-3">
                    <Settings size={24} className="text-red-600" />
                    <h2 className="text-xl font-black uppercase tracking-widest">System Config</h2>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-6 border-b border-white/10 overflow-x-auto no-scrollbar">
                {['APPEARANCE', 'CONTROLS'].map(tab => (
                    <button 
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`text-[10px] font-black uppercase tracking-widest pb-4 border-b-2 transition-colors whitespace-nowrap ${activeTab === tab ? 'border-red-600 text-white' : 'border-transparent text-neutral-500 hover:text-neutral-300'}`}
                    >
                        {tab.replace('_', ' ')}
                    </button>
                ))}
            </div>

            {activeTab === 'APPEARANCE' && (
                <div className="space-y-6 animate-[fadeIn_0.3s_ease-out]">
                    <div className="bg-[#111] border border-white/5 rounded-[2rem] p-6">
                        <h3 className="text-xs font-black uppercase tracking-widest text-neutral-400 flex items-center gap-2 mb-6">
                            <Monitor size={14} /> Theme Settings
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <button 
                                onClick={toggleTheme}
                                className={`p-6 rounded-2xl border flex flex-col items-center gap-4 transition-all ${theme === 'light' ? 'bg-white text-black border-neutral-200 shadow-xl' : 'bg-white/5 border-white/10 text-neutral-400 hover:bg-white/10'}`}
                            >
                                <Sun size={24} />
                                <span className="text-xs font-bold uppercase tracking-widest">Light Mode</span>
                            </button>
                            <button 
                                onClick={toggleTheme}
                                className={`p-6 rounded-2xl border flex flex-col items-center gap-4 transition-all ${theme === 'dark' ? 'bg-black text-white border-red-500/50 shadow-[0_0_30px_rgba(220,38,38,0.15)]' : 'bg-white/5 border-white/10 text-neutral-400 hover:bg-white/10'}`}
                            >
                                <Moon size={24} />
                                <span className="text-xs font-bold uppercase tracking-widest">Dark Mode</span>
                            </button>
                            <button 
                                className="p-6 rounded-2xl border bg-white/5 border-white/10 text-neutral-400 hover:bg-white/10 flex flex-col items-center gap-4 transition-all opacity-50 cursor-not-allowed"
                            >
                                <Monitor size={24} />
                                <span className="text-xs font-bold uppercase tracking-widest">System Sync</span>
                                <span className="text-[8px] font-mono bg-white/10 px-2 py-1 rounded">COMING SOON</span>
                            </button>
                        </div>
                    </div>

                    <div className="bg-[#111] border border-white/5 rounded-[2rem] p-6">
                        <h3 className="text-xs font-black uppercase tracking-widest text-neutral-400 flex items-center gap-2 mb-6">
                            <Layout size={14} /> Dashboard Layout
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <button 
                                onClick={() => setLayout('comfortable')}
                                className={`p-6 rounded-2xl border flex flex-col items-start gap-2 transition-all ${layout === 'comfortable' ? 'bg-red-600/10 border-red-500/50 text-white' : 'bg-white/5 border-white/10 text-neutral-400 hover:bg-white/10'}`}
                            >
                                <span className="text-xs font-bold uppercase tracking-widest">Comfortable</span>
                                <p className="text-[10px] font-mono opacity-60 text-left">More padding, larger text, easier to read on large screens.</p>
                            </button>
                            <button 
                                onClick={() => setLayout('compact')}
                                className={`p-6 rounded-2xl border flex flex-col items-start gap-2 transition-all ${layout === 'compact' ? 'bg-red-600/10 border-red-500/50 text-white' : 'bg-white/5 border-white/10 text-neutral-400 hover:bg-white/10'}`}
                            >
                                <span className="text-xs font-bold uppercase tracking-widest">Compact</span>
                                <p className="text-[10px] font-mono opacity-60 text-left">High density data view. Best for monitoring multiple metrics.</p>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {activeTab === 'CONTROLS' && (
                <div className="space-y-6 animate-[fadeIn_0.3s_ease-out]">
                    <div className="bg-[#111] border border-white/5 rounded-[2rem] p-6">
                        <h3 className="text-xs font-black uppercase tracking-widest text-neutral-400 flex items-center gap-2 mb-6">
                            <Sliders size={14} /> Advanced Controls
                        </h3>
                        <div className="space-y-4">
                            {[
                                { label: 'Auto-Refresh Data', desc: 'Automatically sync data every 5 minutes', active: true },
                                { label: 'Sound Effects', desc: 'Play UI sounds for notifications and actions', active: false },
                                { label: 'AI Agent Voice', desc: 'Enable voice synthesis for HERMES responses', active: true },
                                { label: 'Compact Sidebar', desc: 'Collapse sidebar to icons only by default', active: false },
                            ].map((ctrl, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-white/5 border border-white/10 rounded-2xl">
                                    <div>
                                        <span className="text-xs font-bold text-white block mb-1">{ctrl.label}</span>
                                        <p className="text-[10px] font-mono text-neutral-500">{ctrl.desc}</p>
                                    </div>
                                    <button className={`w-12 h-6 rounded-full transition-all relative ${ctrl.active ? 'bg-red-600' : 'bg-neutral-700'}`}>
                                        <div className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-all ${ctrl.active ? 'left-7' : 'left-1'}`} />
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
