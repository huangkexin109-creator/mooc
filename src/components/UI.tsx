import React, { useState } from 'react';
import { Home, BookOpen, Search, User, PlayCircle, X, Mic, History, TrendingUp as TrendingIcon } from 'lucide-react';
import { NavLink, Link } from 'react-router-dom';
import { cn, Course } from '@/src/types';
import { motion, AnimatePresence } from 'motion/react';

export const BottomNav = () => {
  const navItems = [
    { icon: Home, label: '首页', path: '/' },
    { icon: BookOpen, label: '课程', path: '/courses' },
    { icon: Search, label: '搜索', path: '/search' },
    { icon: User, label: '我的', path: '/profile' },
  ];

  return (
    <nav className="fixed-in-container bottom-0 bg-white/80 backdrop-blur-xl border-t border-slate-100 flex justify-around items-center py-2 safe-area-bottom z-50">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          className={({ isActive }) =>
            cn(
              "flex flex-col items-center gap-1 transition-all duration-300 group relative px-6 py-1",
              isActive ? "text-primary" : "text-slate-400"
            )
          }
        >
          {({ isActive }) => (
            <>
              <motion.div
                whileHover={{ y: -8, scale: 1.2, rotate: [0, -10, 10, 0] }}
                whileTap={{ scale: 0.8 }}
                className="relative z-10"
              >
                <item.icon size={24} className={cn("transition-all duration-300", isActive ? "drop-shadow-[0_0_8px_rgba(var(--primary-rgb),0.5)]" : "")} />
              </motion.div>
              <span className={cn("text-[10px] font-bold relative z-10 transition-all duration-300", isActive ? "scale-110" : "scale-100 opacity-70")}>
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="nav-active-bg"
                  className="absolute inset-0 bg-primary/10 rounded-2xl -z-0 mx-2 my-1"
                  initial={false}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <motion.div 
                className="absolute -bottom-1 w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                animate={isActive ? { opacity: 1, scale: 1.5 } : { opacity: 0, scale: 0 }}
              />
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export const Modal = ({ isOpen, onClose, title, children }: { isOpen: boolean; onClose: () => void; title: string; children: React.ReactNode }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="modal-overlay" onClick={onClose}>
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 100 }}
            className="modal-content" 
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold text-slate-900">{title}</h3>
              <button onClick={onClose} className="p-2 bg-slate-50 rounded-full text-slate-400">
                <X size={20} />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export const SearchOverlay = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  const history = ['Python', '高等数学', 'UI设计'];
  const hotSearch = ['考证专区', '职场沟通', '深度学习', '英语口语'];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-white z-[100] flex flex-col max-w-md mx-auto"
        >
          <div className="px-4 py-3 flex items-center gap-3 border-b border-slate-50">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                autoFocus
                type="text"
                placeholder="搜索关键词或语音搜索"
                className="w-full bg-slate-100 rounded-full py-2 pl-10 pr-10 text-sm focus:outline-none"
              />
              <Mic className="absolute right-3 top-1/2 -translate-y-1/2 text-primary" size={18} />
            </div>
            <button onClick={onClose} className="text-sm text-slate-500">取消</button>
          </div>

          <div className="p-4 space-y-8">
            <section>
              <div className="flex justify-between items-center mb-4">
                <div className="flex items-center gap-2 text-slate-900 font-bold">
                  <History size={16} />
                  <span className="text-sm">搜索历史</span>
                </div>
                <button className="text-xs text-slate-400">清空</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {history.map(item => (
                  <span key={item} className="px-3 py-1.5 bg-slate-50 rounded-full text-xs text-slate-600">{item}</span>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-2 text-slate-900 font-bold mb-4">
                <TrendingIcon size={16} className="text-orange-500" />
                <span className="text-sm">热门搜索</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {hotSearch.map(item => (
                  <span key={item} className="px-3 py-1.5 bg-slate-50 rounded-full text-xs text-slate-600">{item}</span>
                ))}
              </div>
            </section>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export const Header = ({ title, showSearch = true }: { title: string; showSearch?: boolean }) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 bg-white z-40 px-4 py-3 flex flex-col gap-3 border-b border-slate-50">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold text-slate-900">{title}</h1>
          <Link to="/profile" className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden">
            <User size={18} className="text-slate-600" />
          </Link>
        </div>
        {showSearch && (
          <div className="relative" onClick={() => setIsSearchOpen(true)}>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <div className="w-full bg-slate-100 rounded-full py-2 pl-10 pr-10 text-sm text-slate-400">
              搜索关键词或语音搜索
            </div>
            <Mic className="absolute right-3 top-1/2 -translate-y-1/2 text-primary" size={18} />
          </div>
        )}
      </header>
      <SearchOverlay isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </>
  );
};

export const CourseCard: React.FC<{ course: Course; variant?: 'vertical' | 'horizontal' }> = ({ course, variant = 'vertical' }) => {
  if (variant === 'horizontal') {
    return (
      <Link to={`/course/${course.id}`} className="flex gap-3 bg-white p-2 rounded-xl border border-slate-100 active:scale-95 transition-transform group">
        <div className="relative w-24 h-16 flex-shrink-0 overflow-hidden rounded-lg">
          <img
            src={course.cover}
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/40 to-transparent flex items-center justify-center p-1">
            <span className="text-[9px] text-white font-black text-center line-clamp-2 leading-tight drop-shadow-lg tracking-tighter uppercase">
              {course.title.split(' ').map(w => w[0]).join('').toUpperCase() || course.title.substring(0, 2)}
            </span>
          </div>
          {course.badge && (
            <div className="absolute top-0 right-0 bg-orange-500 text-white text-[8px] px-1 py-0.5 rounded-bl-lg font-bold z-10">
              {course.badge}
            </div>
          )}
        </div>
        <div className="flex-1 flex flex-col justify-between py-0.5">
          <h3 className="text-sm font-bold line-clamp-1 group-hover:text-primary transition-colors">{course.title}</h3>
          <div className="flex justify-between items-center">
            <span className="text-[10px] text-slate-400">{course.instructor} | {course.org}</span>
            <span className="text-[10px] font-bold text-orange-500">{course.rating}分</span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/course/${course.id}`} className="flex-shrink-0 w-48 bg-white rounded-xl overflow-hidden border border-slate-100 active:scale-95 transition-transform group">
      <div className="relative h-28 overflow-hidden">
        <img
          src={course.cover}
          alt={course.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/30 flex flex-col items-center justify-center p-4 text-center">
          <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center mb-1 border border-white/30">
             <span className="text-white font-black text-[10px]">{course.title.substring(0, 1)}</span>
          </div>
          <span className="text-white font-bold text-[10px] drop-shadow-md line-clamp-2 leading-tight">
            {course.title}
          </span>
        </div>
        <div className="absolute bottom-2 right-2 bg-black/50 backdrop-blur-sm text-white text-[10px] px-1.5 py-0.5 rounded z-10">
          {course.duration}
        </div>
        {course.badge && (
          <div className="absolute top-0 right-0 bg-orange-500 text-white text-[10px] px-2 py-0.5 rounded-bl-xl font-bold z-10">
            {course.badge}
          </div>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-sm font-bold line-clamp-1 mb-1 group-hover:text-primary transition-colors">{course.title}</h3>
        <p className="text-[11px] text-slate-400 mb-2">{course.instructor} · {course.org}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <span className="text-[10px] font-bold text-orange-500">{course.rating}</span>
            <span className="text-[10px] text-slate-300">|</span>
            <span className="text-[10px] text-slate-400">{course.students}人学</span>
          </div>
          {course.durationMinutes <= 10 && (
            <span className="text-[9px] bg-green-50 text-green-600 px-1.5 py-0.5 rounded">碎片化</span>
          )}
        </div>
      </div>
    </Link>
  );
};
