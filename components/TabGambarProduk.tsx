import React, { useState } from 'react';
import { generateMultipleImagesFromPrompt } from '../services/geminiService';
import ResultDisplay from './common/ResultDisplay';
import FileUpload from './FileUpload';
import { fileToBase64 } from '../utils/fileUtils';

const lightingOptions = ["Natural", "Studio", "Dramatis", "Cerah"];
const moodOptions = ["Elegan", "Ceria", "Tenang", "Modern"];
const locationOptions = ["Meja Kayu", "Dapur", "Alam Terbuka", "Minimalis Putih"];
const aestheticOptions = ["Aesthetic", "Modern", "Vintage", "Futuristik"];

interface SelectionGridProps {
  title: string;
  options: string[];
  selectedValue: string;
  onSelect: (value: string) => void;
}

const SelectionGrid: React.FC<SelectionGridProps> = ({ title, options, selectedValue, onSelect }) => (
  <div>
    <h2 className="text-lg font-semibold text-gray-700 mb-2">{title}</h2>
    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
      {options.map((option) => (
        <button
          key={option}
          onClick={() => onSelect(option)}
          className={`p-2 border rounded-lg text-center text-sm transition-colors ${
            selectedValue === option
              ? 'bg-teal-500 text-white border-teal-500'
              : 'bg-gray-100 hover:bg-gray-200 border-gray-300'
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  </div>
);

const TabGambarProduk: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [lighting, setLighting] = useState(lightingOptions[0]);
  const [mood, setMood] = useState(moodOptions[0]);
  const [location, setLocation] = useState(locationOptions[3]);
  const [aesthetic, setAesthetic] = useState(aestheticOptions[0]);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<string[]>([]);
  const [error, setError] = useState<string | null>(null);

  const handleFileUpload = async (file: File) => {
    const base64 = await fileToBase64(file);
    setImage(base64);
  };

  const handleSubmit = async () => {
    if (!image) {
      setError('Mohon unggah foto produk terlebih dahulu.');
      return;
    }
    setError(null);
    setLoading(true);
    setResults([]);
    try {
      const fullPrompt = `Take the uploaded product image and create a professional, high-quality product photograph.
      - The lighting should be: "${lighting}".
      - The mood or atmosphere should be: "${mood}".
      - The location or background should be: "${location}".
      - The overall aesthetic style should be: "${aesthetic}".
      Please be creative and generate the best possible professional product shots with different styles. Integrate the product from the original image seamlessly into this new scene, maintaining the product's identity but enhancing its presentation significantly.`;
      
      const generatedImages = await generateMultipleImagesFromPrompt(fullPrompt, [image], 4, true);
      setResults(generatedImages);
    } catch (err: any) {
      setError(err.message || 'Gagal menghasilkan gambar produk.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow-lg">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Gambar Produk UMKM</h1>
        <p className="text-gray-500 mt-1">Ubah foto produk biasa menjadi gambar profesional dengan kontrol penuh atas gaya.</p>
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

        <SelectionGrid title="2. Pilih Pencahayaan" options={lightingOptions} selectedValue={lighting} onSelect={setLighting} />
        <SelectionGrid title="3. Pilih Suasana" options={moodOptions} selectedValue={mood} onSelect={setMood} />
        <SelectionGrid title="4. Pilih Lokasi" options={locationOptions} selectedValue={location} onSelect={setLocation} />
        <SelectionGrid title="5. Pilih Gaya Aesthetic" options={aestheticOptions} selectedValue={aesthetic} onSelect={setAesthetic} />

        <button
          onClick={handleSubmit}
          disabled={loading || !image}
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

export default TabGambarProduk;