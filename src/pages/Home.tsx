import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Header, CourseCard, Modal } from '@/src/components/UI';
import { MOCK_COURSES } from '@/src/types';
import { PlayCircle, Award, Zap, Heart, TrendingUp, Clock, Bell, ChevronRight, Calendar } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentBanner, setCurrentBanner] = useState(0);

  const banners = [
    {
      title: 'MOOC网课',
      subtitle: '碎片化学习，随时随地提升',
      image: 'https://picsum.photos/seed/banner1/1080/1920',
      color: 'from-blue-600/80'
    },
    {
      title: '职场充电站',
      subtitle: '10分钟掌握核心职场技能',
      image: 'https://picsum.photos/seed/banner2/1080/1920',
      color: 'from-indigo-600/80'
    },
    {
      title: '考证冲刺班',
      subtitle: '名师精讲，助力高效通关',
      image: 'https://picsum.photos/seed/banner3/1080/1920',
      color: 'from-purple-600/80'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner(prev => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const categories = [
    { icon: Calendar, label: '每日打卡', color: 'bg-blue-50 text-blue-500', path: '/check-in' },
    { icon: PlayCircle, label: '开始学习', color: 'bg-emerald-50 text-emerald-500', path: '/learning-path' },
    { icon: Award, label: '考证专区', color: 'bg-orange-50 text-orange-500', path: '/courses?tab=考证' },
    { icon: Zap, label: '新课推荐', color: 'bg-purple-50 text-purple-500', path: '/courses?tab=新课' },
    { icon: Heart, label: '兴趣拓展', color: 'bg-pink-50 text-pink-500', path: '/courses?tab=兴趣' },
    { icon: TrendingUp, label: '热门分类', color: 'bg-indigo-50 text-indigo-500', path: '/courses' },
  ];

  const leaderboards = [
    { title: '高分好课', icon: TrendingUp, color: 'text-primary', courses: MOCK_COURSES.slice(0, 3) },
    { title: '新课推荐', icon: Zap, color: 'text-purple-500', courses: MOCK_COURSES.slice(2, 5) },
    { title: '学习人数TOP', icon: Award, color: 'text-orange-500', courses: [MOCK_COURSES[0], MOCK_COURSES[2], MOCK_COURSES[4]] },
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-32 hide-scrollbar">
      <Header title="MOOC网课平台" />

      {/* Dynamic Banner Carousel */}
      <section className="px-4 mt-4">
        <div className="relative h-44 rounded-2xl overflow-hidden shadow-lg shadow-primary/10">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentBanner}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0"
            >
              <img
                src={banners[currentBanner].image}
                alt="Banner"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className={`absolute inset-0 bg-gradient-to-t ${banners[currentBanner].color} to-transparent flex flex-col justify-end p-5`}>
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-white rounded-full" />
                    </div>
                  </div>
                  <span className="text-white/80 text-[10px] font-bold tracking-widest">MOOC LOGO</span>
                </div>
                <h2 className="text-white font-bold text-2xl mb-1">{banners[currentBanner].title}</h2>
                <p className="text-white/90 text-xs mb-4">{banners[currentBanner].subtitle}</p>
                <Link to="/learning-path" className="w-fit bg-white text-primary text-[10px] font-bold px-4 py-1.5 rounded-full shadow-lg">
                  立即学习
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="absolute bottom-3 right-5 flex gap-1.5">
            {banners.map((_, idx) => (
              <div 
                key={idx} 
                className={`h-1 rounded-full transition-all duration-300 ${idx === currentBanner ? 'w-4 bg-white' : 'w-1 bg-white/40'}`} 
              />
            ))}
          </div>
        </div>
      </section>

      {/* Recommendations */}
      <section className="mt-6">
        <div className="px-4 flex justify-between items-center mb-3">
          <h2 className="font-bold text-base">个性化推荐</h2>
          <span className="text-xs text-slate-400">基于您的偏好</span>
        </div>
        <div className="flex gap-4 overflow-x-auto px-4 pb-2 hide-scrollbar">
          {MOCK_COURSES.slice(0, 5).map(course => (
            <CourseCard key={course.id} course={course} />
          ))}
        </div>
      </section>

      {/* Core Zones - Grid Layout */}
      <section className="mt-6 px-4">
        <div className="grid grid-cols-3 gap-y-6 gap-x-4 py-2">
          {categories.map((cat, idx) => (
            <Link 
              key={idx} 
              to={cat.path}
              className="flex flex-col items-center gap-2 group"
            >
              <motion.div 
                whileHover={{ y: -5, scale: 1.05 }}
                whileTap={{ scale: 0.9 }}
                className={`w-16 h-16 rounded-2xl ${cat.color} flex items-center justify-center shadow-sm transition-all group-hover:shadow-md group-hover:shadow-primary/10`}
              >
                <cat.icon size={32} />
              </motion.div>
              <span className="text-[11px] font-bold text-slate-600 group-hover:text-primary transition-colors">{cat.label}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Daily Study */}
      <section className="mt-8 px-4">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-bold text-base">每日学习专区</h2>
          <div className="flex items-center gap-1 text-[10px] text-primary bg-primary/5 px-2 py-0.5 rounded-full">
            <Clock size={12} />
            <span>轻量化课程</span>
          </div>
        </div>
        <div className="space-y-3">
          {MOCK_COURSES.filter(c => c.durationMinutes <= 10).slice(0, 2).map(course => (
            <CourseCard key={course.id} course={course} variant="horizontal" />
          ))}
        </div>
      </section>

      {/* Leaderboards */}
      <section className="mt-8 px-4">
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-bold text-base">学习榜单</h2>
          <button className="text-xs text-slate-400 flex items-center">
            全部榜单 <ChevronRight size={14} />
          </button>
        </div>
        <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4">
          {leaderboards.map((board, bIdx) => (
            <div key={bIdx} className="w-72 flex-shrink-0 bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <board.icon size={18} className={board.color} />
                <h3 className="text-sm font-bold">{board.title}</h3>
              </div>
              <div className="space-y-4">
                {board.courses.map((course, idx) => (
                  <div key={course.id} className="flex items-center gap-3">
                    <span className={`text-sm font-bold w-4 ${idx === 0 ? 'text-orange-500' : 'text-slate-300'}`}>
                      {idx + 1}
                    </span>
                    <div className="flex-1">
                      <CourseCard course={course} variant="horizontal" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Floating Continue Button */}
      <div className="fixed-in-container bottom-20 px-4 z-50">
        <motion.button
          whileTap={{ scale: 0.95 }}
          className="w-full bg-slate-900 text-white rounded-full py-3 px-6 flex items-center justify-between shadow-2xl shadow-black/30"
        >
          <div className="flex items-center gap-3">
            <PlayCircle size={24} className="text-primary" />
            <div className="text-left">
              <p className="text-[10px] text-white/60">继续学习上次课程</p>
              <p className="text-xs font-bold line-clamp-1">Python 零基础入门 - 第3节</p>
            </div>
          </div>
          <span className="text-xs font-bold text-primary">立即前往</span>
        </motion.button>
      </div>

      {/* Modal Demo */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title="学习提醒设置"
      >
        <div className="space-y-6">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
            <div className="flex items-center gap-3">
              <Bell className="text-primary" size={20} />
              <div>
                <p className="text-sm font-bold">每日学习提醒</p>
                <p className="text-[10px] text-slate-400">开启后每天 20:00 提醒学习</p>
              </div>
            </div>
            <div className="w-10 h-5 bg-primary rounded-full relative">
              <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full shadow-sm" />
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed">
            设置提醒可以帮助您更好地利用碎片化时间进行学习。您可以根据自己的作息时间自定义提醒。
          </p>
          <button 
            onClick={() => setIsModalOpen(false)}
            className="w-full bg-primary text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20"
          >
            保存设置
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default Home;
