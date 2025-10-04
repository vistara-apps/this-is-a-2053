import React from 'react'
import { Zap, Crown } from 'lucide-react'

function Header({ subscriptionTier }) {
  return (
    <header className="border-b border-border bg-surface/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-sm">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">BrandSnap</span>
          </div>

          <div className="flex items-center space-x-md">
            {subscriptionTier === 'pro' && (
              <div className="flex items-center space-x-xs bg-primary/20 px-md py-xs rounded-full">
                <Crown className="w-4 h-4 text-primary" />
                <span className="text-sm text-primary font-medium">Pro</span>
              </div>
            )}
            
            <nav className="hidden md:flex space-x-lg">
              <a href="#" className="text-textMuted hover:text-text transition-colors">How it works</a>
              <a href="#" className="text-textMuted hover:text-text transition-colors">Examples</a>
              <a href="#" className="text-textMuted hover:text-text transition-colors">Pricing</a>
            </nav>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header