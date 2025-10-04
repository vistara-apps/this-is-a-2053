import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Sparkles, User } from 'lucide-react';

export default function Header({ user }) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-bg/90 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              BrandSnap
            </span>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#features" className="text-textMuted hover:text-text transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-textMuted hover:text-text transition-colors">
              Pricing
            </a>
            <a href="#examples" className="text-textMuted hover:text-text transition-colors">
              Examples
            </a>
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            {user && (
              <div className="flex items-center space-x-2 text-sm">
                <User className="w-4 h-4 text-textMuted" />
                <span className="text-textMuted">
                  {user.subscriptionTier === 'pro' ? 'Pro' : `${user.creditsRemaining} credits`}
                </span>
              </div>
            )}
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
}