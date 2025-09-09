import React, { useState } from 'react';
import { CopyIcon, ImageIcon, EditIcon, SaveIcon, XIcon } from './Icons';

const CustomizationSection = ({ 
  creatorName, 
  customImage, 
  customMessage, 
  onSave, 
  onCopy 
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [tempImage, setTempImage] = useState(customImage);
  const [tempMessage, setTempMessage] = useState(customMessage);
  const [isCopied, setIsCopied] = useState(false);

  const handleSave = () => {
    onSave({ image: tempImage, message: tempMessage });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setTempImage(customImage);
    setTempMessage(customMessage);
    setIsEditing(false);
  };

  const handleCopy = () => {
    onCopy();
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => setTempImage(e.target.result);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm mb-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-lg text-gray-800">ลิงก์รับคำถามของคุณ</h3>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center space-x-2 px-3 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition-colors text-sm font-semibold"
          >
            <EditIcon />
            <span>แก้ไข</span>
          </button>
        )}
      </div>

      {isEditing ? (
        // Edit Mode
        <div className="space-y-4">
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              รูปภาพโปรไฟล์
            </label>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <img 
                  src={tempImage || "https://placehold.co/100x100/FFFFFF/333333?text=MK"} 
                  alt="Creator Profile" 
                  className="w-24 h-24 rounded-full border-4 border-gray-200 shadow-lg object-cover"
                />
                <label className="absolute bottom-0 right-0 bg-blue-500 text-white p-2 rounded-full cursor-pointer hover:bg-blue-600 transition-colors">
                  <ImageIcon />
                  <input 
                    type="file" 
                    className="hidden" 
                    accept="image/*"
                    onChange={handleImageChange}
                  />
                </label>
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500">
                  รูปภาพนี้จะแสดงในหน้าลิงก์รับคำถามของคุณ
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  ขนาดแนะนำ: 200x200px, รูปแบบ: JPG, PNG
                </p>
              </div>
            </div>
          </div>

          {/* Custom Message */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              ข้อความต้อนรับ
            </label>
            <textarea
              value={tempMessage}
              onChange={(e) => setTempMessage(e.target.value)}
              placeholder="พิมพ์ข้อความต้อนรับที่นี่..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow duration-200"
              rows="3"
            />
            <p className="text-xs text-gray-400 mt-1">
              ข้อความนี้จะแสดงใต้รูปภาพในหน้าลิงก์รับคำถาม
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex space-x-3 pt-2">
            <button
              onClick={handleSave}
              className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors font-semibold"
            >
              <SaveIcon />
              <span>บันทึก</span>
            </button>
            <button
              onClick={handleCancel}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors font-semibold"
            >
              <XIcon />
              <span>ยกเลิก</span>
            </button>
          </div>
        </div>
      ) : (
        // View Mode
        <div className="space-y-4">
          {/* Preview */}
          <div className="bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-600 p-6 rounded-xl text-center">
            <img 
              src={customImage || "https://placehold.co/100x100/FFFFFF/333333?text=MK"} 
              alt="Creator Profile" 
              className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-white/50 shadow-lg object-cover"
            />
            <h2 className="text-2xl font-bold text-white mb-2">@{creatorName}</h2>
            <p className="text-white/90 text-lg">{customMessage || "ถามมาจ้า ทิปเยอะตอบก่อน!"}</p>
          </div>

          {/* Link and Copy */}
          <div className="flex items-center space-x-4 bg-gray-100 p-3 rounded-lg">
            <span className="text-gray-600 flex-1 font-mono text-sm">
              askflow.com/{creatorName}
            </span>
            <button 
              onClick={handleCopy}
              className={`px-4 py-2 rounded-lg text-sm font-semibold flex items-center space-x-2 transition-colors ${
                isCopied 
                  ? 'bg-green-500 text-white' 
                  : 'bg-gray-800 text-white hover:bg-gray-900'
              }`}
            >
              {isCopied ? (
                <>
                  <span>✓</span>
                  <span>คัดลอกแล้ว!</span>
                </>
              ) : (
                <>
                  <CopyIcon />
                  <span>คัดลอกลิงก์</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomizationSection; 