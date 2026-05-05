import React, { useState } from 'react';
import { motion } from 'motion/react';
import { QrCode, ScanLine, Camera, CheckCircle } from 'lucide-react';

export default function QRCheckin() {
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<string | null>(null);

  const handleScanSimulation = () => {
    setIsScanning(true);
    setScanResult(null);
    // Simulate a scan delay
    setTimeout(() => {
      setIsScanning(false);
      setScanResult('Hội thảo Kỹ năng Mềm 2024');
    }, 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      <div className="border-b-4 border-slate-900 pb-8 flex items-end justify-between">
        <div>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter text-slate-900 leading-none">Quét QR</h1>
          <p className="text-sm font-bold uppercase tracking-widest text-slate-500 mt-4">Check-in sự kiện & hoạt động</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="bg-white border-4 border-slate-900 shadow-[12px_12px_0px_0px_rgba(249,115,22,1)] overflow-hidden">
          
          {/* Header */}
          <div className="bg-slate-900 text-white p-6 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <ScanLine className="w-6 h-6" />
              <span className="font-black uppercase tracking-widest text-sm">Máy quét QR</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className={`${isScanning ? 'animate-ping' : ''} absolute inline-flex h-full w-full rounded-full ${isScanning ? 'bg-orange-400' : 'bg-green-400'} opacity-75`}></span>
                <span className={`relative inline-flex rounded-full h-3 w-3 ${isScanning ? 'bg-orange-500' : 'bg-green-500'}`}></span>
              </span>
              <span className="text-xs font-bold uppercase text-slate-400">{isScanning ? 'Đang quét...' : 'Sẵn sàng'}</span>
            </div>
          </div>

          {/* Scanner View */}
          <div className="aspect-square w-full relative bg-slate-900 p-8 flex items-center justify-center">
             {/* Scanner Box styling */}
             <div className="relative w-full max-w-sm aspect-square border-2 border-slate-700">
                {/* Corner markers */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-orange-500"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-orange-500"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-orange-500"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-orange-500"></div>
                
                {/* Scanning line animation */}
                {isScanning && (
                  <motion.div 
                    className="absolute top-0 left-0 w-full h-1 bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.8)]"
                    animate={{ y: ['0%', '380%'] }}
                    transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
                  />
                )}

                {/* Show Success result inside canvas */}
                {!isScanning && scanResult && (
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute inset-0 flex flex-col items-center justify-center bg-green-500/90 text-white p-4 text-center z-10"
                  >
                     <CheckCircle className="w-16 h-16 mb-4 drop-shadow-md" />
                     <p className="font-black text-xl uppercase tracking-widest drop-shadow-md">Check-in thành công!</p>
                     <p className="font-bold text-sm mt-2">{scanResult}</p>
                  </motion.div>
                )}

                {/* Idle instruction */}
                {!isScanning && !scanResult && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400">
                    <QrCode className="w-16 h-16 opacity-50 mb-4" />
                    <p className="text-xs font-bold uppercase tracking-widest">Đưa mã QR vào khung hình</p>
                  </div>
                )}
             </div>
          </div>

          {/* Controls */}
          <div className="p-8 bg-slate-50 flex flex-col items-center gap-6">
            <button 
              onClick={handleScanSimulation}
              disabled={isScanning}
              className="w-full sm:w-auto px-12 py-4 bg-orange-500 text-white font-black uppercase tracking-[0.2em] border-2 border-slate-900 flex items-center justify-center gap-3 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Camera className="w-5 h-5" />
              {isScanning ? 'Đang mô phỏng...' : 'Mô phỏng Quét mã'}
            </button>
            <p className="text-xs font-mono font-bold text-slate-500 text-center max-w-sm uppercase">
              *(Lưu ý: Đây là bản mẫu mô phỏng quét QR. Trên thiết bị thật sẽ mở camera để quét mã của sự kiện.)
            </p>
          </div>

        </div>
      </div>
    </motion.div>
  );
}
