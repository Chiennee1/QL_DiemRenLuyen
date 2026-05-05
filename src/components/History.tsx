import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Filter, Search, Download, ArrowUpRight } from 'lucide-react';

const mockHistory = [
  { id: '1', name: 'Chiến dịch Mùa hè xanh', date: '15/04/2026', semester: 'HK2_2025_2026', category: 'Hoạt động xã hội', points: 10, status: 'approved' },
  { id: '2', name: 'Giải nhất Olympic Tin học', date: '02/04/2026', semester: 'HK2_2025_2026', category: 'Học thuật', points: 15, status: 'approved' },
  { id: '3', name: 'Hiến máu nhân đạo đợt 1', date: '20/12/2025', semester: 'HK1_2025_2026', category: 'Hoạt động xã hội', points: 5, status: 'pending' },
  { id: '4', name: 'Tham gia hội thảo "AI Future"', date: '15/10/2025', semester: 'HK1_2025_2026', category: 'Học thuật', points: 2, status: 'approved' },
  { id: '5', name: 'Điểm tổng kết kỳ 2 (GPA: 3.5)', date: '10/06/2025', semester: 'HK2_2024_2025', category: 'Ý thức học tập', points: 18, status: 'approved' },
  { id: '6', name: 'Cán bộ lớp HK1', date: '05/01/2024', semester: 'HK1_2023_2024', category: 'Cán bộ lớp, Đoàn', points: 5, status: 'approved' },
];

export default function History() {
  const [semester, setSemester] = useState('HK2_2025_2026');

  // Filter the history based on the selected semester
  const filteredHistory = mockHistory.filter(item => item.semester === semester);
  const totalApprovedPoints = filteredHistory.reduce((total, item) => item.status === 'approved' ? total + item.points : total, 0);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-4 border-slate-900 pb-8">
        <div>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-slate-900 leading-none">Lịch sử</h1>
          <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mt-4">Theo dõi quá trình tích điểm</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select 
            value={semester}
            onChange={(e) => setSemester(e.target.value)}
            className="px-6 py-4 bg-white border-2 border-slate-900 text-xs font-black uppercase tracking-widest text-slate-900 focus:outline-none focus:ring-4 focus:ring-slate-900/10 cursor-pointer"
          >
            <option value="HK2_2025_2026">Học kỳ 2 (2025-2026)</option>
            <option value="HK1_2025_2026">Học kỳ 1 (2025-2026)</option>
            <option value="HK2_2024_2025">Học kỳ 2 (2024-2025)</option>
            <option value="HK1_2024_2025">Học kỳ 1 (2024-2025)</option>
            <option value="HK2_2023_2024">Học kỳ 2 (2023-2024)</option>
            <option value="HK1_2023_2024">Học kỳ 1 (2023-2024)</option>
            <option value="HK2_2022_2023">Học kỳ 2 (2022-2023)</option>
          </select>
          <button className="flex items-center gap-2 px-6 py-4 bg-slate-900 text-white text-xs font-black uppercase tracking-widest border-2 border-slate-900 hover:bg-orange-500 transition-colors">
            <Download className="w-4 h-4" /> Xuất báo cáo
          </button>
        </div>
      </div>

      <div className="bg-white border-4 border-slate-900">
        <div className="p-6 border-b-2 border-slate-900 flex gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="TÌM KIẾM NHẬT KÝ..." 
              className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-900 text-sm font-bold placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-slate-900/10 uppercase"
            />
          </div>
          <button className="flex items-center justify-center w-14 border-2 border-slate-900 bg-white text-slate-900 hover:bg-slate-100 transition-colors shrink-0">
            <Filter className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b-4 border-slate-900">
                <th className="py-4 px-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Hoạt động / Thành tích</th>
                <th className="py-4 px-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hidden sm:table-cell">Phân loại</th>
                <th className="py-4 px-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Ngày ghi nhận</th>
                <th className="py-4 px-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 text-right">Điểm</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-slate-100">
              {filteredHistory.length > 0 ? filteredHistory.map((item, index) => (
                <tr key={item.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="py-5 px-6">
                    <p className="font-black text-sm uppercase text-slate-900 mb-1">{item.name}</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 sm:hidden">{item.category}</p>
                  </td>
                  <td className="py-5 px-6 hidden sm:table-cell">
                    <span className="inline-block px-3 py-1 bg-slate-200 text-slate-600 text-[10px] font-black uppercase tracking-widest border border-slate-300">
                      {item.category}
                    </span>
                  </td>
                  <td className="py-5 px-6 text-sm font-mono font-bold text-slate-500">
                    {item.date}
                  </td>
                  <td className="py-5 px-6 text-right">
                    {item.status === 'approved' ? (
                      <div className="flex items-center justify-end gap-1 text-slate-900">
                        <ArrowUpRight className="w-4 h-4 text-orange-500" />
                        <span className="font-black text-xl">+{item.points}</span>
                      </div>
                    ) : (
                      <span className="text-[10px] font-black uppercase tracking-widest text-orange-500 border-2 border-orange-500 px-2 py-1">Đang xử lý</span>
                    )}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={4} className="py-12 text-center text-slate-500 font-bold uppercase text-xs">
                    Không có nhật ký nào trong học kỳ này
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="p-4 border-t-4 border-slate-900 bg-slate-50 text-center">
          <p className="text-xs font-mono font-bold uppercase text-slate-500 tracking-widest">
            Tổng điểm đã duyệt: <span className="text-slate-900 font-black text-lg ml-2">{totalApprovedPoints}</span>
          </p>
        </div>
      </div>
    </motion.div>
  );
}
