import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, Shield, Moon, Globe, Key, Smartphone, Check, ChevronDown } from 'lucide-react';

type SettingsTab = 'security' | 'notifications' | 'theme' | 'devices';

export default function Settings() {
  const [activeTab, setActiveTab] = useState<SettingsTab>('security');
  
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState<'vi' | 'en'>('vi');

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      <div className="border-b-4 border-slate-900 pb-8">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-slate-900 leading-none">Cài đặt</h1>
        <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mt-4">Tùy chỉnh hệ thống & tài khoản</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1 space-y-2">
          <button 
            onClick={() => setActiveTab('security')}
            className={`w-full text-left px-6 py-4 font-black uppercase tracking-widest text-xs flex items-center gap-3 transition-colors ${activeTab === 'security' ? 'bg-slate-900 text-white' : 'bg-transparent text-slate-500 hover:bg-slate-200'}`}
          >
            <Shield className="w-5 h-5" /> Bảo mật & Đăng nhập
          </button>
          <button 
            onClick={() => setActiveTab('notifications')}
            className={`w-full text-left px-6 py-4 font-black uppercase tracking-widest text-xs flex items-center gap-3 transition-colors ${activeTab === 'notifications' ? 'bg-slate-900 text-white' : 'bg-transparent text-slate-500 hover:bg-slate-200'}`}
          >
            <Bell className="w-5 h-5" /> Thông báo
          </button>
          <button 
            onClick={() => setActiveTab('theme')}
            className={`w-full text-left px-6 py-4 font-black uppercase tracking-widest text-xs flex items-center gap-3 transition-colors ${activeTab === 'theme' ? 'bg-slate-900 text-white' : 'bg-transparent text-slate-500 hover:bg-slate-200'}`}
          >
            <Globe className="w-5 h-5" /> Giao diện & Ngôn ngữ
          </button>
          <button 
            onClick={() => setActiveTab('devices')}
            className={`w-full text-left px-6 py-4 font-black uppercase tracking-widest text-xs flex items-center gap-3 transition-colors ${activeTab === 'devices' ? 'bg-slate-900 text-white' : 'bg-transparent text-slate-500 hover:bg-slate-200'}`}
          >
            <Smartphone className="w-5 h-5" /> Thiết bị liên kết
          </button>
        </div>

        <div className="lg:col-span-2 relative min-h-[400px]">
          <AnimatePresence mode="wait">
            {activeTab === 'security' && (
              <motion.div 
                key="security"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="bg-white border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]"
              >
                <div className="border-b-4 border-slate-900 bg-slate-50 p-6 flex items-center justify-between">
                  <h3 className="text-xl font-black text-slate-900 uppercase">Thay đổi mật khẩu</h3>
                </div>
                <div className="p-6 md:p-8 space-y-6">
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Mật khẩu hiện tại</label>
                    <div className="relative">
                      <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input type="password" placeholder="••••••••" className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-900 text-sm font-bold focus:outline-none focus:ring-4 focus:ring-slate-900/10" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Mật khẩu mới</label>
                    <div className="relative">
                      <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input type="password" placeholder="••••••••" className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-900 text-sm font-bold focus:outline-none focus:ring-4 focus:ring-slate-900/10" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Xác nhận mật khẩu mới</label>
                    <div className="relative">
                      <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                      <input type="password" placeholder="••••••••" className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-900 text-sm font-bold focus:outline-none focus:ring-4 focus:ring-slate-900/10" />
                    </div>
                  </div>
                  <div className="pt-4 text-right">
                    <button className="px-8 py-4 bg-orange-500 text-white text-xs font-black uppercase tracking-[0.2em] border-2 border-slate-900 hover:bg-orange-600 transition-colors shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1">
                      Cập nhật mật khẩu
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'notifications' && (
              <motion.div 
                key="notifications"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="bg-white border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]"
              >
                <div className="border-b-4 border-slate-900 bg-slate-50 p-6 flex items-center justify-between">
                  <h3 className="text-xl font-black text-slate-900 uppercase">Tùy chọn thông báo</h3>
                </div>
                <div className="p-6 md:p-8 space-y-6">
                  <div className="flex items-center justify-between py-4 border-b-2 border-slate-100">
                    <div>
                      <p className="font-bold text-sm text-slate-900 uppercase">Thông báo qua Email</p>
                      <p className="text-xs text-slate-500 mt-1">Nhận thông báo khi có hoạt động mới, điểm rèn luyện thay đổi.</p>
                    </div>
                    <button 
                      onClick={() => setEmailNotif(!emailNotif)}
                      className={`relative w-14 h-8 rounded-full border-2 border-slate-900 transition-colors ${emailNotif ? 'bg-orange-500' : 'bg-slate-200'}`}
                    >
                      <span className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white border-2 border-slate-900 rounded-full transition-all ${emailNotif ? 'left-8' : 'left-1'}`}></span>
                    </button>
                  </div>
                  
                  <div className="flex items-center justify-between py-4 border-b-2 border-slate-100">
                    <div>
                      <p className="font-bold text-sm text-slate-900 uppercase">Thông báo đẩy (Trình duyệt)</p>
                      <p className="text-xs text-slate-500 mt-1">Nhận popup ngay cả khi không mở ứng dụng.</p>
                    </div>
                    <button 
                      onClick={() => setPushNotif(!pushNotif)}
                      className={`relative w-14 h-8 rounded-full border-2 border-slate-900 transition-colors ${pushNotif ? 'bg-orange-500' : 'bg-slate-200'}`}
                    >
                      <span className={`absolute top-1/2 -translate-y-1/2 w-5 h-5 bg-white border-2 border-slate-900 rounded-full transition-all ${pushNotif ? 'left-8' : 'left-1'}`}></span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'theme' && (
              <motion.div 
                key="theme"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="bg-white border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]"
              >
                <div className="border-b-4 border-slate-900 bg-slate-50 p-6 flex items-center justify-between">
                  <h3 className="text-xl font-black text-slate-900 uppercase">Giao diện & Ngôn ngữ</h3>
                </div>
                <div className="p-6 md:p-8 space-y-8">
                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 block">Chế độ hiển thị</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => setDarkMode(false)}
                        className={`flex flex-col items-center gap-3 p-4 border-2 transition-colors ${!darkMode ? 'border-orange-500 bg-orange-50' : 'border-slate-200 hover:border-slate-900'}`}
                      >
                        <div className="w-10 h-10 rounded-full border-2 border-slate-900 flex items-center justify-center bg-white text-slate-900">
                          <Moon className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-xs uppercase text-slate-900">Sáng</span>
                      </button>
                      
                      {/* Dark mode option can just be a visual placeholder since real dark mode requires tailwind dark class and a context */}
                      <button 
                        onClick={() => setDarkMode(true)}
                        className={`flex flex-col items-center gap-3 p-4 border-2 transition-colors ${darkMode ? 'border-orange-500 bg-orange-50' : 'border-slate-200 hover:border-slate-900'}`}
                      >
                        <div className="w-10 h-10 rounded-full border-2 border-slate-50 flex items-center justify-center bg-slate-900 text-slate-50">
                          <Moon className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-xs uppercase text-slate-900">Tối</span>
                      </button>
                    </div>
                  </div>

                  <div>
                    <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-4 block">Ngôn ngữ</h4>
                    <div className="space-y-4">
                      <button 
                        onClick={() => setLanguage('vi')}
                        className={`w-full flex items-center justify-between p-4 border-2 transition-colors ${language === 'vi' ? 'border-orange-500 bg-orange-50' : 'border-slate-200 hover:border-slate-900'}`}
                      >
                        <div className="flex items-center gap-4">
                          <span className="text-2xl">🇻🇳</span>
                          <span className="font-bold text-sm uppercase text-slate-900">Tiếng Việt</span>
                        </div>
                        {language === 'vi' && <Check className="w-5 h-5 text-orange-500" />}
                      </button>
                      <button 
                        onClick={() => setLanguage('en')}
                        className={`w-full flex items-center justify-between p-4 border-2 transition-colors ${language === 'en' ? 'border-orange-500 bg-orange-50' : 'border-slate-200 hover:border-slate-900'}`}
                      >
                        <div className="flex items-center gap-4">
                          <span className="text-2xl">🇬🇧</span>
                          <span className="font-bold text-sm uppercase text-slate-900">English</span>
                        </div>
                        {language === 'en' && <Check className="w-5 h-5 text-orange-500" />}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'devices' && (
              <motion.div 
                key="devices"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
                className="bg-white border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]"
              >
                <div className="border-b-4 border-slate-900 bg-slate-50 p-6 flex items-center justify-between">
                  <h3 className="text-xl font-black text-slate-900 uppercase">Thiết bị hiện tại</h3>
                </div>
                <div className="p-6 md:p-8 space-y-4">
                  <div className="flex items-center justify-between p-4 border-2 border-slate-900 bg-slate-50">
                    <div className="flex items-center gap-4">
                      <Smartphone className="w-6 h-6 text-slate-900" />
                      <div>
                        <p className="font-bold text-sm text-slate-900 uppercase">iPhone 14 Pro</p>
                        <p className="text-[10px] font-bold text-green-600 uppercase tracking-widest mt-1">Đang hoạt động</p>
                      </div>
                    </div>
                    <button className="text-xs font-black uppercase text-slate-400 hover:text-red-500">Đăng xuất</button>
                  </div>
                  <div className="flex items-center justify-between p-4 border-2 border-slate-200">
                    <div className="flex items-center gap-4 text-slate-400">
                      <Globe className="w-6 h-6" />
                      <div>
                        <p className="font-bold text-sm uppercase">Chrome trên Windows</p>
                        <p className="text-[10px] font-bold uppercase tracking-widest mt-1">Hoạt động 2 giờ trước</p>
                      </div>
                    </div>
                    <button className="text-xs font-black uppercase text-slate-400 hover:text-red-500">Đăng xuất</button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
