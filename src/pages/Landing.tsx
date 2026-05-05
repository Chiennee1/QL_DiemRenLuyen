import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Award, ArrowRight, ShieldCheck, Zap, Activity } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 border-8 border-slate-900 font-sans overflow-x-hidden">
      {/* Navbar */}
      <nav className="flex items-center justify-between p-6 md:px-12 border-b-4 border-slate-900 bg-white sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center font-black text-xl border-2 border-slate-900">
            U
          </div>
          <span className="text-2xl font-black uppercase tracking-tighter">UniPoints</span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">Tính năng</a>
          <a href="#about" className="text-sm font-bold uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">Về chúng tôi</a>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="px-6 py-2.5 text-xs font-black uppercase tracking-widest bg-white border-2 border-slate-900 hover:bg-slate-100 transition-colors hidden md:block">
            Đăng nhập
          </Link>
          <Link to="/login" className="px-6 py-3 text-xs font-black uppercase tracking-widest bg-orange-500 text-white border-2 border-slate-900 hover:bg-orange-600 transition-colors flex items-center gap-2 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:shadow-none hover:translate-x-[4px] hover:translate-y-[4px]">
            Bắt đầu <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 py-20 md:py-32 md:px-12 lg:px-24 flex flex-col lg:flex-row items-center gap-16 border-b-4 border-slate-900 overflow-hidden">
        {/* Decorative Background */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 text-[400px] font-black text-slate-200 leading-none opacity-40 mix-blend-multiply pointer-events-none z-0">
          A+
        </div>

        <div className="flex-1 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex px-4 py-2 bg-white border-2 border-slate-900 font-bold text-xs uppercase tracking-widest mb-8">
              Hệ thống quản lý điểm rèn luyện thế hệ mới
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-[100px] font-black uppercase tracking-tighter leading-[0.9] mb-8 text-slate-900">
              Minh bạch <br />
              <span className="text-orange-500 line-through decoration-slate-900 decoration-[8px]">Chủ động</span><br />
              Hiệu quả
            </h1>
            <p className="text-lg font-mono font-bold text-slate-500 max-w-xl mb-10 leading-relaxed uppercase">
              Giải pháp toàn diện giúp sinh viên theo dõi, đăng ký hoạt động và khai báo minh chứng một cách dễ dàng, nhanh chóng.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link to="/student" className="px-8 py-4 text-sm font-black uppercase tracking-[0.2em] bg-slate-900 text-white border-2 border-slate-900 hover:bg-orange-500 hover:border-orange-500 transition-all shadow-[6px_6px_0px_0px_rgba(249,115,22,1)]">
                Vào trang sinh viên
              </Link>
              <Link to="/admin" className="px-8 py-4 text-sm font-black uppercase tracking-[0.2em] bg-white text-slate-900 border-2 border-slate-900 hover:bg-slate-100 transition-all shadow-[6px_6px_0px_0px_rgba(15,23,42,1)] hover:shadow-none hover:translate-x-[6px] hover:translate-y-[6px]">
                Dành cho cán bộ
              </Link>
            </div>
          </motion.div>
        </div>
        
        <div className="flex-1 relative z-10 w-full lg:w-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-full aspect-square md:aspect-[4/3] bg-slate-200 border-4 border-slate-900 relative p-6 bg-[url('https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center grayscale"
          >
            <div className="absolute inset-0 bg-slate-900/20"></div>
            
            {/* Floating Card */}
            <div className="absolute -bottom-8 -left-8 md:bottom-8 md:-left-12 bg-white border-4 border-slate-900 p-6 shadow-[8px_8px_0px_0px_rgba(249,115,22,1)] z-20 max-w-xs">
              <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Điểm rèn luyện</p>
              <h3 className="text-5xl font-black text-slate-900 leading-none">92<span className="text-2xl text-orange-500">/100</span></h3>
              <div className="mt-4 flex items-center gap-2">
                <span className="w-full h-3 bg-slate-200">
                  <span className="block h-full bg-slate-900 w-[92%]"></span>
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 py-24 md:px-12 lg:px-24 bg-white border-b-4 border-slate-900">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-slate-900 mb-6">Tính năng cốt lõi</h2>
          <p className="text-sm font-bold uppercase tracking-widest text-slate-500 font-mono">Được thiết kế xoay quanh trải nghiệm thực tế của sinh viên và cán bộ quản lý</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          {[
            { icon: Activity, title: 'Theo dõi trực quan', desc: 'Bảng điều khiển cung cấp cái nhìn toàn cảnh về tiến độ, điểm số từng tiêu chí.' },
            { icon: Zap, title: 'Đăng ký nhanh chóng', desc: 'Tìm kiếm và ghi danh vào các hoạt động ngoại khóa chỉ với 1 click.' },
            { icon: ShieldCheck, title: 'Khai báo minh bạch', desc: 'Nộp minh chứng số hóa, theo dõi trạng thái duyệt realtime.' }
          ].map((feat, i) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              key={i} 
              className="p-8 border-4 border-slate-900 hover:-translate-y-2 transition-transform bg-slate-50 relative group"
            >
              <div className="w-16 h-16 bg-white border-2 border-slate-900 flex items-center justify-center mb-8 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                <feat.icon className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-black uppercase text-slate-900 mb-4">{feat.title}</h3>
              <p className="text-sm font-bold text-slate-500 font-mono uppercase leading-relaxed">{feat.desc}</p>
              
              <div className="absolute top-4 right-4 text-4xl font-black text-slate-200 opacity-50 group-hover:text-slate-300 transition-colors">0{i+1}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white p-12 md:p-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-white text-slate-900 flex items-center justify-center font-black text-xl">
                U
              </div>
              <span className="text-2xl font-black uppercase tracking-tighter">UniPoints</span>
            </div>
            <p className="text-xs font-mono font-bold text-slate-400 max-w-sm uppercase leading-relaxed">
              Giải pháp công nghệ nhằm điện tử hóa quy trình quản lý điểm rèn luyện tại các trường Đại học.
            </p>
          </div>
          <div className="flex flex-col md:items-end justify-between">
            <div className="space-y-4 text-left md:text-right">
              <a href="#" className="block text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">Hỗ trợ</a>
              <a href="#" className="block text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">Tài liệu HDSD</a>
              <a href="#" className="block text-sm font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">Liên hệ</a>
            </div>
            <p className="text-xs font-mono font-bold text-slate-500 uppercase mt-12 md:mt-0">© 2024 UniPoints. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
