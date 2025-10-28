import React, { useState } from 'react';
import { Tab } from './types';
import Sidebar from './components/Sidebar';
import TabGambar from './components/TabGambar';
import TabProduk from './components/TabProduk';
import TabModelAI from './components/TabModelAI';
import TabEdit from './components/TabEdit';
import TabBanner from './components/TabBanner';
import TabWedding from './components/TabWedding';
import TabFotografer from './components/TabFotografer';
import TabCarousel from './components/TabCarousel';
import TabDesainRumah from './components/TabDesainRumah';
import TabGambarProduk from './components/TabGambarProduk';


const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.PRODUCT_IMAGE);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.COMBINE_IMAGE:
        return <TabGambar />;
      case Tab.PRODUCT_PHOTOSHOOT:
        return <TabProduk />;
      case Tab.PRODUCT_IMAGE:
        return <TabGambarProduk />;
      case Tab.AI_MODEL:
        return <TabModelAI />;
      case Tab.EDIT_PHOTO:
        return <TabEdit />;
      case Tab.AD_BANNER:
        return <TabBanner />;
      case Tab.WEDDING:
        return <TabWedding />;
      case Tab.PHOTOGRAPHER:
        return <TabFotografer />;
      case Tab.CAROUSEL:
        return <TabCarousel />;
      case Tab.HOME_DESIGN:
        return <TabDesainRumah />;
      default:
        return <TabGambarProduk />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-grow p-8 overflow-y-auto">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;