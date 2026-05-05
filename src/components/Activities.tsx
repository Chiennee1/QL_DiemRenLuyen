import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity } from '../types';
import { Calendar, MapPin, Users, ChevronRight, Search, Filter, CheckCircle, XCircle, X } from 'lucide-react';

const initialActivities: Activity[] = [
  {
    id: '1',
    title: 'Chiến dịch Mùa Hè Xanh 2024',
    category: 'Hoạt động xã hội',
    points: 10,
    date: '15/06/2024 - 15/07/2024',
    location: 'Huyện Cần Giờ, TP.HCM',
    status: 'available',
    organizer: 'Đoàn Thanh Niên',
    imageUrl: 'https://images.unsplash.com/photo-1593113514632-4757c9632eb7?auto=format&fit=crop&q=80&w=600',
    description: 'Chiến dịch Mùa Hè Xanh 2024 là hoạt động thường niên do Đoàn Thanh niên tổ chức nhằm phát huy tinh thần xung kích, tình nguyện của tuổi trẻ. Chi tiết công việc: Dọn dẹp vệ sinh môi trường, hỗ trợ trẻ em khó khăn học tập...'
  },
  {
    id: '2',
    title: 'Hội thảo: Tương lai của Trí tuệ Nhân tạo',
    category: 'Học thuật',
    points: 2,
    date: '10/11/2023 | 08:30',
    location: 'Hội trường A',
    status: 'registered',
    organizer: 'Khoa CNTT',
    imageUrl: 'https://images.unsplash.com/photo-1591453089816-0fefbcce46f4?auto=format&fit=crop&q=80&w=600',
    description: 'Tham gia hội thảo để lắng nghe các chuyên gia đầu ngành chia sẻ về xu hướng phát triển của Trí tuệ Nhân tạo trong tương lai và những kỹ năng cần thiết cho sinh viên.'
  },
  {
    id: '3',
    title: 'Hiến máu nhân đạo đợt 2 - Năm 2023',
    category: 'Hoạt động xã hội',
    points: 5,
    date: '20/11/2023 | 07:00',
    location: 'Sảnh chính',
    status: 'available',
    organizer: 'Hội Sinh Viên',
    imageUrl: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&q=80&w=600',
    description: 'Chương trình Hiến máu tình nguyện mang thông điệp "Một giọt máu cho đi, một cuộc đời ở lại".'
  },
  {
    id: '4',
    title: 'Cuộc thi Ý tưởng khởi nghiệp Sinh viên',
    category: 'Học thuật',
    points: 8,
    date: '01/12/2023 - 30/12/2023',
    location: 'Trực tuyến / Trực tiếp',
    status: 'completed',
    organizer: 'Trung tâm HTSV',
    description: 'Sân chơi dành cho các bạn sinh viên có đam mê kinh doanh và muốn thử sức với việc khởi nghiệp.'
  }
];

