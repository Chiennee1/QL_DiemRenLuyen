import React from 'react';
import { motion } from 'motion/react';
import { Search, Filter, CheckCircle, XCircle, FileImage, ExternalLink } from 'lucide-react';

const pendingProofs = [
  { id: 'P01', student: 'Nguyễn Minh Quân', code: '21104523', activityTitle: 'Giải Nhất NCKH Cấp Trường', category: 'Học thuật', pointsReq: 10, date: '12/05/2024' },
  { id: 'P02', student: 'Trần Thị Bé', code: '21104112', activityTitle: 'Chứng chỉ IELTS 7.0', category: 'Chứng chỉ', pointsReq: 15, date: '11/05/2024' },
  { id: 'P03', student: 'Lê Văn Luyện', code: '22101234', activityTitle: 'Hiến máu tình nguyện Đợt 2', category: 'Hoạt động CT-XH', pointsReq: 5, date: '11/05/2024' },
];

export default function AdminProofs() {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b-4 border-slate-900 pb-8">
        <div>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-slate-900 leading-none">Xét duyệt</h1>
          <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mt-4">Xử lý minh chứng sinh viên khai báo</p>
        </div>

        <div className="flex gap-4">
          <div className="bg-orange-100 border-2 border-orange-500 px-4 py-2 flex flex-col items-center justify-center">
            <span className="text-[10px] font-black uppercase tracking-widest text-orange-500">Chờ duyệt</span>
            <span className="text-2xl font-black text-slate-900 leading-none">128</span>
          </div>
        </div>
      </div>

      <div className="bg-white border-4 border-slate-900">
        <div className="p-4 border-b-4 border-slate-900 flex gap-4 bg-slate-50">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text" 
              placeholder="TÌM KIẾM THEO MSSV HOẶC TÊN..." 
              className="w-full pl-12 pr-4 py-4 bg-white border-2 border-slate-900 text-sm font-bold placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-slate-900/10 uppercase"
            />
          </div>
          <button className="flex items-center justify-center w-14 border-2 border-slate-900 bg-slate-900 text-white hover:bg-slate-800 transition-colors shrink-0">
            <Filter className="w-5 h-5" />
          </button>
        </div>

        <div className="divide-y-4 divide-slate-900">
          {pendingProofs.map((proof) => (
            <div key={proof.id} className="p-6 md:p-8 flex flex-col xl:flex-row gap-8 hover:bg-slate-50 relative group">
              <div className="flex-1 space-y-6">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                       <span className="px-3 py-1 bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest">{proof.id}</span>
                       <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">{proof.date}</span>
                    </div>
                    <h3 className="text-xl font-black text-slate-900 uppercase">
                      {proof.activityTitle}
                    </h3>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="block text[10px] font-black uppercase tracking-widest text-slate-400 mb-1">Yêu cầu</span>
                    <span className="text-2xl font-black text-orange-500">+{proof.pointsReq}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 border-t-2 border-dashed border-slate-200 pt-6 mt-4">
                   <div>
                     <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Sinh viên</p>
                     <p className="font-bold text-sm uppercase text-slate-900">{proof.student}</p>
                     <p className="font-mono text-xs text-slate-500 font-bold">{proof.code}</p>
                   </div>
                   <div>
                     <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Danh mục</p>
                     <p className="font-bold text-sm uppercase text-slate-900">{proof.category}</p>
                   </div>
                </div>
              </div>

              <div className="w-full xl:w-72 flex flex-col justify-between border-t-4 xl:border-t-0 xl:border-l-4 border-slate-900 pt-6 xl:pt-0 xl:pl-8 gap-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3">Minh chứng đính kèm</p>
                  <button className="w-full bg-slate-100 border-2 border-slate-900 p-4 flex items-center justify-between group-hover:bg-white transition-colors">
                    <div className="flex items-center gap-3">
                      <FileImage className="w-6 h-6 text-slate-900" />
                      <span className="text-xs font-bold uppercase text-slate-900 truncate">hoso_minhchung.pdf</span>
                    </div>
                    <ExternalLink className="w-4 h-4 text-slate-400" />
                  </button>
                </div>
                
                <div className="flex gap-3">
                  <button className="flex-1 py-4 bg-white text-slate-900 text-xs font-black uppercase tracking-widest border-2 border-slate-900 hover:bg-slate-900 hover:text-white transition-colors flex items-center justify-center gap-2">
                    <XCircle className="w-4 h-4" /> Từ chối
                  </button>
                  <button className="flex-1 py-4 bg-orange-500 text-white text-xs font-black uppercase tracking-widest border-2 border-slate-900 hover:bg-orange-600 transition-colors flex items-center justify-center gap-2 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:shadow-none hover:translate-y-1 hover:translate-x-1">
                    <CheckCircle className="w-4 h-4" /> Duyệt
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
