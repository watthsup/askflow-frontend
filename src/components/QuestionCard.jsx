import React from 'react';

const QuestionCard = ({ question, onDismiss, onAnswer }) => {
  const hasTip = question.tip > 0;
  return (
    <div className={`bg-white rounded-xl shadow-md p-4 transition-all duration-300 border-l-4 relative overflow-hidden ${hasTip ? 'border-yellow-400 bg-yellow-50/50' : 'border-gray-200'}`}>
      {hasTip && (
        <div className="absolute top-3 right-3 bg-yellow-400 text-gray-900 font-bold text-md px-4 py-1 rounded-full shadow-md">
          ฿{question.tip}
        </div>
      )}
      <p className="font-semibold text-gray-800 pr-24">{question.text}</p>
      <div className="flex justify-between items-center mt-3 text-sm">
        <p className="text-gray-500">
          จาก: <span className="font-medium text-gray-700">{question.asker}</span> • {question.time}
        </p>
        <div className="flex space-x-2">
          <button onClick={() => onAnswer(question.id)} className="px-3 py-1 bg-green-100 text-green-800 rounded-md hover:bg-green-200 text-xs font-semibold transition-colors">✅ ตอบแล้ว</button>
          <button onClick={() => onDismiss(question.id)} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-md hover:bg-gray-200 text-xs font-semibold transition-colors">❌ ซ่อน</button>
        </div>
      </div>
    </div>
  );
};

export default QuestionCard; 