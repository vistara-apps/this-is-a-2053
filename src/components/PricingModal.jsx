import React from 'react';
import { X, Check, Zap } from 'lucide-react';

export default function PricingModal({ onClose, onUpgrade }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative card p-8 max-w-lg w-full mx-4 animate-scale-in">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-surface rounded-md transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4">
            <Zap className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold mb-2">Upgrade to Pro</h3>
          <p className="text-textMuted">
            Unlock unlimited brand kits and templates
          </p>
        </div>

        <div className="space-y-6 mb-8">
          <div className="bg-surface p-6 rounded-lg">
            <div className="text-center mb-4">
              <span className="text-3xl font-bold">$10</span>
              <span className="text-textMuted">/month</span>
            </div>
            
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-500" />
                <span>Unlimited brand kit generation</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-500" />
                <span>Unlimited template downloads</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-500" />
                <span>Content calendar generation</span>
              </li>
              <li className="flex items-center space-x-3">
                <Check className="w-5 h-5 text-green-500" />
                <span>Priority support</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-3">
          <button
            onClick={onUpgrade}
            className="w-full btn-primary"
          >
            Upgrade to Pro
          </button>
          
          <button
            onClick={onClose}
            className="w-full btn-secondary"
          >
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
}