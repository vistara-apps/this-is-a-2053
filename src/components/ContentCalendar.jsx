import React, { useState } from 'react';
import { Download, Calendar, Filter } from 'lucide-react';
import { generateContentCalendar } from '../services/calendarService';

export default function ContentCalendar({ brandKit }) {
  const [selectedIndustry, setSelectedIndustry] = useState('');
  const [calendar, setCalendar] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const industries = [
    'SaaS',
    'E-commerce',
    'Coaching',
    'Consulting',
    'Agency',
    'Healthcare',
    'Finance',
    'Education',
    'Real Estate',
    'Fitness'
  ];

  const handleGenerateCalendar = async () => {
    if (!selectedIndustry) return;
    
    setIsGenerating(true);
    try {
      const generatedCalendar = await generateContentCalendar(brandKit, selectedIndustry);
      setCalendar(generatedCalendar);
    } catch (error) {
      console.error('Failed to generate calendar:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleExport = (format) => {
    // Export calendar data in specified format
    console.log(`Exporting calendar as ${format}`);
  };

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">30-Day Content Calendar</h2>
          <p className="text-textMuted text-lg">
            AI-generated post ideas and copy hooks for your industry
          </p>
        </div>

        {!calendar ? (
          /* Industry Selection */
          <div className="max-w-2xl mx-auto">
            <div className="card p-6 mb-8">
              <h3 className="text-xl font-semibold mb-4">Select Your Industry</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {industries.map(industry => (
                  <button
                    key={industry}
                    onClick={() => setSelectedIndustry(industry)}
                    className={`p-3 rounded-md text-sm font-medium transition-colors ${
                      selectedIndustry === industry
                        ? 'bg-primary text-white'
                        : 'bg-surface text-text hover:bg-border'
                    }`}
                  >
                    {industry}
                  </button>
                ))}
              </div>
            </div>

            <div className="text-center">
              <button
                onClick={handleGenerateCalendar}
                disabled={!selectedIndustry || isGenerating}
                className={`btn-primary ${
                  !selectedIndustry ? 'opacity-50 cursor-not-allowed' : ''
                }`}
              >
                {isGenerating ? (
                  <div className="flex items-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Generating Calendar...</span>
                  </div>
                ) : (
                  `Generate ${selectedIndustry} Content Calendar`
                )}
              </button>
            </div>
          </div>
        ) : (
          /* Calendar Display */
          <div>
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-xl font-semibold">
                {selectedIndustry} Content Calendar - 30 Days
              </h3>
              
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => handleExport('notion')}
                  className="btn-secondary text-sm"
                >
                  Export to Notion
                </button>
                <button
                  onClick={() => handleExport('csv')}
                  className="btn-secondary text-sm"
                >
                  Export CSV
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {calendar.calendarData.map((day, index) => (
                <div key={index} className="card p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-primary">
                      Day {day.day}
                    </span>
                    <span className="text-xs text-textMuted">
                      {new Date(Date.now() + day.day * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { weekday: 'short' })}
                    </span>
                  </div>
                  
                  <h4 className="font-semibold mb-2 text-sm">
                    {day.postType}
                  </h4>
                  
                  <p className="text-sm text-textMuted mb-3">
                    {day.copyHook}
                  </p>
                  
                  {day.templateId && (
                    <div className="text-xs text-primary">
                      Template included
                    </div>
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