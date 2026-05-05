import React from 'react';
import { motion } from 'motion/react';
import { Users, FileCheck, CalendarDays, TrendingUp, AlertCircle } from 'lucide-react';

export default function AdminDashboard() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <div className="border-b-4 border-slate-900 pb-8">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-slate-900 leading-none">Tổng quan</h1>
        <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mt-4">Hệ thống quản lý điểm rèn luyện HK2_2023_2024</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white border-4 border-slate-900 p-6 flex items-center justify-between group shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Tổng sinh viên</p>
            <h3 className="text-4xl font-black text-slate-900">4,521</h3>
          </div>
          <div className="w-14 h-14 bg-slate-100 border-2 border-slate-900 flex items-center justify-center text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-colors">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border-4 border-slate-900 p-6 flex items-center justify-between group shadow-[6px_6px_0px_0px_rgba(249,115,22,1)]">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-orange-500 mb-2 flex items-center gap-2">
              <AlertCircle className="w-4 h-4" /> Cần duyệt
            </p>
            <h3 className="text-4xl font-black text-slate-900">128<span className="text-lg text-slate-400 font-mono ml-2">hồ sơ</span></h3>
          </div>
          <div className="w-14 h-14 bg-orange-50 border-2 border-orange-500 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
            <FileCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border-4 border-slate-900 p-6 flex items-center justify-between group shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">HĐ Đang mở</p>
            <h3 className="text-4xl font-black text-slate-900">24</h3>
          </div>
          <div className="w-14 h-14 bg-slate-100 border-2 border-slate-900 flex items-center justify-center text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-colors">
            <CalendarDays className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white border-4 border-slate-900 p-6 flex items-center justify-between group shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Đạt loại Tốt +</p>
            <h3 className="text-4xl font-black text-slate-900">65%</h3>
          </div>
          <div className="w-14 h-14 bg-slate-100 border-2 border-slate-900 flex items-center justify-center text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-colors">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="border-4 border-slate-900 bg-white">
          <div className="border-b-4 border-slate-900 p-6 flex justify-between items-end">
             <h3 className="text-xl font-black text-slate-900 uppercase">Hoạt động sắp diễn ra</h3>
             <button className="text-xs font-bold uppercase tracking-widest text-orange-500 hover:text-slate-900">Xem tất cả</button>
          </div>
          <div className="divide-y-2 divide-slate-100">
            {[1, 2, 3].map((i) => (
              <div key={i} className="p-6 flex items-start gap-6 hover:bg-slate-50 transition-colors">
                <div className="flex flex-col items-center justify-center w-16 h-16 border-2 border-slate-900 shrink-0">
                  <span className="text-xs font-bold uppercase text-slate-500 border-b-2 border-slate-200 w-full text-center pb-1">Th 4</span>
                  <span className="text-xl font-black text-slate-900 pt-1">26</span>
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 uppercase leading-snug mb-2">Hội thảo Kỹ năng Nghề nghiệp Sinh viên 2024</h4>
                  <div className="flex gap-4 text-xs font-mono font-bold text-slate-500 uppercase">
                    <span>Đã ĐK: 150/200</span>
                    <span className="text-orange-500">+10 Điểm</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-4 border-slate-900 bg-white">
          <div className="border-b-4 border-slate-900 p-6 flex justify-between items-end bg-slate-900 text-white">
             <h3 className="text-xl font-black uppercase">Chờ xử lý khẩn cấp</h3>
          </div>
          <div className="p-8 flex flex-col items-center justify-center text-center h-[300px]">
             <FileCheck className="w-16 h-16 text-slate-300 mb-6" />
             <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mb-2">Không có yêu cầu khẩn</p>
             <p className="text-xs font-mono text-slate-400">Tất cả minh chứng cũ hơn 7 ngày đã được giải quyết.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
