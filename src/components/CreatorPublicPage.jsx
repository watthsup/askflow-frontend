import React, { useState } from 'react';

const CreatorPublicPage = ({ setPage, customImage, customMessage }) => {
  const [tipAmount, setTipAmount] = useState(0);
  const [customAmount, setCustomAmount] = useState('');
  const [question, setQuestion] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [name, setName] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const tipPresets = [20, 50, 100, 200];

  const handleTipSelect = (amount) => {
    setTipAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmountChange = (e) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setCustomAmount(value);
    setTipAmount(Number(value));
  };
    
  const handleSubmit = (e) => {
      e.preventDefault();
      // A simple alert is used here for mockup purposes.
      // In a real app, you'd use a more elegant notification system.
      if (!question.trim()) {
          // This is a temporary solution for the mockup.
          // A custom modal would be better than window.alert.
          const modal = document.createElement('div');
          modal.innerHTML = `<div style="position: fixed; top: 0; left: 0; right: 0; bottom: 0; background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; z-index: 1000;"><div style="background: white; padding: 20px; border-radius: 10px; text-align: center;">Please enter a question.<br/><button id="ok-btn" style="margin-top: 10px; padding: 5px 10px; border-radius: 5px; background: #4A47A3; color: white;">OK</button></div></div>`;
          document.body.appendChild(modal);
          document.getElementById('ok-btn').onclick = () => document.body.removeChild(modal);
          return;
      }
      setSubmitted(true);
  }

  if (submitted) {
      return (
          <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-pink-500 via-purple-600 to-indigo-700 p-4 text-center font-sans">
              <div className="bg-white/90 backdrop-blur-sm p-8 rounded-2xl shadow-2xl max-w-md w-full">
                  <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">ส่งคำถามสำเร็จ!</h2>
                  <p className="text-gray-600">คำถามของคุณถูกส่งไปที่ @creator_name แล้ว หากคุณให้ทิป ระบบจะพาไปยังหน้าชำระเงิน</p>
                  <button onClick={() => setPage('dashboard')} className="mt-6 w-full bg-purple-600 text-white py-3 px-4 rounded-lg hover:bg-purple-700 transition-colors font-semibold">
                      ดูหน้าแดชบอร์ด (ตัวอย่าง)
                  </button>
              </div>
          </div>
      )
  }

  return (
    <div className="bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600 min-h-screen flex items-center justify-center p-4 font-sans">
      <div className="max-w-lg w-full mx-auto">
        <div className="text-center mb-6">
          <img 
            src={customImage || "https://placehold.co/100x100/FFFFFF/333333?text=MK"} 
            alt="Creator Name" 
            className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-white/50 shadow-lg object-cover"
          />
          <h1 className="text-3xl font-bold text-white text-shadow">@m.milkkie</h1>
          <p className="text-white/80 mt-1">{customMessage || "ถามมาจ้า ทิปเยอะตอบก่อน!"}</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 md:p-8">
          <textarea
            className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-shadow duration-200 text-lg"
            rows="4"
            placeholder="พิมพ์คำถามสนุกๆ ที่นี่..."
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          ></textarea>
          
          <div className="mt-4 flex items-center justify-between">
            <input 
              type="text"
              placeholder="ชื่อของคุณ (ไม่บังคับ)"
              className="text-sm p-2 border border-gray-300 rounded-lg w-2/3 focus:ring-1 focus:ring-purple-500"
              disabled={isAnonymous}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <label className="flex items-center text-sm text-gray-700 cursor-pointer">
              <input 
                type="checkbox" 
                className="h-4 w-4 rounded text-purple-600 focus:ring-purple-500 border-gray-300 mr-2"
                checked={isAnonymous}
                onChange={() => setIsAnonymous(!isAnonymous)}
              />
              ไม่ระบุตัวตน
            </label>
          </div>

          <div className="mt-6">
            <h3 className="font-semibold text-gray-800 text-center text-md">ให้ทิปเพื่อดันคำถามของคุณ! 🚀</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-4">
              {tipPresets.map(amount => (
                <button
                  key={amount}
                  type="button"
                  onClick={() => handleTipSelect(amount)}
                  className={`py-2 px-4 rounded-lg font-bold transition-all duration-200 ${tipAmount === amount ? 'bg-purple-600 text-white ring-2 ring-offset-2 ring-purple-600' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
                >
                  ฿{amount}
                </button>
              ))}
              <input
                type="text"
                value={customAmount}
                onChange={handleCustomAmountChange}
                placeholder="อื่นๆ"
                className="py-2 px-4 rounded-lg font-bold transition-all duration-200 bg-gray-200 text-gray-700 hover:bg-gray-300 text-center col-span-2 md:col-span-1 focus:bg-white focus:ring-2 focus:ring-purple-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full mt-8 py-4 px-6 bg-yellow-300 text-gray-900 font-bold text-lg rounded-xl hover:bg-yellow-400 transform hover:scale-105 transition-all duration-200 shadow-lg"
          >
            {tipAmount > 0 ? `ส่งคำถามพร้อมทิป ฿${tipAmount}` : 'ส่งคำถามเลย!'}
          </button>
        </form>
         <p className="text-center text-white/70 text-xs mt-4">
            <a href="#" onClick={(e) => { e.preventDefault(); setPage('login'); }} className="underline hover:text-white">คุณเป็นครีเอเตอร์? เข้าสู่ระบบที่นี่</a>
        </p>
      </div>
    </div>
  );
};

export default CreatorPublicPage; 