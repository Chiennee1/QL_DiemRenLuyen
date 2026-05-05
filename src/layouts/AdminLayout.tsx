import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  CalendarDays, 
  FileCheck, 
  Users, 
  Settings, 
  LogOut,
  Bell,
  Menu,
  ChevronDown,
  ShieldAlert
} from 'lucide-react';
import { useNavigate, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import AdminDashboard from '../components/admin/AdminDashboard';
import AdminProofs from '../components/admin/AdminProofs';
import AdminActivities from '../components/admin/AdminActivities';

const adminProfile = {
  name: "Nguyễn Văn A",
  role: "Chuyên viên CTSV",
  department: "Phòng Công tác Sinh viên",
  avatar: "https://ui-avatars.com/api/?name=Nguyễn+Văn+A&background=randon&color=fff&background=ea580c"
};

export default function AdminLayout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { id: 'dashboard', path: '/admin', label: 'Tổng quan', icon: LayoutDashboard, exact: true },
    { id: 'activities', path: '/admin/activities', label: 'Quản lý Hoạt động', icon: CalendarDays },
    { id: 'proofs', path: '/admin/proofs', label: 'Xét duyệt Minh chứng', icon: FileCheck },
    { id: 'students', path: '/admin/students', label: 'Quản lý Sinh viên', icon: Users },
  ];

  const getActiveState = (path: string, exact?: boolean) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  const getActiveMenuName = () => {
    const active = menuItems.find(m => getActiveState(m.path, m.exact));
    return active ? active.label : 'Cổng Cán Bộ';
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      {/* Sidebar Desktop */}
      <aside className="hidden md:flex flex-col w-72 bg-slate-900 border-r border-slate-900 fixed inset-y-0 z-10">
        <div className="p-8 pb-12">
          <div className="flex items-center gap-3 text-white">
            <div className="w-10 h-10 bg-orange-500 flex items-center justify-center font-black text-xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]">
              <ShieldAlert className="w-5 h-5 text-white" />
            </div>
            <span className="text-2xl font-black tracking-tighter uppercase whitespace-nowrap">Admin Portal</span>
          </div>
        </div>

        <nav className="flex-1 px-6 space-y-4">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = getActiveState(item.path, item.exact);
            return (
              <button
                key={item.id}
                onClick={() => navigate(item.path)}
                className={`w-full flex items-center gap-4 text-left transition-all ${
                  isActive 
                    ? 'text-white' 
                    : 'text-slate-500 hover:text-slate-300 hover:translate-x-2'
                }`}
              >
                <div className={`w-12 h-12 rounded-none flex items-center justify-center shrink-0 border-2 ${isActive ? 'bg-orange-500 border-orange-500 text-white' : 'border-slate-700 text-slate-400 bg-slate-800'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="font-bold text-xs uppercase tracking-widest">{item.label}</span>
              </button>
            )
          })}
        </nav>

        <div className="p-6 border-t border-slate-800 space-y-4">
          <button className="w-full flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-white transition-colors">
            <Settings className="w-5 h-5" />
            Cài đặt hệ thống
          </button>
          <button onClick={() => navigate('/login')} className="w-full flex items-center gap-4 text-sm font-bold uppercase tracking-widest text-red-500 hover:text-red-400 transition-colors">
            <LogOut className="w-5 h-5" />
            Đăng xuất
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 md:ml-72 flex flex-col min-h-screen relative overflow-hidden">
        {/* Decorative Background Element */}
        <div className="fixed bottom-[-10%] right-[-5%] text-[40vh] md:text-[60vh] font-black text-slate-200 leading-none opacity-30 pointer-events-none select-none z-0">
          ADMIN
        </div>

        {/* Top Header */}
        <header className="bg-white/90 backdrop-blur-md border-b-4 border-slate-900 h-24 flex items-center justify-between px-6 sm:px-12 sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden p-2 -ml-2 text-slate-900 hover:bg-slate-200 rounded-full"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <Menu className="w-6 h-6" />
            </button>
            
            <h2 className="text-sm font-black uppercase tracking-widest text-slate-900 hidden sm:block">
              {getActiveMenuName()}
            </h2>
          </div>

          <div className="flex items-center gap-6">
            <button className="relative text-slate-900 hover:text-orange-500 transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-3 h-3 bg-orange-500 rounded-full border-2 border-white"></span>
            </button>
            
            <div className="h-8 w-1 bg-slate-900 hidden sm:block"></div>
            
            <button className="flex items-center gap-4 hover:opacity-80 transition-opacity">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-black uppercase text-slate-900 leading-none">{adminProfile.name}</p>
                <p className="text-xs font-mono text-orange-500 font-bold mt-1 uppercase">{adminProfile.role}</p>
              </div>
              <img src={adminProfile.avatar} alt="Avatar" className="w-12 h-12 rounded-none border-4 border-slate-900 bg-slate-200" />
              <ChevronDown className="w-5 h-5 text-slate-900 hidden sm:block" />
            </button>
          </div>
        </header>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.nav 
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden bg-slate-900 border-b-4 border-slate-900 overflow-hidden relative z-20"
            >
              <div className="px-6 py-6 space-y-4">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = getActiveState(item.path, item.exact);
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        navigate(item.path);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-4 text-left ${
                        isActive ? 'text-white' : 'text-slate-500'
                      }`}
                    >
                      <div className={`w-12 h-12 flex items-center justify-center shrink-0 border-2 ${isActive ? 'bg-orange-500 border-orange-500 text-white' : 'border-slate-700 text-slate-400 bg-slate-800'}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-bold text-xs uppercase tracking-widest">{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>

        {/* Page Content */}
        <div className="flex-1 p-6 sm:p-12 w-full mx-auto relative z-10 overflow-y-auto">
          <Routes>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="/activities" element={<AdminActivities />} />
            <Route path="/proofs" element={<AdminProofs />} />
            <Route path="/students" element={<div className="font-black text-2xl uppercase">Quản lý sinh viên (Đang phát triển)</div>} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
