import React, { useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, Play, Pause, SkipBack, SkipForward, Maximize, Settings, 
  Download, MessageSquare, Edit3, Share2, Bookmark, Headphones, 
  Lock, Monitor, CheckCircle2, Camera, Send, Zap
} from 'lucide-react';
import { MOCK_COURSES } from '@/src/types';
import { motion, AnimatePresence } from 'motion/react';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = MOCK_COURSES.find(c => c.id === id) || MOCK_COURSES[0];
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1.0);
  const [activeTab, setActiveTab] = useState('目录');
  const [isAudioMode, setIsAudioMode] = useState(false);
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [notes, setNotes] = useState<{time: string, text: string, img?: string}[]>([]);

  const tabs = ['详情', '目录', '评价', '笔记'];

  const handleCheckIn = () => {
    setIsCheckedIn(true);
    // Simulate points reward
  };

  const takeScreenshot = () => {
    const newNote = {
      time: '03:45',
      text: '重点知识点截图',
      img: course.cover
    };
    setNotes([newNote, ...notes]);
  };

  return (
    <div className="flex-1 flex flex-col bg-white h-full overflow-hidden">
      {/* Video/Audio Player */}
      <div className={`relative aspect-video transition-all duration-500 ${isAudioMode ? 'bg-slate-900' : 'bg-black'} group`}>
        {isAudioMode ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
            <motion.div 
              animate={{ rotate: isPlaying ? 360 : 0 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
              className="w-32 h-32 rounded-full border-4 border-primary/20 p-1 mb-4"
            >
              <img src={course.cover} className="w-full h-full rounded-full object-cover" referrerPolicy="no-referrer" />
            </motion.div>
            <p className="text-white font-bold text-sm mb-1">{course.title}</p>
            <p className="text-white/40 text-[10px]">正在以音频模式播放</p>
          </div>
        ) : (
          <img 
            src={course.cover} 
            alt="Video Thumbnail" 
            className={`w-full h-full object-cover transition-opacity duration-500 ${isPlaying ? 'opacity-30' : 'opacity-100'}`}
            referrerPolicy="no-referrer"
          />
        )}
        
        {/* Controls Overlay */}
        <div className="absolute inset-0 flex flex-col justify-between p-4 bg-gradient-to-b from-black/40 via-transparent to-black/60 opacity-0 group-hover:opacity-100 transition-opacity">
          <div className="flex justify-between items-center">
            <button onClick={() => navigate(-1)} className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white">
              <ChevronLeft size={20} />
            </button>
            <div className="flex gap-3">
              <button onClick={() => setIsAudioMode(!isAudioMode)} className={`p-2 backdrop-blur-md rounded-full text-white ${isAudioMode ? 'bg-primary' : 'bg-white/20'}`}>
                <Headphones size={18} />
              </button>
              <button className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white">
                <Lock size={18} />
              </button>
              <button className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white">
                <Share2 size={18} />
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <button onClick={() => setIsPlaying(!isPlaying)} className="text-white">
                {isPlaying ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" />}
              </button>
              <div className="flex-1 h-1 bg-white/30 rounded-full relative">
                <div className="absolute top-0 left-0 h-full w-1/3 bg-primary rounded-full" />
                <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg" />
              </div>
              <span className="text-[10px] text-white font-mono">03:45 / 10:00</span>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="flex gap-4">
                <button className="text-white text-xs font-bold" onClick={() => setSpeed(s => s === 2.0 ? 0.5 : s + 0.5)}>
                  {speed}x
                </button>
                <button className="text-white text-xs font-bold">1080P</button>
                <button className="text-white text-xs font-bold flex items-center gap-1">
                  <Download size={12} /> 缓存
                </button>
              </div>
              <button className="text-white">
                <Maximize size={18} />
              </button>
            </div>
          </div>
        </div>

        {!isPlaying && (
          <button 
            onClick={() => setIsPlaying(true)}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-primary/90 text-white rounded-full flex items-center justify-center shadow-2xl shadow-primary/40 active:scale-90 transition-transform"
          >
            <Play size={32} fill="currentColor" className="ml-1" />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="px-4 py-4 border-b border-slate-50 flex justify-between items-start">
          <div>
            <h1 className="text-lg font-bold mb-1">{course.title}</h1>
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <span>{course.students} 人正在学习</span>
              <span>•</span>
              <span className="text-orange-500 font-bold">{course.rating} 评分</span>
            </div>
          </div>
          <button 
            onClick={handleCheckIn}
            disabled={isCheckedIn}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold transition-all ${
              isCheckedIn ? 'bg-green-50 text-green-500' : 'bg-primary text-white shadow-md shadow-primary/20'
            }`}
          >
            {isCheckedIn ? <CheckCircle2 size={14} /> : <Zap size={14} />}
            {isCheckedIn ? '今日已打卡' : '学习打卡'}
          </button>
        </div>

        {/* Tabs */}
        <div className="flex px-4 border-b border-slate-50">
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 text-sm font-medium relative transition-colors ${
                activeTab === tab ? 'text-primary' : 'text-slate-400'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <motion.div layoutId="activeTab" className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="flex-1 overflow-y-auto p-4 hide-scrollbar">
          {activeTab === '目录' && (
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className={`flex items-center gap-4 p-3 rounded-2xl border ${i === 1 ? 'bg-primary/5 border-primary/20' : 'border-slate-50'}`}>
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${i === 1 ? 'bg-primary text-white' : 'bg-slate-100 text-slate-400'}`}>
                    {i}
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm font-bold ${i === 1 ? 'text-primary' : 'text-slate-700'}`}>第 {i} 节：课程核心概念解析</h4>
                    <p className="text-[10px] text-slate-400">12:45 • 已学 100%</p>
                  </div>
                  {i === 1 ? <Play size={16} className="text-primary" /> : <Download size={16} className="text-slate-300" />}
                </div>
              ))}
            </div>
          )}
          {activeTab === '详情' && (
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-sm mb-2">课程亮点</h3>
                <div className="grid grid-cols-2 gap-2">
                  {['碎片化学习', '名师精讲', '实战演练', '实时答疑'].map(tag => (
                    <div key={tag} className="flex items-center gap-2 bg-slate-50 p-2 rounded-xl text-[10px] text-slate-600">
                      <CheckCircle2 size={12} className="text-primary" />
                      {tag}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-bold text-sm mb-2">课程介绍</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{course.description}</p>
              </div>
              <div>
                <h3 className="font-bold text-sm mb-2">讲师介绍</h3>
                <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-2xl">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center font-bold text-primary">
                    {course.instructor[0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{course.instructor}</p>
                    <p className="text-[10px] text-slate-400">{course.org} · 资深教育专家</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          {activeTab === '笔记' && (
            <div className="space-y-4">
              <div className="flex gap-2 mb-4">
                <button onClick={takeScreenshot} className="flex-1 flex items-center justify-center gap-2 bg-slate-100 text-slate-600 py-2 rounded-xl text-xs font-bold">
                  <Camera size={16} /> 重点截图
                </button>
                <button className="flex-1 flex items-center justify-center gap-2 bg-slate-100 text-slate-600 py-2 rounded-xl text-xs font-bold">
                  <Edit3 size={16} /> 写笔记
                </button>
              </div>
              {notes.map((note, idx) => (
                <div key={idx} className="bg-slate-50 p-3 rounded-2xl space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-bold text-primary">时间点 {note.time}</span>
                    <span className="text-[10px] text-slate-400">2026-03-05</span>
                  </div>
                  <p className="text-xs text-slate-700">{note.text}</p>
                  {note.img && <img src={note.img} className="w-full h-20 object-cover rounded-lg" referrerPolicy="no-referrer" />}
                </div>
              ))}
              <div className="text-center py-8">
                <p className="text-[10px] text-slate-400">笔记将实时同步至网页端</p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Actions */}
        <div className="px-4 py-3 border-t border-slate-50 flex gap-3 safe-area-bottom">
          <button className="flex flex-col items-center gap-1 px-2">
            <Bookmark size={20} className="text-slate-400" />
            <span className="text-[10px] text-slate-400">收藏</span>
          </button>
          <button className="flex flex-col items-center gap-1 px-2">
            <MessageSquare size={20} className="text-slate-400" />
            <span className="text-[10px] text-slate-400">答疑</span>
          </button>
          <button className="flex-1 bg-primary text-white font-bold rounded-2xl py-3 shadow-lg shadow-primary/20 active:scale-95 transition-transform">
            加入学习计划
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
