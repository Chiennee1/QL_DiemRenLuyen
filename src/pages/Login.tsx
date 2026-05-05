import React from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, KeySquare } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate login and redirect
    navigate('/student');
  };

  return (
    <div className="min-h-screen bg-slate-50 border-8 border-slate-900 font-sans flex text-slate-900 overflow-hidden relative">
      
      {/* Decorative background number */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/4 text-[60vh] font-black text-slate-200 leading-none opacity-50 z-0 select-none">
        UP
      </div>

      <div className="flex-1 flex flex-col justify-center items-center z-10 p-6">
        
        <div className="w-full max-w-md bg-white border-4 border-slate-900 shadow-[12px_12px_0px_0px_rgba(249,115,22,1)] p-8 md:p-12 relative">
          
          <Link to="/" className="absolute -top-16 left-0 flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500 hover:text-slate-900 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Quay lại
          </Link>

          <div className="flex items-center gap-3 mb-10">
            <div className="w-12 h-12 bg-slate-900 text-white flex items-center justify-center font-black text-2xl">
              U
            </div>
            <span className="text-3xl font-black uppercase tracking-tighter">UniPoints</span>
          </div>

          <h1 className="text-4xl font-black uppercase tracking-tighter leading-none mb-2">Đăng nhập</h1>
          <p className="text-sm font-bold uppercase tracking-widest text-slate-500 font-mono mb-10">Cổng thông tin sinh viên</p>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-slate-900 mb-3">Tài khoản (MSSV / Email)</label>
              <input 
                type="text" 
                placeholder="VD: 2405001"
                className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-900 text-sm font-bold placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-slate-900/10 uppercase"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-slate-900 mb-3">Mật khẩu</label>
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full px-4 py-4 bg-slate-50 border-2 border-slate-900 text-sm font-bold placeholder-slate-400 focus:outline-none focus:ring-4 focus:ring-slate-900/10"
                required
              />
            </div>

            <div className="flex items-center justify-between mt-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 border-2 border-slate-900 bg-white rounded-none checked:bg-slate-900 accent-slate-900" />
                <span className="text-xs font-bold uppercase text-slate-500">Ghi nhớ</span>
              </label>
              <a href="#" className="text-xs font-bold uppercase text-slate-900 hover:text-orange-500 transition-colors border-b-2 border-slate-900 pb-0.5">Quên mật khẩu?</a>
            </div>

            <button type="submit" className="w-full py-4 bg-slate-900 text-white text-sm font-black uppercase tracking-[0.2em] hover:bg-orange-500 transition-colors border-2 border-slate-900 flex items-center justify-center gap-3 mt-8 group">
              <KeySquare className="w-5 h-5 group-hover:-rotate-12 transition-transform" />
              Đăng nhập ngay
            </button>
          </form>

          <div className="mt-8 pt-8 border-t-2 border-slate-100 flex flex-col gap-4">
            <button className="w-full py-3 bg-white text-slate-900 text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-colors border-2 border-slate-900 flex items-center justify-center gap-3">
              <svg className="w-4 h-4" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/><path d="M1 1h22v22H1z" fill="none"/></svg>
              SSO Microsoft Email
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
