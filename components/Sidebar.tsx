import React from 'react';
import { Tab } from '../types';
import { GalleryIcon, TagIcon, UserIcon, EditIcon, BannerIcon, MagicWandIcon, WeddingIcon, CameraIcon, CarouselIcon, HomeIcon, BoxIcon } from './Icons';

interface SidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const NavItem: React.FC<{
  label: Tab;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full p-3 text-left rounded-lg transition-colors duration-200 ${
      isActive ? 'bg-teal-500 text-white' : 'text-gray-300 hover:bg-slate-700 hover:text-white'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </button>
);

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { label: Tab.COMBINE_IMAGE, icon: <GalleryIcon /> },
    { label: Tab.PRODUCT_PHOTOSHOOT, icon: <TagIcon /> },
    { label: Tab.PRODUCT_IMAGE, icon: <BoxIcon /> },
    { label: Tab.AI_MODEL, icon: <UserIcon /> },
    { label: Tab.EDIT_PHOTO, icon: <EditIcon /> },
    { label: Tab.AD_BANNER, icon: <BannerIcon /> },
    { label: Tab.WEDDING, icon: <WeddingIcon /> },
    { label: Tab.PHOTOGRAPHER, icon: <CameraIcon /> },
    { label: Tab.CAROUSEL, icon: <CarouselIcon /> },
    { label: Tab.HOME_DESIGN, icon: <HomeIcon /> },
  ];

  return (
    <aside className="w-64 bg-slate-800 text-white p-4 flex flex-col space-y-4">
      <div className="flex items-center space-x-2 p-2 mb-4">
        <MagicWandIcon className="h-8 w-8 text-teal-400" />
        <span className="text-xl font-bold">DB MAGIC FOTO</span>
      </div>
      <nav className="flex flex-col space-y-2">
        {navItems.map((item) => (
          <NavItem
            key={item.label}
            label={item.label}
            icon={item.icon}
            isActive={activeTab === item.label}
            onClick={() => setActiveTab(item.label)}
          />
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;