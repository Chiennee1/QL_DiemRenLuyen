import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UploadCloud, File, X, CheckCircle, Clock } from 'lucide-react';
import { Proof } from '../types';

const mockHistory: Proof[] = [
  { id: '1', activityName: 'Giải Nhất NCKH Cấp Trường', status: 'approved', pointsRequested: 10, submittedAt: '12/10/2023' },
  { id: '2', activityName: 'Chứng chỉ IELTS 7.0', status: 'pending', pointsRequested: 15, submittedAt: 'Hôm qua' },
  { id: '3', activityName: 'Seminar không hợp lệ', status: 'rejected', pointsRequested: 2, submittedAt: '05/09/2023' }
];

export default function Proofs() {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      <div className="border-b-4 border-slate-900 pb-8">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-slate-900 leading-none">Minh chứng</h1>
        <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mt-4">Khai báo thành tích tự thực hiện</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Form nộp minh chứng */}
        <div className="bg-white p-8 border-4 border-slate-900">
          <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900 mb-8 border-b-2 border-slate-900 pb-2">Tạo hồ sơ mới</h2>
          
          <div className="space-y-6">
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Loại hoạt động / Thành tích</label>
              <select className="w-full px-4 py-4 bg-white border-2 border-slate-900 text-sm font-bold focus:outline-none focus:ring-4 focus:ring-slate-900/10 uppercase">
                <option value="">-- Chọn danh mục --</option>
                <option value="academic">Thành tích học thuật</option>
                <option value="cert">Chứng chỉ ngoại ngữ / tin học</option>
                <option value="social">Hoạt động tình nguyện</option>
                <option value="other">Khác</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Tên minh chứng</label>
              <input 
                type="text" 
                placeholder="VD: Chứng chỉ TOEIC 850..."
                className="w-full px-4 py-4 bg-white border-2 border-slate-900 text-sm font-bold placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-slate-900/10 uppercase"
              />
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Tải file đính kèm</label>
              <div 
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`border-4 border-dashed p-10 text-center transition-colors ${
                  isDragging ? 'border-orange-500 bg-orange-50' : 'border-slate-900 hover:border-orange-500 bg-slate-50'
                }`}
              >
                {!file ? (
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-white border-2 border-slate-900 flex items-center justify-center text-slate-900 mb-6">
                      <UploadCloud className="w-8 h-8" />
                    </div>
                    <p className="text-sm text-slate-900 font-bold uppercase tracking-widest mb-2">Kéo thả file vào đây hoặc <span className="text-orange-500 cursor-pointer hover:underline">duyệt</span></p>
                    <p className="text-xs text-slate-500 font-mono">Hỗ trợ PDF, JPG, PNG (Tối đa 5MB)</p>
                  </div>
                ) : (
                  <div className="flex items-center justify-between bg-white p-4 border-2 border-slate-900">
                    <div className="flex items-center gap-4 overflow-hidden">
                      <File className="w-8 h-8 text-orange-500 shrink-0" />
                      <div className="text-left overflow-hidden">
                        <p className="text-sm font-black text-slate-900 uppercase truncate">{file.name}</p>
                        <p className="text-xs font-mono text-slate-500 font-bold">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                      </div>
                    </div>
                    <button onClick={() => setFile(null)} className="p-2 text-slate-400 hover:text-red-500 border-2 border-transparent hover:border-red-500 transition-colors">
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Ghi chú (Tùy chọn)</label>
              <textarea 
                rows={3}
                placeholder="Thêm lời nhắn..."
                className="w-full px-4 py-4 bg-white border-2 border-slate-900 text-sm font-bold placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-slate-900/10 uppercase resize-none"
              />
            </div>

            <button className="w-full py-4 bg-slate-900 hover:bg-orange-500 text-white font-black uppercase tracking-[0.2em] transition-colors border-2 border-slate-900 flex items-center justify-center gap-3">
              <CheckCircle className="w-5 h-5" />
              Gửi xét duyệt
            </button>
          </div>
        </div>

        {/* Lịch sử khai báo */}
        <div className="bg-transparent flex flex-col h-full">
          <div className="flex justify-between items-end mb-8 border-b-2 border-slate-900 pb-2">
            <h2 className="text-xs font-black uppercase tracking-[0.2em] text-slate-900">Lịch sử khai báo</h2>
            <button className="text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors">Xem tất cả</button>
          </div>

          <div className="flex-1 space-y-4">
            <AnimatePresence>
              {mockHistory.map((item) => (
                <motion.div 
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  key={item.id}
                  className="bg-white p-6 border-4 border-slate-900 flex flex-col sm:flex-row sm:items-center gap-4"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="shrink-0">
                      {item.status === 'approved' && <div className="w-10 h-10 border-2 border-slate-900 bg-slate-900 flex items-center justify-center text-white"><CheckCircle className="w-5 h-5" /></div>}
                      {item.status === 'pending' && <div className="w-10 h-10 border-2 border-orange-500 bg-orange-500 flex items-center justify-center text-white"><Clock className="w-5 h-5" /></div>}
                      {item.status === 'rejected' && <div className="w-10 h-10 border-2 border-slate-300 bg-slate-200 flex items-center justify-center text-slate-400"><X className="w-5 h-5" /></div>}
                    </div>
                    <div>
                      <h3 className="font-black text-slate-900 text-sm uppercase leading-tight">{item.activityName}</h3>
                      <div className="flex items-center gap-3 mt-2 text-xs font-mono font-bold text-slate-500 uppercase">
                        <span>{item.submittedAt}</span>
                        <span className="w-1 h-1 rounded-full bg-slate-300" />
                        <span className="text-slate-900">Yêu cầu: +{item.pointsRequested}đ</span>
                      </div>
                    </div>
                  </div>
                  <div className="sm:text-right mt-2 sm:mt-0">
                    {item.status === 'approved' && <span className="inline-block px-4 py-1.5 text-[10px] font-black uppercase tracking-widest border-2 border-slate-900 text-slate-900">Đã duyệt</span>}
                    {item.status === 'pending' && <span className="inline-block px-4 py-1.5 text-[10px] font-black uppercase tracking-widest border-2 border-orange-500 text-orange-500">Chờ duyệt</span>}
                    {item.status === 'rejected' && <span className="inline-block px-4 py-1.5 text-[10px] font-black uppercase tracking-widest border-2 border-slate-300 text-slate-400 bg-slate-100">Từ chối</span>}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
