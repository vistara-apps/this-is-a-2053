import React from 'react';
import { ArrowRight, Clock, Palette, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative py-20 sm:py-32">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-accent/10 pointer-events-none" />
      
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-surface border border-border text-sm font-medium text-textMuted mb-8">
            <Zap className="w-4 h-4 mr-2 text-primary" />
            AI-Powered Brand Kit Generator
          </div>

          {/* Main headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            From logo to{' '}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              launch-ready
            </span>
            <br />
            brand kit in 60 seconds
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-textMuted max-w-3xl mx-auto mb-10">
            Upload your logo and 2 sample images. Get a complete brand kit with colors, fonts, 
            spacing tokens, and 30 days of social media templates instantly.
          </p>

          {/* CTA Button */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <button className="btn-primary flex items-center space-x-2 text-lg px-8 py-4">
              <span>Get Started Free</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-sm text-textMuted">
              1 free brand kit • No credit card required
            </p>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">60 Second Generation</h3>
              <p className="text-sm text-textMuted">
                AI extracts your brand DNA and creates a complete kit in under a minute
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                <Palette className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Complete Brand System</h3>
              <p className="text-sm text-textMuted">
                Colors, fonts, spacing, and aesthetic classification with confidence scores
              </p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Ready-to-Use Templates</h3>
              <p className="text-sm text-textMuted">
                Instagram, LinkedIn, and Story templates pre-filled with your brand
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}