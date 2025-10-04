import React from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'

function Hero() {
  return (
    <section className="py-2xl text-center">
      <div className="inline-flex items-center space-x-xs bg-primary/10 border border-primary/20 px-md py-xs rounded-full mb-xl animate-fade-in">
        <Sparkles className="w-4 h-4 text-primary" />
        <span className="text-sm text-primary font-medium">AI-Powered Brand Kit Generation</span>
      </div>

      <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-lg animate-slide-up">
        From logo to{' '}
        <span className="gradient-text">launch-ready</span>
        {' '}brand kit in 60 seconds
      </h1>

      <p className="text-lg md:text-xl text-textMuted max-w-3xl mx-auto mb-xl animate-slide-up" style={{ animationDelay: '100ms' }}>
        Transform your logo and two sample images into a complete brand kit with colors, fonts, spacing, and 30 days of social media templates. No design skills needed.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-md animate-slide-up" style={{ animationDelay: '200ms' }}>
        <div className="flex items-center space-x-xs text-textMuted">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          <span className="text-sm">Ready in 60 seconds</span>
        </div>
        <div className="flex items-center space-x-xs text-textMuted">
          <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          <span className="text-sm">$5 per brand kit</span>
        </div>
        <div className="flex items-center space-x-xs text-textMuted">
          <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
          <span className="text-sm">30 social templates included</span>
        </div>
      </div>
    </section>
  )
}

export default Hero