export default function Activities() {
  const [activities, setActivities] = useState<Activity[]>(initialActivities);
  const [filter, setFilter] = useState<'all' | 'available' | 'registered'>('all');
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [activityToUnregister, setActivityToUnregister] = useState<Activity | null>(null);

  const filtered = activities.filter(a => filter === 'all' ? true : a.status === filter);

  const handleRegister = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setActivities(prev => prev.map(a => a.id === id ? { ...a, status: 'registered' } : a));
  };

  const handleUnregisterClick = (activity: Activity, e: React.MouseEvent) => {
    e.stopPropagation();
    setActivityToUnregister(activity);
  };

  const confirmUnregister = () => {
    if (activityToUnregister) {
      setActivities(prev => prev.map(a => a.id === activityToUnregister.id ? { ...a, status: 'available' } : a));
      setActivityToUnregister(null);
    }
  };

  const cancelUnregister = () => {
    setActivityToUnregister(null);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10 relative" // Added relative for absolute positioning context
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-4 border-slate-900 pb-8">
        <div>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-slate-900 leading-none">Hoạt động</h1>
          <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mt-4">Tích lũy điểm rèn luyện</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button 
            onClick={() => setFilter('all')}
            className={`px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors ${filter === 'all' ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-500 hover:bg-slate-300'}`}
          >
            Tất cả
          </button>
          <button 
             onClick={() => setFilter('available')}
            className={`px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors ${filter === 'available' ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-500 hover:bg-slate-300'}`}
          >
            Đang mở
          </button>
          <button 
             onClick={() => setFilter('registered')}
            className={`px-6 py-2.5 text-xs font-bold uppercase tracking-widest transition-colors ${filter === 'registered' ? 'bg-slate-900 text-white' : 'bg-slate-200 text-slate-500 hover:bg-slate-300'}`}
          >
            Đã đăng ký
          </button>
        </div>
      </div>

      <div className="flex gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input 
            type="text" 
            placeholder="TÌM KIẾM HOẠT ĐỘNG..." 
            className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-900 text-sm font-bold placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-slate-900/10 uppercase"
          />
        </div>
        <button className="flex items-center justify-center w-14 border-2 border-slate-900 bg-slate-900 text-white hover:bg-slate-800 transition-colors shrink-0">
          <Filter className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((activity, i) => (
          <motion.div 
            onClick={() => setSelectedActivity(activity)}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            key={activity.id} 
            className="group flex flex-col bg-white border-4 border-slate-900 cursor-pointer overflow-hidden relative"
          >
            <div className="h-48 relative overflow-hidden bg-slate-200 border-b-4 border-slate-900">
              {activity.imageUrl ? (
                <img src={activity.imageUrl} alt={activity.title} referrerPolicy="no-referrer" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-slate-400">
                  <Users className="w-16 h-16 opacity-50" />
                </div>
              )}
              <div className="absolute top-0 right-0 bg-orange-500 px-4 py-2 font-black text-xl text-white border-b-4 border-l-4 border-slate-900">
                +{activity.points}
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-2 block">{activity.category}</span>
              <h3 className="font-black text-xl text-slate-900 leading-tight mb-4 uppercase">{activity.title}</h3>
              
              <div className="mt-auto space-y-3 text-sm font-bold text-slate-500 mb-6 uppercase tracking-wider font-mono">
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 shrink-0 text-slate-900" />
                  <span className="truncate">{activity.date}</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 shrink-0 text-slate-900" />
                  <span className="truncate">{activity.location}</span>
                </div>
              </div>

              {activity.status === 'available' && (
                <button 
                  onClick={(e) => handleRegister(activity.id, e)}
                  className="w-full py-4 bg-slate-900 hover:bg-orange-500 text-white text-xs font-black uppercase tracking-[0.2em] transition-colors border-2 border-slate-900 hover:border-orange-500"
                >
                  Đăng ký tham gia
                </button>
              )}
              {activity.status === 'registered' && (
                <button 
                  onClick={(e) => handleUnregisterClick(activity, e)}
                  className="w-full py-4 bg-green-500 text-white hover:bg-red-500 hover:border-red-600 text-xs font-black uppercase tracking-[0.2em] border-2 border-green-600 flex items-center justify-center gap-2 group/btn"
                >
                  <span className="group-hover/btn:hidden flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Đã đăng ký</span>
                  <span className="group-hover/btn:flex hidden items-center gap-2"><XCircle className="w-4 h-4" /> Hủy đăng ký</span>
                </button>
              )}
              {activity.status === 'completed' && (
                <button 
                  onClick={(e) => e.stopPropagation()}
                  className="w-full py-4 bg-slate-200 text-slate-400 text-xs font-black uppercase tracking-[0.2em] border-2 border-slate-200 cursor-default"
                >
                  Đã kết thúc
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Activity Detail Modal */}
      <AnimatePresence>
        {selectedActivity && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white border-4 border-slate-900 shadow-[12px_12px_0px_0px_rgba(249,115,22,1)] w-full max-w-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="relative h-64 bg-slate-200 border-b-4 border-slate-900">
                {selectedActivity.imageUrl ? (
                  <img src={selectedActivity.imageUrl} alt={selectedActivity.title} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-slate-400">
                    <Users className="w-16 h-16 opacity-50" />
                  </div>
                )}
                <button 
                  onClick={() => setSelectedActivity(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white border-2 border-slate-900 flex items-center justify-center text-slate-900 hover:bg-slate-900 hover:text-white transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                <div className="absolute top-4 left-4 bg-orange-500 px-4 py-2 font-black text-xl text-white border-2 border-slate-900 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
                  +{selectedActivity.points} Điểm
                </div>
              </div>
              <div className="p-8">
                <span className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] mb-2 block">
                  {selectedActivity.category}
                </span>
                <h2 className="font-black text-3xl text-slate-900 leading-tight mb-6 uppercase">
                  {selectedActivity.title}
                </h2>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div className="border-2 border-slate-900 p-4 bg-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Thời gian</p>
                    <p className="font-bold text-sm text-slate-900">{selectedActivity.date}</p>
                  </div>
                  <div className="border-2 border-slate-900 p-4 bg-slate-50">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Địa điểm</p>
                    <p className="font-bold text-sm text-slate-900">{selectedActivity.location}</p>
                  </div>
                  <div className="border-2 border-slate-900 p-4 bg-slate-50 sm:col-span-2">
                    <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Ban tổ chức</p>
                    <p className="font-bold text-sm text-slate-900 uppercase">{selectedActivity.organizer}</p>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="font-black uppercase tracking-widest text-slate-900 mb-4 border-b-2 border-slate-900 pb-2">Mô tả chi tiết</h4>
                  <p className="text-slate-600 leading-relaxed">
                    {selectedActivity.description || 'Chưa có thông tin mô tả chi tiết cho hoạt động này.'}
                  </p>
                </div>

                <div className="flex gap-4">
                  <button 
                    onClick={() => setSelectedActivity(null)}
                    className="flex-1 py-4 bg-white text-slate-900 text-xs font-black uppercase tracking-[0.2em] border-2 border-slate-900 hover:bg-slate-100 transition-colors"
                  >
                    Đóng
                  </button>
                  {selectedActivity.status === 'available' && (
                    <button 
                      onClick={(e) => {
                        handleRegister(selectedActivity.id, e as any);
                        setSelectedActivity(null);
                      }}
                      className="flex-1 py-4 bg-slate-900 hover:bg-orange-500 text-white text-xs font-black uppercase tracking-[0.2em] transition-colors border-2 border-slate-900 hover:border-orange-500"
                    >
                      Đăng ký ngay
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Unregister Confirmation Dialog */}
      <AnimatePresence>
        {activityToUnregister && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="bg-white border-4 border-slate-900 shadow-[12px_12px_0px_0px_rgba(239,68,68,1)] w-full max-w-md p-8"
            >
              <div className="w-16 h-16 bg-red-100 border-2 border-red-500 text-red-600 flex items-center justify-center mb-6">
                <XCircle className="w-8 h-8" />
              </div>
              <h3 className="font-black text-2xl uppercase text-slate-900 mb-2">Hủy đăng ký?</h3>
              <p className="text-sm font-bold text-slate-500 mb-6 leading-relaxed">
                Bạn có chắc chắn muốn hủy đăng ký tham gia hoạt động <span className="text-slate-900 font-black">"{activityToUnregister.title}"</span> không?
              </p>
              
              <div className="flex gap-4">
                <button 
                  onClick={cancelUnregister}
                  className="flex-1 py-3 bg-white text-slate-900 text-xs font-black uppercase tracking-[0.2em] border-2 border-slate-900 hover:bg-slate-100 transition-colors"
                >
                  Không
                </button>
                <button 
                  onClick={confirmUnregister}
                  className="flex-1 py-3 bg-red-500 text-white text-xs font-black uppercase tracking-[0.2em] border-2 border-slate-900 hover:bg-red-600 transition-colors shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1"
                >
                  Xác nhận Hủy
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}
