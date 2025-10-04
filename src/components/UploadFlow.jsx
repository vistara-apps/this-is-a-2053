import React, { useState } from 'react';
import UploadZone from './UploadZone';
import { Upload, Image, Check } from 'lucide-react';

export default function UploadFlow({ onUploadComplete }) {
  const [uploads, setUploads] = useState({
    logo: null,
    image1: null,
    image2: null
  });
  const [isGenerating, setIsGenerating] = useState(false);

  const handleFileUpload = (type, file) => {
    setUploads(prev => ({
      ...prev,
      [type]: file
    }));
  };

  const handleGenerate = async () => {
    if (!uploads.logo || !uploads.image1 || !uploads.image2) return;
    
    setIsGenerating(true);
    
    // Simulate generation process
    setTimeout(() => {
      onUploadComplete(uploads);
      setIsGenerating(false);
    }, 2000);
  };

  const allUploaded = uploads.logo && uploads.image1 && uploads.image2;

  return (
    <section className="py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Upload Your Brand Assets</h2>
          <p className="text-textMuted text-lg">
            Upload your logo and 2 brand images to get started
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Logo Upload */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs font-bold text-white">
                1
              </div>
              <h3 className="font-semibold">Upload Logo</h3>
              {uploads.logo && <Check className="w-5 h-5 text-green-500" />}
            </div>
            <UploadZone
              type="logo"
              accept="image/png,image/svg+xml,image/jpeg"
              onFileUpload={(file) => handleFileUpload('logo', file)}
              uploaded={uploads.logo}
              placeholder="PNG, SVG, or JPG"
            />
          </div>

          {/* Image 1 Upload */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs font-bold text-white">
                2
              </div>
              <h3 className="font-semibold">Brand Image 1</h3>
              {uploads.image1 && <Check className="w-5 h-5 text-green-500" />}
            </div>
            <UploadZone
              type="image1"
              accept="image/*"
              onFileUpload={(file) => handleFileUpload('image1', file)}
              uploaded={uploads.image1}
              placeholder="Any image format"
            />
          </div>

          {/* Image 2 Upload */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center text-xs font-bold text-white">
                3
              </div>
              <h3 className="font-semibold">Brand Image 2</h3>
              {uploads.image2 && <Check className="w-5 h-5 text-green-500" />}
            </div>
            <UploadZone
              type="image2"
              accept="image/*"
              onFileUpload={(file) => handleFileUpload('image2', file)}
              uploaded={uploads.image2}
              placeholder="Any image format"
            />
          </div>
        </div>

        {/* Generate Button */}
        <div className="text-center">
          <button
            onClick={handleGenerate}
            disabled={!allUploaded || isGenerating}
            className={`btn-primary text-lg px-8 py-4 ${
              !allUploaded ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {isGenerating ? (
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                <span>Generating Brand Kit...</span>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <span>Generate Brand Kit</span>
                <Upload className="w-5 h-5" />
              </div>
            )}
          </button>
          
          {allUploaded && !isGenerating && (
            <p className="text-sm text-textMuted mt-4">
              This will generate your complete brand kit in 60 seconds
            </p>
          )}
        </div>
      </div>
    </section>
  );
}