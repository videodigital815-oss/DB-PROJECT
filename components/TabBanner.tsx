
import React, { useState } from 'react';
import FileUpload from './FileUpload';
import { fileToBase64 } from '../utils/fileUtils';
import { generateMultipleImagesFromPrompt } from '../services/geminiService';
import ResultDisplay from './common/ResultDisplay';

const TabBanner: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [bannerText, setBannerText] = useState('');
  const [bannerStyle, setBannerStyle] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (file: File) => {
    const base64 = await fileToBase64(file);
    setImage(base64);
  };

  const handleSubmit = async () => {
    if (!image || !bannerText || !bannerStyle) {
      setError('Mohon lengkapi semua field.');
      return;
    }
    setError(null);
    setLoading(true);
    setResults([]);
    try {
      const prompt = `Using the provided image as a background or main element, create a professional banner. The banner must include the text "${bannerText}". The desired style for the banner is "${bannerStyle}". Integrate the text seamlessly and stylishly into the image.`;
      const generatedImages = await generateMultipleImagesFromPrompt(prompt, [image], 4, false);
      setResults(generatedImages);
    } catch (err: any) {
      setError(err.message || 'Gagal membuat banner.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-lg">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Bikin Banner Iklan</h1>
        <p className="text-gray-500 mt-1">AI akan membuatkan 4 variasi banner profesional untuk Anda.</p>
      </header>

      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-2">1. Unggah Gambar Banner</h2>
          <FileUpload
            onFileUpload={handleFileUpload}
            onFileRemove={() => setImage(null)}
            previewUrl={image}
          />
        </div>
        
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-2">2. Teks Banner</h2>
          <input
            type="text"
            value={bannerText}
            onChange={(e) => setBannerText(e.target.value)}
            placeholder="Contoh: Diskon Akhir Tahun 50%"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
          />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-2">3. Style Banner</h2>
          <input
            type="text"
            value={bannerStyle}
            onChange={(e) => setBannerStyle(e.target.value)}
            placeholder="Contoh: Elegan, minimalis, dengan font emas"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading || !image || !bannerText || !bannerStyle}
          className="w-full bg-teal-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-teal-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Memproses 4 Variasi...' : 'Buat 4 Variasi Banner'}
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

export default TabBanner;
