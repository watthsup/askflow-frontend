import React, { useState } from 'react';
import CreatorPublicPage from './components/CreatorPublicPage';
import LoginPage from './components/LoginPage';
import CreatorDashboard from './components/CreatorDashboard';

export default function App() {
  // 'public', 'login', 'dashboard'
  const [page, setPage] = useState('public');
  
  // Shared customization state
  const [customImage, setCustomImage] = useState("https://placehold.co/100x100/FFFFFF/333333?text=MK");
  const [customMessage, setCustomMessage] = useState("ถามมาจ้า ทิปเยอะตอบก่อน!");

  const handleCustomizationUpdate = ({ image, message }) => {
    setCustomImage(image);
    setCustomMessage(message);
  };

  switch (page) {
    case 'public':
      return <CreatorPublicPage 
        setPage={setPage} 
        customImage={customImage}
        customMessage={customMessage}
      />;
    case 'login':
      return <LoginPage setPage={setPage} />;
    case 'dashboard':
      return <CreatorDashboard 
        setPage={setPage} 
        onCustomizationUpdate={handleCustomizationUpdate}
      />;
    default:
      return <CreatorPublicPage 
        setPage={setPage} 
        customImage={customImage}
        customMessage={customMessage}
      />;
  }
} 