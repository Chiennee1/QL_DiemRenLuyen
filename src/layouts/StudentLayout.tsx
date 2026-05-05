import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  CalendarDays, 
  FileUp, 
  History as HistoryIcon, 
  Settings, 
  LogOut,
  Bell,
  Menu,
  ChevronDown,
  User,
  QrCode
} from 'lucide-react';
import Dashboard from '../components/Dashboard';
import Activities from '../components/Activities';
import Proofs from '../components/Proofs';
import History from '../components/History';
import Notifications from '../components/Notifications';
import Profile from '../components/Profile';
import QRCheckin from '../components/QRCheckin';
import SettingsView from '../components/Settings';
import { useNavigate } from 'react-router-dom';

const student = {
  name: "Đào Công",
  code: "2405001",
  class: "KTPM2021",
  avatar: "https://ui-avatars.com/api/?name=Đào+Công&background=randon&color=fff&background=3b82f6"
};

type TabType = 'dashboard' | 'activities' | 'proofs' | 'history' | 'notifications' | 'profile' | 'qr-checkin' | 'settings';

export default function StudentLayout() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    { id: 'dashboard', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'activities', label: 'Hoạt động', icon: CalendarDays },
    { id: 'qr-checkin', label: 'Quét QR Check-in', icon: QrCode },
    { id: 'proofs', label: 'Khai báo minh chứng', icon: FileUp },
    { id: 'history', label: 'Lịch sử tích điểm', icon: HistoryIcon },
  ] as const;

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'activities':
        return <Activities />;
      case 'qr-checkin':
        return <QRCheckin />;
      case 'proofs':
        return <Proofs />;
      case 'history':
        return <History />;
      case 'notifications':
        return <Notifications />;
      case 'profile':
        return <Profile />;
      case 'settings':
        return <SettingsView />;
      default:
        return (
          <div className="flex flex-col items-center justify-center py-20 text-slate-500">
            <HistoryIcon className="w-12 h-12 mb-4 text-slate-300" />
            <p>Tính năng đang được phát triển trong bản mẫu UX này.</p>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 border-r border-slate-900 fixed inset-y-0 z-10">
        <div className="p-8 pb-12">
          <div className="flex items-center gap-2 text-white">
            <span className="text-3xl font-black tracking-tighter uppercase whitespace-nowrap">UniPoints</span>
          </div>
        </div>

        <nav className="flex-1 px-6 space-y-6">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-4 text-left transition-colors ${
                  isActive 
                    ? 'text-white' 
                    : 'text-slate-500 hover:text-slate-300'
                }`}
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${isActive ? 'bg-white text-slate-900' : 'border border-slate-700 text-slate-400'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-bold text-xs uppercase tracking-widest">{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="p-6 border-t border-slate-800">
          <button onClick={() => setActiveTab('settings')} className={`w-full flex items-center gap-4 text-sm font-bold uppercase tracking-widest transition-colors mb-4 ${activeTab === 'settings' ? 'text-white' : 'text-slate-500 hover:text-white'}`}>
            <Settings className="w-5 h-5" />
            Cài đặt
          </button>
          <button onClick={() => navigate('/login')} className="w-full flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-orange-500 hover:text-orange-400 transition-colors">
            <LogOut className="w-5 h-5" />
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-64 flex flex-col min-h-screen relative overflow-hidden">
        {/* Decorative Background Element */}
        <div className="fixed bottom-[-10%] right-[-5%] text-[40vh] md:text-[60vh] font-black text-slate-200 leading-none opacity-30 pointer-events-none select-none z-0">
          UP
        </div>

        {/* Top Header */}
        <header className="bg-slate-50/90 backdrop-blur-sm border-b-4 border-slate-900 h-20 flex items-center justify-between px-6 sm:px-12 sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden p-2 -ml-2 text-slate-900 hover:bg-slate-200 rounded-full"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
            
            {/* Breadcrumb / Title indication */}
            <h2 className="text-sm font-black uppercase tracking-widest text-slate-900 hidden sm:block">
              {menuItems.find(m => m.id === activeTab)?.label || (activeTab === 'settings' ? 'Cài đặt' : '')}
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <button 
              onClick={() => setActiveTab('notifications')}
              className={`relative hover:text-orange-500 transition-colors ${activeTab === 'notifications' ? 'text-orange-500' : 'text-slate-900'}`}
            >
              <Bell className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-3 h-3 bg-orange-500 rounded-full border-2 border-slate-50"></span>
            </button>
            
            <div className="h-8 w-1 bg-slate-900 hidden sm:block"></div>
            
            <button 
              onClick={() => setActiveTab('profile')}
              className={`flex items-center gap-3 hover:opacity-80 transition-opacity ${activeTab === 'profile' ? 'bg-slate-200 px-3 py-1 rounded-full -mx-3' : ''}`}
            >
              <div className="text-right hidden sm:block">
                <p className="text-sm font-black uppercase text-slate-900 leading-none">{student.name}</p>
                <p className="text-xs font-mono text-slate-500 mt-1">{student.code}</p>
              </div>
              <img src={student.avatar} alt="Avatar" referrerPolicy="no-referrer" className="w-10 h-10 rounded-none border-2 border-slate-900 bg-slate-200" />
              <ChevronDown className="w-5 h-5 text-slate-900 hidden sm:block" />
            </button>
          </div>
        </header>

        {/* Mobile Navigation (Slide down) */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.nav 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-slate-900 border-b-4 border-slate-900 overflow-hidden relative z-20"
            >
              <div className="px-6 py-6 space-y-6">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        setActiveTab(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-4 text-left ${
                        isActive ? 'text-white' : 'text-slate-500'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${isActive ? 'bg-white text-slate-900' : 'border border-slate-700 text-slate-400'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-bold text-xs uppercase tracking-widest">{item.label}</span>
                    </button>
                  )
                })}
                <button
                  onClick={() => {
                    setActiveTab('settings');
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-4 text-left ${
                    activeTab === 'settings' ? 'text-white' : 'text-slate-500'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${activeTab === 'settings' ? 'bg-white text-slate-900' : 'border border-slate-700 text-slate-400'}`}>
                    <Settings className="w-5 h-5" />
                  </div>
                  <span className="font-bold text-xs uppercase tracking-widest">Cài đặt</span>
                </button>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Page Content */}
        <div className="flex-1 p-6 sm:p-12 w-full mx-auto relative z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -10, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
