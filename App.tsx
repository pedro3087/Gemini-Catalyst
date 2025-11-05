
import React, { useState } from 'react';
import { AppView } from './types';
import Layout from './components/Layout';
import ChatBot from './components/ChatBot';
import ImageGenerator from './components/ImageGenerator';
import CampaignGenerator from './components/CampaignGenerator';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>('campaign');

  const renderContent = () => {
    switch (currentView) {
      case 'chat':
        return <ChatBot />;
      case 'image':
        return <ImageGenerator />;
      case 'campaign':
        return <CampaignGenerator />;
      default:
        return <CampaignGenerator />;
    }
  };

  return (
    <Layout currentView={currentView} setCurrentView={setCurrentView}>
      {renderContent()}
    </Layout>
  );
};

export default App;
