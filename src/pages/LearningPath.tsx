import React from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, Play, Clock, BookOpen, Award, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { MOCK_COURSES } from '@/src/types';

const LearningPath = () => {
  const navigate = useNavigate();
  
  const currentCourse = MOCK_COURSES[0];
  const progress = 65;

  const steps = [
    { title: '基础概念入门', status: 'completed', duration: '15min' },
    { title: '核心语法解析', status: 'completed', duration: '25min' },
    { title: '实战案例演练', status: 'current', duration: '40min' },
    { title: '进阶技巧提升', status: 'locked', duration: '30min' },
    { title: '综合项目实战', status: 'locked', duration: '60min' },
  ];

  return (
    <div className="flex-1 bg-slate-50 flex flex-col h-full overflow-hidden">
      <header className="bg-white px-4 py-4 flex items-center gap-4 border-b border-slate-100">
        <button onClick={() => navigate(-1)} className="p-2 bg-slate-50 rounded-full text-slate-400">
          <ChevronLeft size={20} />
        </button>
        <h1 className="text-lg font-bold">学习路径</h1>
      </header>

      <div className="flex-1 overflow-y-auto p-4 space-y-6 hide-scrollbar">
        {/* Current Progress Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
          <div className="flex gap-4 mb-6">
            <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
              <img src={currentCourse.cover} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="flex-1">
              <h2 className="font-bold text-sm mb-2 line-clamp-2">{currentCourse.title}</h2>
              <div className="flex items-center gap-2 text-[10px] text-slate-400">
                <Clock size={12} />
                <span>已学 45/120 分钟</span>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between items-center text-[10px]">
              <span className="text-slate-400 font-medium">当前进度</span>
              <span className="text-primary font-bold">{progress}%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className="h-full bg-primary"
              />
            </div>
          </div>
        </div>

        {/* Learning Steps */}
        <div className="space-y-4">
          <h3 className="font-bold text-sm ml-2">学习阶段</h3>
          <div className="space-y-0 relative">
            {/* Vertical Line */}
            <div className="absolute left-[19px] top-4 bottom-4 w-0.5 bg-slate-200" />
            
            {steps.map((step, idx) => (
              <div key={idx} className="relative flex gap-6 pb-8 last:pb-0">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center z-10 shadow-sm ${
                  step.status === 'completed' ? 'bg-primary text-white' :
                  step.status === 'current' ? 'bg-white border-2 border-primary text-primary' :
                  'bg-white border-2 border-slate-200 text-slate-300'
                }`}>
                  {step.status === 'completed' ? <CheckCircle2 size={20} /> : 
                   step.status === 'current' ? <Play size={18} fill="currentColor" /> :
                   <BookOpen size={18} />}
                </div>
                
                <div className={`flex-1 bg-white p-4 rounded-2xl border shadow-sm transition-all ${
                  step.status === 'current' ? 'border-primary/30 ring-4 ring-primary/5' : 'border-slate-100'
                }`}>
                  <div className="flex justify-between items-center mb-1">
                    <h4 className={`text-sm font-bold ${step.status === 'locked' ? 'text-slate-400' : 'text-slate-900'}`}>
                      {step.title}
                    </h4>
                    <span className="text-[10px] text-slate-400">{step.duration}</span>
                  </div>
                  <p className="text-[10px] text-slate-400">
                    {step.status === 'completed' ? '已完成学习' : 
                     step.status === 'current' ? '正在进行中...' : '尚未解锁'}
                  </p>
                  
                  {step.status === 'current' && (
                    <button className="mt-3 w-full bg-primary text-white text-[10px] font-bold py-2 rounded-xl shadow-md shadow-primary/20">
                      继续学习
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningPath;
