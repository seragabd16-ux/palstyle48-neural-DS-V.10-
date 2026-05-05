import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Mail, Clock, ChevronLeft, ChevronRight, Plus, Search, Filter, Inbox, Send, Archive, Star, AlertCircle } from 'lucide-react';

export const CalendarEmailHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'calendar' | 'email'>('calendar');
  const [calendarView, setCalendarView] = useState<'day' | 'week' | 'month'>('week');
  const [emailAccount, setEmailAccount] = useState<'all' | 'gmail' | 'outlook'>('all');

  return (
    <div className="h-full flex flex-col gap-6">
      {/* Header Controls */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 bg-[#111] p-4 rounded-3xl border border-white/5">
        <div className="flex gap-2 bg-black/50 p-1 rounded-2xl border border-white/5">
          <button 
            onClick={() => setActiveTab('calendar')}
            className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'calendar' ? 'bg-red-600 text-white shadow-lg' : 'text-neutral-500 hover:text-white'}`}
          >
            <div className="flex items-center gap-2"><Calendar size={14} /> Calendar</div>
          </button>
          <button 
            onClick={() => setActiveTab('email')}
            className={`px-6 py-2 rounded-xl text-xs font-bold uppercase tracking-widest transition-all ${activeTab === 'email' ? 'bg-blue-600 text-white shadow-lg' : 'text-neutral-500 hover:text-white'}`}
          >
            <div className="flex items-center gap-2"><Mail size={14} /> Comm Hub</div>
          </button>
        </div>

        {activeTab === 'calendar' ? (
          <div className="flex items-center gap-2 bg-black/50 p-1 rounded-2xl border border-white/5">
            {['day', 'week', 'month'].map(view => (
              <button 
                key={view}
                onClick={() => setCalendarView(view as any)}
                className={`px-4 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${calendarView === view ? 'bg-white/10 text-white' : 'text-neutral-500 hover:text-white'}`}
              >
                {view}
              </button>
            ))}
          </div>
        ) : (
          <div className="flex items-center gap-2 bg-black/50 p-1 rounded-2xl border border-white/5">
            {['all', 'gmail', 'outlook'].map(acc => (
              <button 
                key={acc}
                onClick={() => setEmailAccount(acc as any)}
                className={`px-4 py-1.5 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${emailAccount === acc ? 'bg-white/10 text-white' : 'text-neutral-500 hover:text-white'}`}
              >
                {acc}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden bg-[#111] rounded-3xl border border-white/5 flex flex-col">
        {activeTab === 'calendar' ? (
          <div className="flex-1 flex flex-col p-6">
            {/* Calendar Header */}
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-4">
                <h2 className="text-2xl font-black uppercase tracking-tighter">March 2026</h2>
                <div className="flex gap-1">
                  <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all"><ChevronLeft size={16} /></button>
                  <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all"><ChevronRight size={16} /></button>
                </div>
              </div>
              <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center gap-2 transition-all shadow-[0_0_20px_rgba(220,38,38,0.3)]">
                <Plus size={14} /> New Event
              </button>
            </div>

            {/* Calendar Grid (Mock Week View) */}
            <div className="flex-1 grid grid-cols-7 gap-4">
              {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => (
                <div key={day} className="flex flex-col gap-4">
                  <div className="text-center pb-2 border-b border-white/10">
                    <span className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest block">{day}</span>
                    <span className={`text-lg font-black ${i === 2 ? 'text-red-500' : 'text-white'}`}>{23 + i}</span>
                  </div>
                  <div className="flex-1 flex flex-col gap-2 relative">
                    {/* Empty State */}
                    {i === 3 && (
                      <div className="absolute inset-x-[-200%] top-1/2 -translate-y-1/2 text-center pointer-events-none">
                         <p className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest mt-8">No upcoming events. Sync accounts to view schedule.</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-1 flex h-full overflow-hidden">
            {/* Email Sidebar */}
            <div className="w-64 border-r border-white/5 p-4 flex flex-col gap-6 bg-black/20">
              <button className="w-full bg-white text-black hover:bg-neutral-200 px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all shadow-xl">
                <Plus size={14} /> Compose
              </button>
              
              <nav className="flex flex-col gap-1">
                {[
                  { icon: Inbox, label: 'Inbox', count: 12, active: true },
                  { icon: Star, label: 'Starred', count: 3 },
                  { icon: Send, label: 'Sent', count: 0 },
                  { icon: Archive, label: 'Archive', count: 0 },
                  { icon: AlertCircle, label: 'Spam', count: 2 },
                ].map((item, i) => (
                  <button key={i} className={`flex items-center justify-between p-3 rounded-xl transition-all ${item.active ? 'bg-white/10 text-white' : 'text-neutral-500 hover:bg-white/5 hover:text-white'}`}>
                    <div className="flex items-center gap-3">
                      <item.icon size={16} className={item.active ? 'text-blue-400' : ''} />
                      <span className="text-xs font-bold">{item.label}</span>
                    </div>
                    {item.count > 0 && (
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${item.active ? 'bg-blue-500/20 text-blue-400' : 'bg-white/10 text-neutral-400'}`}>
                        {item.count}
                      </span>
                    )}
                  </button>
                ))}
              </nav>
            </div>

            {/* Email List */}
            <div className="flex-1 flex flex-col">
              <div className="p-4 border-b border-white/5 flex items-center justify-between bg-black/20">
                <div className="relative w-64">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500" />
                  <input 
                    type="text" 
                    placeholder="Search emails..." 
                    className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-xs text-white focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>
                <button className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-all text-neutral-400 hover:text-white">
                  <Filter size={16} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-2 flex items-center justify-center">
                 <div className="text-center">
                   <p className="text-[10px] font-mono text-neutral-600 uppercase tracking-widest mt-8">No messages. Connect Gmail or Outlook to view emails.</p>
                 </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
