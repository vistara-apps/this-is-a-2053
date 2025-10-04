import React from 'react'
import { X, Check, Zap, Crown } from 'lucide-react'

function SubscriptionModal({ onClose, onUpgrade }) {
  const features = [
    'Unlimited brand kit generations',
    'Unlimited template downloads',
    'Content calendar for any industry',
    'Priority processing (30s average)',
    'Figma file exports',
    'Advanced aesthetic analysis',
    'Batch template generation',
    'Email support'
  ]

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-md">
      <div className="bg-surface border border-border rounded-lg max-w-md w-full mx-auto animate-scale-in">
        <div className="flex items-center justify-between p-lg border-b border-border">
          <div className="flex items-center space-x-sm">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center">
              <Crown className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-semibold">Upgrade to Pro</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-border transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-lg">
          <div className="text-center mb-lg">
            <div className="text-3xl font-bold mb-sm">$10<span className="text-lg text-textMuted">/month</span></div>
            <p className="text-textMuted">Unlimited access to all features</p>
          </div>

          <div className="space-y-sm mb-lg">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-sm">
                <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-white" />
                </div>
                <span className="text-sm">{feature}</span>
              </div>
            ))}
          </div>

          <div className="space-y-sm">
            <button
              onClick={onUpgrade}
              className="w-full bg-gradient-to-r from-primary to-accent text-white py-md px-lg rounded-md font-semibold hover:shadow-glow transition-all"
            >
              Upgrade Now - $10/month
            </button>
            <button
              onClick={onClose}
              className="w-full border border-border bg-transparent text-text py-md px-lg rounded-md font-medium hover:bg-border transition-colors"
            >
              Maybe Later
            </button>
          </div>

          <div className="mt-md text-center">
            <p className="text-xs text-textMuted">
              Cancel anytime. No long-term commitments.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionModal