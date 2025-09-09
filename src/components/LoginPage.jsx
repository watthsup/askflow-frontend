import React from 'react';
import Logo from './Logo';

const LoginPage = ({ setPage }) => {
  return (
    <div className="bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600 min-h-screen flex items-center justify-center p-4 font-sans">
      <div className="max-w-sm w-full bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-2xl text-center">
        <Logo className="h-12 w-auto mx-auto mb-4" />
        <h2 className="text-2xl font-bold text-gray-800">เข้าสู่แดชบอร์ด</h2>
        <p className="text-gray-600 mt-2 mb-8">จัดการคำถามและรายรับของคุณ</p>
        
        <div className="space-y-4">
          <button onClick={() => setPage('dashboard')} className="w-full flex items-center justify-center py-3 px-4 border border-gray-300 rounded-lg shadow-sm bg-white text-gray-700 hover:bg-gray-50 transition-colors">
            <img src="https://www.google.com/favicon.ico" alt="Google icon" className="w-5 h-5 mr-3" />
            <span className="font-semibold">เข้าสู่ระบบด้วย Google</span>
          </button>
          <button onClick={() => setPage('dashboard')} className="w-full flex items-center justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm bg-[#00B900] text-white hover:bg-[#00A300] transition-colors">
            <svg className="w-6 h-6 mr-3" viewBox="0 0 24 24" fill="currentColor"><path d="M20.5 3H3.5A1.5 1.5 0 002 4.5v11A1.5 1.5 0 003.5 17h5.5v2.5a.5.5 0 00.8.4l2.2-1.9H17l3.5 2.5V4.5A1.5 1.5 0 0020.5 3zM8.5 11.5a1 1 0 110-2 1 1 0 010 2zm3 0a1 1 0 110-2 1 1 0 010 2zm3 0a1 1 0 110-2 1 1 0 010 2z"></path></svg>
            <span className="font-semibold">เข้าสู่ระบบด้วย LINE</span>
          </button>
        </div>
        
        <p className="text-xs text-gray-500 mt-8">
          การดำเนินการต่อหมายถึงคุณยอมรับ <a href="#" className="underline">ข้อกำหนดในการให้บริการ</a> และ <a href="#" className="underline">นโยบายความเป็นส่วนตัว</a> ของ AskFlow
        </p>
      </div>
    </div>
  );
};

export default LoginPage; 