import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import UploadZone from './components/UploadZone'
import BrandKitGenerator from './components/BrandKitGenerator'
import TemplateGallery from './components/TemplateGallery'
import ContentCalendar from './components/ContentCalendar'
import SubscriptionModal from './components/SubscriptionModal'

function App() {
  const [currentStep, setCurrentStep] = useState('upload') // upload, generating, brandkit, templates, calendar
  const [uploadedFiles, setUploadedFiles] = useState({ logo: null, image1: null, image2: null })
  const [brandKit, setBrandKit] = useState(null)
  const [subscriptionTier, setSubscriptionTier] = useState('free') // free, pro
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false)
  const [templates, setTemplates] = useState([])
  const [contentCalendar, setContentCalendar] = useState(null)

  const handleFileUpload = (type, file) => {
    setUploadedFiles(prev => ({ ...prev, [type]: file }))
  }

  const handleGenerateBrandKit = () => {
    setCurrentStep('generating')
    // Simulate AI processing
    setTimeout(() => {
      const mockBrandKit = {
        id: 'bk_' + Date.now(),
        colorPalette: [
          { hex: '#6366F1', name: 'Primary Blue', usage: 'Headers, CTAs' },
          { hex: '#EC4899', name: 'Accent Pink', usage: 'Highlights, Links' },
          { hex: '#F3F4F6', name: 'Light Gray', usage: 'Backgrounds' },
          { hex: '#374151', name: 'Dark Gray', usage: 'Body Text' },
          { hex: '#1F2937', name: 'Charcoal', usage: 'Headers' }
        ],
        fontPairings: [
          { headingFont: 'Inter', bodyFont: 'Open Sans', source: 'Google Fonts' },
          { headingFont: 'Montserrat', bodyFont: 'Lato', source: 'Google Fonts' }
        ],
        spacingTokens: { sm: 8, md: 16, lg: 24, xl: 40 },
        radiusTokens: { sm: 8, md: 12, lg: 20 },
        aestheticTags: ['minimal', 'modern', 'professional'],
        aestheticScores: { minimal: 0.85, modern: 0.78, professional: 0.72 },
        createdAt: new Date().toISOString()
      }
      setBrandKit(mockBrandKit)
      setCurrentStep('brandkit')
    }, 3000)
  }

  const handleGenerateTemplates = () => {
    if (subscriptionTier === 'free') {
      setShowSubscriptionModal(true)
      return
    }
    
    setCurrentStep('templates')
    setTimeout(() => {
      const mockTemplates = [
        { id: 1, platform: 'instagram_post', thumbnailUrl: '/api/placeholder/300/300', title: 'Quote Post' },
        { id: 2, platform: 'instagram_story', thumbnailUrl: '/api/placeholder/300/533', title: 'Story Template' },
        { id: 3, platform: 'linkedin_carousel', thumbnailUrl: '/api/placeholder/300/300', title: 'Carousel Slide' },
        { id: 4, platform: 'instagram_post', thumbnailUrl: '/api/placeholder/300/300', title: 'Product Feature' },
        { id: 5, platform: 'instagram_post', thumbnailUrl: '/api/placeholder/300/300', title: 'Behind Scenes' },
        { id: 6, platform: 'instagram_story', thumbnailUrl: '/api/placeholder/300/533', title: 'Poll Story' }
      ]
      setTemplates(mockTemplates)
    }, 2000)
  }

  const handleGenerateCalendar = (industry) => {
    setCurrentStep('calendar')
    setTimeout(() => {
      const mockCalendar = {
        industry,
        calendarData: Array.from({ length: 30 }, (_, i) => ({
          day: i + 1,
          postType: ['Monday Motivation', 'Tutorial Tuesday', 'Feature Friday', 'Behind Scenes'][i % 4],
          copyHook: `Day ${i + 1} hook for ${industry}`,
          templateId: (i % 6) + 1
        }))
      }
      setContentCalendar(mockCalendar)
    }, 1500)
  }

  const handleSubscriptionUpgrade = () => {
    setSubscriptionTier('pro')
    setShowSubscriptionModal(false)
    handleGenerateTemplates()
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header subscriptionTier={subscriptionTier} />
      
      <main className="max-w-7xl mx-auto px-6 lg:px-8">
        {currentStep === 'upload' && (
          <>
            <Hero />
            <UploadZone 
              uploadedFiles={uploadedFiles}
              onFileUpload={handleFileUpload}
              onGenerate={handleGenerateBrandKit}
            />
          </>
        )}

        {currentStep === 'generating' && (
          <BrandKitGenerator />
        )}

        {currentStep === 'brandkit' && brandKit && (
          <div className="py-lg">
            <div className="glass-card rounded-lg p-xl mb-lg animate-fade-in">
              <h2 className="text-3xl font-semibold mb-lg">Your Brand Kit is Ready! 🎨</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl">
                <div>
                  <h3 className="text-xl font-medium mb-md">Color Palette</h3>
                  <div className="flex flex-wrap gap-sm mb-xl">
                    {brandKit.colorPalette.map((color, i) => (
                      <div key={i} className="text-center">
                        <div 
                          className="w-16 h-16 rounded-md mb-xs"
                          style={{ backgroundColor: color.hex }}
                        />
                        <div className="text-sm text-textMuted">{color.hex}</div>
                        <div className="text-xs text-textMuted">{color.name}</div>
                      </div>
                    ))}
                  </div>

                  <h3 className="text-xl font-medium mb-md">Font Pairings</h3>
                  <div className="space-y-sm mb-xl">
                    {brandKit.fontPairings.map((pair, i) => (
                      <div key={i} className="p-md border border-border rounded-md">
                        <div className="text-lg font-semibold">{pair.headingFont} + {pair.bodyFont}</div>
                        <div className="text-sm text-textMuted">{pair.source}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-medium mb-md">Brand Aesthetic</h3>
                  <div className="flex flex-wrap gap-sm mb-xl">
                    {brandKit.aestheticTags.map((tag, i) => (
                      <span key={i} className="px-md py-xs bg-primary/20 text-primary rounded-full text-sm">
                        {tag} ({Math.round(brandKit.aestheticScores[tag] * 100)}%)
                      </span>
                    ))}
                  </div>

                  <div className="space-y-md">
                    <button 
                      onClick={() => alert('Payment flow would open here')}
                      className="w-full bg-gradient-to-r from-primary to-accent text-white py-md px-xl rounded-md font-medium hover:shadow-glow transition-all"
                    >
                      Download Brand Kit - $5
                    </button>
                    <button 
                      onClick={handleGenerateTemplates}
                      className="w-full border border-border bg-surface text-text py-md px-xl rounded-md font-medium hover:bg-border transition-all"
                    >
                      Generate Templates
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {currentStep === 'templates' && (
          <TemplateGallery 
            templates={templates} 
            brandKit={brandKit}
            onGenerateCalendar={() => setCurrentStep('calendar')}
          />
        )}

        {currentStep === 'calendar' && contentCalendar && (
          <ContentCalendar 
            calendar={contentCalendar}
            onGenerateCalendar={handleGenerateCalendar}
          />
        )}
      </main>

      {showSubscriptionModal && (
        <SubscriptionModal 
          onClose={() => setShowSubscriptionModal(false)}
          onUpgrade={handleSubscriptionUpgrade}
        />
      )}
    </div>
  )
}

export default App