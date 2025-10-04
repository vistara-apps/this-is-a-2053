import React, { useState, useRef } from 'react';
import { Upload, Image, X, Check } from 'lucide-react';

export default function UploadZone({ 
  type, 
  accept, 
  onFileUpload, 
  uploaded, 
  placeholder 
}) {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleFileSelect = (file) => {
    if (file) {
      // Create preview
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target.result);
      };
      reader.readAsDataURL(file);
      
      onFileUpload(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    setPreview(null);
    onFileUpload(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div
      onClick={handleClick}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`
        relative card p-6 border-2 border-dashed cursor-pointer transition-all duration-200
        ${isDragging ? 'border-primary bg-primary/5 shadow-glow' : 'border-border hover:border-primary/50'}
        ${uploaded ? 'border-green-500' : ''}
      `}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={(e) => handleFileSelect(e.target.files[0])}
        className="hidden"
      />
      
      {preview ? (
        <div className="relative">
          <img
            src={preview}
            alt="Preview"
            className="w-full h-32 object-cover rounded-md"
          />
          <button
            onClick={handleRemove}
            className="absolute top-2 right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
          <div className="absolute bottom-2 left-2 bg-green-500 rounded-full p-1">
            <Check className="w-4 h-4 text-white" />
          </div>
        </div>
      ) : (
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-4 bg-surface rounded-lg flex items-center justify-center">
            {type === 'logo' ? (
              <Upload className="w-6 h-6 text-textMuted" />
            ) : (
              <Image className="w-6 h-6 text-textMuted" />
            )}
          </div>
          <p className="text-sm font-medium mb-1">
            {isDragging ? 'Drop file here' : 'Click to upload or drag & drop'}
          </p>
          <p className="text-xs text-textMuted">{placeholder}</p>
        </div>
      )}
    </div>
  );
}