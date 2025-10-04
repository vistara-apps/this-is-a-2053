import React, { useState, useEffect } from 'react'
import { Loader2, Palette, Type, Sparkles } from 'lucide-react'

function BrandKitGenerator() {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  const steps = [
    { icon: Palette, text: 'Extracting colors...', duration: 1000 },
    { icon: Type, text: 'Analyzing aesthetic...', duration: 1000 },
    { icon: Sparkles, text: 'Generating font pairings...', duration: 1000 }
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) return 100
        return prev + 2
      })
    }, 60)

    const stepTimer = setInterval(() => {
      setCurrentStep(prev => {
        if (prev < steps.length - 1) return prev + 1
        return prev
      })
    }, 1000)

    return () => {
      clearInterval(timer)
      clearInterval(stepTimer)
    }
  }, [])

  return (
    <section className="py-2xl">
      <div className="max-w-2xl mx-auto text-center">
        <div className="glass-card rounded-lg p-2xl animate-scale-in">
          <div className="w-20 h-20 mx-auto mb-xl bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center animate-pulse">
            <Loader2 className="w-10 h-10 text-white animate-spin" />
          </div>

          <h2 className="text-3xl font-semibold mb-md">Creating Your Brand Kit</h2>
          <p className="text-textMuted mb-2xl">Our AI is analyzing your uploads to extract the perfect brand elements</p>

          <div className="space-y-lg mb-2xl">
            {steps.map((step, index) => {
              const Icon = step.icon
              const isActive = index === currentStep
              const isCompleted = index < currentStep

              return (
                <div key={index} className={`flex items-center space-x-md transition-all ${
                  isActive ? 'text-primary' : isCompleted ? 'text-green-400' : 'text-textMuted'
                }`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                    isActive ? 'border-primary bg-primary/20' : 
                    isCompleted ? 'border-green-400 bg-green-400/20' : 
                    'border-border'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-medium">{step.text}</span>
                </div>
              )
            })}
          </div>

          <div className="space-y-md">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-border rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="mt-xl text-sm text-textMuted">
            <p>✨ Analyzing visual elements and color harmony</p>
            <p>🎨 Extracting dominant color palette</p>
            <p>📝 Suggesting optimal font pairings</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default BrandKitGenerator