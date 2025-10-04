import React, { useState } from 'react'
import { Calendar, Download, RefreshCw } from 'lucide-react'

function ContentCalendar({ calendar, onGenerateCalendar }) {
  const [selectedIndustry, setSelectedIndustry] = useState(calendar?.industry || 'saas')

  const industries = [
    { value: 'saas', label: 'SaaS & Tech' },
    { value: 'ecommerce', label: 'E-commerce' },
    { value: 'coaching', label: 'Coaching & Consulting' },
    { value: 'fitness', label: 'Fitness & Wellness' },
    { value: 'finance', label: 'Finance & Investment' },
    { value: 'creative', label: 'Creative & Design' }
  ]

  const exportCalendar = (format) => {
    let content = ''
    let filename = ''

    if (format === 'csv') {
      content = 'Day,Post Type,Copy Hook,Template\n'
      calendar.calendarData.forEach(item => {
        content += `${item.day},${item.postType},"${item.copyHook}",Template ${item.templateId}\n`
      })
      filename = `content-calendar-${calendar.industry}.csv`
    }

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.click()
    URL.revokeObjectURL(url)
  }

  const getPostTypeColor = (postType) => {
    const colors = {
      'Monday Motivation': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'Tutorial Tuesday': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Feature Friday': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'Behind Scenes': 'bg-orange-500/20 text-orange-400 border-orange-500/30'
    }
    return colors[postType] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'
  }

  return (
    <section className="py-xl">
      <div className="mb-xl">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-md mb-lg">
          <div>
            <h2 className="text-3xl font-semibold mb-md">30-Day Content Calendar 📅</h2>
            <p className="text-textMuted">
              Industry-specific content ideas matched to your brand templates
            </p>
          </div>

          <div className="flex items-center space-x-md">
            <select
              value={selectedIndustry}
              onChange={(e) => setSelectedIndustry(e.target.value)}
              className="bg-surface border border-border rounded-md px-md py-sm text-sm"
            >
              {industries.map(industry => (
                <option key={industry.value} value={industry.value}>
                  {industry.label}
                </option>
              ))}
            </select>
            
            <button
              onClick={() => onGenerateCalendar(selectedIndustry)}
              className="bg-primary text-white px-md py-sm rounded-md text-sm font-medium flex items-center space-x-xs hover:bg-primary/80 transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Regenerate</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-md mb-xl">
          <button
            onClick={() => exportCalendar('csv')}
            className="bg-surface border border-border text-text px-md py-sm rounded-md text-sm font-medium flex items-center space-x-xs hover:bg-border transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Export CSV</span>
          </button>
          <button
            onClick={() => alert('Notion integration coming soon!')}
            className="bg-surface border border-border text-text px-md py-sm rounded-md text-sm font-medium flex items-center space-x-xs hover:bg-border transition-colors"
          >
            <span>📝 Export to Notion</span>
          </button>
          <button
            onClick={() => alert('Trello integration coming soon!')}
            className="bg-surface border border-border text-text px-md py-sm rounded-md text-sm font-medium flex items-center space-x-xs hover:bg-border transition-colors"
          >
            <span>📋 Export to Trello</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-md">
        {calendar.calendarData.map((item, index) => (
          <div key={index} className="glass-card rounded-lg p-md hover:bg-surface/50 transition-colors animate-fade-in" style={{ animationDelay: `${index * 20}ms` }}>
            <div className="flex items-center justify-between mb-sm">
              <div className="text-sm text-textMuted">Day {item.day}</div>
              <div className="text-xs text-textMuted">Template #{item.templateId}</div>
            </div>

            <div className={`inline-block px-sm py-xs rounded-md text-xs font-medium border mb-sm ${getPostTypeColor(item.postType)}`}>
              {item.postType}
            </div>

            <div className="text-sm font-medium mb-sm">{item.copyHook}</div>

            <div className="text-xs text-textMuted">
              Matched to your brand aesthetic
            </div>
          </div>
        ))}
      </div>

      <div className="mt-xl text-center">
        <div className="glass-card rounded-lg p-xl max-w-2xl mx-auto">
          <Calendar className="w-12 h-12 mx-auto mb-md text-primary" />
          <h3 className="text-xl font-semibold mb-md">Ready to Launch Your Content Strategy?</h3>
          <p className="text-textMuted mb-lg">
            Your 30-day content calendar is ready! Each post is designed to work with your brand templates and maintain visual consistency across all platforms.
          </p>
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="bg-gradient-to-r from-primary to-accent text-white py-md px-xl rounded-lg font-medium hover:shadow-glow transition-all"
          >
            Create Another Brand Kit
          </button>
        </div>
      </div>
    </section>
  )
}

export default ContentCalendar