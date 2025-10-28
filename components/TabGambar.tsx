
import React, { useState } from 'react';
import { fileToBase64 } from '../utils/fileUtils';
import { generateMultipleImagesFromPrompt } from '../services/geminiService';
import ResultDisplay from './common/ResultDisplay';
import { ImageData } from '../types';

const TabGambar: React.FC = () => {
  const [images, setImages] = useState<ImageData[]>([]);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (file: File, index: number) => {
    const base64 = await fileToBase64(file);
    const newImage = { id: `image-${index}`, base64 };
    setImages(prev => {
      const existing = prev.find(img => img.id === newImage.id);
      if (existing) {
        return prev.map(img => img.id === newImage.id ? newImage : img);
      }
      return [...prev, newImage];
    });
  };

  const handleFileRemove = (index: number) => {
    setImages(prev => prev.filter(img => img.id !== `image-${index}`));
  };

  const handleSubmit = async () => {
    if (images.length < 2 || !prompt) {
      setError('Mohon unggah min 2 gambar dan isi instruksi.');
      return;
    }
    setError(null);
    setLoading(true);
    setResults([]);
    try {
      const imageBase64s = images.map(img => img.base64);
      const generatedImages = await generateMultipleImagesFromPrompt(prompt, imageBase64s, 4, true);
      setResults(generatedImages);
    } catch (err: any)
    {
      setError(err.message || 'Gagal menghasilkan gambar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-lg">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Gabungkan Gambar</h1>
        <p className="text-gray-500 mt-1">Unggah 2-5 gambar, tulis instruksi, dan biarkan AI menggabungkannya menjadi 4 karya baru dengan gaya berbeda.</p>
      </header>

      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-2">1. Unggah Gambar (min 2, maks 5)</h2>
          <div className="grid grid-cols-3 md:grid-cols-5 gap-4">
            {Array.from({ length: 5 }).map((_, index) => {
              const currentImage = images.find(img => img.id === `image-${index}`);
              return (
                <div key={index} className="relative w-full h-24 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-100">
                  <input type="file" className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" accept="image/*" onChange={(e) => e.target.files && handleFileUpload(e.target.files[0], index)} />
                  {currentImage ? (
                    <>
                      <img src={currentImage.base64} alt={`preview ${index}`} className="w-full h-full object-contain rounded-lg p-1" />
                      <button onClick={() => handleFileRemove(index)} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold">&times;</button>
                    </>
                  ) : (
                    <span className="text-3xl text-gray-400">+</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
        
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-2">2. Instruksi</h2>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Contoh: Gabungkan kucing dan astronot menjadi satu gambar lucu di luar angkasa."
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
            rows={3}
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading || images.length < 2 || !prompt}
          className="w-full bg-teal-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-teal-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Memproses 4 Variasi...' : 'Buat 4 Variasi Gambar'}
        </button>

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}
      </div>
      
      <div className="mt-8">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Hasil</h2>
        <ResultDisplay loading={loading} results={results} gridCols="grid-cols-2" />
      </div>
    </div>
  );
};

export default TabGambar;
