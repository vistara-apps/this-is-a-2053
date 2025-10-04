import { useState, useEffect } from 'react';
import { generateBrandKit } from '../services/aiService';
import { generateTemplates } from '../services/templateService';

export function useAppState() {
  const [currentStep, setCurrentStep] = useState('upload'); // upload, brandkit, templates, calendar
  const [brandKit, setBrandKit] = useState(null);
  const [templates, setTemplates] = useState([]);
  const [showPricing, setShowPricing] = useState(false);
  const [user, setUser] = useState({
    id: 'demo-user',
    email: 'demo@brandsnap.com',
    subscriptionTier: 'free',
    creditsRemaining: 1
  });

  const handleUploadComplete = async (uploadedFiles) => {
    try {
      // Generate brand kit from uploaded files
      setCurrentStep('brandkit');
      const generatedBrandKit = await generateBrandKit(uploadedFiles);
      setBrandKit(generatedBrandKit);
    } catch (error) {
      console.error('Error generating brand kit:', error);
    }
  };

  const handleBrandKitGenerated = (kit) => {
    setBrandKit(kit);
    setCurrentStep('templates');
  };

  const handleTemplatesGenerated = (generatedTemplates) => {
    setTemplates(generatedTemplates);
  };

  return {
    currentStep,
    brandKit,
    templates,
    showPricing,
    user,
    handleUploadComplete,
    handleBrandKitGenerated,
    handleTemplatesGenerated,
    setShowPricing,
    setCurrentStep,
    setUser
  };
}