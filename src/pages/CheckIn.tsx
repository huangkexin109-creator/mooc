import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Calendar, Award, Zap, CheckCircle2, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CheckIn = () => {
  const navigate = useNavigate();
  const [checkedDays, setCheckedDays] = useState([1, 2, 4, 5]);
  const [hasCheckedToday, setHasCheckedToday] = useState(false);

  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const today = 5;

  const handleCheckIn = () => {
    if (!hasCheckedToday) {
      setHasCheckedToday(true);
      setCheckedDays([...checkedDays, today]);
    }
  };

  return (
    <div className="flex-1 bg-slate-50 flex flex-col h-full overflow-hidden">
      <header className="bg-white px-4 py-4 flex items-center gap-4 border-b border-slate-100">
        <button onClick={() => navigate(-1)} className="p-2 bg-slate-50 rounded-full text-slate-400">
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-lg font-bold">每日打卡</h1>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 hide-scrollbar">
        {/* Stats Card */}
        <div className="bg-gradient-to-br from-primary to-indigo-600 rounded-3xl p-6 text-white shadow-lg shadow-primary/20">
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className="text-white/70 text-xs mb-1">连续打卡</p>
              <h2 className="text-4xl font-bold">5 <span className="text-sm font-normal opacity-80">天</span></h2>
            </div>
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
              <Award size={28} />
            </div>
          </div>
          <div className="flex justify-between items-center bg-white/10 rounded-2xl p-3">
            <div className="text-center flex-1">
              <p className="text-[10px] opacity-70">累计打卡</p>
              <p className="text-sm font-bold">28天</p>
            </div>
            <div className="w-px h-6 bg-white/20" />
            <div className="text-center flex-1">
              <p className="text-[10px] opacity-70">获得积分</p>
              <p className="text-sm font-bold">1,240</p>
            </div>
          </div>
        </div>

        {/* Calendar */}
        <div className="bg-white rounded-3xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-sm">2026年3月</h3>
            <div className="flex gap-1">
              {['日', '一', '二', '三', '四', '五', '六'].map(d => (
                <span key={d} className="w-8 text-center text-[10px] text-slate-400">{d}</span>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-7 gap-2">
            {days.map(day => {
              const isChecked = checkedDays.includes(day);
              const isToday = day === today;
              return (
                <div key={day} className="flex flex-col items-center gap-1">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-all ${
                    isChecked ? 'bg-primary text-white' : 
                    isToday ? 'border-2 border-primary text-primary' : 
                    'bg-slate-50 text-slate-400'
                  }`}>
                    {isChecked ? <CheckCircle2 size={14} /> : day}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Rewards */}
        <div className="space-y-3">
          <h3 className="font-bold text-sm ml-2">打卡奖励</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: '连续3天', reward: '50积分', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-50' },
              { label: '连续7天', reward: '100积分', icon: Star, color: 'text-orange-500', bg: 'bg-orange-50' },
            ].map((r, i) => (
              <div key={i} className="bg-white p-4 rounded-2xl flex items-center gap-3 shadow-sm">
                <div className={`w-10 h-10 rounded-xl ${r.bg} ${r.color} flex items-center justify-center`}>
                  <r.icon size={20} />
                </div>
                <div>
                  <p className="text-[10px] text-slate-400">{r.label}</p>
                  <p className="text-xs font-bold">{r.reward}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="p-4 bg-white border-t border-slate-100 safe-area-bottom">
        <button 
          onClick={handleCheckIn}
          disabled={hasCheckedToday}
          className={`w-full py-4 rounded-2xl font-bold shadow-lg transition-all active:scale-95 ${
            hasCheckedToday ? 'bg-slate-100 text-slate-400' : 'bg-primary text-white shadow-primary/20'
          }`}
        >
          {hasCheckedToday ? '今日已打卡' : '立即打卡'}
        </button>
      </div>
    </div>
  );
};

export default CheckIn;
