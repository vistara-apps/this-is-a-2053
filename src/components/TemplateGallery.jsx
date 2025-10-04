import React from 'react'
import { Download, Calendar, Instagram, Linkedin } from 'lucide-react'

function TemplateGallery({ templates, brandKit, onGenerateCalendar }) {
  const getPlatformIcon = (platform) => {
    switch (platform) {
      case 'instagram_post':
      case 'instagram_story':
        return <Instagram className="w-4 h-4" />
      case 'linkedin_carousel':
        return <Linkedin className="w-4 h-4" />
      default:
        return null
    }
  }

  const getPlatformColor = (platform) => {
    switch (platform) {
      case 'instagram_post':
      case 'instagram_story':
        return 'from-pink-500 to-purple-600'
      case 'linkedin_carousel':
        return 'from-blue-600 to-blue-700'
      default:
        return 'from-gray-500 to-gray-600'
    }
  }

  const generateTemplatePreview = (template) => {
    // Generate a simple template preview using brand colors
    const primaryColor = brandKit?.colorPalette[0]?.hex || '#6366F1'
    const accentColor = brandKit?.colorPalette[1]?.hex || '#EC4899'
    
    return (
      <div className="w-full h-full relative overflow-hidden rounded-md">
        <div 
          className="absolute inset-0 opacity-20"
          style={{ 
            background: `linear-gradient(135deg, ${primaryColor}, ${accentColor})`
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white">
            <div className="w-12 h-12 mx-auto mb-2 rounded" style={{ backgroundColor: primaryColor }} />
            <div className="text-sm font-medium">{template.title}</div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <section className="py-xl">
      <div className="mb-xl">
        <h2 className="text-3xl font-semibold mb-md">Your Brand Templates 🎨</h2>
        <p className="text-textMuted">
          Generated {templates.length} templates using your brand kit. Download high-res versions or edit in Figma.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-lg mb-xl">
        {templates.map((template) => (
          <div key={template.id} className="glass-card rounded-lg overflow-hidden group hover:scale-105 transition-transform animate-fade-in">
            <div className="aspect-square relative bg-surface">
              {generateTemplatePreview(template)}
              
              <div className="absolute top-sm left-sm">
                <div className={`bg-gradient-to-r ${getPlatformColor(template.platform)} text-white px-sm py-xs rounded-md flex items-center space-x-xs text-xs`}>
                  {getPlatformIcon(template.platform)}
                  <span className="capitalize">
                    {template.platform.replace('_', ' ')}
                  </span>
                </div>
              </div>

              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-md">
                <button 
                  onClick={() => {
                    // Simulate download
                    const link = document.createElement('a')
                    link.download = `${template.title.toLowerCase().replace(/\s+/g, '-')}.png`
                    link.href = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg=='
                    link.click()
                  }}
                  className="bg-white text-black px-md py-sm rounded-md font-medium flex items-center space-x-xs hover:bg-gray-100 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
              </div>
            </div>

            <div className="p-md">
              <h3 className="font-medium mb-xs">{template.title}</h3>
              <p className="text-sm text-textMuted">
                {template.platform === 'instagram_post' && '1080 × 1080px'}
                {template.platform === 'instagram_story' && '1080 × 1920px'}
                {template.platform === 'linkedin_carousel' && '1080 × 1080px'}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <button
          onClick={() => onGenerateCalendar()}
          className="bg-gradient-to-r from-primary to-accent text-white py-lg px-xl rounded-lg font-semibold flex items-center space-x-sm mx-auto hover:shadow-glow transition-all"
        >
          <Calendar className="w-5 h-5" />
          <span>Generate 30-Day Content Calendar</span>
        </button>
      </div>
    </section>
  )
}

export default TemplateGallery