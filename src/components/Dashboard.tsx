import React from 'react';
import { motion } from 'motion/react';
import { Award, Target, BookOpen, Users, Flag, CheckCircle, Clock } from 'lucide-react';
import { PointCategory } from '../types';

export const mockCategories: PointCategory[] = [
  { id: '1', title: 'Ý thức học tập', maxPoints: 20, earnedPoints: 18, description: 'Đánh giá ý thức và kết quả học tập' },
  { id: '2', title: 'Chấp hành nội quy', maxPoints: 25, earnedPoints: 25, description: 'Chấp hành quy chế, nội quy của nhà trường' },
  { id: '3', title: 'Hoạt động chính trị, xã hội', maxPoints: 20, earnedPoints: 12, description: 'Tham gia các hoạt động Đoàn, Hội, tình nguyện' },
  { id: '4', title: 'Phẩm chất công dân', maxPoints: 25, earnedPoints: 20, description: 'Quan hệ cộng đồng, ý thức công dân' },
  { id: '5', title: 'Cán bộ lớp, Đoàn', maxPoints: 10, earnedPoints: 5, description: 'Phụ trách lớp, Đoàn, Hội' }
];

export default function Dashboard() {
  const totalEarned = mockCategories.reduce((acc, cat) => acc + cat.earnedPoints, 0);
  const totalMax = mockCategories.reduce((acc, cat) => acc + cat.maxPoints, 0);
  const percentage = Math.round((totalEarned / totalMax) * 100);

  const getGrade = (points: number) => {
    if (points >= 90) return 'Xuất sắc';
    if (points >= 80) return 'Tốt';
    if (points >= 65) return 'Khá';
    if (points >= 50) return 'Trung bình';
    return 'Yếu';
  };

  const grade = getGrade(totalEarned);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-12"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Header / Stats Hero Section */}
        <div className="md:col-span-3 flex flex-col xl:flex-row xl:items-end justify-between gap-8 pb-8 border-b-4 border-slate-900">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-slate-400 mb-2">Học kỳ II / 2023 — 2024</p>
            <h1 className="text-[100px] md:text-[180px] font-black leading-[0.75] tracking-tighter text-slate-900 mt-4 md:mt-0">
              {totalEarned}<span className="text-[40px] md:text-[60px] tracking-normal text-orange-500">/{totalMax}</span>
            </h1>
            <div className="flex flex-wrap items-center gap-4 mt-8">
              <span className="px-5 py-2 bg-slate-900 text-white text-sm font-bold rounded-full uppercase">Xếp loại: {grade}</span>
              <span className="text-sm font-bold text-slate-500 font-mono uppercase">Cập nhật: 12.05.2024</span>
            </div>
          </div>
          
          <div className="w-full xl:w-[400px] bg-slate-100 p-8 border-l-4 border-slate-900">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">Thông tin sinh viên</p>
            <p className="text-2xl font-black mb-1 uppercase">Đào Công</p>
            <p className="text-lg font-bold text-slate-600 mb-4 font-mono">MSSV: 2405001</p>
            <div className="h-[2px] bg-slate-200 w-full mb-4"></div>
            <p className="text-xs text-slate-500 font-mono font-bold uppercase tracking-widest">KHOA CÔNG NGHỆ THÔNG TIN</p>
          </div>
        </div>

        {/* Phân tích điểm chi tiết */}
        <div className="md:col-span-1">
          <h3 className="text-xs font-black uppercase tracking-widest mb-6 border-b-2 border-slate-900 pb-2">Tiêu chí đánh giá</h3>
          <div className="space-y-6">
            {mockCategories.map((cat, index) => {
              const catPercentage = (cat.earnedPoints / cat.maxPoints) * 100;
              return (
                <div key={cat.id}>
                  <div className="flex justify-between text-xs font-bold mb-1 uppercase">
                    <span>{cat.title}</span>
                    <span className="font-mono">{cat.earnedPoints}/{cat.maxPoints}</span>
                  </div>
                  <div className="h-4 bg-slate-200 rounded-sm overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${catPercentage}%` }}
                      transition={{ duration: 1, delay: index * 0.1 }}
                      className={`h-full ${catPercentage >= 80 ? 'bg-slate-900' : catPercentage >= 50 ? 'bg-orange-500' : 'bg-slate-400'}`}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Thông báo gần đây */}
        <div className="md:col-span-2">
          <div className="flex justify-between items-end mb-6 border-b-2 border-slate-900 pb-2">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-900">Hoạt động gần đây</h3>
            <button className="text-[10px] uppercase font-bold tracking-widest text-slate-400 hover:text-slate-900 transition-colors">Xem tất cả</button>
          </div>
          <div className="space-y-0 divide-y divide-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between py-5 gap-4 group">
              <div className="flex items-start sm:items-center gap-5">
                <div className="w-12 h-12 rounded-none border-2 border-slate-900 bg-white flex items-center justify-center text-slate-900 shrink-0 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase text-slate-900 leading-snug">Minh chứng "Tham gia Mùa hè xanh" đã được duyệt</p>
                  <div className="flex items-center gap-3 mt-2 text-xs font-mono font-bold text-slate-400 uppercase">
                    <span>2 giờ trước</span>
                  </div>
                </div>
              </div>
              <div className="sm:text-right flex items-center gap-2 sm:block ml-17 sm:ml-0">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400 sm:hidden">Điểm:</span>
                <span className="font-black text-2xl text-slate-900">+5</span>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between py-5 gap-4 group">
              <div className="flex items-start sm:items-center gap-5">
                <div className="w-12 h-12 rounded-none border-2 border-orange-500 bg-white flex items-center justify-center text-orange-500 shrink-0 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase text-slate-900 leading-snug">Nhắc nhở: Hạn chót nộp minh chứng học kỳ 1</p>
                  <div className="flex items-center gap-3 mt-2 text-xs font-mono font-bold text-orange-500 uppercase">
                    <span>Còn 3 ngày</span>
                    <span className="text-slate-300">•</span>
                    <span className="text-slate-400">Hôm qua</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between py-5 gap-4 group">
              <div className="flex items-start sm:items-center gap-5">
                <div className="w-12 h-12 rounded-none border-2 border-slate-400 bg-white flex items-center justify-center text-slate-400 shrink-0">
                  <Flag className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm font-bold uppercase text-slate-400 leading-snug">Bạn đã đăng ký "Hội thảo Tương lai AI"</p>
                  <div className="flex items-center gap-3 mt-2 text-xs font-mono font-bold text-slate-400 uppercase">
                    <span>25/10/2023</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
