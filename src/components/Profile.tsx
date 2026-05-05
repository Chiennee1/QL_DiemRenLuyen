import React from 'react';
import { motion } from 'motion/react';
import { User, Mail, Phone, MapPin, Award, BookOpen } from 'lucide-react';

export default function Profile() {
  const student = {
    name: "Đào Công",
    code: "2405001",
    classStr: "KTPM2021",
    email: "daoc9936@gmail.com",
    phone: "0123.456.789",
    address: "Ký túc xá Khu B, ĐHQG-HCM",
    avatar: "https://ui-avatars.com/api/?name=Đào+Công&background=randon&color=fff&background=3b82f6",
    status: "Đang học"
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      <div className="border-b-4 border-slate-900 pb-8">
        <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-slate-900 leading-none">Cá nhân</h1>
        <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mt-4">Thông tin sinh viên và thiết lập</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white border-4 border-slate-900 p-8 flex flex-col items-center justify-center text-center shadow-[6px_6px_0px_0px_rgba(249,115,22,1)]">
            <div className="w-32 h-32 mb-6 border-4 border-slate-900 bg-slate-200">
              <img src={student.avatar} alt="Avatar" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 uppercase leading-none">{student.name}</h2>
            <p className="text-sm font-mono font-bold text-slate-500 mt-2">{student.code}</p>
            <span className="inline-block mt-4 px-4 py-2 bg-green-100 border-2 border-slate-900 text-green-700 text-xs font-black uppercase tracking-widest">
              {student.status}
            </span>
          </div>

          <div className="bg-slate-900 text-white border-4 border-slate-900 p-8 shadow-[6px_6px_0px_0px_rgba(15,23,42,1)]">
             <h3 className="text-lg font-black uppercase tracking-widest mb-6">Thống kê nhanh</h3>
             <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-slate-700 pb-2">
                  <span className="text-xs font-bold uppercase text-slate-400">Tổng điểm rèn luyện</span>
                  <span className="font-black text-xl text-orange-500">85</span>
                </div>
                <div className="flex justify-between items-center border-b border-slate-700 pb-2">
                  <span className="text-xs font-bold uppercase text-slate-400">Xếp loại</span>
                  <span className="font-black text-lg text-white">Tốt</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-xs font-bold uppercase text-slate-400">Hoạt động đã tham gia</span>
                  <span className="font-black text-lg text-white">12</span>
                </div>
             </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]">
            <div className="border-b-4 border-slate-900 bg-slate-50 p-6">
              <h3 className="text-xl font-black text-slate-900 uppercase flex items-center gap-3">
                <User className="w-6 h-6" /> Thông tin liên hệ
              </h3>
            </div>
            <div className="p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                   <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Email</label>
                   <div className="flex items-center gap-3 p-4 bg-slate-50 border-2 border-slate-900">
                     <Mail className="w-5 h-5 text-slate-500" />
                     <span className="font-bold text-sm text-slate-900">{student.email}</span>
                   </div>
                 </div>
                 <div>
                   <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Số điện thoại</label>
                   <div className="flex items-center gap-3 p-4 bg-slate-50 border-2 border-slate-900">
                     <Phone className="w-5 h-5 text-slate-500" />
                     <span className="font-bold text-sm text-slate-900">{student.phone}</span>
                   </div>
                 </div>
                 <div className="md:col-span-2">
                   <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Địa chỉ hiện tại</label>
                   <div className="flex items-center gap-3 p-4 bg-slate-50 border-2 border-slate-900">
                     <MapPin className="w-5 h-5 text-slate-500" />
                     <span className="font-bold text-sm text-slate-900 uppercase">{student.address}</span>
                   </div>
                 </div>
              </div>
            </div>
          </div>

          <div className="bg-white border-4 border-slate-900 shadow-[8px_8px_0px_0px_rgba(15,23,42,1)]">
            <div className="border-b-4 border-slate-900 bg-slate-50 p-6">
              <h3 className="text-xl font-black text-slate-900 uppercase flex items-center gap-3">
                <BookOpen className="w-6 h-6" /> Thông tin học tập
              </h3>
            </div>
            <div className="p-6 md:p-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div>
                   <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Khoa</label>
                   <div className="p-4 bg-white border-2 border-slate-900 font-bold text-sm uppercase text-slate-900">
                     Công nghệ phần mềm
                   </div>
                 </div>
                 <div>
                   <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Lớp sinh hoạt</label>
                   <div className="p-4 bg-white border-2 border-slate-900 font-bold text-sm uppercase text-slate-900">
                     {student.classStr}
                   </div>
                 </div>
                 <div>
                   <label className="block text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Cố vấn học tập</label>
                   <div className="p-4 bg-white border-2 border-slate-900 font-bold text-sm uppercase text-slate-900">
                     Trần Ngọc Thảo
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
