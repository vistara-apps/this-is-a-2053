import React from 'react';
import { Download, Palette, Type, ArrowRight, Star } from 'lucide-react';
import AestheticBadge from './AestheticBadge';
import { usePaymentContext } from '../hooks/usePaymentContext';

export default function BrandKitDisplay({ brandKit, onContinue, onShowPricing }) {
  const { createSession } = usePaymentContext();

  const handleDownload = async () => {
    try {
      await createSession();
      // Generate and download PDF/JSON
      console.log('Brand kit purchased and downloaded');
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  if (!brandKit) return null;

  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Your Brand Kit is Ready!</h2>
          <p className="text-textMuted text-lg">
            AI has analyzed your uploads and extracted your brand DNA
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Color Palette */}
          <div className="card p-6">
            <div className="flex items-center space-x-2 mb-6">
              <Palette className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">Color Palette</h3>
            </div>
            
            <div className="grid grid-cols-5 gap-3 mb-4">
              {brandKit.colorPalette.map((color, index) => (
                <div key={index} className="space-y-2">
                  <div
                    className="w-full h-16 rounded-md border border-border"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div className="text-center">
                    <p className="text-xs font-mono text-textMuted">{color.hex}</p>
                    <p className="text-xs text-textMuted capitalize">{color.usage}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Font Pairings */}
          <div className="card p-6">
            <div className="flex items-center space-x-2 mb-6">
              <Type className="w-5 h-5 text-primary" />
              <h3 className="text-xl font-semibold">Font Pairings</h3>
            </div>
            
            <div className="space-y-4">
              {brandKit.fontPairings.map((pairing, index) => (
                <div key={index} className="p-4 bg-surface rounded-md">
                  <div className="text-lg font-semibold mb-1" style={{ fontFamily: pairing.headingFont }}>
                    {pairing.headingFont}
                  </div>
                  <div className="text-sm text-textMuted" style={{ fontFamily: pairing.bodyFont }}>
                    {pairing.bodyFont}
                  </div>
                  <p className="text-xs text-textMuted mt-2">Source: {pairing.source}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Aesthetic Analysis */}
        <div className="card p-6 mb-8">
          <h3 className="text-xl font-semibold mb-4">Brand Aesthetic Analysis</h3>
          <div className="flex flex-wrap gap-3 mb-4">
            {brandKit.aestheticTags.map((tag, index) => (
              <AestheticBadge
                key={index}
                aesthetic={tag}
                score={brandKit.aestheticScores[tag]}
                variant="primary"
              />
            ))}
          </div>
          <p className="text-sm text-textMuted">
            Based on your logo's geometry, color saturation, and visual weight
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={handleDownload}
            className="btn-primary flex items-center space-x-2"
          >
            <Download className="w-5 h-5" />
            <span>Download Brand Kit - $5</span>
          </button>
          
          <button
            onClick={onContinue}
            className="btn-secondary flex items-center space-x-2"
          >
            <span>Generate Templates</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        <div className="text-center mt-6">
          <p className="text-sm text-textMuted">
            Includes PDF guide + JSON tokens for developers
          </p>
        </div>
      </div>
    </section>
  );
}