import React from 'react';

const TabFotografer: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 bg-white p-8 rounded-lg shadow-lg">
      <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <h1 className="text-2xl font-bold mt-4 text-gray-700">Segera Hadir</h1>
      <p className="mt-2">Fitur Sewa Fotografer sedang dalam pengembangan. Nantikan pembaruan selanjutnya!</p>
    </div>
  );
};

export default TabFotografer;