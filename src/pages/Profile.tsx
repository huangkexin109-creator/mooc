import React, { useState } from 'react';
import { 
  Settings, ChevronRight, Book, Bookmark, FileText, Award, 
  Bell, Shield, HelpCircle, LogOut, Users, Share2, UserPlus, 
  MessageCircle, Heart, Star
} from 'lucide-react';
import { Modal } from '@/src/components/UI';

const Profile = () => {
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);

  const stats = [
    { label: '学习时长', value: '128h', unit: '' },
    { label: '累计课程', value: '12', unit: '门' },
    { label: '获得证书', value: '3', unit: '张' },
  ];

  const menuItems = [
    { icon: Book, label: '学习记录', color: 'text-blue-500', bg: 'bg-blue-50' },
    { icon: Bookmark, label: '我的收藏', color: 'text-pink-500', bg: 'bg-pink-50' },
    { icon: FileText, label: '我的笔记与作业', color: 'text-orange-500', bg: 'bg-orange-50' },
    { icon: Award, label: '证书中心', color: 'text-purple-500', bg: 'bg-purple-50' },
  ];

  const socialItems = [
    { icon: Users, label: '学习小组', color: 'text-indigo-500', bg: 'bg-indigo-50', badge: '新动态' },
    { icon: UserPlus, label: '邀请好友一起学', color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { icon: Share2, label: '分享我的成就', color: 'text-cyan-500', bg: 'bg-cyan-50', action: () => setIsShareModalOpen(true) },
  ];

  const settingsItems = [
    { icon: Bell, label: '消息通知设置' },
    { icon: Shield, label: '账号安全设置' },
    { icon: HelpCircle, label: '意见反馈' },
  ];

  return (
    <div className="flex-1 overflow-y-auto pb-24 hide-scrollbar bg-slate-50">
      {/* User Header */}
      <div className="bg-white px-4 pt-12 pb-8 rounded-b-[40px] shadow-sm">
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-3xl bg-primary/10 border-2 border-white shadow-lg flex items-center justify-center text-primary text-2xl font-bold">
              K
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900">学习者 Kexin</h2>
              <p className="text-xs text-slate-400">ID: 20260305</p>
            </div>
          </div>
          <button className="p-2 bg-slate-50 rounded-xl text-slate-400">
            <Settings size={20} />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center">
              <p className="text-lg font-bold text-slate-900">
                {stat.value}<span className="text-[10px] font-normal text-slate-400 ml-0.5">{stat.unit}</span>
              </p>
              <p className="text-[10px] text-slate-400 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Social Section */}
      <div className="px-4 mt-6">
        <h3 className="text-xs font-bold text-slate-400 mb-3 ml-2">社交互动</h3>
        <div className="bg-white rounded-3xl p-2 shadow-sm space-y-1">
          {socialItems.map((item, idx) => (
            <button 
              key={idx} 
              onClick={item.action}
              className="w-full flex items-center justify-between p-3 active:bg-slate-50 rounded-2xl transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${item.bg} ${item.color} flex items-center justify-center`}>
                  <item.icon size={20} />
                </div>
                <span className="text-sm font-medium text-slate-700">{item.label}</span>
              </div>
              <div className="flex items-center gap-2">
                {item.badge && <span className="px-2 py-0.5 bg-red-500 text-white text-[8px] rounded-full">{item.badge}</span>}
                <ChevronRight size={18} className="text-slate-300" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Learning Menu */}
      <div className="px-4 mt-6">
        <h3 className="text-xs font-bold text-slate-400 mb-3 ml-2">学习管理</h3>
        <div className="bg-white rounded-3xl p-2 shadow-sm space-y-1">
          {menuItems.map((item, idx) => (
            <button key={idx} className="w-full flex items-center justify-between p-3 active:bg-slate-50 rounded-2xl transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl ${item.bg} ${item.color} flex items-center justify-center`}>
                  <item.icon size={20} />
                </div>
                <span className="text-sm font-medium text-slate-700">{item.label}</span>
              </div>
              <ChevronRight size={18} className="text-slate-300" />
            </button>
          ))}
        </div>
      </div>

      {/* Settings Menu */}
      <div className="px-4 mt-6">
        <h3 className="text-xs font-bold text-slate-400 mb-3 ml-2">系统设置</h3>
        <div className="bg-white rounded-3xl p-2 shadow-sm space-y-1">
          {settingsItems.map((item, idx) => (
            <button key={idx} className="w-full flex items-center justify-between p-3 active:bg-slate-50 rounded-2xl transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center">
                  <item.icon size={20} />
                </div>
                <span className="text-sm font-medium text-slate-700">{item.label}</span>
              </div>
              <ChevronRight size={18} className="text-slate-300" />
            </button>
          ))}
        </div>
      </div>

      {/* Logout */}
      <div className="px-4 mt-6 mb-8">
        <button className="w-full bg-white text-red-500 font-bold py-4 rounded-3xl shadow-sm flex items-center justify-center gap-2 active:bg-red-50 transition-colors">
          <LogOut size={20} />
          退出登录
        </button>
      </div>

      {/* Share Modal */}
      <Modal isOpen={isShareModalOpen} onClose={() => setIsShareModalOpen(false)} title="分享我的成就">
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-primary to-indigo-600 p-6 rounded-3xl text-white">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h4 className="text-lg font-bold">学习报告</h4>
                <p className="text-[10px] opacity-80">2026年3月第一周</p>
              </div>
              <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                <Star size={20} />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <div>
                  <p className="text-3xl font-bold">128</p>
                  <p className="text-[10px] opacity-80">本周学习时长 (min)</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold">Top 5%</p>
                  <p className="text-[10px] opacity-80">全站排名</p>
                </div>
              </div>
              <div className="h-1 bg-white/20 rounded-full overflow-hidden">
                <div className="h-full w-4/5 bg-white" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4">
            {[
              { label: '微信', icon: MessageCircle, color: 'text-green-500' },
              { icon: Heart, label: '朋友圈', color: 'text-orange-500' },
              { icon: Users, label: 'QQ', color: 'text-blue-500' },
              { icon: Share2, label: '更多', color: 'text-slate-400' }
            ].map((p, i) => (
              <button key={i} className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center">
                  <p.icon size={24} className={p.color} />
                </div>
                <span className="text-[10px] text-slate-500">{p.label}</span>
              </button>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Profile;
