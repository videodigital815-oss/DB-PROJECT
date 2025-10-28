
import React, { useState } from 'react';
import FileUpload from './FileUpload';
import { fileToBase64 } from '../utils/fileUtils';
import { generateMultipleImagesFromPrompt } from '../services/geminiService';
import ResultDisplay from './common/ResultDisplay';

const TabEdit: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (file: File) => {
    const base64 = await fileToBase64(file);
    setImage(base64);
  };

  const handleSubmit = async () => {
    if (!image || !prompt) {
      setError('Mohon unggah foto dan isi instruksi edit.');
      return;
    }
    setError(null);
    setLoading(true);
    setResults([]);
    try {
      const editPrompt = `Based on the provided image, perform the following edit: "${prompt}". Generate a new image with this change applied.`;
      const generatedImages = await generateMultipleImagesFromPrompt(editPrompt, [image], 4, true);
      setResults(generatedImages);
    } catch (err: any) {
      setError(err.message || 'Gagal mengedit gambar.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-lg">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Edit Foto</h1>
        <p className="text-gray-500 mt-1">Unggah foto, tulis instruksi, dan AI akan membuat 4 versi editan dengan gaya berbeda.</p>
      </header>

      <div className="space-y-6">
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-2">1. Unggah Foto</h2>
          <FileUpload
            onFileUpload={handleFileUpload}
            onFileRemove={() => setImage(null)}
            previewUrl={image}
          />
        </div>
        
        <div>
          <h2 className="text-lg font-semibold text-gray-700 mb-2">2. Instruksi Edit</h2>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Contoh: ganti latar belakang menjadi pantai saat senja."
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition"
            rows={3}
          />
        </div>

        <button
          onClick={handleSubmit}
          disabled={loading || !image || !prompt}
          className="w-full bg-teal-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-teal-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? 'Memproses 4 Variasi...' : 'Buat 4 Variasi Edit'}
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

export default TabEdit;
