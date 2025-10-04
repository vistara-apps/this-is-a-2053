import React, { useState } from 'react';
import { Download, Eye, Calendar, Grid, List } from 'lucide-react';
import { generateTemplates } from '../services/templateService';

export default function TemplateGallery({ brandKit, templates, onTemplatesGenerated, onShowCalendar }) {
  const [selectedPlatforms, setSelectedPlatforms] = useState(['instagram_post']);
  const [isGenerating, setIsGenerating] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // grid or list

  const platforms = [
    { id: 'instagram_post', name: 'Instagram Post', size: '1080x1080' },
    { id: 'instagram_story', name: 'Instagram Story', size: '1080x1920' },
    { id: 'linkedin_carousel', name: 'LinkedIn Carousel', size: '1080x1080' }
  ];

  const handlePlatformToggle = (platformId) => {
    setSelectedPlatforms(prev => 
      prev.includes(platformId)
        ? prev.filter(id => id !== platformId)
        : [...prev, platformId]
    );
  };

  const handleGenerateTemplates = async () => {
    if (selectedPlatforms.length === 0) return;
    
    setIsGenerating(true);
    try {
      const newTemplates = await generateTemplates(brandKit, selectedPlatforms);
      onTemplatesGenerated(newTemplates);
    } catch (error) {
      console.error('Failed to generate templates:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Generate Social Media Templates</h2>
          <p className="text-textMuted text-lg">
            Create branded templates for your social media platforms
          </p>
        </div>

        {!templates.length ? (
          /* Generation Interface */
          <div className="max-w-2xl mx-auto">
            <div className="card p-6 mb-8">
              <h3 className="text-xl font-semibold mb-4">Select Platforms</h3>
              <div className="space-y-3">
                {platforms.map(platform => (
                  <label
                    key={platform.id}
                    className="flex items-center space-x-3 p-3 rounded-md bg-surface hover:bg-border cursor-pointer transition-colors"
                  >
                    <input
                      type="checkbox"
                      checked={selectedPlatforms.includes(platform.id)}
                      onChange={() => handlePlatformToggle(platform.id)}
                      className="w-4 h-4 text-primary rounded focus:ring-primary focus:ring-2"
                    />
                    <div className="flex-1">
                      <p className="font-medium">{platform.name}</p>
                      <p className="text-sm text-textMuted">{platform.size}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={handleGenerateTemplates}
                disabled={selectedPlatforms.length === 0 || isGenerating}
                className={`btn-primary ${
                  selectedPlatforms.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isGenerating ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Generating Templates...</span>
                  </div>
                ) : (
                  `Generate ${selectedPlatforms.length} Template${selectedPlatforms.length > 1 ? 's' : ''}`
                )}
              </button>
              
              {selectedPlatforms.length > 0 && !isGenerating && (
                <p className="text-sm text-textMuted mt-4">
                  This will create 5-8 templates per platform using your brand kit
                </p>
              )}
            </div>
          </div>
        ) : (
          /* Template Gallery */
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-semibold">Your Brand Templates ({templates.length})</h3>
              
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-md ${viewMode === 'grid' ? 'bg-primary text-white' : 'bg-surface text-textMuted'}`}
                  >
                    <Grid className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-md ${viewMode === 'list' ? 'bg-primary text-white' : 'bg-surface text-textMuted'}`}
                  >
                    <List className="w-4 h-4" />
                  </button>
                </div>
                
                <button
                  onClick={onShowCalendar}
                  className="btn-secondary flex items-center space-x-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Content Calendar</span>
                </button>
              </div>
            </div>

            <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-4'}>
              {templates.map(template => (
                <div key={template.id} className={`card group ${viewMode === 'list' ? 'flex items-center p-4' : 'overflow-hidden'}`}>
                  {viewMode === 'grid' ? (
                    <>
                      <div className="aspect-square bg-surface relative overflow-hidden">
                        <img
                          src={template.thumbnailUrl}
                          alt={`${template.platform} template`}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                          <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                            <Eye className="w-4 h-4 text-white" />
                          </button>
                          <button className="p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors">
                            <Download className="w-4 h-4 text-white" />
                          </button>
                        </div>
                      </div>
                      <div className="p-4">
                        <p className="font-medium text-sm capitalize">
                          {template.platform.replace('_', ' ')}
                        </p>
                        <p className="text-xs text-textMuted">Ready to download</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <img
                        src={template.thumbnailUrl}
                        alt={`${template.platform} template`}
                        className="w-16 h-16 rounded-md object-cover mr-4"
                      />
                      <div className="flex-1">
                        <p className="font-medium capitalize">
                          {template.platform.replace('_', ' ')}
                        </p>
                        <p className="text-sm text-textMuted">Ready to download</p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 hover:bg-surface rounded-md transition-colors">
                          <Eye className="w-4 h-4 text-textMuted" />
                        </button>
                        <button className="p-2 hover:bg-surface rounded-md transition-colors">
                          <Download className="w-4 h-4 text-textMuted" />
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}