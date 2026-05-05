import React from 'react';
import { motion } from 'motion/react';
import { Search, Plus, Filter, MoreHorizontal, Edit, Trash2 } from 'lucide-react';

export default function AdminActivities() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-4 border-slate-900 pb-8">
        <div>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-slate-900 leading-none">Hoạt động</h1>
          <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mt-4">Quản lý và tổ chức các hoạt động ngoại khóa</p>
        </div>

        <button className="px-8 py-4 bg-orange-500 text-white text-xs font-black uppercase tracking-[0.2em] border-2 border-slate-900 hover:bg-orange-600 transition-colors flex items-center gap-3 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px]">
          <Plus className="w-5 h-5" />
          Tạo hoạt động mới
        </button>
      </div>

      <div className="bg-white border-4 border-slate-900">
        <div className="p-4 border-b-4 border-slate-900 flex gap-4 bg-slate-50">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="TÌM KIẾM HOẠT ĐỘNG..." 
              className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-900 text-sm font-bold placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-slate-900/10 uppercase"
            />
          </div>
          <button className="flex items-center gap-2 px-6 border-2 border-slate-900 bg-white text-slate-900 hover:bg-slate-100 transition-colors font-bold text-xs uppercase tracking-widest shrink-0">
            <Filter className="w-4 h-4" /> <span className="hidden sm:inline">Lọc</span>
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b-4 border-slate-900 bg-slate-100">
                <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">Tên hoạt động</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 hidden lg:table-cell">Thời gian</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 text-right">Sinh viên ĐK</th>
                <th className="p-6 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 text-center">Trạng thái</th>
                <th className="p-6"></th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-slate-200">
              {[
                { name: 'Chiến dịch Mùa Hè Xanh 2024', date: '15/06 - 15/07', points: 10, enrolled: 120, max: 200, status: 'Đang mở' },
                { name: 'Hội thảo Trí tuệ Nhân tạo', date: '10/11/2023', points: 2, enrolled: 450, max: 500, status: 'Đang mở' },
                { name: 'Hiến máu đợt 1', date: '20/10/2023', points: 5, enrolled: 300, max: 300, status: 'Đã đóng' }
              ].map((act, i) => (
                <tr key={i} className="hover:bg-slate-50 transition-colors">
                  <td className="p-6">
                    <p className="font-black text-sm uppercase text-slate-900 mb-2">{act.name}</p>
                    <span className="inline-block px-2 py-1 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest">
                       +{act.points} Điểm
                    </span>
                  </td>
                  <td className="p-6 hidden lg:table-cell">
                    <p className="font-mono text-sm font-bold text-slate-500 uppercase">{act.date}</p>
                  </td>
                  <td className="p-6 text-right">
                    <div className="font-mono text-lg font-black text-slate-900">
                      {act.enrolled}<span className="text-slate-400 text-sm">/{act.max}</span>
                    </div>
                    {/* Progress bar */}
                    <div className="w-full max-w-[100px] ml-auto h-2 bg-slate-200 mt-2">
                       <div className="h-full bg-orange-500" style={{width: `${(act.enrolled/act.max)*100}%`}}></div>
                    </div>
                  </td>
                  <td className="p-6 text-center">
                    <span className={`inline-block px-3 py-1 text-[10px] font-black uppercase tracking-widest border-2 ${act.status === 'Đang mở' ? 'border-green-500 text-green-600 bg-green-50' : 'border-slate-300 text-slate-500 bg-slate-100'}`}>
                      {act.status}
                    </span>
                  </td>
                  <td className="p-6 text-right">
                    <button className="p-2 text-slate-400 hover:text-slate-900 transition-colors">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
