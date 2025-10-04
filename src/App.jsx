import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Header from './components/Header';
import Hero from './components/Hero';
import UploadFlow from './components/UploadFlow';
import BrandKitDisplay from './components/BrandKitDisplay';
import TemplateGallery from './components/TemplateGallery';
import ContentCalendar from './components/ContentCalendar';
import PricingModal from './components/PricingModal';
import { useAppState } from './hooks/useAppState';

function App() {
  const {
    currentStep,
    brandKit,
    templates,
    showPricing,
    user,
    handleUploadComplete,
    handleBrandKitGenerated,
    handleTemplatesGenerated,
    setShowPricing,
    setCurrentStep
  } = useAppState();

  return (
    <div className="min-h-screen bg-bg text-text">
      <Header user={user} />
      
      <main className="pt-20">
        {currentStep === 'upload' && (
          <>
            <Hero />
            <UploadFlow onUploadComplete={handleUploadComplete} />
          </>
        )}
        
        {currentStep === 'brandkit' && brandKit && (
          <BrandKitDisplay 
            brandKit={brandKit}
            onContinue={() => setCurrentStep('templates')}
            onShowPricing={() => setShowPricing(true)}
          />
        )}
        
        {currentStep === 'templates' && (
          <TemplateGallery 
            brandKit={brandKit}
            templates={templates}
            onTemplatesGenerated={handleTemplatesGenerated}
            onShowCalendar={() => setCurrentStep('calendar')}
          />
        )}
        
        {currentStep === 'calendar' && (
          <ContentCalendar brandKit={brandKit} />
        )}
      </main>
      
      {showPricing && (
        <PricingModal 
          onClose={() => setShowPricing(false)}
          onUpgrade={() => {
            setShowPricing(false);
            // Handle upgrade logic
          }}
        />
      )}
    </div>
  );
}

export default App;