import React, { useState, useEffect } from 'react';
import { Header } from '@/src/components/UI';
import { MOCK_COURSES } from '@/src/types';
import { Filter, ChevronDown, Check } from 'lucide-react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

const Courses = () => {
  const [searchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || '学科分类';
  
  const [activeTab, setActiveTab] = useState(initialTab);
  const [activeCategory, setActiveCategory] = useState('全部');
  const [showFilter, setShowFilter] = useState(false);

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab) {
      // Find which dimension contains this tab/category if it's a specific category
      // For simplicity, we just set the activeTab if it matches a dimension
      if (categories[tab as keyof typeof categories]) {
        setActiveTab(tab);
      } else {
        // If it's a category like '考证', we might want to set the dimension to '考证类型'
        if (tab === '考证') setActiveTab('考证类型');
        if (tab === '兴趣') setActiveTab('兴趣方向');
        if (tab === '新课') setActiveTab('学科分类'); // Default
      }
    }
  }, [searchParams]);

  const categories = {
    '学科分类': ['全部', '数学', '计算机', '外语', '文学', '艺术'],
    '难度等级': ['全部', '入门', '进阶', '高级'],
    '考证类型': ['全部', '计算机二级', '英语四六级', '教师资格证'],
    '兴趣方向': ['全部', '摄影', '烹饪', '心理学', '理财']
  };

  const filterOptions = [
    { label: '课程类型', options: ['全部', '视频课', '音频课', '直播课'] },
    { label: '学习时长', options: ['全部', '10分钟内', '10-30分钟', '30分钟以上'] },
    { label: '难度', options: ['全部', '入门', '进阶', '高级'] },
    { label: '评分', options: ['全部', '4.5以上', '4.0以上'] }
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-24 hide-scrollbar">
      <Header title="课程中心" />

      {/* 4-Dimension Navigation */}
      <div className="sticky top-[104px] bg-white z-30 border-b border-slate-50">
        <div className="flex px-4 py-2 gap-6 overflow-x-auto hide-scrollbar">
          {Object.keys(categories).map(dim => (
            <button
              key={dim}
              onClick={() => {
                setActiveTab(dim);
                setActiveCategory('全部');
              }}
              className={`text-sm font-bold whitespace-nowrap transition-all relative py-1 ${
                activeTab === dim ? 'text-primary' : 'text-slate-400'
              }`}
            >
              {dim}
              {activeTab === dim && (
                <motion.div 
                  layoutId="active-dim"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary rounded-full"
                />
              )}
            </button>
          ))}
        </div>
        
        <div className="flex px-4 py-3 gap-3 overflow-x-auto hide-scrollbar bg-slate-50/50">
          {(categories[activeTab as keyof typeof categories] || categories['学科分类']).map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeCategory === cat 
                  ? 'bg-primary text-white shadow-md shadow-primary/20' 
                  : 'bg-white text-slate-500 border border-slate-100 hover:border-primary/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="px-4 py-2 flex justify-between items-center bg-white">
          <span className="text-[10px] text-slate-400">共 {MOCK_COURSES.length} 门课程</span>
          <button 
            onClick={() => setShowFilter(!showFilter)}
            className={`flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg transition-colors ${
              showFilter ? 'bg-primary text-white' : 'text-slate-500 bg-slate-50'
            }`}
          >
            <Filter size={14} />
            筛选
          </button>
        </div>
      </div>

      {/* Filter Overlay */}
      <AnimatePresence>
        {showFilter && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-white border-b border-slate-100 overflow-hidden"
          >
            <div className="p-4 space-y-6">
              {filterOptions.map(group => (
                <div key={group.label}>
                  <h4 className="text-xs font-bold text-slate-900 mb-3">{group.label}</h4>
                  <div className="flex flex-wrap gap-2">
                    {group.options.map(opt => (
                      <button 
                        key={opt}
                        className={`px-3 py-1.5 rounded-lg text-[10px] border transition-all ${
                          opt === '全部' ? 'bg-primary/5 border-primary/20 text-primary' : 'border-slate-100 text-slate-500'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              <div className="flex gap-3 pt-2">
                <button className="flex-1 py-2.5 rounded-xl border border-slate-100 text-xs font-bold text-slate-500">重置</button>
                <button 
                  onClick={() => setShowFilter(false)}
                  className="flex-2 py-2.5 rounded-xl bg-primary text-white text-xs font-bold shadow-lg shadow-primary/20"
                >
                  查看结果
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Course List */}
      <div className="px-4 mt-4 space-y-4">
        {MOCK_COURSES.filter(course => {
          if (activeCategory === '全部') return true;
          return course.title.includes(activeCategory) || course.description.includes(activeCategory);
        }).map(course => (
          <Link to={`/course/${course.id}`} key={course.id} className="block bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm active:scale-[0.98] transition-transform">
            <div className="relative h-44">
              <img
                src={course.cover}
                alt={course.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md text-white text-[10px] px-2 py-1 rounded-full">
                {course.duration}
              </div>
              {course.badge && (
                <div className="absolute top-3 left-3 bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                  {course.badge}
                </div>
              )}
              <div className="absolute bottom-3 left-3 flex gap-1">
                <span className="bg-white/20 backdrop-blur-md text-white text-[8px] px-1.5 py-0.5 rounded">{course.difficulty}</span>
                {course.durationMinutes <= 10 && (
                  <span className="bg-green-500/80 backdrop-blur-md text-white text-[8px] px-1.5 py-0.5 rounded">碎片化</span>
                )}
              </div>
            </div>
            <div className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-base line-clamp-1 flex-1">{course.title}</h3>
                <span className="text-orange-500 font-bold text-sm ml-2">{course.rating}分</span>
              </div>
              <p className="text-xs text-slate-500 line-clamp-2 mb-4">
                {course.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-slate-100 flex items-center justify-center text-[10px] font-bold">
                    {course.instructor[0]}
                  </div>
                  <span className="text-xs text-slate-600">{course.instructor} · {course.org}</span>
                </div>
                <div className="bg-primary/10 text-primary text-xs font-bold px-4 py-1.5 rounded-full">
                  立即学习
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Courses;
