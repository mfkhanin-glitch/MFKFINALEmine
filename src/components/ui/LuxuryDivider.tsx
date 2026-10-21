import React from 'react';

export function LuxuryDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`section-divider ${className}`} aria-hidden="true">
      <div className="section-divider-rule">
        <span className="section-divider-line" />
        <span className="section-divider-diamond" />
        <span className="section-divider-line" />
      </div>
    </div>
  );
}
