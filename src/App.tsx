import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { BottomNav } from '@/src/components/UI';
import Home from '@/src/pages/Home';
import Courses from '@/src/pages/Courses';
import Profile from '@/src/pages/Profile';
import CourseDetail from '@/src/pages/CourseDetail';
import CheckIn from '@/src/pages/CheckIn';
import LearningPath from '@/src/pages/LearningPath';
import { motion, AnimatePresence } from 'motion/react';

const PageWrapper = ({ children }: { children: React.ReactNode }) => (
  <motion.div
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: -20 }}
    transition={{ duration: 0.3, ease: "easeOut" }}
    className="flex-1 flex flex-col h-full"
  >
    {children}
  </motion.div>
);

export default function App() {
  return (
    <Router>
      <div className="mobile-container">
        <AnimatePresence mode="wait">
          <Routes>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/courses" element={<PageWrapper><Courses /></PageWrapper>} />
            <Route path="/course/:id" element={<PageWrapper><CourseDetail /></PageWrapper>} />
            <Route path="/check-in" element={<PageWrapper><CheckIn /></PageWrapper>} />
            <Route path="/learning-path" element={<PageWrapper><LearningPath /></PageWrapper>} />
            <Route path="/search" element={<PageWrapper><div className="p-8 text-center text-slate-400">搜索功能开发中...</div></PageWrapper>} />
            <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AnimatePresence>
        <BottomNav />
      </div>
    </Router>
  );
}
