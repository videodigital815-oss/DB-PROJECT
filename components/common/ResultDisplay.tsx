import React from 'react';
import { DownloadIcon } from '../Icons';

interface ResultDisplayProps {
  loading: boolean;
  results: string[];
  gridCols?: string;
}

const ResultDisplay: React.FC<ResultDisplayProps> = ({ loading, results, gridCols = 'grid-cols-2' }) => {
  if (loading) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center p-4 rounded-xl bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-500"></div>
        <p className="mt-4 text-gray-600">AI sedang berkreasi...</p>
      </div>
    );
  }

  if (results.length > 0) {
    return (
        <div className={`grid ${gridCols} gap-4`}>
          {results.map((result, index) => (
            <div key={index} className="relative group bg-gray-50 p-2 rounded-xl border border-gray-200">
              <img src={result} alt={`Generated result ${index + 1}`} className="w-full h-full object-cover rounded-lg shadow-md" />
              <a
                href={result}
                download={`hasil-db-magic-foto-${index + 1}.png`}
                className="absolute top-2 right-2 bg-teal-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer hover:bg-teal-600"
                aria-label="Unduh gambar"
              >
                <DownloadIcon />
              </a>
            </div>
          ))}
        </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 rounded-xl bg-gray-50">
        <p className="text-gray-500">Hasil akan muncul di sini</p>
    </div>
  );
};

export default ResultDisplay;