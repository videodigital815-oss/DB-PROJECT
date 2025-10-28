
import React, { useRef, useState, ChangeEvent } from 'react';
import { UploadIcon } from './Icons';

interface FileUploadProps {
  onFileUpload: (file: File) => void;
  onFileRemove: () => void;
  previewUrl: string | null;
  text?: string;
}

const FileUpload: React.FC<FileUploadProps> = ({ onFileUpload, onFileRemove, previewUrl, text = "Seret & lepas atau klik" }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      onFileUpload(e.target.files[0]);
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    onFileRemove();
    if (fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  return (
    <div
      className="relative w-full h-32 bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-100 transition-colors"
      onClick={() => fileInputRef.current?.click()}
    >
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept="image/*"
      />
      {previewUrl ? (
        <>
          <img src={previewUrl} alt="Preview" className="w-full h-full object-contain rounded-lg p-1" />
          <button
            onClick={handleRemove}
            className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold hover:bg-red-600"
          >
            X
          </button>
        </>
      ) : (
        <div className="text-center">
          <UploadIcon />
          <p className="mt-2 text-sm text-gray-500">{text}</p>
        </div>
      )}
    </div>
  );
};

export default FileUpload;
