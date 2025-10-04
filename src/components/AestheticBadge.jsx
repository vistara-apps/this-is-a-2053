import React from 'react';

export default function AestheticBadge({ aesthetic, score, variant = 'primary' }) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-primary/20 text-primary border-primary/30';
      case 'secondary':
        return 'bg-surface text-text border-border';
      case 'score':
        return 'bg-accent/20 text-accent border-accent/30';
      default:
        return 'bg-surface text-text border-border';
    }
  };

  return (
    <div className={`inline-flex items-center px-3 py-1 rounded-full border text-sm font-medium ${getVariantClasses()}`}>
      <span className="capitalize">{aesthetic}</span>
      {score && (
        <span className="ml-2 text-xs opacity-80">
          {Math.round(score * 100)}%
        </span>
      )}
    </div>
  );
}