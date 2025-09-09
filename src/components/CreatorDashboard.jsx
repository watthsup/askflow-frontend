import React, { useState, useMemo } from 'react';
import Logo from './Logo';
import QuestionCard from './QuestionCard';
import CustomizationSection from './CustomizationSection';
import { CopyIcon, DashboardIcon, CheckIcon, SettingsIcon, LogoutIcon } from './Icons';

const CreatorDashboard = ({ setPage, onCustomizationUpdate }) => {
  const initialQuestions = [
    { id: 4, text: "พี่มิ้วมีแฟนยังครับบ", asker: "JaneDoe", time: "12 นาทีที่แล้ว", tip: 0 },
    { id: 2, text: "ทำไมช่วงนี้ไม่ค่อยไลฟ์เลยงับ ผมรอทุกวันเลย", asker: "ไม่ระบุตัวตน", time: "5 นาทีที่แล้ว", tip: 50 },
    { id: 5, text: "Live ครั้งต่อไปวันไหนครับ?", asker: "ไม่ระบุตัวตน", time: "15 นาทีที่แล้ว", tip: 0 },
    { id: 1, text: "ถ้าเธอชอบหมา เราชาติหมาเธอชอบมะ", asker: "gamer_boy_123", time: "2 นาทีที่แล้ว", tip: 200 },
    { id: 3, text: "อยากให้พี่มิ้วเต้นโชว์ในไลฟ์หน่อยคับ", asker: "ไม่ระบุตัวตน", time: "10 นาทีที่แล้ว", tip: 20 },
  ];
    
  const [questions, setQuestions] = useState(initialQuestions);
  const [answeredQuestions, setAnsweredQuestions] = useState([]);
  const [isCopied, setIsCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Customization state
  const [customImage, setCustomImage] = useState("https://placehold.co/100x100/FFFFFF/333333?text=MK");
  const [customMessage, setCustomMessage] = useState("ถามมาจ้า ทิปเยอะตอบก่อน!");

  // Memoize the sorted questions to prevent re-sorting on every render
  const sortedQuestions = useMemo(() => {
    return [...questions].sort((a, b) => b.tip - a.tip);
  }, [questions]);

  const handleDismiss = (id) => {
    setQuestions(questions.filter(q => q.id !== id));
  };
    
  const handleAnswer = (id) => {
    const questionToMove = questions.find(q => q.id === id);
    if(questionToMove) {
        setAnsweredQuestions([questionToMove, ...answeredQuestions]);
        setQuestions(questions.filter(q => q.id !== id));
    }
  };
    
  const handleCopy = () => {
    // The Clipboard API is more modern and secure than document.execCommand
    // but might not work in all sandboxed environments. This is a robust choice.
    if (navigator.clipboard) {
        navigator.clipboard.writeText("askflow.com/creator_name").then(() => {
            setIsCopied(true);
            setTimeout(() => setIsCopied(false), 2000);
        });
    }
  };
  
  const handleCustomizationSave = ({ image, message }) => {
    setCustomImage(image);
    setCustomMessage(message);
    // Notify parent component about the update
    if (onCustomizationUpdate) {
      onCustomizationUpdate({ image, message });
    }
  };
  
  const handleCustomizationCopy = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText("askflow.com/creator_name").then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 2000);
      });
    }
  };
    
  const totalEarnings = useMemo(() => {
      return [...questions, ...answeredQuestions].reduce((sum, q) => sum + q.tip, 0);
  }, [questions, answeredQuestions]);
  const pendingCount = questions.length;

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-800 text-white flex flex-col shadow-2xl">
        <div className="p-6">
          <Logo className="h-10 w-auto" />
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <a href="#" onClick={(e) => {e.preventDefault(); setActiveTab('dashboard')}} className={`flex items-center space-x-3 px-4 py-2 rounded-lg transition-colors ${activeTab === 'dashboard' ? 'bg-gray-700' : 'hover:bg-gray-700/50'}`}>
            <DashboardIcon /> <span>แดชบอร์ด</span>
          </a>
          <a href="#" onClick={(e) => {e.preventDefault(); setActiveTab('answered')}} className={`flex items-center space-x-3 px-4 py-2 rounded-lg transition-colors ${activeTab === 'answered' ? 'bg-gray-700' : 'hover:bg-gray-700/50'}`}>
            <CheckIcon /> <span>คำถามที่ตอบแล้ว</span>
          </a>
          <a href="#" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-gray-700/50 transition-colors">
            <SettingsIcon /> <span>ตั้งค่า</span>
          </a>
        </nav>
        <div className="p-4 border-t border-gray-700">
          <a href="#" onClick={() => setPage('public')} className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-gray-700/50 transition-colors">
            <LogoutIcon /> <span>ออกจากระบบ</span>
          </a>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-8 overflow-y-auto">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-800 mb-6">
            {activeTab === 'dashboard' ? 'แดชบอร์ด' : 'คำถามที่ตอบแล้ว'}
          </h1>

          {activeTab === 'dashboard' && (
            <>
              {/* Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-white p-6 rounded-xl shadow-sm flex items-center space-x-4">
                    <div className="p-3 bg-green-100 rounded-full text-2xl">💰</div>
                    <div>
                        <p className="text-sm text-gray-500">รายได้ทั้งหมด</p>
                        <p className="text-2xl font-bold text-gray-800">฿{totalEarnings.toLocaleString()}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm flex items-center space-x-4">
                    <div className="p-3 bg-blue-100 rounded-full text-2xl">💬</div>
                    <div>
                        <p className="text-sm text-gray-500">คำถามรอตอบ</p>
                        <p className="text-2xl font-bold text-gray-800">{pendingCount}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm flex items-center space-x-4">
                     <div className="p-3 bg-yellow-100 rounded-full text-2xl">🏆</div>
                    <div>
                        <p className="text-sm text-gray-500">ผู้ให้ทิปสูงสุด</p>
                        <p className="text-2xl font-bold text-gray-800">gamer_boy_123</p>
                    </div>
                </div>
              </div>

              {/* Customization Section */}
              <CustomizationSection
                creatorName="creator_name"
                customImage={customImage}
                customMessage={customMessage}
                onSave={handleCustomizationSave}
                onCopy={handleCustomizationCopy}
              />

              {/* Question Feed */}
              <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">คำถามล่าสุด</h2>
                <div className="space-y-4">
                  {sortedQuestions.length > 0 ? (
                    sortedQuestions.map(q => <QuestionCard key={q.id} question={q} onDismiss={handleDismiss} onAnswer={handleAnswer} />)
                  ) : (
                    <div className="text-center py-10 bg-white rounded-xl shadow-sm">
                      <p className="text-gray-500">ไม่มีคำถามรอตอบในขณะนี้</p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {activeTab === 'answered' && (
             <div>
                <h2 className="text-xl font-bold text-gray-800 mb-4">ประวัติคำถามที่ตอบแล้ว</h2>
                <div className="space-y-4">
                  {answeredQuestions.length > 0 ? (
                    answeredQuestions.map(q => (
                       <div key={q.id} className="bg-white/70 opacity-80 rounded-xl p-4 border-l-4 border-gray-300">
                           <p className="text-gray-600 line-through">{q.text}</p>
                           <div className="flex justify-between items-center mt-3 text-sm text-gray-400">
                               <p>จาก: <span className="font-medium">{q.asker}</span> • {q.time}</p>
                               {q.tip > 0 && <span className="font-bold text-gray-500">฿{q.tip}</span>}
                           </div>
                       </div>
                    ))
                  ) : (
                    <div className="text-center py-10 bg-white rounded-xl shadow-sm">
                      <p className="text-gray-500">ยังไม่มีคำถามที่ตอบแล้ว</p>
                    </div>
                  )}
                </div>
              </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default CreatorDashboard; 