
import React, { useState } from 'react';
import FileUpload from './FileUpload';
import { fileToBase64 } from '../utils/fileUtils';
import { generateMultipleImagesFromPrompt } from '../services/geminiService';
import ResultDisplay from './common/ResultDisplay';

const TabProduk: React.FC = () => {
  const [productImage, setProductImage] = useState<string | null>(null);
  const [modelImage, setModelImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleProductUpload = async (file: File) => {
    const base64 = await fileToBase64(file);
    setProductImage(base64);
  };
  
  const handleModelUpload = async (file: File) => {
    const base64 = await fileToBase64(file);
    setModelImage(base64);
  };

  const handleSubmit = async () => {
    if (!productImage || !modelImage) {
      setError('Mohon unggah foto produk dan foto model.');
      return;
    }
    setError(null);
    setLoading(true);
    setResults([]);
    try {
      const prompt = "Create a professional product photoshoot. Use the first image as the main product and the second image as the model. Place the product naturally with the model in a suitable, high-quality background.";
      const generatedImages = await generateMultipleImagesFromPrompt(prompt, [productImage, modelImage], 4, true);
      setResults(generatedImages);
    } catch (err: any) {
      setError(err.message || 'Gagal menghasilkan gambar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-lg">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Photoshoot Produk</h1>
        <p className="text-gray-500 mt-1">Unggah foto produk dan model, dan biarkan AI membuat 4 versi foto profesional dengan gaya berbeda.</p>
      </header>

      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-2">1. Unggah Foto Produk</h2>
          <FileUpload
            onFileUpload={handleProductUpload}
            onFileRemove={() => setProductImage(null)}
            previewUrl={productImage}
          />
        </div>
        
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-2">2. Unggah Foto Model</h2>
          <FileUpload
            onFileUpload={handleModelUpload}
            onFileRemove={() => setModelImage(null)}
            previewUrl={modelImage}
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading || !productImage || !modelImage}
          className="w-full bg-teal-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-teal-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Memproses...' : 'Buat 4 Variasi Foto'}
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

export default TabProduk;
