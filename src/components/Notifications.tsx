import React from 'react';
import { motion } from 'motion/react';
import { Bell, Info, CheckCircle, AlertTriangle } from 'lucide-react';

const mockNotifications = [
  { id: 1, type: 'info', message: 'Hệ thống đã cập nhật điểm rèn luyện HK1_2023_2024.', date: '30/04/2026 10:00', read: false },
  { id: 2, type: 'success', message: 'Minh chứng "Giải Nhất Olympic Tin học" của bạn đã được duyệt.', date: '28/04/2026 14:30', read: true },
  { id: 3, type: 'warning', message: 'Hoạt động "Chiến dịch Mùa hè xanh" sắp diễn ra.', date: '25/04/2026 09:15', read: true },
  { id: 4, type: 'info', message: 'Nhắc nhở: Hạn chót nộp minh chứng HK2_2023_2024 là 15/05/2026.', date: '20/04/2026 16:45', read: true }
];

export default function Notifications() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      <div className="border-b-4 border-slate-900 pb-8 flex items-end justify-between">
        <div>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-slate-900 leading-none">Thông báo</h1>
          <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mt-4">Cập nhật mới nhất từ hệ thống</p>
        </div>
        <button className="text-xs font-bold uppercase tracking-widest text-orange-500 hover:text-slate-900">
          Đánh dấu tất cả đã đọc
        </button>
      </div>

      <div className="bg-white border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)] divide-y-4 divide-slate-100">
        {mockNotifications.map((notif) => (
          <div key={notif.id} className={`p-6 md:p-8 flex items-start gap-6 hover:bg-slate-50 transition-colors ${!notif.read ? 'bg-orange-50/50' : ''}`}>
            <div className={`w-12 h-12 flex items-center justify-center shrink-0 border-2 border-slate-900 ${
              notif.type === 'success' ? 'bg-green-100 text-green-600' :
              notif.type === 'warning' ? 'bg-yellow-100 text-yellow-600' :
              'bg-blue-100 text-blue-600'
            }`}>
              {notif.type === 'success' && <CheckCircle className="w-6 h-6" />}
              {notif.type === 'warning' && <AlertTriangle className="w-6 h-6" />}
              {notif.type === 'info' && <Info className="w-6 h-6" />}
            </div>
            <div className="flex-1">
              <p className={`text-lg font-bold text-slate-900 uppercase ${!notif.read ? 'font-black' : ''}`}>
                {notif.message}
              </p>
              <p className="text-xs font-mono font-bold text-slate-500 mt-2 uppercase tracking-widest">{notif.date}</p>
            </div>
            {!notif.read && (
              <div className="w-3 h-3 rounded-full bg-orange-500 border border-slate-900 shrink-0 mt-2"></div>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}
