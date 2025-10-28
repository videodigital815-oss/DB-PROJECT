import React, { useState } from 'react';
import FileUpload from './FileUpload';
import { fileToBase64 } from '../utils/fileUtils';
import { generateImageFromPrompt } from '../services/geminiService';
import ResultDisplay from './common/ResultDisplay';

const poseOptions = [
    { key: 'Berdiri', value: 'standing confidently' },
    { key: 'Duduk', value: 'sitting gracefully on a chair' },
    { key: 'Berjalan', value: 'walking towards the camera' },
    { key: 'Tertawa', value: 'laughing happily' },
];

const TabModelAI: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  const handleFileUpload = async (file: File) => {
    const base64 = await fileToBase64(file);
    setImage(base64);
  };

  const generateSingleImage = async (posePrompt: string) => {
    if (!image) {
      setError('Mohon unggah foto model terlebih dahulu.');
      return null;
    }
     try {
      const fullPrompt = `Change the pose of the person in the image to be ${posePrompt}. Maintain their identity and the style of the photo.`;
      const generatedImage = await generateImageFromPrompt(fullPrompt, [image]);
      return generatedImage;
    } catch (err: any) {
      console.error(`Gagal menghasilkan gambar untuk pose: ${posePrompt}`, err);
      return null;
    }
  }

  const handleSubmit = async () => {
    if (!image) {
      setError('Mohon unggah foto model terlebih dahulu.');
      return;
    }
    setError(null);
    setLoading(true);
    setResults([]);

    const imagePromises = poseOptions.map(pose => generateSingleImage(pose.value));
    const generatedImages = await Promise.all(imagePromises);
    const successfulImages = generatedImages.filter((img): img is string => img !== null);
    
    setResults(successfulImages);

    if(successfulImages.length === 0) {
        setError('Gagal menghasilkan gambar. Coba lagi.');
    }

    setLoading(false);
  };

  return (
    <div className="flex space-x-8 h-full">
      {/* Kolom Kontrol */}
      <div className="w-1/3 bg-white p-6 rounded-lg shadow-lg">
        <header className="mb-6">
          <h1 className="text-2xl font-bold text-gray-800">Foto Model AI</h1>
          <p className="text-gray-500 mt-1">Unggah foto model, pilih atau jelaskan pose baru, dan biarkan AI mengubahnya.</p>
        </header>
        
        <div className="space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-gray-700 mb-2">1. Unggah Foto Model</h2>
            <FileUpload
              onFileUpload={handleFileUpload}
              onFileRemove={() => {
                setImage(null);
                setResults([]);
              }}
              previewUrl={image}
            />
          </div>
          
          <div>
            <h2 className="text-lg font-semibold text-gray-700 mb-2">2. Pilih atau Tulis Pose Baru</h2>
            <div className="grid grid-cols-2 gap-2 mb-2">
                 {poseOptions.map(pose => (
                     <button key={pose.key} onClick={() => setPrompt(pose.value)} className={`p-2 border rounded-lg text-center text-sm ${prompt === pose.value ? 'bg-teal-500 text-white' : 'bg-gray-100 hover:bg-gray-200'}`}>
                         {pose.key}
                     </button>
                 ))}
            </div>
          </div>

          <button
            onClick={handleSubmit}
            disabled={loading || !image}
            className="w-full bg-teal-500 text-white font-bold py-3 px-4 rounded-lg hover:bg-teal-600 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
          >
            {loading ? 'Memproses 4 Pose...' : 'Buat Pose Baru'}
          </button>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
        </div>
      </div>

      {/* Kolom Hasil */}
      <div className="w-2/3 bg-white p-6 rounded-lg shadow-lg flex flex-col">
        <h2 className="text-xl font-bold text-gray-800 mb-4">Hasil Pose Baru</h2>
        <div className="flex-grow">
            <ResultDisplay loading={loading} results={results} gridCols="grid-cols-2" />
        </div>
      </div>
    </div>
  );
};

export default TabModelAI;